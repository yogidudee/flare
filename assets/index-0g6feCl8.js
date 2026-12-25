var Pd=Object.defineProperty;var Ld=(i,t,e)=>t in i?Pd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var S=(i,t,e)=>Ld(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ql="170",Dd=0,Rc=1,Id=2,Yl=1,Ud=2,Hn=3,pi=0,Xe=1,Ae=2,Xn=0,Es=1,Ds=2,Pc=3,Lc=4,Nd=5,Pi=100,Fd=101,Od=102,zd=103,Bd=104,kd=200,Gd=201,Hd=202,Vd=203,Wo=204,Xo=205,Wd=206,Xd=207,$d=208,qd=209,Yd=210,Zd=211,Kd=212,jd=213,Jd=214,$o=0,qo=1,Yo=2,Is=3,Zo=4,Ko=5,jo=6,Jo=7,pu=0,Qd=1,tf=2,fi=0,mu=1,gu=2,vu=3,Zl=4,ef=5,xu=6,_u=7,yu=300,Us=301,Ns=302,Qo=303,tl=304,Oa=306,Fs=1e3,Ui=1001,el=1002,cn=1003,nf=1004,Rr=1005,We=1006,Ya=1007,Pn=1008,jn=1009,Mu=1010,Su=1011,Sr=1012,Kl=1013,Bi=1014,Ln=1015,vn=1016,jl=1017,Jl=1018,Os=1020,wu=35902,bu=1021,Tu=1022,Oe=1023,Eu=1024,Au=1025,As=1026,zs=1027,Ql=1028,tc=1029,Cu=1030,ec=1031,nc=1033,ya=33776,Ma=33777,Sa=33778,wa=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37808,hl=37809,ul=37810,dl=37811,fl=37812,pl=37813,ml=37814,gl=37815,vl=37816,xl=37817,_l=37818,yl=37819,Ml=37820,Sl=37821,ba=36492,wl=36494,bl=36495,Ru=36283,Tl=36284,El=36285,Al=36286,sf=3200,rf=3201,Pu=0,Lu=1,hi="",Ge="srgb",$s="srgb-linear",za="linear",de="srgb",Ji=7680,Dc=519,af=512,of=513,lf=514,Du=515,cf=516,hf=517,uf=518,df=519,Cl=35044,Ic="300 es",Wn=2e3,Pa=2001;class qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Za=Math.PI/180,La=180/Math.PI;function $n(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function ff(i,t){return(i%t+t)%t}function Ka(i,t,e){return(1-e)*i+e*t}function Cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,s,r,a,o,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],y=s[1],M=s[4],x=s[7],R=s[2],T=s[5],E=s[8];return r[0]=a*v+o*y+l*R,r[3]=a*g+o*M+l*T,r[6]=a*p+o*x+l*E,r[1]=c*v+h*y+f*R,r[4]=c*g+h*M+f*T,r[7]=c*p+h*x+f*E,r[2]=u*v+d*y+m*R,r[5]=u*g+d*M+m*T,r[8]=u*p+d*x+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ja.makeScale(t,e)),this}rotate(t){return this.premultiply(ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ja=new Zt;function Iu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pf(){const i=Da("canvas");return i.style.display="block",i}const Uc={};function fr(i){i in Uc||(Uc[i]=!0,console.warn(i))}function mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function gf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?za:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Nc=[.64,.33,.3,.6,.15,.06],Fc=[.2126,.7152,.0722],Oc=[.3127,.329],zc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[$s]:{primaries:Nc,whitePoint:Oc,transfer:za,toXYZ:zc,fromXYZ:Bc,luminanceCoefficients:Fc,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:Nc,whitePoint:Oc,transfer:de,toXYZ:zc,fromXYZ:Bc,luminanceCoefficients:Fc,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});let Qi;class xf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qi===void 0&&(Qi=Da("canvas")),Qi.width=t.width,Qi.height=t.height;const n=Qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Da("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _f=0;class Uu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ja(s[a].image)):r.push(Ja(s[a]))}else r=Ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yf=0;class $e extends qs{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Ui,s=Ui,r=We,a=Pn,o=Oe,l=jn,c=$e.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=$n(),this.name="",this.source=new Uu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=yu;$e.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,s=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(d+1)/2,R=(p+1)/2,T=(h+u)/4,E=(f+v)/4,L=(m+g)/4;return M>x&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=E/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=E/r,s=L/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mf extends qs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new $e(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Uu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends Mf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nu extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sf extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Je{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(f!==v||l!==u||c!==d||h!==m){let g=1-o;const p=l*u+c*d+h*m+f*v,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const R=Math.sqrt(M),T=Math.atan2(R,p*y);g=Math.sin(g*T)/R,o=Math.sin(o*T)/R}const x=o*y;if(l=l*g+u*x,c=c*g+d*x,h=h*g+m*x,f=f*g+v*x,g===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qa=new D,kc=new Je;class Wi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),Lr.subVectors(this.max,tr),ts.subVectors(t.a,tr),es.subVectors(t.b,tr),ns.subVectors(t.c,tr),ei.subVectors(es,ts),ni.subVectors(ns,es),_i.subVectors(ts,ns);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-_i.z,_i.y,ei.z,0,-ei.x,ni.z,0,-ni.x,_i.z,0,-_i.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-_i.y,_i.x,0];return!to(e,ts,es,ns,Lr)||(e=[1,0,0,0,1,0,0,0,1],!to(e,ts,es,ns,Lr))?!1:(Dr.crossVectors(ei,ni),e=[Dr.x,Dr.y,Dr.z],to(e,ts,es,ns,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new D,new D,new D,new D,new D,new D,new D,new D],yn=new D,Pr=new Wi,ts=new D,es=new D,ns=new D,ei=new D,ni=new D,_i=new D,tr=new D,Lr=new D,Dr=new D,yi=new D;function to(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);const o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=t.dot(yi),c=e.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const wf=new Wi,er=new D,eo=new D;class Xi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):wf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);const e=er.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(eo)),this.expandByPoint(er.copy(t.center).sub(eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new D,no=new D,Ir=new D,ii=new D,io=new D,Ur=new D,so=new D;class ic{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){no.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(no);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ir),o=ii.dot(this.direction),l=-ii.dot(Ir),c=ii.lengthSq(),h=Math.abs(1-a*a);let f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){const v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(no).addScaledVector(Ir,u),d}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){io.subVectors(e,t),Ur.subVectors(n,t),so.crossVectors(io,Ur);let a=this.direction.dot(so),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,t);const l=o*this.direction.dot(Ur.crossVectors(ii,Ur));if(l<0)return null;const c=o*this.direction.dot(io.cross(ii));if(c<0||l+c>a)return null;const h=-o*ii.dot(so);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,m,v,g){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,v,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,d=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-v*f}else if(t.order==="XZY"){const u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bf,t,Tf)}lookAt(t,e,n){const s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),si.crossVectors(n,sn),si.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),si.crossVectors(n,sn)),si.normalize(),Nr.crossVectors(sn,si),s[0]=si.x,s[4]=Nr.x,s[8]=sn.x,s[1]=si.y,s[5]=Nr.y,s[9]=sn.y,s[2]=si.z,s[6]=Nr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],M=n[7],x=n[11],R=n[15],T=s[0],E=s[4],L=s[8],w=s[12],_=s[1],C=s[5],N=s[9],O=s[13],I=s[2],z=s[6],F=s[10],W=s[14],B=s[3],et=s[7],rt=s[11],ft=s[15];return r[0]=a*T+o*_+l*I+c*B,r[4]=a*E+o*C+l*z+c*et,r[8]=a*L+o*N+l*F+c*rt,r[12]=a*w+o*O+l*W+c*ft,r[1]=h*T+f*_+u*I+d*B,r[5]=h*E+f*C+u*z+d*et,r[9]=h*L+f*N+u*F+d*rt,r[13]=h*w+f*O+u*W+d*ft,r[2]=m*T+v*_+g*I+p*B,r[6]=m*E+v*C+g*z+p*et,r[10]=m*L+v*N+g*F+p*rt,r[14]=m*w+v*O+g*W+p*ft,r[3]=y*T+M*_+x*I+R*B,r[7]=y*E+M*C+x*z+R*et,r[11]=y*L+M*N+x*F+R*rt,r[15]=y*w+M*O+x*W+R*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+v*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+g*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=f*g*c-v*u*c+v*l*d-o*g*d-f*l*p+o*u*p,M=m*u*c-h*g*c-m*l*d+a*g*d+h*l*p-a*u*p,x=h*v*c-m*f*c+m*o*d-a*v*d-h*o*p+a*f*p,R=m*f*l-h*v*l-m*o*u+a*v*u+h*o*g-a*f*g,T=e*y+n*M+s*x+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=y*E,t[1]=(v*u*r-f*g*r-v*s*d+n*g*d+f*s*p-n*u*p)*E,t[2]=(o*g*r-v*l*r+v*s*c-n*g*c-o*s*p+n*l*p)*E,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*E,t[4]=M*E,t[5]=(h*g*r-m*u*r+m*s*d-e*g*d-h*s*p+e*u*p)*E,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*E,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*E,t[8]=x*E,t[9]=(m*f*r-h*v*r-m*n*d+e*v*d+h*n*p-e*f*p)*E,t[10]=(a*v*r-m*o*r+m*n*c-e*v*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*E,t[12]=R*E,t[13]=(h*v*s-m*f*s+m*n*u-e*v*u-h*n*g+e*f*g)*E,t[14]=(m*o*s-a*v*s-m*n*l+e*v*l+a*n*g-e*o*g)*E,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,v=a*h,g=a*f,p=o*f,y=l*c,M=l*h,x=l*f,R=n.x,T=n.y,E=n.z;return s[0]=(1-(v+p))*R,s[1]=(d+x)*R,s[2]=(m-M)*R,s[3]=0,s[4]=(d-x)*T,s[5]=(1-(u+p))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(m+M)*E,s[9]=(g-y)*E,s[10]=(1-(u+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=is.set(s[0],s[1],s[2]).length();const a=is.set(s[4],s[5],s[6]).length(),o=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);const c=1/r,h=1/a,f=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=f,Mn.elements[9]*=f,Mn.elements[10]*=f,e.setFromRotationMatrix(Mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Wn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let d,m;if(o===Wn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Pa)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*c,d=(n+s)*h;let m,v;if(o===Wn)m=(a+r)*f,v=-2*f;else if(o===Pa)m=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const is=new D,Mn=new Qt,bf=new D(0,0,0),Tf=new D(1,1,1),si=new D,Nr=new D,sn=new D,Gc=new Qt,Hc=new Je;class Qe{constructor(t=0,e=0,n=0,s=Qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qe.DEFAULT_ORDER="XYZ";class Fu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ef=0;const Vc=new D,ss=new Je,Bn=new Qt,Fr=new D,nr=new D,Af=new D,Cf=new Je,Wc=new D(1,0,0),Xc=new D(0,1,0),$c=new D(0,0,1),qc={type:"added"},Rf={type:"removed"},rs={type:"childadded",child:null},ro={type:"childremoved",child:null};class Te extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new D,e=new Qe,n=new Je,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Zt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(Wc,t)}rotateY(t){return this.rotateOnAxis(Xc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Vc.copy(t).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wc,t)}translateY(t){return this.translateOnAxis(Xc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fr.copy(t):Fr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(nr,Fr,this.up):Bn.lookAt(Fr,nr,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Bn),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qc),rs.child=t,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rf),ro.child=t,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qc),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,Af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Te.DEFAULT_UP=new D(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new D,kn=new D,ao=new D,Gn=new D,as=new D,os=new D,Yc=new D,oo=new D,lo=new D,co=new D,ho=new be,uo=new be,fo=new be;class gn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),kn.subVectors(n,e),ao.subVectors(t,e);const a=Sn.dot(Sn),o=Sn.dot(kn),l=Sn.dot(ao),c=kn.dot(kn),h=kn.dot(ao),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(t,e),uo.fromBufferAttribute(t,n),fo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ho,r.x),a.addScaledVector(uo,r.y),a.addScaledVector(fo,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),kn.subVectors(t,e),Sn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),Sn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;as.subVectors(s,n),os.subVectors(r,n),oo.subVectors(t,n);const l=as.dot(oo),c=os.dot(oo);if(l<=0&&c<=0)return e.copy(n);lo.subVectors(t,s);const h=as.dot(lo),f=os.dot(lo);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(as,a);co.subVectors(t,r);const d=as.dot(co),m=os.dot(co);if(m>=0&&d<=m)return e.copy(r);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(os,o);const g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Yc.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(Yc,o);const p=1/(g+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Or={h:0,s:0,l:0};function po(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=ff(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=po(a,r,t+1/3),this.g=po(a,r,t),this.b=po(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return se.fromWorkingColorSpace(Be.copy(this),t),Math.round(Ue(Be.r*255,0,255))*65536+Math.round(Ue(Be.g*255,0,255))*256+Math.round(Ue(Be.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,r=Be.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ge){se.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Or);const n=Ka(ri.h,Or.h,e),s=Ka(ri.s,Or.s,e),r=Ka(ri.l,Or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Nt;Nt.NAMES=Ou;let Pf=0;class gi extends qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=$n(),this.name="",this.blending=Es,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Xo&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class mi extends gi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new D,zr=new ot;class pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cl&&(t.usage=this.usage),t}}class zu extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bu extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Lf=0;const fn=new Qt,mo=new Te,ls=new D,rn=new Wi,ir=new Wi,De=new D;class ue extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Iu(t)?Bu:zu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return mo.lookAt(t),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(rn.min,ir.min),rn.expandByPoint(De),De.addVectors(rn.max,ir.max),rn.expandByPoint(De)):(rn.expandByPoint(ir.min),rn.expandByPoint(ir.max))}rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(t,c),De.add(ls)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;const c=new D,h=new D,f=new D,u=new ot,d=new ot,m=new ot,v=new D,g=new D;function p(L,w,_){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,_),u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,_),h.sub(c),f.sub(c),d.sub(u),m.sub(u);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),o[L].add(v),o[w].add(v),o[_].add(v),l[L].add(g),l[w].add(g),l[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,w=y.length;L<w;++L){const _=y[L],C=_.start,N=_.count;for(let O=C,I=C+N;O<I;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new D,x=new D,R=new D,T=new D;function E(L){R.fromBufferAttribute(s,L),T.copy(R);const w=o[L];M.copy(w),M.sub(R.multiplyScalar(R.dot(w))).normalize(),x.crossVectors(T,w);const C=x.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,C)}for(let L=0,w=y.length;L<w;++L){const _=y[L],C=_.start,N=_.count;for(let O=C,I=C+N;O<I;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new pe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zc=new Qt,Mi=new ic,Br=new Xi,Kc=new D,kr=new D,Gr=new D,Hr=new D,go=new D,Vr=new D,jc=new D,Wr=new D;class Jt extends Te{constructor(t=new ue,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(go.fromBufferAttribute(f,t),a?Vr.addScaledVector(go,h):Vr.addScaledVector(go.sub(e),h))}e.add(Vr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(Br.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Br,Kc)===null||Mi.origin.distanceToSquared(Kc)>(t.far-t.near)**2))&&(Zc.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,R=M;x<R;x+=3){const T=o.getX(x),E=o.getX(x+1),L=o.getX(x+2);s=Xr(this,p,t,n,c,h,f,T,E,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=o.getX(g),M=o.getX(g+1),x=o.getX(g+2);s=Xr(this,a,t,n,c,h,f,y,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,R=M;x<R;x+=3){const T=x,E=x+1,L=x+2;s=Xr(this,p,t,n,c,h,f,T,E,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=g,M=g+1,x=g+2;s=Xr(this,a,t,n,c,h,f,y,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Df(i,t,e,n,s,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===pi,o),l===null)return null;Wr.copy(o),Wr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Wr);return c<e.near||c>e.far?null:{distance:c,point:Wr.clone(),object:i}}function Xr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,kr),i.getVertexPosition(l,Gr),i.getVertexPosition(c,Hr);const h=Df(i,t,e,n,kr,Gr,Hr,jc);if(h){const f=new D;gn.getBarycoord(jc,kr,Gr,Hr,f),s&&(h.uv=gn.getInterpolatedAttribute(s,o,l,c,f,new ot)),r&&(h.uv1=gn.getInterpolatedAttribute(r,o,l,c,f,new ot)),a&&(h.normal=gn.getInterpolatedAttribute(a,o,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};gn.getNormal(kr,Gr,Hr,u.normal),h.face=u,h.barycoord=f}return h}class $i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2));function m(v,g,p,y,M,x,R,T,E,L,w){const _=x/E,C=R/L,N=x/2,O=R/2,I=T/2,z=E+1,F=L+1;let W=0,B=0;const et=new D;for(let rt=0;rt<F;rt++){const ft=rt*C-O;for(let V=0;V<z;V++){const mt=V*_-N;et[v]=mt*y,et[g]=ft*M,et[p]=I,c.push(et.x,et.y,et.z),et[v]=0,et[g]=0,et[p]=T>0?1:-1,h.push(et.x,et.y,et.z),f.push(V/E),f.push(1-rt/L),W+=1}}for(let rt=0;rt<L;rt++)for(let ft=0;ft<E;ft++){const V=u+ft+z*rt,mt=u+ft+z*(rt+1),$=u+(ft+1)+z*(rt+1),K=u+(ft+1)+z*rt;l.push(V,mt,K),l.push(mt,$,K),B+=6}o.addGroup(d,B,w),d+=B,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){const t={};for(let e=0;e<i.length;e++){const n=Bs(i[e]);for(const s in n)t[s]=n[s]}return t}function If(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ku(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const wr={clone:Bs,merge:Ze};var Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ce extends gi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=If(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Gu extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new D,Jc=new ot,Qc=new ot;class He extends Gu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=La*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return La*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,Qc),e.subVectors(Qc,Jc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Za*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const cs=-90,hs=1;class Hu extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new He(cs,hs,t,e);s.layers=this.layers,this.add(s);const r=new He(cs,hs,t,e);r.layers=this.layers,this.add(r);const a=new He(cs,hs,t,e);a.layers=this.layers,this.add(a);const o=new He(cs,hs,t,e);o.layers=this.layers,this.add(o);const l=new He(cs,hs,t,e);l.layers=this.layers,this.add(l);const c=new He(cs,hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Vu extends $e{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Us,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wu extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $i(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Xn});r.uniforms.tEquirect.value=e;const a=new Jt(s,r),o=e.minFilter;return e.minFilter===Pn&&(e.minFilter=We),new Hu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const vo=new D,Ff=new D,Of=new Zt;class ci{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=vo.subVectors(n,e).cross(Ff.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Of.getNormalMatrix(t),s=this.coplanarPoint(vo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new Xi,$r=new D;class sc{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],y=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-r,u-c,g-d,x-p).normalize(),n[1].setComponents(l+r,u+c,g+d,x+p).normalize(),n[2].setComponents(l+a,u+h,g+m,x+y).normalize(),n[3].setComponents(l-a,u-h,g-m,x-y).normalize(),n[4].setComponents(l-o,u-f,g-v,x-M).normalize(),e===Wn)n[5].setComponents(l+o,u+f,g+v,x+M).normalize();else if(e===Pa)n[5].setComponents(o,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zf(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){const m=f[u],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){const v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class ln extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const y=p*u-a;for(let M=0;M<c;M++){const x=M*f-r;m.push(x,-y,0),v.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const M=y+c*p,x=y+c*(p+1),R=y+1+c*(p+1),T=y+1+c*p;d.push(M,x,T),d.push(x,R,T)}this.setIndex(d),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kf=`#ifdef USE_ALPHAHASH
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
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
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
#endif`,Op=`struct PhysicalMaterial {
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
}`,zp=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`#ifdef USE_MORPHTARGETS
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,C0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B0=`uniform sampler2D t2D;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
}`,$0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,nm=`#define MATCAP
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
}`,im=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,om=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Bf,alphahash_pars_fragment:kf,alphamap_fragment:Gf,alphamap_pars_fragment:Hf,alphatest_fragment:Vf,alphatest_pars_fragment:Wf,aomap_fragment:Xf,aomap_pars_fragment:$f,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:Zf,beginnormal_vertex:Kf,bsdfs:jf,iridescence_fragment:Jf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:ap,color_vertex:op,common:lp,cube_uv_reflection_fragment:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:vp,envmap_common_pars_fragment:xp,envmap_pars_fragment:_p,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Lp,envmap_vertex:Mp,fog_vertex:Sp,fog_pars_vertex:wp,fog_fragment:bp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Ap,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Rp,lights_pars_begin:Pp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Up,lights_phong_pars_fragment:Np,lights_physical_fragment:Fp,lights_physical_pars_fragment:Op,lights_fragment_begin:zp,lights_fragment_maps:Bp,lights_fragment_end:kp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Wp,map_fragment:Xp,map_pars_fragment:$p,map_particle_fragment:qp,map_particle_pars_fragment:Yp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:jp,morphcolor_vertex:Jp,morphnormal_vertex:Qp,morphtarget_pars_vertex:t0,morphtarget_vertex:e0,normal_fragment_begin:n0,normal_fragment_maps:i0,normal_pars_fragment:s0,normal_pars_vertex:r0,normal_vertex:a0,normalmap_pars_fragment:o0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:d0,packing:f0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:v0,roughnessmap_fragment:x0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:M0,shadowmap_vertex:S0,shadowmask_pars_fragment:w0,skinbase_vertex:b0,skinning_pars_vertex:T0,skinning_vertex:E0,skinnormal_vertex:A0,specularmap_fragment:C0,specularmap_pars_fragment:R0,tonemapping_fragment:P0,tonemapping_pars_fragment:L0,transmission_fragment:D0,transmission_pars_fragment:I0,uv_pars_fragment:U0,uv_pars_vertex:N0,uv_vertex:F0,worldpos_vertex:O0,background_vert:z0,background_frag:B0,backgroundCube_vert:k0,backgroundCube_frag:G0,cube_vert:H0,cube_frag:V0,depth_vert:W0,depth_frag:X0,distanceRGBA_vert:$0,distanceRGBA_frag:q0,equirect_vert:Y0,equirect_frag:Z0,linedashed_vert:K0,linedashed_frag:j0,meshbasic_vert:J0,meshbasic_frag:Q0,meshlambert_vert:tm,meshlambert_frag:em,meshmatcap_vert:nm,meshmatcap_frag:im,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:om,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:dm,points_frag:fm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:vm},Mt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},An={basic:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ze([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ze([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ze([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ze([Mt.points,Mt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ze([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ze([Mt.common,Mt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ze([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ze([Mt.sprite,Mt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ze([Mt.common,Mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ze([Mt.lights,Mt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};An.physical={uniforms:Ze([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const qr={r:0,b:0,g:0},wi=new Qe,xm=new Qt;function _m(i,t,e,n,s,r,a){const o=new Nt(0);let l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function v(y){let M=!1;const x=m(y);x===null?p(o,l):x&&x.isColor&&(p(x,1),M=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,M){const x=m(M);x&&(x.isCubeTexture||x.mapping===Oa)?(h===void 0&&(h=new Jt(new $i(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:Bs(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wi.copy(M.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(wi)),h.material.toneMapped=se.getTransfer(x.colorSpace)!==de,(f!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Jt(new ln(2,2),new Ce({name:"BackgroundMaterial",uniforms:Bs(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=se.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,M){y.getRGB(qr,ku(i)),n.buffers.color.setClear(qr.r,qr.g,qr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:g}}function ym(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(_,C,N,O,I){let z=!1;const F=f(O,N,C);r!==F&&(r=F,c(r.object)),z=d(_,O,N,I),z&&m(_,O,N,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(_,C,N,O),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function f(_,C,N){const O=N.wireframe===!0;let I=n[_.id];I===void 0&&(I={},n[_.id]=I);let z=I[C.id];z===void 0&&(z={},I[C.id]=z);let F=z[O];return F===void 0&&(F=u(l()),z[O]=F),F}function u(_){const C=[],N=[],O=[];for(let I=0;I<e;I++)C[I]=0,N[I]=0,O[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:O,object:_,attributes:{},index:null}}function d(_,C,N,O){const I=r.attributes,z=C.attributes;let F=0;const W=N.getAttributes();for(const B in W)if(W[B].location>=0){const rt=I[B];let ft=z[B];if(ft===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor)),rt===void 0||rt.attribute!==ft||ft&&rt.data!==ft.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function m(_,C,N,O){const I={},z=C.attributes;let F=0;const W=N.getAttributes();for(const B in W)if(W[B].location>=0){let rt=z[B];rt===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor));const ft={};ft.attribute=rt,rt&&rt.data&&(ft.data=rt.data),I[B]=ft,F++}r.attributes=I,r.attributesNum=F,r.index=O}function v(){const _=r.newAttributes;for(let C=0,N=_.length;C<N;C++)_[C]=0}function g(_){p(_,0)}function p(_,C){const N=r.newAttributes,O=r.enabledAttributes,I=r.attributeDivisors;N[_]=1,O[_]===0&&(i.enableVertexAttribArray(_),O[_]=1),I[_]!==C&&(i.vertexAttribDivisor(_,C),I[_]=C)}function y(){const _=r.newAttributes,C=r.enabledAttributes;for(let N=0,O=C.length;N<O;N++)C[N]!==_[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function M(_,C,N,O,I,z,F){F===!0?i.vertexAttribIPointer(_,C,N,I,z):i.vertexAttribPointer(_,C,N,O,I,z)}function x(_,C,N,O){v();const I=O.attributes,z=N.getAttributes(),F=C.defaultAttributeValues;for(const W in z){const B=z[W];if(B.location>=0){let et=I[W];if(et===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(et=_.instanceColor)),et!==void 0){const rt=et.normalized,ft=et.itemSize,V=t.get(et);if(V===void 0)continue;const mt=V.buffer,$=V.type,K=V.bytesPerElement,ct=$===i.INT||$===i.UNSIGNED_INT||et.gpuType===Kl;if(et.isInterleavedBufferAttribute){const Z=et.data,ut=Z.stride,vt=et.offset;if(Z.isInstancedInterleavedBuffer){for(let bt=0;bt<B.locationSize;bt++)p(B.location+bt,Z.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let bt=0;bt<B.locationSize;bt++)g(B.location+bt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let bt=0;bt<B.locationSize;bt++)M(B.location+bt,ft/B.locationSize,$,rt,ut*K,(vt+ft/B.locationSize*bt)*K,ct)}else{if(et.isInstancedBufferAttribute){for(let Z=0;Z<B.locationSize;Z++)p(B.location+Z,et.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Z=0;Z<B.locationSize;Z++)g(B.location+Z);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let Z=0;Z<B.locationSize;Z++)M(B.location+Z,ft/B.locationSize,$,rt,ft*K,ft/B.locationSize*Z*K,ct)}}else if(F!==void 0){const rt=F[W];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(B.location,rt);break;case 3:i.vertexAttrib3fv(B.location,rt);break;case 4:i.vertexAttrib4fv(B.location,rt);break;default:i.vertexAttrib1fv(B.location,rt)}}}}y()}function R(){L();for(const _ in n){const C=n[_];for(const N in C){const O=C[N];for(const I in O)h(O[I].object),delete O[I];delete C[N]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const N in C){const O=C[N];for(const I in O)h(O[I].object),delete O[I];delete C[N]}delete n[_.id]}function E(_){for(const C in n){const N=n[C];if(N[_.id]===void 0)continue;const O=N[_.id];for(const I in O)h(O[I].object),delete O[I];delete N[_.id]}}function L(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Mm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*u[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Sm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Oe&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const L=E===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==jn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ln&&!L)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function wm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ci,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,M=y*4;let x=p.clippingState||null;l.value=x,x=h(m,u,M,d);for(let R=0;R!==M;++R)x[R]=e[R];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,x=d;M!==v;++M,x+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function bm(i){let t=new WeakMap;function e(a,o){return o===Qo?a.mapping=Us:o===tl&&(a.mapping=Ns),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Qo||o===tl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Wu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class rc extends Gu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ms=4,th=[.125,.215,.35,.446,.526,.582],Li=20,xo=new rc,eh=new Nt;let _o=null,yo=0,Mo=0,So=!1;const Ri=(1+Math.sqrt(5))/2,us=1/Ri,nh=[new D(-Ri,us,0),new D(Ri,us,0),new D(-us,0,Ri),new D(us,0,Ri),new D(0,Ri,-us),new D(0,Ri,us),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Rl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){_o=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_o,yo,Mo),this._renderer.xr.enabled=So,t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_o=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:vn,format:Oe,colorSpace:$s,depthBuffer:!1},s=ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tm(r)),this._blurMaterial=Em(r,t,e)}return s}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,xo)}_sceneToCubeUV(t,e,n,s){const o=new He(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(eh),h.toneMapping=fi,h.autoClear=!1;const d=new mi({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new Jt(new $i,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(eh),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;Yr(s,y*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Us||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,xo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nh[(s-r-1)%nh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Jt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Li-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Li;g>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Li}`);const p=[];let y=0;for(let E=0;E<Li;++E){const L=E/v,w=Math.exp(-L*L/2);p.push(w),E===0?y+=w:E<g&&(y+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-n;const x=this._sizeLods[s],R=3*x*(s>M-Ms?s-M+Ms:0),T=4*(this._cubeSize-x);Yr(e,R,T,3*x,2*x),l.setRenderTarget(e),l.render(f,xo)}}function Tm(i){const t=[],e=[],n=[];let s=i;const r=i-Ms+1+th.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ms?l=th[a-i+Ms-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*d),M=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let T=0;T<d;T++){const E=T%3*2/3-1,L=T>2?0:-1,w=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];y.set(w,v*m*T),M.set(u,g*m*T);const _=[T,T,T,T,T,T];x.set(_,p*m*T)}const R=new ue;R.setAttribute("position",new pe(y,v)),R.setAttribute("uv",new pe(M,g)),R.setAttribute("faceIndex",new pe(x,p)),t.push(R),s>Ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ih(i,t,e){const n=new hn(i,t,e);return n.texture.mapping=Oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Em(i,t,e){const n=new Float32Array(Li),s=new D(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ac(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function sh(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function rh(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ac(){return`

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
	`}function Am(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Qo||l===tl,h=l===Us||l===Ns;if(c||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Rl(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Rl(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Cm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Rm(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const m in u)t.update(u[m],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const m in d){const v=d[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(f){const u=[],d=f.index,m=f.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let M=0,x=y.length;M<x;M+=3){const R=y[M+0],T=y[M+1],E=y[M+2];u.push(R,T,T,E,E,R)}}else if(m!==void 0){const y=m.array;v=m.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const R=M+0,T=M+1,E=M+2;u.push(R,T,T,E,E,R)}}else return;const g=new(Iu(u)?Bu:zu)(u,1);g.version=v;const p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Pm(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function f(u,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Lm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dm(i,t,e){const n=new WeakMap,s=new be;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let _=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var d=_;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let R=o.attributes.position.count*x,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const E=new Float32Array(R*T*4*f),L=new Nu(E,R,T,f);L.type=Ln,L.needsUpdate=!0;const w=x*4;for(let C=0;C<f;C++){const N=p[C],O=y[C],I=M[C],z=R*T*4*C;for(let F=0;F<N.count;F++){const W=F*w;m===!0&&(s.fromBufferAttribute(N,F),E[z+W+0]=s.x,E[z+W+1]=s.y,E[z+W+2]=s.z,E[z+W+3]=0),v===!0&&(s.fromBufferAttribute(O,F),E[z+W+4]=s.x,E[z+W+5]=s.y,E[z+W+6]=s.z,E[z+W+7]=0),g===!0&&(s.fromBufferAttribute(I,F),E[z+W+8]=s.x,E[z+W+9]=s.y,E[z+W+10]=s.z,E[z+W+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:L,size:new ot(R,T)},n.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Im(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class $u extends $e{constructor(t,e,n,s,r,a,o,l,c,h=As){if(h!==As&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===As&&(n=Bi),n===void 0&&h===zs&&(n=Os),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const qu=new $e,ah=new $u(1,1),Yu=new Nu,Zu=new Sf,Ku=new Vu,oh=[],lh=[],ch=new Float32Array(16),hh=new Float32Array(9),uh=new Float32Array(4);function Ys(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=oh[s];if(r===void 0&&(r=new Float32Array(s),oh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ba(i,t){let e=lh[t];e===void 0&&(e=new Int32Array(t),lh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Um(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;uh.set(n),i.uniformMatrix2fv(this.addr,!1,uh),Pe(e,n)}}function Bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;hh.set(n),i.uniformMatrix3fv(this.addr,!1,hh),Pe(e,n)}}function km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;ch.set(n),i.uniformMatrix4fv(this.addr,!1,ch),Pe(e,n)}}function Gm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function Xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Zm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ah.compareFunction=Du,r=ah):r=qu,e.setTexture2D(t||r,s)}function Km(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zu,s)}function jm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ku,s)}function Jm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yu,s)}function Qm(i){switch(i){case 5126:return Um;case 35664:return Nm;case 35665:return Fm;case 35666:return Om;case 35674:return zm;case 35675:return Bm;case 35676:return km;case 5124:case 35670:return Gm;case 35667:case 35671:return Hm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return $m;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Jm}}function tg(i,t){i.uniform1fv(this.addr,t)}function eg(i,t){const e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function ng(i,t){const e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function ig(i,t){const e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function sg(i,t){const e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rg(i,t){const e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ag(i,t){const e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function og(i,t){i.uniform1iv(this.addr,t)}function lg(i,t){i.uniform2iv(this.addr,t)}function cg(i,t){i.uniform3iv(this.addr,t)}function hg(i,t){i.uniform4iv(this.addr,t)}function ug(i,t){i.uniform1uiv(this.addr,t)}function dg(i,t){i.uniform2uiv(this.addr,t)}function fg(i,t){i.uniform3uiv(this.addr,t)}function pg(i,t){i.uniform4uiv(this.addr,t)}function mg(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||qu,r[a])}function gg(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zu,r[a])}function vg(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ku,r[a])}function xg(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function _g(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}class yg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qm(e.type)}}class Mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}}class Sg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const wo=/(\w+)(\])?(\[|\.)?/g;function dh(i,t){i.seq.push(t),i.map[t.id]=t}function wg(i,t,e){const n=i.name,s=n.length;for(wo.lastIndex=0;;){const r=wo.exec(n),a=wo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dh(e,c===void 0?new yg(o,i,t):new Mg(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Sg(o),dh(e,f)),e=f}}}class Ta{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);wg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function fh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const bg=37297;let Tg=0;function Eg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ph=new Zt;function Ag(i){se._getMatrix(ph,se.workingColorSpace,i);const t=`mat3( ${ph.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case za:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Eg(i.getShaderSource(t),a)}else return s}function Cg(i,t){const e=Ag(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rg(i,t){let e;switch(t){case mu:e="Linear";break;case gu:e="Reinhard";break;case vu:e="Cineon";break;case Zl:e="ACESFilmic";break;case xu:e="AgX";break;case _u:e="Neutral";break;case ef:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zr=new D;function Pg(){se.getLuminanceCoefficients(Zr);const i=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function Dg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ig(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function pr(i){return i!==""}function gh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(i){return i.replace(Ug,Fg)}const Ng=new Map;function Fg(i,t){let e=jt[t];if(e===void 0){const n=Ng.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pl(e)}const Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(i){return i.replace(Og,zg)}function zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _h(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Bg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ud?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function kg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Us:case Ns:t="ENVMAP_TYPE_CUBE";break;case Oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ns:t="ENVMAP_MODE_REFRACTION";break}return t}function Hg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pu:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case tf:t="ENVMAP_BLENDING_ADD";break}return t}function Vg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Wg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Bg(e),c=kg(e),h=Gg(e),f=Hg(e),u=Vg(e),d=Lg(e),m=Dg(r),v=s.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(pr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(pr).join(`
`),p.length>0&&(p+=`
`)):(g=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),p=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?jt.tonemapping_pars_fragment:"",e.toneMapping!==fi?Rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Cg("linearToOutputTexel",e.outputColorSpace),Pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),a=Pl(a),a=gh(a,e),a=vh(a,e),o=Pl(o),o=gh(o,e),o=vh(o,e),a=xh(a),o=xh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+g+a,x=y+p+o,R=fh(s,s.VERTEX_SHADER,M),T=fh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,R),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(C){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(R).trim(),I=s.getShaderInfoLog(T).trim();let z=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,T);else{const W=mh(s,R,"vertex"),B=mh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+W+`
`+B)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||I==="")&&(F=!1);F&&(C.diagnostics={runnable:z,programLog:N,vertexShader:{log:O,prefix:g},fragmentShader:{log:I,prefix:p}})}s.deleteShader(R),s.deleteShader(T),L=new Ta(s,v),w=Ig(s,v)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,bg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}let Xg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new qg(t),e.set(t,n)),n}}class qg{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}}function Yg(i,t,e,n,s,r,a){const o=new Fu,l=new $g,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,_,C,N,O){const I=N.fog,z=O.geometry,F=w.isMeshStandardMaterial?N.environment:null,W=(w.isMeshStandardMaterial?e:t).get(w.envMap||F),B=W&&W.mapping===Oa?W.image.height:null,et=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const rt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ft=rt!==void 0?rt.length:0;let V=0;z.morphAttributes.position!==void 0&&(V=1),z.morphAttributes.normal!==void 0&&(V=2),z.morphAttributes.color!==void 0&&(V=3);let mt,$,K,ct;if(et){const oe=An[et];mt=oe.vertexShader,$=oe.fragmentShader}else mt=w.vertexShader,$=w.fragmentShader,l.update(w),K=l.getVertexShaderID(w),ct=l.getFragmentShaderID(w);const Z=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),vt=O.isInstancedMesh===!0,bt=O.isBatchedMesh===!0,At=!!w.map,tt=!!w.matcap,ht=!!W,U=!!w.aoMap,yt=!!w.lightMap,nt=!!w.bumpMap,xt=!!w.normalMap,lt=!!w.displacementMap,It=!!w.emissiveMap,Tt=!!w.metalnessMap,P=!!w.roughnessMap,b=w.anisotropy>0,X=w.clearcoat>0,J=w.dispersion>0,at=w.iridescence>0,Q=w.sheen>0,Dt=w.transmission>0,_t=b&&!!w.anisotropyMap,Ct=X&&!!w.clearcoatMap,Kt=X&&!!w.clearcoatNormalMap,dt=X&&!!w.clearcoatRoughnessMap,Pt=at&&!!w.iridescenceMap,Gt=at&&!!w.iridescenceThicknessMap,Ht=Q&&!!w.sheenColorMap,Rt=Q&&!!w.sheenRoughnessMap,te=!!w.specularMap,Vt=!!w.specularColorMap,re=!!w.specularIntensityMap,k=Dt&&!!w.transmissionMap,St=Dt&&!!w.thicknessMap,j=!!w.gradientMap,it=!!w.alphaMap,wt=w.alphaTest>0,st=!!w.alphaHash,Ft=!!w.extensions;let le=fi;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(le=i.toneMapping);const Le={shaderID:et,shaderType:w.type,shaderName:w.name,vertexShader:mt,fragmentShader:$,defines:w.defines,customVertexShaderID:K,customFragmentShaderID:ct,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:bt,batchingColor:bt&&O._colorsTexture!==null,instancing:vt,instancingColor:vt&&O.instanceColor!==null,instancingMorph:vt&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:$s,alphaToCoverage:!!w.alphaToCoverage,map:At,matcap:tt,envMap:ht,envMapMode:ht&&W.mapping,envMapCubeUVHeight:B,aoMap:U,lightMap:yt,bumpMap:nt,normalMap:xt,displacementMap:u&&lt,emissiveMap:It,normalMapObjectSpace:xt&&w.normalMapType===Lu,normalMapTangentSpace:xt&&w.normalMapType===Pu,metalnessMap:Tt,roughnessMap:P,anisotropy:b,anisotropyMap:_t,clearcoat:X,clearcoatMap:Ct,clearcoatNormalMap:Kt,clearcoatRoughnessMap:dt,dispersion:J,iridescence:at,iridescenceMap:Pt,iridescenceThicknessMap:Gt,sheen:Q,sheenColorMap:Ht,sheenRoughnessMap:Rt,specularMap:te,specularColorMap:Vt,specularIntensityMap:re,transmission:Dt,transmissionMap:k,thicknessMap:St,gradientMap:j,opaque:w.transparent===!1&&w.blending===Es&&w.alphaToCoverage===!1,alphaMap:it,alphaTest:wt,alphaHash:st,combine:w.combine,mapUv:At&&v(w.map.channel),aoMapUv:U&&v(w.aoMap.channel),lightMapUv:yt&&v(w.lightMap.channel),bumpMapUv:nt&&v(w.bumpMap.channel),normalMapUv:xt&&v(w.normalMap.channel),displacementMapUv:lt&&v(w.displacementMap.channel),emissiveMapUv:It&&v(w.emissiveMap.channel),metalnessMapUv:Tt&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:_t&&v(w.anisotropyMap.channel),clearcoatMapUv:Ct&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(w.sheenRoughnessMap.channel),specularMapUv:te&&v(w.specularMap.channel),specularColorMapUv:Vt&&v(w.specularColorMap.channel),specularIntensityMapUv:re&&v(w.specularIntensityMap.channel),transmissionMapUv:k&&v(w.transmissionMap.channel),thicknessMapUv:St&&v(w.thicknessMap.channel),alphaMapUv:it&&v(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(At||it),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ut,skinning:O.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:V,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:At&&w.map.isVideoTexture===!0&&se.getTransfer(w.map.colorSpace)===de,decodeVideoTextureEmissive:It&&w.emissiveMap.isVideoTexture===!0&&se.getTransfer(w.emissiveMap.colorSpace)===de,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ae,flipSided:w.side===Xe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ft&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&w.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function p(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)_.push(C),_.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(_,w),M(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function y(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function M(w,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const _=m[w.type];let C;if(_){const N=An[_];C=wr.clone(N.uniforms)}else C=w.uniforms;return C}function R(w,_){let C;for(let N=0,O=h.length;N<O;N++){const I=h[N];if(I.cacheKey===_){C=I,++C.usedTimes;break}}return C===void 0&&(C=new Wg(i,_,w,r),h.push(C)),C}function T(w){if(--w.usedTimes===0){const _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function E(w){l.remove(w)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:L}}function Zg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,m,v,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),t++,p}function o(f,u,d,m,v,g){const p=a(f,u,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,m,v,g){const p=a(f,u,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||Kg),n.length>1&&n.sort(u||yh),s.length>1&&s.sort(u||yh)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function jg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Mh,i.set(n,[a])):s>=r.length?(a=new Mh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Nt};break;case"SpotLight":e={position:new D,direction:new D,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Qg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){const t=new Jg,e=Qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new Qt,a=new Qt;function o(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,y=0,M=0,x=0,R=0,T=0,E=0;c.sort(ev);for(let w=0,_=c.length;w<_;w++){const C=c[w],N=C.color,O=C.intensity,I=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*O,f+=N.g*O,u+=N.b*O;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],O);E++}else if(C.isDirectionalLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,B=e.get(C);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=F,d++}else if(C.isSpotLight){const F=t.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(N).multiplyScalar(O),F.distance=I,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[v]=F;const W=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,W.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=W.matrix,C.castShadow){const B=e.get(C);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=z,x++}v++}else if(C.isRectAreaLight){const F=t.get(C);F.color.copy(N).multiplyScalar(O),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=F,g++}else if(C.isPointLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){const W=C.shadow,B=e.get(C);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=F,m++}else if(C.isHemisphereLight){const F=t.get(C);F.skyColor.copy(C.color).multiplyScalar(O),F.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[p]=F,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==d||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==R||L.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,L.directionalLength=d,L.pointLength=m,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=R,L.numLightProbes=E,n.version=tv++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const M=c[p];if(M.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(M.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Sh(i){const t=new nv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function iv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Sh(i),t.set(s,[o])):r>=a.length?(o=new Sh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class sv extends gi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rv extends gi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`;function lv(i,t,e){let n=new sc;const s=new ot,r=new ot,a=new be,o=new sv({depthPacking:rf}),l=new rv,c={},h=e.maxTextureSize,f={[pi]:Xe,[Xe]:pi,[Ae]:Ae},u=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:av,fragmentShader:ov}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new ue;m.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Jt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let p=this.type;this.render=function(T,E,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Xn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=p!==Hn&&this.type===Hn,I=p===Hn&&this.type!==Hn;for(let z=0,F=T.length;z<F;z++){const W=T[z],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const et=B.getFrameExtents();if(s.multiply(et),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,B.mapSize.y=r.y)),B.map===null||O===!0||I===!0){const ft=this.type!==Hn?{minFilter:cn,magFilter:cn}:{};B.map!==null&&B.map.dispose(),B.map=new hn(s.x,s.y,ft),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const rt=B.getViewportCount();for(let ft=0;ft<rt;ft++){const V=B.getViewport(ft);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),N.viewport(a),B.updateMatrices(W,ft),n=B.getFrustum(),x(E,L,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===Hn&&y(B,L),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,_,C)};function y(T,E){const L=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,L,u,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,L,d,v,null)}function M(T,E,L,w){let _=null;const C=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)_=C;else if(_=L.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=_.uuid,O=E.uuid;let I=c[N];I===void 0&&(I={},c[N]=I);let z=I[O];z===void 0&&(z=_.clone(),I[O]=z,E.addEventListener("dispose",R)),_=z}if(_.visible=E.visible,_.wireframe=E.wireframe,w===Hn?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:f[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=i.properties.get(_);N.light=L}return _}function x(T,E,L,w,_){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Hn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const O=t.update(T),I=T.material;if(Array.isArray(I)){const z=O.groups;for(let F=0,W=z.length;F<W;F++){const B=z[F],et=I[B.materialIndex];if(et&&et.visible){const rt=M(T,et,w,_);T.onBeforeShadow(i,T,E,L,O,rt,B),i.renderBufferDirect(L,null,O,rt,T,B),T.onAfterShadow(i,T,E,L,O,rt,B)}}}else if(I.visible){const z=M(T,I,w,_);T.onBeforeShadow(i,T,E,L,O,z,null),i.renderBufferDirect(L,null,O,z,T,null),T.onAfterShadow(i,T,E,L,O,z,null)}}const N=T.children;for(let O=0,I=N.length;O<I;O++)x(N[O],E,L,w,_)}function R(T){T.target.removeEventListener("dispose",R);for(const L in c){const w=c[L],_=T.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const cv={[$o]:qo,[Yo]:jo,[Zo]:Jo,[Is]:Ko,[qo]:$o,[jo]:Yo,[Jo]:Zo,[Ko]:Is};function hv(i,t){function e(){let k=!1;const St=new be;let j=null;const it=new be(0,0,0,0);return{setMask:function(wt){j!==wt&&!k&&(i.colorMask(wt,wt,wt,wt),j=wt)},setLocked:function(wt){k=wt},setClear:function(wt,st,Ft,le,Le){Le===!0&&(wt*=le,st*=le,Ft*=le),St.set(wt,st,Ft,le),it.equals(St)===!1&&(i.clearColor(wt,st,Ft,le),it.copy(St))},reset:function(){k=!1,j=null,it.set(-1,0,0,0)}}}function n(){let k=!1,St=!1,j=null,it=null,wt=null;return{setReversed:function(st){if(St!==st){const Ft=t.get("EXT_clip_control");St?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const le=wt;wt=null,this.setClear(le)}St=st},getReversed:function(){return St},setTest:function(st){st?Z(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(st){j!==st&&!k&&(i.depthMask(st),j=st)},setFunc:function(st){if(St&&(st=cv[st]),it!==st){switch(st){case $o:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=st}},setLocked:function(st){k=st},setClear:function(st){wt!==st&&(St&&(st=1-st),i.clearDepth(st),wt=st)},reset:function(){k=!1,j=null,it=null,wt=null,St=!1}}}function s(){let k=!1,St=null,j=null,it=null,wt=null,st=null,Ft=null,le=null,Le=null;return{setTest:function(oe){k||(oe?Z(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(oe){St!==oe&&!k&&(i.stencilMask(oe),St=oe)},setFunc:function(oe,tn,Ne){(j!==oe||it!==tn||wt!==Ne)&&(i.stencilFunc(oe,tn,Ne),j=oe,it=tn,wt=Ne)},setOp:function(oe,tn,Ne){(st!==oe||Ft!==tn||le!==Ne)&&(i.stencilOp(oe,tn,Ne),st=oe,Ft=tn,le=Ne)},setLocked:function(oe){k=oe},setClear:function(oe){Le!==oe&&(i.clearStencil(oe),Le=oe)},reset:function(){k=!1,St=null,j=null,it=null,wt=null,st=null,Ft=null,le=null,Le=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,M=null,x=null,R=null,T=null,E=new Nt(0,0,0),L=0,w=!1,_=null,C=null,N=null,O=null,I=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,W=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=W>=2);let et=null,rt={};const ft=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),mt=new be().fromArray(ft),$=new be().fromArray(V);function K(k,St,j,it){const wt=new Uint8Array(4),st=i.createTexture();i.bindTexture(k,st),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<j;Ft++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(St+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return st}const ct={};ct[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Is),nt(!1),xt(Rc),Z(i.CULL_FACE),U(Xn);function Z(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ut(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function vt(k,St){return f[k]!==St?(i.bindFramebuffer(k,St),f[k]=St,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=St),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=St),!0):!1}function bt(k,St){let j=d,it=!1;if(k){j=u.get(St),j===void 0&&(j=[],u.set(St,j));const wt=k.textures;if(j.length!==wt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Ft=wt.length;st<Ft;st++)j[st]=i.COLOR_ATTACHMENT0+st;j.length=wt.length,it=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,it=!0);it&&i.drawBuffers(j)}function At(k){return m!==k?(i.useProgram(k),m=k,!0):!1}const tt={[Pi]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};tt[zd]=i.MIN,tt[Bd]=i.MAX;const ht={[kd]:i.ZERO,[Gd]:i.ONE,[Hd]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Vd]:i.ONE_MINUS_SRC_COLOR,[Xo]:i.ONE_MINUS_SRC_ALPHA,[qd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Zd]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[jd]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function U(k,St,j,it,wt,st,Ft,le,Le,oe){if(k===Xn){v===!0&&(ut(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),k!==Nd){if(k!==g||oe!==w){if((p!==Pi||x!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,x=Pi),oe)switch(k){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,M=null,R=null,T=null,E.set(0,0,0),L=0,g=k,w=oe}return}wt=wt||St,st=st||j,Ft=Ft||it,(St!==p||wt!==x)&&(i.blendEquationSeparate(tt[St],tt[wt]),p=St,x=wt),(j!==y||it!==M||st!==R||Ft!==T)&&(i.blendFuncSeparate(ht[j],ht[it],ht[st],ht[Ft]),y=j,M=it,R=st,T=Ft),(le.equals(E)===!1||Le!==L)&&(i.blendColor(le.r,le.g,le.b,Le),E.copy(le),L=Le),g=k,w=!1}function yt(k,St){k.side===Ae?ut(i.CULL_FACE):Z(i.CULL_FACE);let j=k.side===Xe;St&&(j=!j),nt(j),k.blending===Es&&k.transparent===!1?U(Xn):U(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const it=k.stencilWrite;o.setTest(it),it&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),It(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(k){_!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),_=k)}function xt(k){k!==Dd?(Z(i.CULL_FACE),k!==C&&(k===Rc?i.cullFace(i.BACK):k===Id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),C=k}function lt(k){k!==N&&(F&&i.lineWidth(k),N=k)}function It(k,St,j){k?(Z(i.POLYGON_OFFSET_FILL),(O!==St||I!==j)&&(i.polygonOffset(St,j),O=St,I=j)):ut(i.POLYGON_OFFSET_FILL)}function Tt(k){k?Z(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function P(k){k===void 0&&(k=i.TEXTURE0+z-1),et!==k&&(i.activeTexture(k),et=k)}function b(k,St,j){j===void 0&&(et===null?j=i.TEXTURE0+z-1:j=et);let it=rt[j];it===void 0&&(it={type:void 0,texture:void 0},rt[j]=it),(it.type!==k||it.texture!==St)&&(et!==j&&(i.activeTexture(j),et=j),i.bindTexture(k,St||ct[k]),it.type=k,it.texture=St)}function X(){const k=rt[et];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(k){mt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),mt.copy(k))}function Rt(k){$.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),$.copy(k))}function te(k,St){let j=c.get(St);j===void 0&&(j=new WeakMap,c.set(St,j));let it=j.get(k);it===void 0&&(it=i.getUniformBlockIndex(St,k.name),j.set(k,it))}function Vt(k,St){const it=c.get(St).get(k);l.get(St)!==it&&(i.uniformBlockBinding(St,it,k.__bindingPointIndex),l.set(St,it))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,rt={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,M=null,x=null,R=null,T=null,E=new Nt(0,0,0),L=0,w=!1,_=null,C=null,N=null,O=null,I=null,mt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:ut,bindFramebuffer:vt,drawBuffers:bt,useProgram:At,setBlending:U,setMaterial:yt,setFlipSided:nt,setCullFace:xt,setLineWidth:lt,setPolygonOffset:It,setScissorTest:Tt,activeTexture:P,bindTexture:b,unbindTexture:X,compressedTexImage2D:J,compressedTexImage3D:at,texImage2D:Pt,texImage3D:Gt,updateUBOMapping:te,uniformBlockBinding:Vt,texStorage2D:Kt,texStorage3D:dt,texSubImage2D:Q,texSubImage3D:Dt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Ct,scissor:Ht,viewport:Rt,reset:re}}function wh(i,t,e,n){const s=uv(n);switch(e){case bu:return i*t;case Eu:return i*t;case Au:return i*t*2;case Ql:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case Cu:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case Tu:return i*t*3/s.components*s.byteLength;case Oe:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(t,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(t,8)/2;case al:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ba:case wl:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ru:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uv(i){switch(i){case jn:case Mu:return{byteLength:1,components:1};case Sr:case Su:case vn:return{byteLength:2,components:1};case jl:case Jl:return{byteLength:2,components:4};case Bi:case Kl:case Ln:return{byteLength:4,components:1};case wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return d?new OffscreenCanvas(P,b):Da("canvas")}function v(P,b,X){let J=1;const at=Tt(P);if((at.width>X||at.height>X)&&(J=X/Math.max(at.width,at.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(J*at.width),Dt=Math.floor(J*at.height);f===void 0&&(f=m(Q,Dt));const _t=b?m(Q,Dt):f;return _t.width=Q,_t.height=Dt,_t.getContext("2d").drawImage(P,0,0,Q,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Q+"x"+Dt+")."),_t}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,b,X,J,at=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=b;if(b===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),b===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),b===i.RGBA){const Dt=at?za:se.getTransfer(J);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=Dt===de?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(P,b){let X;return P?b===null||b===Bi||b===Os?X=i.DEPTH24_STENCIL8:b===Ln?X=i.DEPTH32F_STENCIL8:b===Sr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Bi||b===Os?X=i.DEPTH_COMPONENT24:b===Ln?X=i.DEPTH_COMPONENT32F:b===Sr&&(X=i.DEPTH_COMPONENT16),X}function R(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==We?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function T(P){const b=P.target;b.removeEventListener("dispose",T),L(b),b.isVideoTexture&&h.delete(b)}function E(P){const b=P.target;b.removeEventListener("dispose",E),_(b)}function L(P){const b=n.get(P);if(b.__webglInit===void 0)return;const X=P.source,J=u.get(X);if(J){const at=J[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(P),Object.keys(J).length===0&&u.delete(X)}n.remove(P)}function w(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const X=P.source,J=u.get(X);delete J[b.__cacheKey],a.memory.textures--}function _(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let at=0;at<b.__webglFramebuffer[J].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[J][at]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const X=P.textures;for(let J=0,at=X.length;J<at;J++){const Q=n.get(X[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(X[J])}n.remove(P)}let C=0;function N(){C=0}function O(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function I(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function z(P,b){const X=n.get(P);if(P.isVideoTexture&&lt(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,P,b);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function F(P,b){const X=n.get(P);if(P.version>0&&X.__version!==P.version){$(X,P,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function W(P,b){const X=n.get(P);if(P.version>0&&X.__version!==P.version){$(X,P,b);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function B(P,b){const X=n.get(P);if(P.version>0&&X.__version!==P.version){K(X,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}const et={[Fs]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[el]:i.MIRRORED_REPEAT},rt={[cn]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},ft={[af]:i.NEVER,[df]:i.ALWAYS,[of]:i.LESS,[Du]:i.LEQUAL,[lf]:i.EQUAL,[uf]:i.GEQUAL,[cf]:i.GREATER,[hf]:i.NOTEQUAL};function V(P,b){if(b.type===Ln&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===We||b.magFilter===Ya||b.magFilter===Rr||b.magFilter===Pn||b.minFilter===We||b.minFilter===Ya||b.minFilter===Rr||b.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,et[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,et[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,et[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,rt[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,rt[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==Rr&&b.minFilter!==Pn||b.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function mt(P,b){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",T));const J=b.source;let at=u.get(J);at===void 0&&(at={},u.set(J,at));const Q=I(b);if(Q!==P.__cacheKey){at[Q]===void 0&&(at[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),at[Q].usedTimes++;const Dt=at[P.__cacheKey];Dt!==void 0&&(at[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(b)),P.__cacheKey=Q,P.__webglTexture=at[Q].texture}return X}function $(P,b,X){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);const at=mt(P,b),Q=b.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+X);const Dt=n.get(Q);if(Q.version!==Dt.__version||at===!0){e.activeTexture(i.TEXTURE0+X);const _t=se.getPrimaries(se.workingColorSpace),Ct=b.colorSpace===hi?null:se.getPrimaries(b.colorSpace),Kt=b.colorSpace===hi||_t===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let dt=v(b.image,!1,s.maxTextureSize);dt=It(b,dt);const Pt=r.convert(b.format,b.colorSpace),Gt=r.convert(b.type);let Ht=M(b.internalFormat,Pt,Gt,b.colorSpace,b.isVideoTexture);V(J,b);let Rt;const te=b.mipmaps,Vt=b.isVideoTexture!==!0,re=Dt.__version===void 0||at===!0,k=Q.dataReady,St=R(b,dt);if(b.isDepthTexture)Ht=x(b.format===zs,b.type),re&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Ht,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Ht,dt.width,dt.height,0,Pt,Gt,null));else if(b.isDataTexture)if(te.length>0){Vt&&re&&e.texStorage2D(i.TEXTURE_2D,St,Ht,te[0].width,te[0].height);for(let j=0,it=te.length;j<it;j++)Rt=te[j],Vt?k&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Rt.width,Rt.height,Pt,Gt,Rt.data):e.texImage2D(i.TEXTURE_2D,j,Ht,Rt.width,Rt.height,0,Pt,Gt,Rt.data);b.generateMipmaps=!1}else Vt?(re&&e.texStorage2D(i.TEXTURE_2D,St,Ht,dt.width,dt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Pt,Gt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,dt.width,dt.height,0,Pt,Gt,dt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Vt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Ht,te[0].width,te[0].height,dt.depth);for(let j=0,it=te.length;j<it;j++)if(Rt=te[j],b.format!==Oe)if(Pt!==null)if(Vt){if(k)if(b.layerUpdates.size>0){const wt=wh(Rt.width,Rt.height,b.format,b.type);for(const st of b.layerUpdates){const Ft=Rt.data.subarray(st*wt/Rt.data.BYTES_PER_ELEMENT,(st+1)*wt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,st,Rt.width,Rt.height,1,Pt,Ft)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Rt.width,Rt.height,dt.depth,Pt,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ht,Rt.width,Rt.height,dt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Rt.width,Rt.height,dt.depth,Pt,Gt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Ht,Rt.width,Rt.height,dt.depth,0,Pt,Gt,Rt.data)}else{Vt&&re&&e.texStorage2D(i.TEXTURE_2D,St,Ht,te[0].width,te[0].height);for(let j=0,it=te.length;j<it;j++)Rt=te[j],b.format!==Oe?Pt!==null?Vt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Rt.width,Rt.height,Pt,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Ht,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?k&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Rt.width,Rt.height,Pt,Gt,Rt.data):e.texImage2D(i.TEXTURE_2D,j,Ht,Rt.width,Rt.height,0,Pt,Gt,Rt.data)}else if(b.isDataArrayTexture)if(Vt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Ht,dt.width,dt.height,dt.depth),k)if(b.layerUpdates.size>0){const j=wh(dt.width,dt.height,b.format,b.type);for(const it of b.layerUpdates){const wt=dt.data.subarray(it*j/dt.data.BYTES_PER_ELEMENT,(it+1)*j/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,dt.width,dt.height,1,Pt,Gt,wt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Gt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,dt.width,dt.height,dt.depth,0,Pt,Gt,dt.data);else if(b.isData3DTexture)Vt?(re&&e.texStorage3D(i.TEXTURE_3D,St,Ht,dt.width,dt.height,dt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Gt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,dt.width,dt.height,dt.depth,0,Pt,Gt,dt.data);else if(b.isFramebufferTexture){if(re)if(Vt)e.texStorage2D(i.TEXTURE_2D,St,Ht,dt.width,dt.height);else{let j=dt.width,it=dt.height;for(let wt=0;wt<St;wt++)e.texImage2D(i.TEXTURE_2D,wt,Ht,j,it,0,Pt,Gt,null),j>>=1,it>>=1}}else if(te.length>0){if(Vt&&re){const j=Tt(te[0]);e.texStorage2D(i.TEXTURE_2D,St,Ht,j.width,j.height)}for(let j=0,it=te.length;j<it;j++)Rt=te[j],Vt?k&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Pt,Gt,Rt):e.texImage2D(i.TEXTURE_2D,j,Ht,Pt,Gt,Rt);b.generateMipmaps=!1}else if(Vt){if(re){const j=Tt(dt);e.texStorage2D(i.TEXTURE_2D,St,Ht,j.width,j.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Gt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Pt,Gt,dt);g(b)&&p(J),Dt.__version=Q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function K(P,b,X){if(b.image.length!==6)return;const J=mt(P,b),at=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);const Q=n.get(at);if(at.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+X);const Dt=se.getPrimaries(se.workingColorSpace),_t=b.colorSpace===hi?null:se.getPrimaries(b.colorSpace),Ct=b.colorSpace===hi||Dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Kt=b.isCompressedTexture||b.image[0].isCompressedTexture,dt=b.image[0]&&b.image[0].isDataTexture,Pt=[];for(let it=0;it<6;it++)!Kt&&!dt?Pt[it]=v(b.image[it],!0,s.maxCubemapSize):Pt[it]=dt?b.image[it].image:b.image[it],Pt[it]=It(b,Pt[it]);const Gt=Pt[0],Ht=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),te=M(b.internalFormat,Ht,Rt,b.colorSpace),Vt=b.isVideoTexture!==!0,re=Q.__version===void 0||J===!0,k=at.dataReady;let St=R(b,Gt);V(i.TEXTURE_CUBE_MAP,b);let j;if(Kt){Vt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,te,Gt.width,Gt.height);for(let it=0;it<6;it++){j=Pt[it].mipmaps;for(let wt=0;wt<j.length;wt++){const st=j[wt];b.format!==Oe?Ht!==null?Vt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,0,0,st.width,st.height,Ht,st.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,te,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,0,0,st.width,st.height,Ht,Rt,st.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,te,st.width,st.height,0,Ht,Rt,st.data)}}}else{if(j=b.mipmaps,Vt&&re){j.length>0&&St++;const it=Tt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,te,it.width,it.height)}for(let it=0;it<6;it++)if(dt){Vt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Pt[it].width,Pt[it].height,Ht,Rt,Pt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,te,Pt[it].width,Pt[it].height,0,Ht,Rt,Pt[it].data);for(let wt=0;wt<j.length;wt++){const Ft=j[wt].image[it].image;Vt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,0,0,Ft.width,Ft.height,Ht,Rt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,te,Ft.width,Ft.height,0,Ht,Rt,Ft.data)}}else{Vt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ht,Rt,Pt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,te,Ht,Rt,Pt[it]);for(let wt=0;wt<j.length;wt++){const st=j[wt];Vt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,0,0,Ht,Rt,st.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,te,Ht,Rt,st.image[it])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),Q.__version=at.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ct(P,b,X,J,at,Q){const Dt=r.convert(X.format,X.colorSpace),_t=r.convert(X.type),Ct=M(X.internalFormat,Dt,_t,X.colorSpace),Kt=n.get(b),dt=n.get(X);if(dt.__renderTarget=b,!Kt.__hasExternalTextures){const Pt=Math.max(1,b.width>>Q),Gt=Math.max(1,b.height>>Q);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Q,Ct,Pt,Gt,b.depth,0,Dt,_t,null):e.texImage2D(at,Q,Ct,Pt,Gt,0,Dt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,at,dt.__webglTexture,0,nt(b)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,at,dt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(P,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const J=b.depthTexture,at=J&&J.isDepthTexture?J.type:null,Q=x(b.stencilBuffer,at),Dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=nt(b);xt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,Q,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,P)}else{const J=b.textures;for(let at=0;at<J.length;at++){const Q=J[at],Dt=r.convert(Q.format,Q.colorSpace),_t=r.convert(Q.type),Ct=M(Q.internalFormat,Dt,_t,Q.colorSpace),Kt=nt(b);X&&xt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Ct,b.width,b.height):xt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const at=J.__webglTexture,Q=nt(b);if(b.depthTexture.format===As)xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(b.depthTexture.format===zs)xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function vt(P){const b=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",at)};J.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=J}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ut(b.__webglFramebuffer,P)}else if(X){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),Z(b.__webglDepthbuffer[J],P,!1);else{const at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Z(b.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(P,b,X){const J=n.get(P);b!==void 0&&ct(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&vt(P)}function At(P){const b=P.texture,X=n.get(P),J=n.get(b);P.addEventListener("dispose",E);const at=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Dt=at.length>1;if(Dt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),Q){X.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[_t]=[];for(let Ct=0;Ct<b.mipmaps.length;Ct++)X.__webglFramebuffer[_t][Ct]=i.createFramebuffer()}else X.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let _t=0;_t<b.mipmaps.length;_t++)X.__webglFramebuffer[_t]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let _t=0,Ct=at.length;_t<Ct;_t++){const Kt=n.get(at[_t]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&xt(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _t=0;_t<at.length;_t++){const Ct=at[_t];X.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[_t]);const Kt=r.convert(Ct.format,Ct.colorSpace),dt=r.convert(Ct.type),Pt=M(Ct.internalFormat,Kt,dt,Ct.colorSpace,P.isXRRenderTarget===!0),Gt=nt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Pt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,X.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),V(i.TEXTURE_CUBE_MAP,b);for(let _t=0;_t<6;_t++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)ct(X.__webglFramebuffer[_t][Ct],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct);else ct(X.__webglFramebuffer[_t],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let _t=0,Ct=at.length;_t<Ct;_t++){const Kt=at[_t],dt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),V(i.TEXTURE_2D,Kt),ct(X.__webglFramebuffer,P,Kt,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),g(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_t=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,J.__webglTexture),V(_t,b),b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)ct(X.__webglFramebuffer[Ct],P,b,i.COLOR_ATTACHMENT0,_t,Ct);else ct(X.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,_t,0);g(b)&&p(_t),e.unbindTexture()}P.depthBuffer&&vt(P)}function tt(P){const b=P.textures;for(let X=0,J=b.length;X<J;X++){const at=b[X];if(g(at)){const Q=y(P),Dt=n.get(at).__webglTexture;e.bindTexture(Q,Dt),p(Q),e.unbindTexture()}}}const ht=[],U=[];function yt(P){if(P.samples>0){if(xt(P)===!1){const b=P.textures,X=P.width,J=P.height;let at=i.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(P),_t=b.length>1;if(_t)for(let Ct=0;Ct<b.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<b.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const Kt=n.get(b[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,X,J,0,0,X,J,at,i.NEAREST),l===!0&&(ht.length=0,U.length=0,ht.push(i.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ht.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Ct=0;Ct<b.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const Kt=n.get(b[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function nt(P){return Math.min(s.maxSamples,P.samples)}function xt(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function lt(P){const b=a.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function It(P,b){const X=P.colorSpace,J=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==$s&&X!==hi&&(se.getTransfer(X)===de?(J!==Oe||at!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function Tt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=bt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=xt}function fv(i,t){function e(n,s=hi){let r;const a=se.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.BYTE;if(n===Su)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===Tu)return i.RGB;if(n===Oe)return i.RGBA;if(n===Eu)return i.LUMINANCE;if(n===Au)return i.LUMINANCE_ALPHA;if(n===As)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Cu)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===Sa||n===wa)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ol)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===xl||n===_l||n===yl||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===wl||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ru||n===Tl||n===El||n===Al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class pv extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class we extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mv={type:"move"};class bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`;class xv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ce({vertexShader:gv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _v extends qs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null;const v=new xv,g=e.getContextAttributes();let p=null,y=null;const M=[],x=[],R=new ot;let T=null;const E=new He;E.viewport=new be;const L=new He;L.viewport=new be;const w=[E,L],_=new pv;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=M[$];return K===void 0&&(K=new bo,M[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=M[$];return K===void 0&&(K=new bo,M[$]=K),K.getGripSpace()},this.getHand=function($){let K=M[$];return K===void 0&&(K=new bo,M[$]=K),K.getHandSpace()};function O($){const K=x.indexOf($.inputSource);if(K===-1)return;const ct=M[K];ct!==void 0&&(ct.update($.inputSource,$.frame,c||a),ct.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let $=0;$<M.length;$++){const K=x[$];K!==null&&(x[$]=null,M[$].disconnect(K))}C=null,N=null,v.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,y=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new hn(d.framebufferWidth,d.framebufferHeight,{format:Oe,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,ct=null,Z=null;g.depth&&(Z=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=g.stencil?zs:As,ct=g.stencil?Os:Bi);const ut={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new hn(u.textureWidth,u.textureHeight,{format:Oe,type:jn,depthTexture:new $u(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z($){for(let K=0;K<$.removed.length;K++){const ct=$.removed[K],Z=x.indexOf(ct);Z>=0&&(x[Z]=null,M[Z].disconnect(ct))}for(let K=0;K<$.added.length;K++){const ct=$.added[K];let Z=x.indexOf(ct);if(Z===-1){for(let vt=0;vt<M.length;vt++)if(vt>=x.length){x.push(ct),Z=vt;break}else if(x[vt]===null){x[vt]=ct,Z=vt;break}if(Z===-1)break}const ut=M[Z];ut&&ut.connect(ct)}}const F=new D,W=new D;function B($,K,ct){F.setFromMatrixPosition(K.matrixWorld),W.setFromMatrixPosition(ct.matrixWorld);const Z=F.distanceTo(W),ut=K.projectionMatrix.elements,vt=ct.projectionMatrix.elements,bt=ut[14]/(ut[10]-1),At=ut[14]/(ut[10]+1),tt=(ut[9]+1)/ut[5],ht=(ut[9]-1)/ut[5],U=(ut[8]-1)/ut[0],yt=(vt[8]+1)/vt[0],nt=bt*U,xt=bt*yt,lt=Z/(-U+yt),It=lt*-U;if(K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(It),$.translateZ(lt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ut[10]===-1)$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Tt=bt+lt,P=At+lt,b=nt-It,X=xt+(Z-It),J=tt*At/P*Tt,at=ht*At/P*Tt;$.projectionMatrix.makePerspective(b,X,J,at,Tt,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function et($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let K=$.near,ct=$.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(ct=v.depthFar)),_.near=L.near=E.near=K,_.far=L.far=E.far=ct,(C!==_.near||N!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,N=_.far),E.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,_.layers.mask=E.layers.mask|L.layers.mask;const Z=$.parent,ut=_.cameras;et(_,Z);for(let vt=0;vt<ut.length;vt++)et(ut[vt],Z);ut.length===2?B(_,E,L):_.projectionMatrix.copy(E.projectionMatrix),rt($,_,Z)};function rt($,K,ct){ct===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(ct.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=La*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ft=null;function V($,K){if(h=K.getViewerPose(c||a),m=K,h!==null){const ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Z=!1;ct.length!==_.cameras.length&&(_.cameras.length=0,Z=!0);for(let vt=0;vt<ct.length;vt++){const bt=ct[vt];let At=null;if(d!==null)At=d.getViewport(bt);else{const ht=f.getViewSubImage(u,bt);At=ht.viewport,vt===0&&(t.setRenderTargetTextures(y,ht.colorTexture,u.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(y))}let tt=w[vt];tt===void 0&&(tt=new He,tt.layers.enable(vt),tt.viewport=new be,w[vt]=tt),tt.matrix.fromArray(bt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(bt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(At.x,At.y,At.width,At.height),vt===0&&(_.matrix.copy(tt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Z===!0&&_.cameras.push(tt)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")){const vt=f.getDepthInformation(ct[0]);vt&&vt.isValid&&vt.texture&&v.init(t,vt,s.renderState)}}for(let ct=0;ct<M.length;ct++){const Z=x[ct],ut=M[ct];Z!==null&&ut!==void 0&&ut.update(Z,K,c||a)}ft&&ft($,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}const mt=new Xu;mt.setAnimationLoop(V),this.setAnimationLoop=function($){ft=$},this.dispose=function(){}}}const bi=new Qe,yv=new Qt;function Mv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ku(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,x=y.envMapRotation;M&&(g.envMap.value=M,bi.copy(x),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),g.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(bi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const x=M.program;n.uniformBlockBinding(y,x)}function c(y,M){let x=s[y.id];x===void 0&&(m(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));const R=M.program;n.updateUBOMapping(y,R);const T=t.render.frame;r[y.id]!==T&&(u(y),r[y.id]=T)}function h(y){const M=f();y.__bindingPointIndex=M;const x=i.createBuffer(),R=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const M=s[y.id],x=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,E=x.length;T<E;T++){const L=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,_=L.length;w<_;w++){const C=L[w];if(d(C,T,w,R)===!0){const N=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let I=0;for(let z=0;z<O.length;z++){const F=O[z],W=v(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,N+I,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,I),I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,x,R){const T=y.value,E=M+"_"+x;if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:R[E]=T.clone(),!0;{const L=R[E];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return R[E]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function m(y){const M=y.uniforms;let x=0;const R=16;for(let E=0,L=M.length;E<L;E++){const w=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,C=w.length;_<C;_++){const N=w[_],O=Array.isArray(N.value)?N.value:[N.value];for(let I=0,z=O.length;I<z;I++){const F=O[I],W=v(F),B=x%R,et=B%W.boundary,rt=B+et;x+=et,rt!==0&&R-rt<W.storage&&(x+=R-rt),N.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=W.storage}}}const T=x%R;return T>0&&(x+=R-T),y.__size=x,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class wv{constructor(t={}){const{canvas:e=pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=fi,this.toneMappingExposure=1;const x=this;let R=!1,T=0,E=0,L=null,w=-1,_=null;const C=new be,N=new be;let O=null;const I=new Nt(0);let z=0,F=e.width,W=e.height,B=1,et=null,rt=null;const ft=new be(0,0,F,W),V=new be(0,0,F,W);let mt=!1;const $=new sc;let K=!1,ct=!1;const Z=new Qt,ut=new Qt,vt=new D,bt=new be,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function ht(){return L===null?B:1}let U=n;function yt(A,G){return e.getContext(A,G)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ql}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",st,!1),U===null){const G="webgl2";if(U=yt(G,A),U===null)throw yt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let nt,xt,lt,It,Tt,P,b,X,J,at,Q,Dt,_t,Ct,Kt,dt,Pt,Gt,Ht,Rt,te,Vt,re,k;function St(){nt=new Cm(U),nt.init(),Vt=new fv(U,nt),xt=new Sm(U,nt,t,Vt),lt=new hv(U,nt),xt.reverseDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),It=new Lm(U),Tt=new Zg,P=new dv(U,nt,lt,Tt,xt,Vt,It),b=new bm(x),X=new Am(x),J=new zf(U),re=new ym(U,J),at=new Rm(U,J,It,re),Q=new Im(U,at,J,It),Ht=new Dm(U,xt,P),dt=new wm(Tt),Dt=new Yg(x,b,X,nt,xt,re,dt),_t=new Mv(x,Tt),Ct=new jg,Kt=new iv(nt),Gt=new _m(x,b,X,lt,Q,d,l),Pt=new lv(x,Q,xt),k=new Sv(U,It,xt,lt),Rt=new Mm(U,nt,It),te=new Pm(U,nt,It),It.programs=Dt.programs,x.capabilities=xt,x.extensions=nt,x.properties=Tt,x.renderLists=Ct,x.shadowMap=Pt,x.state=lt,x.info=It}St();const j=new _v(x,U);this.xr=j,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(F,W,!1))},this.getSize=function(A){return A.set(F,W)},this.setSize=function(A,G,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,W=G,e.width=Math.floor(A*B),e.height=Math.floor(G*B),q===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(F*B,W*B).floor()},this.setDrawingBufferSize=function(A,G,q){F=A,W=G,B=q,e.width=Math.floor(A*q),e.height=Math.floor(G*q),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,G,q,Y){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,G,q,Y),lt.viewport(C.copy(ft).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy(V)},this.setScissor=function(A,G,q,Y){A.isVector4?V.set(A.x,A.y,A.z,A.w):V.set(A,G,q,Y),lt.scissor(N.copy(V).multiplyScalar(B).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(A){lt.setScissorTest(mt=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(A=!0,G=!0,q=!0){let Y=0;if(A){let H=!1;if(L!==null){const pt=L.texture.format;H=pt===nc||pt===ec||pt===tc}if(H){const pt=L.texture.type,Et=pt===jn||pt===Bi||pt===Sr||pt===Os||pt===jl||pt===Jl,Ot=Gt.getClearColor(),zt=Gt.getClearAlpha(),$t=Ot.r,Yt=Ot.g,Bt=Ot.b;Et?(m[0]=$t,m[1]=Yt,m[2]=Bt,m[3]=zt,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=$t,v[1]=Yt,v[2]=Bt,v[3]=zt,U.clearBufferiv(U.COLOR,0,v))}else Y|=U.COLOR_BUFFER_BIT}G&&(Y|=U.DEPTH_BUFFER_BIT),q&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Ct.dispose(),Kt.dispose(),Tt.dispose(),b.dispose(),X.dispose(),Q.dispose(),re.dispose(),k.dispose(),Dt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Jn),j.removeEventListener("sessionend",Ks),en.stop()};function it(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const A=It.autoReset,G=Pt.enabled,q=Pt.autoUpdate,Y=Pt.needsUpdate,H=Pt.type;St(),It.autoReset=A,Pt.enabled=G,Pt.autoUpdate=q,Pt.needsUpdate=Y,Pt.type=H}function st(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ft(A){const G=A.target;G.removeEventListener("dispose",Ft),le(G)}function le(A){Le(A),Tt.remove(A)}function Le(A){const G=Tt.get(A).programs;G!==void 0&&(G.forEach(function(q){Dt.releaseProgram(q)}),A.isShaderMaterial&&Dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,q,Y,H,pt){G===null&&(G=At);const Et=H.isMesh&&H.matrixWorld.determinant()<0,Ot=Ad(A,G,q,Y,H);lt.setMaterial(Y,Et);let zt=q.index,$t=1;if(Y.wireframe===!0){if(zt=at.getWireframeAttribute(q),zt===void 0)return;$t=2}const Yt=q.drawRange,Bt=q.attributes.position;let ae=Yt.start*$t,me=(Yt.start+Yt.count)*$t;pt!==null&&(ae=Math.max(ae,pt.start*$t),me=Math.min(me,(pt.start+pt.count)*$t)),zt!==null?(ae=Math.max(ae,0),me=Math.min(me,zt.count)):Bt!=null&&(ae=Math.max(ae,0),me=Math.min(me,Bt.count));const ge=me-ae;if(ge<0||ge===1/0)return;re.setup(H,Y,Ot,q,zt);let je,ce=Rt;if(zt!==null&&(je=J.get(zt),ce=te,ce.setIndex(je)),H.isMesh)Y.wireframe===!0?(lt.setLineWidth(Y.wireframeLinewidth*ht()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(H.isLine){let kt=Y.linewidth;kt===void 0&&(kt=1),lt.setLineWidth(kt*ht()),H.isLineSegments?ce.setMode(U.LINES):H.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else H.isPoints?ce.setMode(U.POINTS):H.isSprite&&ce.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ce.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const kt=H._multiDrawStarts,Fn=H._multiDrawCounts,he=H._multiDrawCount,_n=zt?J.get(zt).bytesPerElement:1,ji=Tt.get(Y).currentProgram.getUniforms();for(let nn=0;nn<he;nn++)ji.setValue(U,"_gl_DrawID",nn),ce.render(kt[nn]/_n,Fn[nn])}else if(H.isInstancedMesh)ce.renderInstances(ae,ge,H.count);else if(q.isInstancedBufferGeometry){const kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Fn=Math.min(q.instanceCount,kt);ce.renderInstances(ae,ge,Fn)}else ce.render(ae,ge)};function oe(A,G,q){A.transparent===!0&&A.side===Ae&&A.forceSinglePass===!1?(A.side=Xe,A.needsUpdate=!0,xi(A,G,q),A.side=pi,A.needsUpdate=!0,xi(A,G,q),A.side=Ae):xi(A,G,q)}this.compile=function(A,G,q=null){q===null&&(q=A),p=Kt.get(q),p.init(G),M.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),A!==q&&A.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Y=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const pt=H.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const Ot=pt[Et];oe(Ot,q,H),Y.add(Ot)}else oe(pt,q,H),Y.add(pt)}),M.pop(),p=null,Y},this.compileAsync=function(A,G,q=null){const Y=this.compile(A,G,q);return new Promise(H=>{function pt(){if(Y.forEach(function(Et){Tt.get(Et).currentProgram.isReady()&&Y.delete(Et)}),Y.size===0){H(A);return}setTimeout(pt,10)}nt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let tn=null;function Ne(A){tn&&tn(A)}function Jn(){en.stop()}function Ks(){en.start()}const en=new Xu;en.setAnimationLoop(Ne),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(A){tn=A,j.setAnimationLoop(A),A===null?en.stop():en.start()},j.addEventListener("sessionstart",Jn),j.addEventListener("sessionend",Ks),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(G),G=j.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,G,L),p=Kt.get(A,M.length),p.init(G),M.push(p),ut.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),$.setFromProjectionMatrix(ut),ct=this.localClippingEnabled,K=dt.init(this.clippingPlanes,ct),g=Ct.get(A,y.length),g.init(),y.push(g),j.enabled===!0&&j.isPresenting===!0){const pt=x.xr.getDepthSensingMesh();pt!==null&&Yi(pt,G,-1/0,x.sortObjects)}Yi(A,G,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(et,rt),tt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,tt&&Gt.addToRenderList(g,A),this.info.render.frame++,K===!0&&dt.beginShadows();const q=p.state.shadowsArray;Pt.render(q,A,G),K===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,H=g.transmissive;if(p.setupLights(),G.isArrayCamera){const pt=G.cameras;if(H.length>0)for(let Et=0,Ot=pt.length;Et<Ot;Et++){const zt=pt[Et];Zi(Y,H,A,zt)}tt&&Gt.render(A);for(let Et=0,Ot=pt.length;Et<Ot;Et++){const zt=pt[Et];vi(g,A,zt,zt.viewport)}}else H.length>0&&Zi(Y,H,A,G),tt&&Gt.render(A),vi(g,A,G);L!==null&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(x,A,G),re.resetDefaultState(),w=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],K===!0&&dt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Yi(A,G,q,Y){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){Y&&bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ut);const Et=Q.update(A),Ot=A.material;Ot.visible&&g.push(A,Et,Ot,q,bt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){const Et=Q.update(A),Ot=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),bt.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),bt.copy(Et.boundingSphere.center)),bt.applyMatrix4(A.matrixWorld).applyMatrix4(ut)),Array.isArray(Ot)){const zt=Et.groups;for(let $t=0,Yt=zt.length;$t<Yt;$t++){const Bt=zt[$t],ae=Ot[Bt.materialIndex];ae&&ae.visible&&g.push(A,Et,ae,q,bt.z,Bt)}}else Ot.visible&&g.push(A,Et,Ot,q,bt.z,null)}}const pt=A.children;for(let Et=0,Ot=pt.length;Et<Ot;Et++)Yi(pt[Et],G,q,Y)}function vi(A,G,q,Y){const H=A.opaque,pt=A.transmissive,Et=A.transparent;p.setupLightsView(q),K===!0&&dt.setGlobalState(x.clippingPlanes,q),Y&&lt.viewport(C.copy(Y)),H.length>0&&Ki(H,G,q),pt.length>0&&Ki(pt,G,q),Et.length>0&&Ki(Et,G,q),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Zi(A,G,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new hn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?vn:jn,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const pt=p.state.transmissionRenderTarget[Y.id],Et=Y.viewport||C;pt.setSize(Et.z,Et.w);const Ot=x.getRenderTarget();x.setRenderTarget(pt),x.getClearColor(I),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),tt&&Gt.render(q);const zt=x.toneMapping;x.toneMapping=fi;const $t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),K===!0&&dt.setGlobalState(x.clippingPlanes,Y),Ki(A,q,Y),P.updateMultisampleRenderTarget(pt),P.updateRenderTargetMipmap(pt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Bt=0,ae=G.length;Bt<ae;Bt++){const me=G[Bt],ge=me.object,je=me.geometry,ce=me.material,kt=me.group;if(ce.side===Ae&&ge.layers.test(Y.layers)){const Fn=ce.side;ce.side=Xe,ce.needsUpdate=!0,js(ge,q,Y,je,ce,kt),ce.side=Fn,ce.needsUpdate=!0,Yt=!0}}Yt===!0&&(P.updateMultisampleRenderTarget(pt),P.updateRenderTargetMipmap(pt))}x.setRenderTarget(Ot),x.setClearColor(I,z),$t!==void 0&&(Y.viewport=$t),x.toneMapping=zt}function Ki(A,G,q){const Y=G.isScene===!0?G.overrideMaterial:null;for(let H=0,pt=A.length;H<pt;H++){const Et=A[H],Ot=Et.object,zt=Et.geometry,$t=Y===null?Et.material:Y,Yt=Et.group;Ot.layers.test(q.layers)&&js(Ot,G,q,zt,$t,Yt)}}function js(A,G,q,Y,H,pt){A.onBeforeRender(x,G,q,Y,H,pt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(x,G,q,Y,A,pt),H.transparent===!0&&H.side===Ae&&H.forceSinglePass===!1?(H.side=Xe,H.needsUpdate=!0,x.renderBufferDirect(q,G,Y,H,A,pt),H.side=pi,H.needsUpdate=!0,x.renderBufferDirect(q,G,Y,H,A,pt),H.side=Ae):x.renderBufferDirect(q,G,Y,H,A,pt),A.onAfterRender(x,G,q,Y,H,pt)}function xi(A,G,q){G.isScene!==!0&&(G=At);const Y=Tt.get(A),H=p.state.lights,pt=p.state.shadowsArray,Et=H.state.version,Ot=Dt.getParameters(A,H.state,pt,G,q),zt=Dt.getProgramCacheKey(Ot);let $t=Y.programs;Y.environment=A.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(A.isMeshStandardMaterial?X:b).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",Ft),$t=new Map,Y.programs=$t);let Yt=$t.get(zt);if(Yt!==void 0){if(Y.currentProgram===Yt&&Y.lightsStateVersion===Et)return Ac(A,Ot),Yt}else Ot.uniforms=Dt.getUniforms(A),A.onBeforeCompile(Ot,x),Yt=Dt.acquireProgram(Ot,zt),$t.set(zt,Yt),Y.uniforms=Ot.uniforms;const Bt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=dt.uniform),Ac(A,Ot),Y.needsLights=Rd(A),Y.lightsStateVersion=Et,Y.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMap.value=H.state.directionalShadowMap,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotShadowMap.value=H.state.spotShadowMap,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMap.value=H.state.pointShadowMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Yt,Y.uniformsList=null,Yt}function Ec(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Ta.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Ac(A,G){const q=Tt.get(A);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function Ad(A,G,q,Y,H){G.isScene!==!0&&(G=At),P.resetTextureUnits();const pt=G.fog,Et=Y.isMeshStandardMaterial?G.environment:null,Ot=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:$s,zt=(Y.isMeshStandardMaterial?X:b).get(Y.envMap||Et),$t=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Yt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!q.morphAttributes.position,ae=!!q.morphAttributes.normal,me=!!q.morphAttributes.color;let ge=fi;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ge=x.toneMapping);const je=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ce=je!==void 0?je.length:0,kt=Tt.get(Y),Fn=p.state.lights;if(K===!0&&(ct===!0||A!==_)){const dn=A===_&&Y.id===w;dt.setState(Y,A,dn)}let he=!1;Y.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Fn.state.version||kt.outputColorSpace!==Ot||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==zt||Y.fog===!0&&kt.fog!==pt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==dt.numPlanes||kt.numIntersection!==dt.numIntersection)||kt.vertexAlphas!==$t||kt.vertexTangents!==Yt||kt.morphTargets!==Bt||kt.morphNormals!==ae||kt.morphColors!==me||kt.toneMapping!==ge||kt.morphTargetsCount!==ce)&&(he=!0):(he=!0,kt.__version=Y.version);let _n=kt.currentProgram;he===!0&&(_n=xi(Y,G,H));let ji=!1,nn=!1,Js=!1;const ve=_n.getUniforms(),En=kt.uniforms;if(lt.useProgram(_n.program)&&(ji=!0,nn=!0,Js=!0),Y.id!==w&&(w=Y.id,nn=!0),ji||_!==A){lt.buffers.depth.getReversed()?(Z.copy(A.projectionMatrix),gf(Z),vf(Z),ve.setValue(U,"projectionMatrix",Z)):ve.setValue(U,"projectionMatrix",A.projectionMatrix),ve.setValue(U,"viewMatrix",A.matrixWorldInverse);const Qn=ve.map.cameraPosition;Qn!==void 0&&Qn.setValue(U,vt.setFromMatrixPosition(A.matrixWorld)),xt.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ve.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,nn=!0,Js=!0)}if(H.isSkinnedMesh){ve.setOptional(U,H,"bindMatrix"),ve.setOptional(U,H,"bindMatrixInverse");const dn=H.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),ve.setValue(U,"boneTexture",dn.boneTexture,P))}H.isBatchedMesh&&(ve.setOptional(U,H,"batchingTexture"),ve.setValue(U,"batchingTexture",H._matricesTexture,P),ve.setOptional(U,H,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",H._indirectTexture,P),ve.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",H._colorsTexture,P));const Qs=q.morphAttributes;if((Qs.position!==void 0||Qs.normal!==void 0||Qs.color!==void 0)&&Ht.update(H,q,_n),(nn||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,ve.setValue(U,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(En.envMap.value=zt,En.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(En.envMapIntensity.value=G.environmentIntensity),nn&&(ve.setValue(U,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&Cd(En,Js),pt&&Y.fog===!0&&_t.refreshFogUniforms(En,pt),_t.refreshMaterialUniforms(En,Y,B,W,p.state.transmissionRenderTarget[A.id]),Ta.upload(U,Ec(kt),En,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ta.upload(U,Ec(kt),En,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ve.setValue(U,"center",H.center),ve.setValue(U,"modelViewMatrix",H.modelViewMatrix),ve.setValue(U,"normalMatrix",H.normalMatrix),ve.setValue(U,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const dn=Y.uniformsGroups;for(let Qn=0,ti=dn.length;Qn<ti;Qn++){const Cc=dn[Qn];k.update(Cc,_n),k.bind(Cc,_n)}}return _n}function Cd(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Rd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,G,q){Tt.get(A.texture).__webglTexture=G,Tt.get(A.depthTexture).__webglTexture=q;const Y=Tt.get(A);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){const q=Tt.get(A);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,q=0){L=A,T=G,E=q;let Y=!0,H=null,pt=!1,Et=!1;if(A){const zt=Tt.get(A);if(zt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(zt.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(zt.__hasExternalTextures)P.rebindTextures(A,Tt.get(A.texture).__webglTexture,Tt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Bt=A.depthTexture;if(zt.__boundDepthTexture!==Bt){if(Bt!==null&&Tt.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const $t=A.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Et=!0);const Yt=Tt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[G])?H=Yt[G][q]:H=Yt[G],pt=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?H=Tt.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?H=Yt[q]:H=Yt,C.copy(A.viewport),N.copy(A.scissor),O=A.scissorTest}else C.copy(ft).multiplyScalar(B).floor(),N.copy(V).multiplyScalar(B).floor(),O=mt;if(lt.bindFramebuffer(U.FRAMEBUFFER,H)&&Y&&lt.drawBuffers(A,H),lt.viewport(C),lt.scissor(N),lt.setScissorTest(O),pt){const zt=Tt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,zt.__webglTexture,q)}else if(Et){const zt=Tt.get(A.texture),$t=G||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.__webglTexture,q||0,$t)}w=-1},this.readRenderTargetPixels=function(A,G,q,Y,H,pt,Et){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Ot=Ot[Et]),Ot){lt.bindFramebuffer(U.FRAMEBUFFER,Ot);try{const zt=A.texture,$t=zt.format,Yt=zt.type;if(!xt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Y&&q>=0&&q<=A.height-H&&U.readPixels(G,q,Y,H,Vt.convert($t),Vt.convert(Yt),pt)}finally{const zt=L!==null?Tt.get(L).__webglFramebuffer:null;lt.bindFramebuffer(U.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(A,G,q,Y,H,pt,Et){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Ot=Ot[Et]),Ot){const zt=A.texture,$t=zt.format,Yt=zt.type;if(!xt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-Y&&q>=0&&q<=A.height-H){lt.bindFramebuffer(U.FRAMEBUFFER,Ot);const Bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),U.readPixels(G,q,Y,H,Vt.convert($t),Vt.convert(Yt),0);const ae=L!==null?Tt.get(L).__webglFramebuffer:null;lt.bindFramebuffer(U.FRAMEBUFFER,ae);const me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await mf(U,me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.deleteBuffer(Bt),U.deleteSync(me),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,q=0){A.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);const Y=Math.pow(2,-q),H=Math.floor(A.image.width*Y),pt=Math.floor(A.image.height*Y),Et=G!==null?G.x:0,Ot=G!==null?G.y:0;P.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Et,Ot,H,pt),lt.unbindTexture()},this.copyTextureToTexture=function(A,G,q=null,Y=null,H=0){A.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1],G=arguments[2],H=arguments[3]||0,q=null);let pt,Et,Ot,zt,$t,Yt,Bt,ae,me;const ge=A.isCompressedTexture?A.mipmaps[H]:A.image;q!==null?(pt=q.max.x-q.min.x,Et=q.max.y-q.min.y,Ot=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,$t=q.min.y,Yt=q.isBox3?q.min.z:0):(pt=ge.width,Et=ge.height,Ot=ge.depth||1,zt=0,$t=0,Yt=0),Y!==null?(Bt=Y.x,ae=Y.y,me=Y.z):(Bt=0,ae=0,me=0);const je=Vt.convert(G.format),ce=Vt.convert(G.type);let kt;G.isData3DTexture?(P.setTexture3D(G,0),kt=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),kt=U.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),kt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const Fn=U.getParameter(U.UNPACK_ROW_LENGTH),he=U.getParameter(U.UNPACK_IMAGE_HEIGHT),_n=U.getParameter(U.UNPACK_SKIP_PIXELS),ji=U.getParameter(U.UNPACK_SKIP_ROWS),nn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ge.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ge.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,$t),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Yt);const Js=A.isDataArrayTexture||A.isData3DTexture,ve=G.isDataArrayTexture||G.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const En=Tt.get(A),Qs=Tt.get(G),dn=Tt.get(En.__renderTarget),Qn=Tt.get(Qs.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,dn.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<Ot;ti++)Js&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.get(A).__webglTexture,H,Yt+ti),A.isDepthTexture?(ve&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.get(G).__webglTexture,H,me+ti),U.blitFramebuffer(zt,$t,pt,Et,Bt,ae,pt,Et,U.DEPTH_BUFFER_BIT,U.NEAREST)):ve?U.copyTexSubImage3D(kt,H,Bt,ae,me+ti,zt,$t,pt,Et):U.copyTexSubImage2D(kt,H,Bt,ae,me+ti,zt,$t,pt,Et);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ve?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(kt,H,Bt,ae,me,pt,Et,Ot,je,ce,ge.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(kt,H,Bt,ae,me,pt,Et,Ot,je,ge.data):U.texSubImage3D(kt,H,Bt,ae,me,pt,Et,Ot,je,ce,ge):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,H,Bt,ae,pt,Et,je,ce,ge.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,H,Bt,ae,ge.width,ge.height,je,ge.data):U.texSubImage2D(U.TEXTURE_2D,H,Bt,ae,pt,Et,je,ce,ge);U.pixelStorei(U.UNPACK_ROW_LENGTH,Fn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,he),U.pixelStorei(U.UNPACK_SKIP_PIXELS,_n),U.pixelStorei(U.UNPACK_SKIP_ROWS,ji),U.pixelStorei(U.UNPACK_SKIP_IMAGES,nn),H===0&&G.generateMipmaps&&U.generateMipmap(kt),lt.unbindTexture()},this.copyTextureToTexture3D=function(A,G,q=null,Y=null,H=0){return A.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,A=arguments[2],G=arguments[3],H=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,q,Y,H)},this.initRenderTarget=function(A){Tt.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),lt.unbindTexture()},this.resetState=function(){T=0,E=0,L=null,lt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class oc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new oc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bv extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cl,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new D;class Ia{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ia(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lc extends gi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ds;const sr=new D,fs=new D,ps=new D,ms=new ot,rr=new ot,ju=new Qt,Kr=new D,ar=new D,jr=new D,bh=new ot,To=new ot,Th=new ot;class Ju extends Te{constructor(t=new lc){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tv(e,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new Ia(n,3,0,!1)),ds.setAttribute("uv",new Ia(n,2,3,!1))}this.geometry=ds,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),ju.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Jr(Kr.set(-.5,-.5,0),ps,a,fs,s,r),Jr(ar.set(.5,-.5,0),ps,a,fs,s,r),Jr(jr.set(.5,.5,0),ps,a,fs,s,r),bh.set(0,0),To.set(1,0),Th.set(1,1);let o=t.ray.intersectTriangle(Kr,ar,jr,!1,sr);if(o===null&&(Jr(ar.set(-.5,.5,0),ps,a,fs,s,r),To.set(0,1),o=t.ray.intersectTriangle(Kr,jr,ar,!1,sr),o===null))return;const l=t.ray.origin.distanceTo(sr);l<t.near||l>t.far||e.push({distance:l,point:sr.clone(),uv:gn.getInterpolation(sr,Kr,ar,jr,bh,To,Th,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Jr(i,t,e,n,s,r){ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(rr.x=r*ms.x-s*ms.y,rr.y=s*ms.x+r*ms.y):rr.copy(ms),i.copy(t),i.x+=rr.x,i.y+=rr.y,i.applyMatrix4(ju)}class ki extends $e{constructor(t=null,e=1,n=1,s,r,a,o,l,c=cn,h=cn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ll extends pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new Qt,Eh=new Qt,Qr=[],Ah=new Wi,Ev=new Qt,or=new Jt,lr=new Xi;class Yn extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ll(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ev)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Ah.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Ah)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),lr.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),Eh.multiplyMatrices(n,gs),or.matrixWorld=Eh,or.raycast(t,Qr);for(let a=0,o=Qr.length;a<o;a++){const l=Qr[a];l.instanceId=r,l.object=this,e.push(l)}Qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,Ql,Ln));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Qu extends gi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ua=new D,Na=new D,Ch=new Qt,cr=new ic,ta=new Xi,Eo=new D,Rh=new D;class Av extends Te{constructor(t=new ue,e=new Qu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ua.fromBufferAttribute(e,s-1),Na.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ua.distanceTo(Na);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Ch.copy(s).invert(),cr.copy(t.ray).applyMatrix4(Ch);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){const p=h.getX(v),y=h.getX(v+1),M=ea(this,t,cr,l,p,y);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(d),p=ea(this,t,cr,l,v,g);p&&e.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){const p=ea(this,t,cr,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=ea(this,t,cr,l,m-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ea(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Ua.fromBufferAttribute(a,s),Na.fromBufferAttribute(a,r),e.distanceSqToSegment(Ua,Na,Eo,Rh)>n)return;Eo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Eo);if(!(l<t.near||l>t.far))return{distance:l,point:Rh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Ph=new D,Lh=new D;class Cv extends Av{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ph.fromBufferAttribute(e,s),Lh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ph.distanceTo(Lh);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class td extends gi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Dh=new Qt,Dl=new ic,na=new Xi,ia=new D;class cc extends Te{constructor(t=new ue,e=new td){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;Dh.copy(s).invert(),Dl.copy(t.ray).applyMatrix4(Dh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,v=d;m<v;m++){const g=c.getX(m);ia.fromBufferAttribute(f,g),Ih(ia,g,l,s,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,v=d;m<v;m++)ia.fromBufferAttribute(f,m),Ih(ia,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ih(i,t,e,n,s,r,a){const o=Dl.distanceSqToPoint(i);if(o<e){const l=new D;Dl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Rv extends $e{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],a=[],o=new D,l=new Qt;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hc extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pv extends hc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function uc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const sa=new D,Ao=new uc,Co=new uc,Ro=new uc;class Lv extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(sa.subVectors(s[0],s[1]).add(s[0]),c=sa);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Ao.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,g),Co.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,g),Ro.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Co.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ro.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ao.calc(l),Co.calc(l),Ro.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Dv(i,t){const e=1-i;return e*e*t}function Iv(i,t){return 2*(1-i)*i*t}function Uv(i,t){return i*i*t}function mr(i,t,e,n){return Dv(i,t)+Iv(i,e)+Uv(i,n)}function Nv(i,t){const e=1-i;return e*e*e*t}function Fv(i,t){const e=1-i;return 3*e*e*i*t}function Ov(i,t){return 3*(1-i)*i*i*t}function zv(i,t){return i*i*i*t}function gr(i,t,e,n,s){return Nv(i,t)+Fv(i,e)+Ov(i,n)+zv(i,s)}class ed extends Nn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bv extends Nn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y),gr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class nd extends Nn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kv extends Nn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class id extends Nn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gv extends Nn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y),mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sd extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Uh(o,l.x,c.x,h.x,f.x),Uh(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var Il=Object.freeze({__proto__:null,ArcCurve:Pv,CatmullRomCurve3:Lv,CubicBezierCurve:ed,CubicBezierCurve3:Bv,EllipseCurve:hc,LineCurve:nd,LineCurve3:kv,QuadraticBezierCurve:id,QuadraticBezierCurve3:Gv,SplineCurve:sd});class Hv extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Il[s.type]().fromJSON(s))}return this}}class Nh extends Hv{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new nd(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new id(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new ed(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new sd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new hc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ka extends ue{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,f=new D,u=new ot,d=new D,m=new D,v=new D;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=e;y++){const M=n+y*h*s,x=Math.sin(M),R=Math.cos(M);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*x,f.y=t[T].y,f.z=t[T].x*R,a.push(f.x,f.y,f.z),u.x=y/e,u.y=T/(t.length-1),o.push(u.x,u.y);const E=l[3*T+0]*x,L=l[3*T+1],w=l[3*T+0]*R;c.push(E,L,w)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const x=M+y*t.length,R=x,T=x+t.length,E=x+t.length+1,L=x+1;r.push(R,T,L),r.push(E,L,T)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.points,t.segments,t.phiStart,t.phiLength)}}class Zn extends ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let m=0;const v=[],g=n/2;let p=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(d,2));function y(){const x=new D,R=new D;let T=0;const E=(e-t)/n;for(let L=0;L<=r;L++){const w=[],_=L/r,C=_*(e-t)+t;for(let N=0;N<=s;N++){const O=N/s,I=O*l+o,z=Math.sin(I),F=Math.cos(I);R.x=C*z,R.y=-_*n+g,R.z=C*F,f.push(R.x,R.y,R.z),x.set(z,E,F).normalize(),u.push(x.x,x.y,x.z),d.push(O,1-_),w.push(m++)}v.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){const _=v[w][L],C=v[w+1][L],N=v[w+1][L+1],O=v[w][L+1];(t>0||w!==0)&&(h.push(_,C,O),T+=3),(e>0||w!==r-1)&&(h.push(C,N,O),T+=3)}c.addGroup(p,T,0),p+=T}function M(x){const R=m,T=new ot,E=new D;let L=0;const w=x===!0?t:e,_=x===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*_,0),u.push(0,_,0),d.push(.5,.5),m++;const C=m;for(let N=0;N<=s;N++){const I=N/s*l+o,z=Math.cos(I),F=Math.sin(I);E.x=w*F,E.y=g*_,E.z=w*z,f.push(E.x,E.y,E.z),u.push(0,_,0),T.x=z*.5+.5,T.y=F*.5*_+.5,d.push(T.x,T.y),m++}for(let N=0;N<s;N++){const O=R+N,I=C+N;x===!0?h.push(I,I+1,O):h.push(I+1,I,O),L+=3}c.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ga extends Zn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ga(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dc extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new D,x=new D,R=new D;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],x),d(e[T+2],R),l(M,x,R,y)}function l(y,M,x,R){const T=R+1,E=[];for(let L=0;L<=T;L++){E[L]=[];const w=y.clone().lerp(x,L/T),_=M.clone().lerp(x,L/T),C=T-L;for(let N=0;N<=C;N++)N===0&&L===T?E[L][N]=w:E[L][N]=w.clone().lerp(_,N/C)}for(let L=0;L<T;L++)for(let w=0;w<2*(T-L)-1;w++){const _=Math.floor(w/2);w%2===0?(u(E[L][_+1]),u(E[L+1][_]),u(E[L][_])):(u(E[L][_+1]),u(E[L+1][_+1]),u(E[L+1][_]))}}function c(y){const M=new D;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(y),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){const y=new D;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const x=g(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;a.push(x,1-R)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){const M=a[y+0],x=a[y+2],R=a[y+4],T=Math.max(M,x,R),E=Math.min(M,x,R);T>.9&&E<.1&&(M<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,M){const x=y*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function m(){const y=new D,M=new D,x=new D,R=new D,T=new ot,E=new ot,L=new ot;for(let w=0,_=0;w<r.length;w+=9,_+=6){y.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),T.set(a[_+0],a[_+1]),E.set(a[_+2],a[_+3]),L.set(a[_+4],a[_+5]),R.copy(y).add(M).add(x).divideScalar(3);const C=g(R);v(T,_+0,y,C),v(E,_+2,M,C),v(L,_+4,x,C)}}function v(y,M,x,R){R<0&&y.x===1&&(a[M]=y.x-1),x.x===0&&x.z===0&&(a[M]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.vertices,t.indices,t.radius,t.details)}}class rd extends Nh{constructor(t){super(t),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Nh().fromJSON(s))}return this}}const Vv={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ad(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,u,d;if(n&&(r=Yv(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)f=i[m],u=i[m+1],f<o&&(o=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return br(r,a,e,o,l,d,0),a}};function ad(i,t,e,n,s){let r,a;if(s===rx(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Fh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Fh(r,i[r],i[r+1],a);return a&&Ha(a,a.next)&&(Er(a),a=a.next),a}function Gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ha(e,e.next)||Se(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function br(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Qv(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Xv(i,n,s,r):Wv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Er(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$v(Gi(i),t,e),br(i,t,e,n,s,r,2)):a===2&&qv(i,t,e,n,s,r):br(Gi(i),t,e,n,s,r,1);break}}}function Wv(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Ss(s,o,r,l,a,c,m.x,m.y)&&Se(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xv(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Se(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=o<l?o<c?o:c:l<c?l:c,m=h<f?h<u?h:u:f<u?f:u,v=o>l?o>c?o:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,p=Ul(d,m,t,e,n),y=Ul(v,g,t,e,n);let M=i.prevZ,x=i.nextZ;for(;M&&M.z>=p&&x&&x.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Ss(o,h,l,f,c,u,M.x,M.y)&&Se(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Ss(o,h,l,f,c,u,x.x,x.y)&&Se(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Ss(o,h,l,f,c,u,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Ss(o,h,l,f,c,u,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function $v(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Ha(s,r)&&od(s,n,n.next,r)&&Tr(s,r)&&Tr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Er(n),Er(n.next),n=i=r),n=n.next}while(n!==i);return Gi(n)}function qv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nx(a,o)){let l=ld(a,o);a=Gi(a,a.next),l=Gi(l,l.next),br(a,t,e,n,s,r,0),br(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yv(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ad(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ex(c));for(s.sort(Zv),r=0;r<s.length;r++)e=Kv(s[r],e);return e}function Zv(i,t){return i.x-t.x}function Kv(i,t){const e=jv(i,t);if(!e)return t;const n=ld(e,i);return Gi(n,n.next),Gi(e,e.next)}function jv(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ss(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Tr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Jv(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function Jv(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function Qv(i,t,e,n){let s=i;do s.z===0&&(s.z=Ul(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tx(s)}function tx(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Ul(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ex(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ss(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function nx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ix(i,t)&&(Tr(i,t)&&Tr(t,i)&&sx(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||Ha(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ha(i,t){return i.x===t.x&&i.y===t.y}function od(i,t,e,n){const s=aa(Se(i,t,e)),r=aa(Se(i,t,n)),a=aa(Se(e,n,i)),o=aa(Se(e,n,t));return!!(s!==r&&a!==o||s===0&&ra(i,e,t)||r===0&&ra(i,n,t)||a===0&&ra(e,i,n)||o===0&&ra(e,t,n))}function ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function aa(i){return i>0?1:i<0?-1:0}function ix(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&od(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function sx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ld(i,t){const e=new Nl(i.i,i.x,i.y),n=new Nl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fh(i,t,e,n){const s=new Nl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function rx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class vr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return vr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Oh(t),zh(n,t);let a=t.length;e.forEach(Oh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,zh(n,e[l]);const o=Vv.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Oh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class fc extends ue{constructor(t=new rd([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:ax;let M,x=!1,R,T,E,L;p&&(M=p.getSpacedPoints(h),x=!0,u=!1,R=p.computeFrenetFrames(h,!1),T=new D,E=new D,L=new D),u||(g=0,d=0,m=0,v=0);const w=o.extractPoints(c);let _=w.shape;const C=w.holes;if(!vr.isClockWise(_)){_=_.reverse();for(let tt=0,ht=C.length;tt<ht;tt++){const U=C[tt];vr.isClockWise(U)&&(C[tt]=U.reverse())}}const O=vr.triangulateShape(_,C),I=_;for(let tt=0,ht=C.length;tt<ht;tt++){const U=C[tt];_=_.concat(U)}function z(tt,ht,U){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ht,U)}const F=_.length,W=O.length;function B(tt,ht,U){let yt,nt,xt;const lt=tt.x-ht.x,It=tt.y-ht.y,Tt=U.x-tt.x,P=U.y-tt.y,b=lt*lt+It*It,X=lt*P-It*Tt;if(Math.abs(X)>Number.EPSILON){const J=Math.sqrt(b),at=Math.sqrt(Tt*Tt+P*P),Q=ht.x-It/J,Dt=ht.y+lt/J,_t=U.x-P/at,Ct=U.y+Tt/at,Kt=((_t-Q)*P-(Ct-Dt)*Tt)/(lt*P-It*Tt);yt=Q+lt*Kt-tt.x,nt=Dt+It*Kt-tt.y;const dt=yt*yt+nt*nt;if(dt<=2)return new ot(yt,nt);xt=Math.sqrt(dt/2)}else{let J=!1;lt>Number.EPSILON?Tt>Number.EPSILON&&(J=!0):lt<-Number.EPSILON?Tt<-Number.EPSILON&&(J=!0):Math.sign(It)===Math.sign(P)&&(J=!0),J?(yt=-It,nt=lt,xt=Math.sqrt(b)):(yt=lt,nt=It,xt=Math.sqrt(b/2))}return new ot(yt/xt,nt/xt)}const et=[];for(let tt=0,ht=I.length,U=ht-1,yt=tt+1;tt<ht;tt++,U++,yt++)U===ht&&(U=0),yt===ht&&(yt=0),et[tt]=B(I[tt],I[U],I[yt]);const rt=[];let ft,V=et.concat();for(let tt=0,ht=C.length;tt<ht;tt++){const U=C[tt];ft=[];for(let yt=0,nt=U.length,xt=nt-1,lt=yt+1;yt<nt;yt++,xt++,lt++)xt===nt&&(xt=0),lt===nt&&(lt=0),ft[yt]=B(U[yt],U[xt],U[lt]);rt.push(ft),V=V.concat(ft)}for(let tt=0;tt<g;tt++){const ht=tt/g,U=d*Math.cos(ht*Math.PI/2),yt=m*Math.sin(ht*Math.PI/2)+v;for(let nt=0,xt=I.length;nt<xt;nt++){const lt=z(I[nt],et[nt],yt);Z(lt.x,lt.y,-U)}for(let nt=0,xt=C.length;nt<xt;nt++){const lt=C[nt];ft=rt[nt];for(let It=0,Tt=lt.length;It<Tt;It++){const P=z(lt[It],ft[It],yt);Z(P.x,P.y,-U)}}}const mt=m+v;for(let tt=0;tt<F;tt++){const ht=u?z(_[tt],V[tt],mt):_[tt];x?(E.copy(R.normals[0]).multiplyScalar(ht.x),T.copy(R.binormals[0]).multiplyScalar(ht.y),L.copy(M[0]).add(E).add(T),Z(L.x,L.y,L.z)):Z(ht.x,ht.y,0)}for(let tt=1;tt<=h;tt++)for(let ht=0;ht<F;ht++){const U=u?z(_[ht],V[ht],mt):_[ht];x?(E.copy(R.normals[tt]).multiplyScalar(U.x),T.copy(R.binormals[tt]).multiplyScalar(U.y),L.copy(M[tt]).add(E).add(T),Z(L.x,L.y,L.z)):Z(U.x,U.y,f/h*tt)}for(let tt=g-1;tt>=0;tt--){const ht=tt/g,U=d*Math.cos(ht*Math.PI/2),yt=m*Math.sin(ht*Math.PI/2)+v;for(let nt=0,xt=I.length;nt<xt;nt++){const lt=z(I[nt],et[nt],yt);Z(lt.x,lt.y,f+U)}for(let nt=0,xt=C.length;nt<xt;nt++){const lt=C[nt];ft=rt[nt];for(let It=0,Tt=lt.length;It<Tt;It++){const P=z(lt[It],ft[It],yt);x?Z(P.x,P.y+M[h-1].y,M[h-1].x+U):Z(P.x,P.y,f+U)}}}$(),K();function $(){const tt=s.length/3;if(u){let ht=0,U=F*ht;for(let yt=0;yt<W;yt++){const nt=O[yt];ut(nt[2]+U,nt[1]+U,nt[0]+U)}ht=h+g*2,U=F*ht;for(let yt=0;yt<W;yt++){const nt=O[yt];ut(nt[0]+U,nt[1]+U,nt[2]+U)}}else{for(let ht=0;ht<W;ht++){const U=O[ht];ut(U[2],U[1],U[0])}for(let ht=0;ht<W;ht++){const U=O[ht];ut(U[0]+F*h,U[1]+F*h,U[2]+F*h)}}n.addGroup(tt,s.length/3-tt,0)}function K(){const tt=s.length/3;let ht=0;ct(I,ht),ht+=I.length;for(let U=0,yt=C.length;U<yt;U++){const nt=C[U];ct(nt,ht),ht+=nt.length}n.addGroup(tt,s.length/3-tt,1)}function ct(tt,ht){let U=tt.length;for(;--U>=0;){const yt=U;let nt=U-1;nt<0&&(nt=tt.length-1);for(let xt=0,lt=h+g*2;xt<lt;xt++){const It=F*xt,Tt=F*(xt+1),P=ht+yt+It,b=ht+nt+It,X=ht+nt+Tt,J=ht+yt+Tt;vt(P,b,X,J)}}}function Z(tt,ht,U){l.push(tt),l.push(ht),l.push(U)}function ut(tt,ht,U){bt(tt),bt(ht),bt(U);const yt=s.length/3,nt=y.generateTopUV(n,s,yt-3,yt-2,yt-1);At(nt[0]),At(nt[1]),At(nt[2])}function vt(tt,ht,U,yt){bt(tt),bt(ht),bt(yt),bt(ht),bt(U),bt(yt);const nt=s.length/3,xt=y.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);At(xt[0]),At(xt[1]),At(xt[3]),At(xt[1]),At(xt[2]),At(xt[3])}function bt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function At(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ox(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Il[s.type]().fromJSON(s)),new fc(n,t.options)}}const ax={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-f),new ot(u,1-m),new ot(v,1-p)]:[new ot(o,1-l),new ot(h,1-f),new ot(d,1-m),new ot(g,1-p)]}};function ox(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class pc extends dc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pc(t.radius,t.detail)}}class ks extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new D,u=new D,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const T=R/e;f.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(T+x,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=h[p][y+1],x=h[p][y],R=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&d.push(M,x,T),(p!==n-1||l<Math.PI)&&d.push(x,R,T)}this.setIndex(d),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class lx extends Ce{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Xt extends gi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bh extends Xt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class mc extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class cx extends mc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Po=new Qt,kh=new D,Gh=new D;class cd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(kh),Gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gh),e.updateMatrixWorld(),Po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class hx extends cd{constructor(){super(new He(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=La*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ux extends mc{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class dx extends cd{constructor(){super(new rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fx extends mc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new dx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class px{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Hh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Hh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ql}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ql);const hd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Zs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const mx=new rc(-1,1,1,-1,0,1);class gx extends ue{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}}const vx=new gx;class gc{constructor(t){this._mesh=new Jt(vx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,mx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class xx extends Zs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=wr.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new gc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Vh extends Zs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class _x extends Zs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class yx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ot);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xx(hd),this.copyPass.material.blending=Xn,this.clock=new px}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Vh!==void 0&&(a instanceof Vh?n=!0:a instanceof _x&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Mx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Sx extends Zs{constructor(){super();const t=Mx;this.uniforms=wr.clone(t.uniforms),this.material=new lx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new gc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===de&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_u&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class wx extends Zs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Nt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const bx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Gs extends Zs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new Nt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new hn(r,a,{type:vn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new hn(r,a,{type:vn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=bx;this.highPassUniforms=wr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ot(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=hd;this.copyUniforms=wr.clone(h.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ds,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Nt,this.oldClearAlpha=1,this.basic=new mi,this.fsQuad=new gc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Gs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Gs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ce({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ce({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Gs.BlurDirectionX=new ot(1,0);Gs.BlurDirectionY=new ot(0,1);const Lt=Math.PI/180,ie=.514444,Un=.3048,vc=.00508,Di=9.80665,Wh=1.225,gt=(i,t,e)=>i<t?t:i>e?e:i,_e=(i,t,e)=>i+(t-i)*e,Tx=i=>i*i;function xe(i,t,e){const n=gt((e-i)/(t-i),0,1);return n*n*(3-2*n)}const Fl=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function Fa(i){for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i}function vs(i,t){if(i<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(i<=t[e][0]){const[n,s]=t[e-1],[r,a]=t[e];return s+(a-s)*(i-n)/(r-n)}return t[t.length-1][1]}function qe(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ex(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function oa(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function Va(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*r*(r*(r*6-15)+10),l=a*a*a*(a*(a*6-15)+10),c=oa(n,s,e),h=oa(n+1,s,e),f=oa(n,s+1,e),u=oa(n+1,s+1,e);return(c+(h-c)*o+(f-c)*l+(c-h-f+u)*o*l)*2-1}function Hi(i,t,e,n=0){let s=.5,r=0,a=0;for(let o=0;o<e;o++)r+=s*Va(i,t,n+o*17),a+=s,i=i*2.03+11.7,t=t*2.03-5.3,s*=.5;return r/a}const ke=(i,t=0)=>Va(i,t*.37+.5,t);function Wa(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ue;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Xh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);const m=Xh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Xh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new pe(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){const v=h.getComponent(u,m);o.setComponent(u+f,m,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Oi(i,t={}){const e=t.closed!==!1,n=i.length,s=i[0].length,r=e?s+1:s,a=new Float32Array(n*r*3),o=new Float32Array(n*r*2);for(let u=0;u<n;u++)for(let d=0;d<r;d++){const m=i[u][d%s],v=u*r+d;a[v*3]=m.x,a[v*3+1]=m.y,a[v*3+2]=m.z;const g=t.uv?t.uv(u,d,m):[u/(n-1),d/(r-1)];o[v*2]=g[0],o[v*2+1]=g[1]}const l=[];for(let u=0;u<n-1;u++)for(let d=0;d<r-1;d++){const m=u*r+d,v=m+1,g=m+r,p=g+1;l.push(m,g,v,v,g,p)}let c=new ue;if(c.setAttribute("position",new pe(a,3)),c.setAttribute("uv",new pe(o,2)),c.setIndex(l),c.computeVertexNormals(),e){const u=c.getAttribute("normal");for(let d=0;d<n;d++){const m=d*r,v=m+r-1,g=u.getX(m)+u.getX(v),p=u.getY(m)+u.getY(v),y=u.getZ(m)+u.getZ(v),M=Math.hypot(g,p,y)||1;u.setXYZ(m,g/M,p/M,y/M),u.setXYZ(v,g/M,p/M,y/M)}}const h=[c.toNonIndexed()],f=(u,d)=>{const m=new D;u.forEach(y=>m.add(y)),m.multiplyScalar(1/s);const v=[],g=[];for(let y=0;y<s;y++){const M=u[y],x=u[(y+1)%s];v.push(m.x,m.y,m.z,M.x,M.y,M.z,x.x,x.y,x.z);for(const R of[m,M,x]){const T=t.uv?t.uv(d,0,R):[0,0];g.push(T[0],T[1])}}const p=new ue;p.setAttribute("position",new qt(v,3)),p.setAttribute("uv",new qt(g,2)),p.computeVertexNormals(),h.push(p)};return t.capStart&&f(i[0],0),t.capEnd&&f(i[n-1],n-1),h.length>1?c=Wa(h):c=h[0],c}function Ut(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=1,l=1){return new Qt().compose(new D(i,t,e),new Je().setFromEuler(new Qe(n,s,r)),new D(a,o,l))}class xn{constructor(){S(this,"map",new Map)}add(t,e,n){let s=t.index?t.toNonIndexed():t.clone();n&&s.applyMatrix4(n);for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&s.deleteAttribute(r);return s.getAttribute("uv")||s.setAttribute("uv",new pe(new Float32Array(s.getAttribute("position").count*2),2)),s.getAttribute("normal")||s.computeVertexNormals(),this.map.has(e)||this.map.set(e,[]),this.map.get(e).push(s),this}build(t,e={}){const n=[];for(const[s,r]of this.map){const a=new Jt(Wa(r),s);r.forEach(o=>o.dispose()),a.castShadow=!!e.cast,a.receiveShadow=!!e.receive,e.name&&(a.name=e.name),t.add(a),n.push(a)}return this.map.clear(),n}}function Wt(i,t,e){return new $i(i,t,e)}function Me(i,t,e,n=16){return new Zn(i,t,e,n)}function oi(i,t=40){const e=new ka(i.map(([n,s])=>new ot(n,s)),t);return e.rotateX(Math.PI/2),e}function Tn(i,t,e,n=!0){const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);const r=new Rv(s);return n&&(r.colorSpace=Ge),r.anisotropy=8,r}const bn=37.6,xc="#0a1c38",Xa="#f26a1b",_c="#f3f4f5";function Ax(i,t,e,n){const s=u=>u/bn*t,r=u=>(1-u)*e,a=e/(Math.PI*1.98);i.fillStyle=n?"#808080":_c,i.fillRect(0,0,t,e);const o=u=>.37+.2*Math.pow(Math.max(0,(u-22)/15.6),1.6);if(!n){i.fillStyle=xc,i.beginPath(),i.moveTo(0,e);for(let d=0;d<=bn;d+=.4)i.lineTo(s(d),r(o(d)*Math.min(1,.25+d/4)));i.lineTo(t,e),i.fill(),i.strokeStyle=Xa,i.lineWidth=e*.012,i.beginPath();for(let d=0;d<=bn;d+=.4){const m=r(o(d)*Math.min(1,.25+d/4))-e*.016;d===0?i.moveTo(s(d),m):i.lineTo(s(d),m)}i.stroke();const u=i.createLinearGradient(0,r(.3),0,e);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.28)"),i.fillStyle=u,i.fillRect(0,r(.3),t,e)}i.strokeStyle=n?"#5a5a5a":"rgba(40,50,70,0.13)",i.lineWidth=n?2:1.5;for(let u=1.2;u<bn-.5;u+=1.28)i.beginPath(),i.moveTo(s(u),0),i.lineTo(s(u),e),i.stroke();for(const u of[.2,.47,.66,.9])i.beginPath(),i.moveTo(s(2.5),r(u)),i.lineTo(s(35),r(u)),i.stroke();if(n){i.fillStyle="#8c8c8c";for(let u=1.2;u<bn-.5;u+=1.28)for(let d=4;d<e;d+=9)i.fillRect(s(u)+4,d,2,2)}const l=(u,d,m,v,g)=>{i.beginPath(),i.moveTo(u+g,d),i.arcTo(u+m,d,u+m,d+v,g),i.arcTo(u+m,d+v,u,d+v,g),i.arcTo(u,d+v,u,d,g),i.arcTo(u,d,u+m,d,g),i.closePath()},c=[3.9,32.3],h=[15.4,16.35];i.lineWidth=n?3:2.5,i.strokeStyle=n?"#4a4a4a":"rgba(60,70,90,0.55)";for(const u of c)l(s(u)-s(.43),r(.53)-a*.95,s(.86),a*1.9,8),i.stroke();for(const u of h)l(s(u)-s(.26),r(.56)-a*.55,s(.52),a*1.05,6),i.stroke();for(let u=5.3;u<31.2;u+=.535){if(c.some(v=>Math.abs(v-u)<.75))continue;const d=s(.25),m=a*.34;l(s(u)-d/2,r(.565)-m/2,d,m,d*.45),i.fillStyle=n?"#3c3c3c":"#0e141c",i.fill(),n||(i.strokeStyle="rgba(150,158,170,0.9)",i.lineWidth=1.5,i.stroke())}for(const u of c)l(s(u)-s(.1),r(.585)-a*.13,s(.2),a*.26,4),i.fillStyle=n?"#3c3c3c":"#0e141c",i.fill();const f=u=>{i.beginPath(),u.forEach(([d,m],v)=>v?i.lineTo(s(d),r(m)):i.moveTo(s(d),r(m))),i.closePath(),i.fillStyle=n?"#3c3c3c":"#0b1017",i.fill(),n||(i.strokeStyle="#8f96a2",i.lineWidth=2,i.stroke())};f([[1.55,.86],[2.45,.9],[2.5,.985],[1.75,.985]]),f([[2.05,.73],[2.95,.74],[2.95,.88],[1.75,.84]]),f([[3.05,.74],[3.65,.75],[3.6,.86],[3.05,.88]])}function Cx(){const e=n=>Tn(2048,1024,s=>{const r=document.createElement("canvas");if(r.width=2048,r.height=512,Ax(r.getContext("2d"),2048,512,n),s.drawImage(r,0,512),s.save(),s.translate(0,512),s.scale(1,-1),s.drawImage(r,0,0),s.restore(),!n){const a=o=>{s.save();const l=7.4/bn*2048,c=.755;o?(s.translate(l+198,c*512),s.rotate(Math.PI)):s.translate(l,512+(1-c)*512),s.scale(.66,1),s.font='italic 800 74px "Helvetica Neue", Arial, sans-serif',s.fillStyle=xc,s.textBaseline="middle",s.fillText("FLARE",0,0),s.fillStyle=Xa,s.fillRect(0,44,300,7),s.restore()};a(!1),a(!0)}},!n);return{map:e(!1),bump:e(!0)}}function Rx(){return Tn(512,512,(i,t,e)=>{i.fillStyle=Xa,i.fillRect(0,0,t,e);const n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,170,90,0.25)"),n.addColorStop(1,"rgba(120,30,0,0.2)"),i.fillStyle=n,i.fillRect(0,0,t,e),i.fillStyle=_c,i.beginPath(),i.moveTo(t*.02,e*.98),i.lineTo(t*.24,e*.98),i.lineTo(t*.86,e*.02),i.lineTo(t*.64,e*.02),i.fill()})}function Px(){return Tn(128,128,(i,t,e)=>{i.fillStyle="#1b1d21",i.fillRect(0,0,t,e),i.strokeStyle="#e8e8e8",i.lineWidth=14,i.beginPath(),i.moveTo(0,e),i.lineTo(t,0),i.stroke()})}function Lx(){return Tn(64,64,(i,t)=>{const e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.75)"),e.addColorStop(.5,"rgba(255,255,255,0.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)})}new Nt(xc),new Nt(Xa),new Nt(_c);function Dx(i,t){return 5*t*(.2969*Math.sqrt(i)-.126*i-.3516*i*i+.2843*i*i*i-.1036*i*i*i*i)}function Ol(i,t){return i<.4?t/(.4*.4)*(2*.4*i-i*i):t/((1-.4)*(1-.4))*(1-2*.4+2*.4*i-i*i)}function Dn(i,t,e){return new D(i.le.x,i.le.y,i.le.z+t*i.chord).addScaledVector(i.thick,e*i.chord)}function zi(i,t,e){return Ol(t,i.camber)+(e?1:-1)*Dx(t,i.tc)}function xr(i,t,e=1){const n=[];for(let s=0;s<=t;s++){const r=e*.5*(1+Math.cos(Math.PI*s/t));n.push(Dn(i,r,zi(i,r,!0)))}for(let s=1;s<=t;s++){const r=e*.5*(1-Math.cos(Math.PI*s/t));n.push(Dn(i,r,zi(i,r,!1)))}return n}function Ix(i,t,e){const n=t.clone().sub(i).normalize(),s=e.clone().addScaledVector(n,-e.dot(n)).normalize(),r=new D().crossVectors(n,s);return new Qt().makeBasis(n,s,r).setPosition(i)}function _r(i,t,e,n,s){const r=u=>{const d=[];for(let v=0;v<=5;v++){const g=e+(1-e)*v/5;d.push(Dn(u,g,zi(u,g,!0)))}for(let v=4;v>=0;v--){const g=e+(1-e)*v/5;d.push(Dn(u,g,zi(u,g,!1)))}return d.push(Dn(u,e-.022,Ol(e,u.camber))),d},a=[r(i),r(t)],o=Oi(a,{capStart:!0,capEnd:!0,uv:s?(u,d,m)=>s(m):void 0}),l=u=>Dn(u,e+.02,Ol(e,u.camber)),c=Ix(l(i),l(t),i.thick);o.applyMatrix4(c.clone().invert());const h=new we;h.applyMatrix4(c);const f=new Jt(o,n);return f.castShadow=!0,f.receiveShadow=!0,h.add(f),{pivot:h,surface:f}}function Ux(i,t,e,n,s){const a=Dn(i,e,zi(i,e,!0)+.012/i.chord),o=Dn(t,e,zi(t,e,!0)+.012/t.chord),l=Dn(i,n,zi(i,n,!0)+.012/i.chord),c=o.clone().sub(a),h=c.length();c.normalize();const f=l.clone().sub(a),u=f.length(),d=f.addScaledVector(c,-f.dot(c)).normalize(),m=new D().crossVectors(d,c),v=Wt(h,.03,u);v.translate(h/2,.015,u/2);const g=new we;g.applyMatrix4(new Qt().makeBasis(c,m,d).setPosition(a));const p=new Jt(v,s);return p.castShadow=!0,g.add(p),{pivot:g,surface:p}}const zl={id:"fl220",name:"FL-220",mass:62e3,wingArea:122.6,span:35.8,cl0:1.1,clAlpha:5.5,alphaStall:16.5*Lt,cd0:.085,kInduced:.042,cySide:.9,maxThrust:24e4,idleThrust:.06,spoolTime:1.3,rollOmega:2.3,rollZeta:.95,pitchOmega:1.9,pitchZeta:1,yawTau:.55,trimPitch:3*Lt,maxPitchUp:12*Lt,maxPitchDown:-10*Lt,vApp:135*ie,vRef:131*ie,brakeMu:.42,turbulenceGain:1,main:{x:3.8,y:-3.73,z:1.6,k:127e4,c:15e4,travel:.45,wheelR:.57},nose:{x:0,y:-3.73,z:-11.6,k:32e4,c:5e4,travel:.4,wheelR:.38},strikes:[["wing",17.6,.9,5.2],["wing",-17.6,.9,5.2],["engine",5.75,-2.95,-4.2],["engine",-5.75,-2.95,-4.2],["tail",0,-.35,15.6],["belly",0,-2.15,0],["nose",0,-2.1,-14.5]]},Nx={fl220:zl},ud={beginner:{label:"Beginner",maxBank:25*Lt,autoThrottle:!0,stallProtection:!0,decrab:1,windScale:.75,turbScale:.4,shear:0,guidance:!0,sensitivity:.9},advanced:{label:"Advanced",maxBank:32*Lt,autoThrottle:!0,stallProtection:!1,decrab:.8,windScale:1,turbScale:.85,shear:0,guidance:!0,sensitivity:1},expert:{label:"Expert",maxBank:40*Lt,autoThrottle:!0,stallProtection:!1,decrab:.6,windScale:1.3,turbScale:1.25,shear:1,guidance:!1,sensitivity:1.1}},ne={name:"LAKESHORE CITY",ident:"27",headingDeg:270,length:2800,width:45,aimDistance:300,glideDeg:3},Ti={deadZoneDeg:1.5,rollRangeDeg:16,pitchRangeDeg:13,smoothingTau:.055,spikeDeg:24},Vn={smoothness:[[0,35],[60,35],[100,33.5],[180,31],[250,27],[350,20],[500,10],[700,3],[1e3,0]],centreline:[[0,25],[.5,25],[1,24],[2,22],[4,18],[7,12],[12,5],[18,0]],zone:[[0,0],[60,4],[150,11],[230,15],[450,15],[560,12],[720,7],[900,3],[1100,0]],heading:[[0,10],[1,10],[2,9],[4,6],[7,2],[10,0]],speed:[[0,10],[3,9],[8,5],[15,1],[20,0]],speedWindowKt:8,bank:[[0,3],[1,3],[3,2],[6,.5],[8,0]],crashFpm:1e3,ratings:[[98,"LEGENDARY"],[95,"BUTTER LANDING"],[90,"EXCELLENT LANDING"],[80,"SMOOTH LANDING"],[70,"SAFE LANDING"],[50,"FIRM LANDING"],[0,"ROUGH LANDING"]]},Fx={low:{maxPixelRatio:1,shadowSize:1024,trees:5e3,terrainGrid:769,clouds:14,bloom:!1,reflections:128},medium:{maxPixelRatio:1.5,shadowSize:1024,trees:1e4,terrainGrid:769,clouds:22,bloom:!1,reflections:256},high:{maxPixelRatio:2,shadowSize:2048,trees:18e3,terrainGrid:1153,clouds:30,bloom:!0,reflections:256},ultra:{maxPixelRatio:2.5,shadowSize:2048,trees:28e3,terrainGrid:1153,clouds:38,bloom:!0,reflections:512}},Ox=1/120;function zx(i,t,e){const n=new we,s=[[.55,-.5],[.86,-.52],[.97,-.34],[1,0],[.97,.34],[.86,.52],[.55,.5]].map(([l,c])=>new ot(l*i,c*t)),r=new ka(s,28);r.rotateZ(Math.PI/2);const a=new Jt(r,e.tire);a.castShadow=!0;const o=new xn;o.add(Me(i*.56,i*.56,t*.86,20),e.hub,Ut(0,0,0,0,0,Math.PI/2)),o.add(Me(i*.2,i*.24,t*1.08,12),e.hub,Ut(0,0,0,0,0,Math.PI/2));for(let l=0;l<6;l++){const c=l/6*Math.PI*2;o.add(Me(i*.07,i*.07,t*.9,6),e.dark,Ut(0,Math.cos(c)*i*.38,Math.sin(c)*i*.38,0,0,Math.PI/2))}return n.add(a),o.build(n),n}function Lo(i,t,e){const n=i==="main"?zl.main:zl.nose,s=i==="main",r=new we,a=s?-1.12:-1.82;r.position.set(s?t*n.x:0,a,n.z);const o=n.y+n.wheelR-a,l=s?.15:.1,c=s?.088:.06,h=s?1.25:.95,f=new xn;f.add(Me(l,l,h,16),e.strut,Ut(0,-h/2,0)),f.add(Me(l*1.18,l*1.18,.09,16),e.hub,Ut(0,-h,0)),f.add(Me(.018,.018,h*.9,6),e.dark,Ut(l*.9,-h/2,l*.6)),s?(f.add(Me(.05,.05,1.25,8),e.strut,Ut(-t*.5,-.45,.05,0,0,-t*1)),f.add(Me(.04,.04,.9,8),e.strut,Ut(0,-.5,.36,.75,0,0)),f.add(Wt(.04,1.35,.95),e.white,Ut(t*.27,-.72,0))):(f.add(Wt(.03,.62,1.7),e.white,Ut(.36,-.28,.25,0,0,.16)),f.add(Wt(.03,.62,1.7),e.white,Ut(-.36,-.28,.25,0,0,-.16)),f.add(Me(.035,.035,.9,8),e.strut,Ut(0,-.4,.33,.8,0,0)),f.add(Wt(.2,.12,.1),e.dark,Ut(0,-.85,-.14))),f.build(r,{cast:!0});const u=new we;r.add(u);const d=new xn,m=-h+.55;d.add(Me(c,c,m-o,14),e.chrome,Ut(0,(m+o)/2,0));const v=s?.47:.25;d.add(Me(c*.85,c*.85,v*2,12),e.hub,Ut(0,o,0,0,0,Math.PI/2)),d.add(Wt(c*2.6,c*2.4,c*2.6),e.hub,Ut(0,o+c*.4,0)),d.build(u,{cast:!0});const g=[];for(const R of[-1,1]){const T=zx(n.wheelR,s?.42:.22,e);T.position.set(R*v,o,0),u.add(T),g.push(T)}const p=Wt(s?.09:.06,1,s?.05:.04),y=new Jt(p,e.strut),M=new Jt(p,e.strut);r.add(y,M);const x={group:r,lower:u,wheels:g,linkUpper:y,linkLower:M,axleY:o};return dd(x,0,i),x}const la=new D,ca=new D,Do=new D;function $h(i,t,e){i.position.copy(t).add(e).multiplyScalar(.5);const n=e.y-t.y,s=e.z-t.z;i.scale.y=Math.hypot(n,s),i.rotation.x=Math.atan2(s,n)}function dd(i,t,e){i.lower.position.y=t;const n=e==="main",s=n?.52:.4,r=-(n?.17:.12);la.set(0,-(n?1.25:.95)+.05,r),ca.set(0,i.axleY+.2+t,r);const a=Math.min(la.y-ca.y,2*s-.01),o=Math.sqrt(Math.max(4e-4,s*s-a*a/4));Do.set(0,(la.y+ca.y)/2,r-o),$h(i.linkUpper,la,Do),$h(i.linkLower,Do,ca)}const Bl=-16.6,ha=1.98;let ua=null,qh=null;function Bx(){if(ua)return ua;const i=Cx(),t=(e,n={})=>new Bh({color:e,roughness:.34,metalness:.05,clearcoat:1,clearcoatRoughness:.07,side:Ae,...n});return ua={fuselage:t(16777215,{map:i.map,bumpMap:i.bump,bumpScale:.6}),white:t(15856372),navy:t(662584),orange:t(15886875),tail:t(16777215,{map:Rx()}),wing:new Bh({color:13225684,roughness:.36,metalness:.55,clearcoat:.5,clearcoatRoughness:.2,side:Ae}),chrome:new Xt({color:15330802,roughness:.13,metalness:1,side:Ae}),dark:new Xt({color:1316378,roughness:.7,metalness:.4,side:Ae}),tire:new Xt({color:1513498,roughness:.93,metalness:0}),hub:new Xt({color:12172740,roughness:.38,metalness:.9}),strut:new Xt({color:14146270,roughness:.45,metalness:.5}),fan:new Xt({color:5659750,roughness:.32,metalness:.95,side:Ae}),exhaust:new Xt({color:7168600,roughness:.42,metalness:.9,side:Ae}),spinner:new Xt({map:Px(),roughness:.4,metalness:.5}),nacelle:t(15330286,{roughness:.4})},ua}function kx(){const i=[],e=bn-13.2;for(let r=0;r<=18;r++){const a=Math.pow(r/18,1.6),o=ha*Math.pow(1-Math.pow(1-a,2.1),.6);i.push([a*5.4,Math.max(o,.02),-.5*Math.pow(1-a,2)])}for(let r=1;r<=14;r++)i.push([5.4+(e-5.4)*r/14,ha,0]);for(let r=1;r<=20;r++){const a=r/20,o=ha*(1-.87*Math.pow(a,1.55));i.push([e+(bn-e)*a,o,(ha-o)*.8])}const n=44,s=i.map(([r,a,o])=>{const l=[];for(let c=0;c<n;c++){const h=c/n*Math.PI*2;l.push(new D(-a*Math.sin(h),o-a*Math.cos(h)*1.03,Bl+r))}return l});return Oi(s,{capStart:!0,capEnd:!0,uv:(r,a)=>[i[r][0]/bn,a/n]})}function on(i){const t=-1.2+(i-1.2)*.091;let e,n;return i<=6.2?(e=-4.9+(i-1.2)/5*3.35,n=2.45-e):(e=-1.55+(i-6.2)*.5095,n=4+(i-6.2)/10.8*(1.6-4)),{le:new D(i,t,e),chord:n,tc:.15-(i-1.2)/15.8*.045,thick:new D(0,1,0),camber:.02}}const an=.72;function Yh(i,t){const e=new we;e.scale.x=i;const n=new xn,s=[[1.2,1],[2.099,1],[2.1,an],[3.4,an],[4.8,an],[6.2,an],[8,an],[10,an],[12.5,an],[14.2,an],[15.8,an],[15.801,1],[17,1]];n.add(Oi(s.map(([d,m])=>xr(on(d),14,m)),{capStart:!0}),t.wing);const r=on(17),a=[r],o=.9;for(let d=1;d<=6;d++){const m=Math.min(d,4)*(19.5*Math.PI)/180,v=d>4?(d-4)*.85:0,g=17+o*Math.sin(m)+Math.cos(m)*v,p=r.le.y+o*(1-Math.cos(m))+Math.sin(m)*v,y=o*m+v;a.push({le:new D(g,p,r.le.z+y*.62),chord:1.6-y*.36,tc:.09,thick:new D(-Math.sin(m),Math.cos(m),0),camber:0})}n.add(Oi(a.map(d=>xr(d,14,1)),{capEnd:!0}),t.orange);const l=[];for(const d of[2.6,4.4,6.2,9,12,15,16.8]){const m=on(d),v=xr(m,14,1),g=Dn(m,.04,0);l.push(v.slice(11,18).map(p=>p.clone().sub(g).multiplyScalar(1.035).add(g)))}n.add(Oi(l,{closed:!1}),t.chrome);for(const d of[3.7,7.6,10.7]){const m=on(d),v=new ks(1,12,8);n.add(v,t.wing,Ut(d,m.le.y-.07*m.chord-.1,m.le.z+.78*m.chord,0,0,0,.2,.3,m.chord*.3))}n.build(e,{cast:!0,receive:!0});const c=_r(on(2.1),on(6.2),an,t.wing),h=_r(on(6.2),on(12.5),an,t.wing),f=_r(on(12.5),on(15.8),an,t.wing);e.add(c.pivot,h.pivot,f.pivot);const u=[];for(let d=0;d<5;d++){const m=Ux(on(6.7+d*1.12),on(6.7+d*1.12+1.06),.57,an-.005,t.wing);e.add(m.pivot),u.push(m.surface)}return{group:e,flaps:[c.surface,h.surface],aileron:f.surface,spoilers:u}}function Gx(i,t,e,n){const s=new D(n,-1.95,-6.5),r=(u=0)=>Ut(s.x,s.y,s.z+u);t.add(oi([[.96,1],[.95,.5],[.955,.16],[.985,.03],[1.03,0],[1.08,.04],[1.12,.2],[1.15,.7],[1.16,1.4],[1.15,2.1]]),i.nacelle,r()),t.add(oi([[.953,.17],[.984,.028],[1.032,-.004],[1.084,.04],[1.124,.2]],40),i.chrome,r()),t.add(oi([[1.06,1.9],[1.06,2.9]],32),i.dark,r()),t.add(oi([[0,1.22],[.97,1.22]],32),i.dark,r()),t.add(oi([[.62,2.3],[.6,3.7],[.5,4.4],[.42,4.75]],28),i.exhaust,r()),t.add(oi([[.3,4.6],[.16,5],[0,5.35]],20),i.exhaust,r()),t.add(oi([[0,4.55],[.41,4.6]],20),i.dark,r());const a=new rd;[[.7,1],[3.3,1.12],[6.6,1.02],[6.8,.78],[4.7,.6],[4.2,.25],[2,.85]].forEach(([u,d],m)=>m?a.lineTo(u,d):a.moveTo(u,d));const o=new fc(a,{depth:.34,bevelEnabled:!1});o.translate(0,0,-.17),o.rotateY(-Math.PI/2),t.add(o,i.nacelle,r());const l=new we;l.position.set(s.x,s.y,s.z+1);const c=new xn;for(let u=0;u<22;u++){const d=Wt(.035,.64,.27);d.translate(0,.635,0),d.rotateY(.6),d.rotateZ(u/22*Math.PI*2),c.add(d,i.fan)}const h=new Ga(.33,.62,24);h.rotateX(-Math.PI/2),c.add(h,i.spinner,Ut(0,0,-.26)),c.build(l),e.add(l);const f=new Jt(oi([[1.15,2.1],[1.11,2.8],[1,3.5],[.9,3.95],[.86,3.95],[.9,3],[.96,2.1]],40),i.nacelle);return f.position.copy(s),f.castShadow=!0,e.add(f),{fan:l,sleeve:f}}function fd(){const i=Bx();qh??(qh=Lx());const t=new we,e=new xn;e.add(kx(),i.fuselage),e.add(new ks(1,24,14),i.navy,Ut(0,-1.38,-.9,0,0,0,2.15,.95,6.6)),e.add(Me(.2,.24,.5,14),i.dark,Ut(0,1.38,Bl+bn-.15,Math.PI/2)),e.add(Wt(.04,.42,.5),i.white,Ut(0,2.22,-7)),e.add(Wt(.04,.36,.42),i.white,Ut(0,2.2,3.5)),e.add(Wt(.04,.3,.4),i.navy,Ut(0,-2.2,-9));const n=p=>({le:new D(p,.95+(p-.5)*.1,15.9+(p-.5)*.6),chord:3.7-(p-.5)/5.9*2.25,tc:.1,thick:new D(0,1,0),camber:0}),s=[];for(const p of[1,-1]){const y=new we;y.scale.x=p;const M=new xn;M.add(Oi([[.5,1],[.899,1],[.9,.68],[3.5,.68],[6.1,.68],[6.101,1],[6.4,1]].map(([R,T])=>xr(n(R),10,T)),{capStart:!0,capEnd:!0}),i.white),M.build(y,{cast:!0,receive:!0});const x=_r(n(.9),n(6.1),.68,i.white);y.add(x.pivot),s.push(x.surface),t.add(y)}const r=p=>({le:new D(0,p,12.4+(p-1.5)*.93),chord:6.4-(p-1.5)/6.4*3.95,tc:.1,thick:new D(1,0,0),camber:0}),a=p=>[(p.z-12.4)/8.6,(p.y-1.5)/6.4],o=[[1.5,1],[2.199,1],[2.2,.68],[5,.68],[7.6,.68],[7.601,1],[7.9,1]].map(([p,y])=>xr(r(p),10,y));e.add(Oi(o,{capEnd:!0,uv:(p,y)=>a(o[p][y%o[p].length])}),i.tail);const l=_r(r(2.2),r(7.6),.68,i.tail,a);t.add(l.pivot);const c=[],h=[];for(const p of[-5.75,5.75]){const y=Gx(i,e,t,p);c.push(y.fan),h.push(y.sleeve)}e.build(t,{cast:!0,receive:!0});const f=Yh(1,i),u=Yh(-1,i);t.add(f.group,u.group);const d=[Lo("main",-1,i),Lo("main",1,i),Lo("nose",1,i)];d.forEach(p=>t.add(p.group));const m=[],v=(p,y,M,x,R,T)=>{const E=new Ju(new lc({map:qh,color:y,blending:Ds,depthWrite:!1,transparent:!0,fog:!1}));E.position.set(x,R,T),E.scale.setScalar(M),t.add(E),m.push({sprite:E,kind:p,size:M})},g=on(17).le.y+1.9;return v("nav",16722458,.55,-18.3,g,6.4),v("nav",2293589,.55,18.3,g,6.4),v("nav",16777215,.5,0,1.4,Bl+bn+.2),v("strobe",16777215,1.5,-18.2,g-.3,6.9),v("strobe",16777215,1.5,18.2,g-.3,6.9),v("beacon",16720920,1.1,0,2.25,-2),v("beacon",16720920,1.1,0,-2.5,1.5),v("landing",16774365,1.5,-2.6,-1.35,-4.6),v("landing",16774365,1.5,2.6,-1.35,-4.6),v("landing",16774365,1.1,0,-2.75,-11.85),{root:t,wingL:u.group,wingR:f.group,aileronL:u.aileron,aileronR:f.aileron,elevatorL:s[1],elevatorR:s[0],rudder:l.surface,flaps:[...f.flaps,...u.flaps],spoilersL:u.spoilers,spoilersR:f.spoilers,fans:c,reversers:h,gear:d,lights:m}}function Hx(i){const t=new we,e=new xn;return i.root.updateMatrixWorld(!0),i.root.traverse(n=>{const s=n;if(!s.isMesh)return;const r=s.geometry.clone();if(s.matrixWorld.determinant()<0){const a=r.index?r.toNonIndexed():r,o=a.getAttribute("position").array;for(let l=0;l<o.length;l+=9)for(let c=0;c<3;c++){const h=o[l+3+c];o[l+3+c]=o[l+6+c],o[l+6+c]=h}a.deleteAttribute("normal"),e.add(a,s.material,s.matrixWorld)}else e.add(r,s.material,s.matrixWorld)}),e.build(t,{cast:!1,receive:!0}),t}class Vx{constructor(){S(this,"parts");S(this,"root");S(this,"flex",0);S(this,"prevVs",0);S(this,"nSmooth",1);S(this,"time",0);S(this,"lightBoost",0);S(this,"gearUp",!1);S(this,"gearK",0);this.parts=fd(),this.root=this.parts.root,this.root.rotation.order="YXZ"}snapGear(){this.gearK=this.gearUp?1:0}apply(t,e){e=Math.max(0,e);const n=this.parts;this.time+=e,this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(t.pitch,-t.heading,-t.roll),n.aileronR.rotation.x=-t.aileron*22*Lt,n.aileronL.rotation.x=t.aileron*22*Lt,n.elevatorL.rotation.x=n.elevatorR.rotation.x=-t.elevator*24*Lt,n.rudder.rotation.x=t.rudder*18*Lt;for(const d of n.flaps)d.rotation.x=t.flaps*33*Lt,d.position.set(0,-.14*t.flaps,.5*t.flaps);const s=t.onGround?0:gt(Math.abs(t.aileron)-.45,0,1)*.35,r=Math.max(t.spoilers,t.aileron>0?s:0),a=Math.max(t.spoilers,t.aileron<0?s:0);n.spoilersR.forEach(d=>d.rotation.x=-r*46*Lt),n.spoilersL.forEach(d=>d.rotation.x=-a*46*Lt),n.reversers.forEach(d=>d.position.z=-6.5+t.reverser*.62);const o=9+62*t.n1;n.fans.forEach(d=>d.rotation.z-=o*e),this.gearK=gt(this.gearK+(this.gearUp?e/2.2:-e*4),0,1);for(let d=0;d<3;d++){const m=n.gear[d];dd(m,t.gear[d],d===2?"nose":"main"),m.group.visible=this.gearK<.97,m.group.scale.setScalar(Math.max(.02,1-this.gearK));for(const v of m.wheels)v.rotation.x-=t.wheelSpin[d]*e}if(e>0){const d=1+(t.vs-this.prevVs)/e/Di;this.prevVs=t.vs,this.nSmooth=Fl(this.nSmooth,gt(d,0,2.5),6,e)}const l=t.onGround?-.9*Lt*(.4+.6*t.spoilers):(this.nSmooth-1)*2.2*Lt+.3*Lt;this.flex=Fl(this.flex,gt(l,-1.2*Lt,1.8*Lt),5,e),n.wingR.rotation.z=this.flex,n.wingL.rotation.z=-this.flex;const c=this.time,h=c%1.3<.06||c%1.3>.16&&c%1.3<.22?1:0,f=(c+.5)%1.05<.12?1:0,u=1+this.lightBoost*1.4;for(const d of n.lights){const m=d.kind==="strobe"?h:d.kind==="beacon"?f:1;d.sprite.visible=m>0,d.sprite.scale.setScalar(d.size*(d.kind==="landing"?1+this.lightBoost*2.2:u))}}wheelWorld(t,e){const n=this.parts.gear[t];return e.set(0,n.axleY-.5,0),n.lower.localToWorld(e)}}const da=[[500,"Five hundred"],[400,"Four hundred"],[300,"Three hundred"],[200,"Two hundred"],[100,"One hundred"],[50,"Fifty"],[40,"Forty"],[30,"Thirty"],[20,"Twenty"],[10,"Ten"],[5,"Five"]];class Wx{constructor(){S(this,"armed",da.map(()=>!0));S(this,"prevFt",1/0)}reset(t){this.prevFt=t/Un,this.armed=da.map(([e])=>this.prevFt>e)}update(t){const e=t/Un;let n=null;for(let s=0;s<da.length;s++){const[r,a]=da[s];this.armed[s]&&this.prevFt>r&&e<=r?(this.armed[s]=!1,n=a):!this.armed[s]&&e>r+60&&(this.armed[s]=!0)}return this.prevFt=e,n}}class Xx{constructor(){S(this,"ctx",null);S(this,"failed",!1);S(this,"master");S(this,"bus",{});S(this,"noise");S(this,"eng");S(this,"wind");S(this,"roll");S(this,"rain");S(this,"stall");S(this,"volumes",{master:.9,engines:.7,environment:.7,callouts:1,music:.5,ui:.7});S(this,"muted",!1);S(this,"voice",null);S(this,"voices",[]);S(this,"speechUnlocked",!1)}init(){if(!this.speechUnlocked&&"speechSynthesis"in window)try{const t=new SpeechSynthesisUtterance(" ");t.volume=0,speechSynthesis.speak(t),this.speechUnlocked=!0}catch{}if(this.ctx||this.failed){this.resume();return}try{const t=window.AudioContext||window.webkitAudioContext,e=this.ctx=new t;this.master=e.createGain();const n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination);for(const _ of["engines","environment","callouts","music","ui"])this.bus[_]=e.createGain(),this.bus[_].connect(this.master);this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const s=this.noise.getChannelData(0);let r=0;for(let _=0;_<s.length;_++){const C=Math.random()*2-1;r=(r+.02*C)/1.02,s[_]=C*.5+r*6}const a=_=>{const C=e.createBufferSource();return C.buffer=this.noise,C.loop=!0,C.playbackRate.value=.9+Math.random()*.2,C.connect(_),C.start(),C},o=(_,C,N=.7)=>{const O=e.createBiquadFilter();return O.type=_,O.frequency.value=C,O.Q.value=N,O},l=(_,C)=>{const N=e.createGain();return N.gain.value=_,N.connect(C),N},c=l(0,this.bus.engines),h=o("lowpass",180);a(h),h.connect(c);const f=l(0,this.bus.engines),u=e.createOscillator(),d=e.createOscillator();u.type="sawtooth",d.type="triangle";const m=o("bandpass",1800,2.5);u.connect(m),d.connect(m),m.connect(f),u.start(),d.start();const v=l(0,this.bus.engines),g=o("bandpass",2400,.5);a(g),g.connect(v),this.eng={rumble:c,rumbleLp:h,whine:u,whine2:d,whineGain:f,hiss:v,hissBp:g};const p=l(0,this.bus.environment),y=o("bandpass",600,.4);a(y),y.connect(p),this.wind={gain:p,bp:y};const M=l(0,this.bus.environment),x=o("lowpass",140);a(x),x.connect(M),this.roll={gain:M,lp:x},this.rain=l(0,this.bus.environment);const R=o("highpass",3500);a(R),R.connect(this.rain),this.stall=l(0,this.bus.ui);const T=e.createOscillator();T.type="square",T.frequency.value=520;const E=e.createOscillator();E.type="square",E.frequency.value=5;const L=e.createGain();L.gain.value=.5;const w=e.createGain();if(w.gain.value=.5,E.connect(L).connect(w.gain),T.connect(w).connect(o("lowpass",1800)).connect(this.stall),T.start(),E.start(),this.applyVolumes(),"speechSynthesis"in window){const _=()=>{const C=speechSynthesis.getVoices();this.voices=C.filter(N=>/^en/i.test(N.lang)).slice(0,6),this.voice=C.find(N=>/en[-_]US/i.test(N.lang)&&/Samantha|Google US|Aria|Alex|Daniel/i.test(N.name))??C.find(N=>/^en/i.test(N.lang))??null};_(),speechSynthesis.addEventListener?.("voiceschanged",_)}}catch{this.failed=!0,this.ctx=null}}setVolumes(t,e){this.volumes=t,this.muted=e,this.applyVolumes()}applyVolumes(){if(this.ctx){this.master.gain.value=this.muted?0:this.volumes.master;for(const t of Object.keys(this.bus))this.bus[t].gain.value=this.volumes[t]}}resume(){this.ctx?.resume().catch(()=>{})}suspend(){this.ctx?.suspend().catch(()=>{});try{speechSynthesis?.cancel()}catch{}}update(t,e){const n=this.ctx;if(!n)return;const s=n.currentTime,r=.08,a=e.active?1:0,o=gt(t.n1,0,1),l=t.reverser,c=(u,d)=>u.setTargetAtTime(d,s,r);c(this.eng.rumble.gain,a*(.1+.5*o+.25*l*o)),c(this.eng.rumbleLp.frequency,120+420*o+300*l),c(this.eng.whine.frequency,380+1500*o),c(this.eng.whine2.frequency,(380+1500*o)*1.503),c(this.eng.whineGain.gain,a*(.012+.035*o)),c(this.eng.hiss.gain,a*(.03+.2*o+.3*l*o)),c(this.eng.hissBp.frequency,1600+1600*o-700*l);const h=gt(t.ias/80,0,1.3);c(this.wind.gain.gain,a*.34*h*h*(t.onGround?.7:1)*(1+.5*t.spoilers)),c(this.wind.bp.frequency,300+500*h);const f=t.onGround?gt(t.gs/70,0,1):0;c(this.roll.gain.gain,a*(.75*f+gt(t.slip/30,0,.3))),c(this.roll.lp.frequency,70+150*f),c(this.rain.gain,a*.1*e.rain),c(this.stall.gain,a&&e.stall?.12:0)}burst(t,e,n,s,r,a,o=1){const l=this.ctx;if(!l)return;const c=l.createBufferSource();c.buffer=this.noise;const h=l.createBiquadFilter();h.type=e,h.Q.value=o,h.frequency.setValueAtTime(n,l.currentTime),h.frequency.exponentialRampToValueAtTime(Math.max(20,s),l.currentTime+r);const f=l.createGain();f.gain.setValueAtTime(a,l.currentTime),f.gain.exponentialRampToValueAtTime(8e-4,l.currentTime+r),c.connect(h).connect(f).connect(this.bus[t]),c.start(0,Math.random()),c.stop(l.currentTime+r+.05)}tone(t,e,n,s,r,a="sine"){const o=this.ctx;if(!o)return;const l=o.createOscillator();l.type=a,l.frequency.setValueAtTime(e,o.currentTime),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),o.currentTime+s);const c=o.createGain();c.gain.setValueAtTime(r,o.currentTime),c.gain.exponentialRampToValueAtTime(8e-4,o.currentTime+s),l.connect(c).connect(this.bus[t]),l.start(),l.stop(o.currentTime+s+.05)}touchdown(t){const e=gt(Math.abs(t)/700,.08,1.2);this.burst("environment","bandpass",2600,1500,.16+.12*e,.25+.5*e,4),this.tone("environment",95,38,.25+.25*e,.35+.9*e),this.burst("environment","lowpass",380,60,.3+.3*e,.3+.9*e)}noseTouch(){this.tone("environment",80,40,.2,.3),this.burst("environment","bandpass",2200,1400,.1,.15,4)}spoilers(){this.burst("environment","bandpass",900,500,.5,.16,1.5),this.tone("environment",220,160,.35,.05,"sawtooth")}reverse(){this.burst("engines","lowpass",300,900,1.6,.5)}crash(){this.burst("environment","lowpass",900,50,1.4,1.6),this.tone("environment",70,25,.9,1.2)}alarm(){for(let t=0;t<4;t++)setTimeout(()=>this.tone("ui",1250,950,.16,.3,"square"),t*230)}seatbelt(t){this.tone("ui",988,988,.9,.22),t&&setTimeout(()=>this.tone("ui",784,784,1.1,.22),420)}click(){this.tone("ui",880,660,.07,.12,"triangle")}success(){[660,880,1320].forEach((t,e)=>setTimeout(()=>this.tone("ui",t,t,.35,.1,"triangle"),e*110))}radio(t,e="tower"){this.burst("callouts","bandpass",1800,1800,.1,.22,2);const n=this.muted?0:this.volumes.master*this.volumes.callouts;if(!(n<=0))try{if("speechSynthesis"in window){const s=new SpeechSynthesisUtterance(t.replace(/\b(\d)(\d)(\d)\b/g,"$1 $2 $3")),r=this.voices,a=e==="tower"?0:e==="you"?1:2+e.length%2;if(r.length&&(s.voice=r[a%r.length]),s.rate=e==="tower"?1.15:1.22,s.pitch=e==="tower"?1:e==="you"?1.25:e==="kestrel"?.7:.85,s.volume=gt(n*(e==="tower"||e==="you"?1:.75),0,1),speechSynthesis.pending&&e!=="tower")return;speechSynthesis.speak(s)}}catch{}}callout(t){const e=this.muted?0:this.volumes.master*this.volumes.callouts;if(!(e<=0)){try{if("speechSynthesis"in window){const n=new SpeechSynthesisUtterance(t);n.rate=1.25,n.pitch=.8,n.volume=gt(e,0,1),this.voice&&(n.voice=this.voice),speechSynthesis.cancel(),speechSynthesis.speak(n);return}}catch{}this.tone("callouts",1e3,1e3,.12,.2,"square")}}}const Zh={cockpit:{dist:1,height:14,lookAhead:150,lookUp:-21,fov:40},chase:{dist:1,height:14,lookAhead:150,lookUp:-21,fov:40},low:{dist:.85,height:7,lookAhead:170,lookUp:-3,fov:44},high:{dist:1.4,height:30,lookAhead:140,lookUp:-26,fov:40}};class $x{constructor(){S(this,"mode","chase");S(this,"yaw",0);S(this,"pos",new D);S(this,"look",new D);S(this,"roll",0);S(this,"cfg",{...Zh.chase});S(this,"shake",0);S(this,"init",!1);S(this,"orbit",0);S(this,"eul",new Qe(0,0,0,"YXZ"));S(this,"q",new Je)}nextMode(){const t=["chase","cockpit","low","high"];return this.mode=t[(t.indexOf(this.mode)+1)%t.length],this.mode}reset(){this.init=!1,this.shake=0}addShake(t){this.shake=Math.max(this.shake,t)}cockpit(t,e,n,s,r){const a=t.aspect<1?78:58;(Math.abs(t.fov-a)>.01||t.near!==.5)&&(t.fov=a,t.near=.5,t.updateProjectionMatrix()),this.eul.set(e.pitch-.05,-e.heading,-e.roll),this.q.setFromEuler(this.eul),this.init?t.quaternion.slerp(this.q,1-Math.exp(-n*14)):t.quaternion.copy(this.q);const o=Math.sin(e.heading)*Math.cos(e.pitch),l=Math.sin(e.pitch),c=-Math.cos(e.heading)*Math.cos(e.pitch);this.shake=Math.max(0,this.shake-n*1.8);const h=this.shake*.12+(e.onGround?gt(e.gs/70,0,1)*.02:0)+r*.02;t.position.set(e.x+o*14.6+h*ke(s*17,1),e.y+l*14.6+1+h*ke(s*21,2),e.z+c*14.6),this.pos.copy(t.position),this.yaw=e.heading,this.init=!0}update(t,e,n,s,r,a){if(this.mode==="cockpit"){this.cockpit(t,e,n,s,r);return}const o=Zh[this.mode],l=this.init?1-Math.exp(-n*3):1;for(const N of["dist","height","lookAhead","lookUp","fov"])this.cfg[N]+=(o[N]-this.cfg[N])*l;const c=t.aspect<1,h=c?62:this.cfg.fov,f=Math.tan(h*Math.PI/360)*t.aspect,d=gt(18/(f*(c?.8:.58))*this.cfg.dist,30,95);(Math.abs(t.fov-h)>.01||t.near!==2)&&(t.near=2,t.fov=h,t.updateProjectionMatrix());const m=e.heading+this.orbit;this.init||(this.yaw=m,this.roll=0),this.yaw+=Fa(m-this.yaw)*(1-Math.exp(-n*2.4)),this.roll=Fl(this.roll,e.roll*.07,2.5,n);const v=Math.sin(this.yaw),g=-Math.cos(this.yaw),p=c?2.4*this.cfg.height*(d/80):this.cfg.height*(d/46),y=e.x-v*d,M=e.y+p,x=e.z-g*d;this.init||this.pos.set(y,M,x);const R=1-Math.exp(-n*7);this.pos.x+=(y-this.pos.x)*R,this.pos.z+=(x-this.pos.z)*R,this.pos.y+=(M-this.pos.y)*(1-Math.exp(-n*3.2));const T=a(this.pos.x,this.pos.z)+2.2;this.pos.y<T&&(this.pos.y=T);const E=e.x+v*this.cfg.lookAhead,L=e.y+this.cfg.lookUp+(c?3:0),w=e.z+g*this.cfg.lookAhead;this.init||this.look.set(E,L,w),this.look.lerp(new D(E,L,w),1-Math.exp(-n*5)),this.init=!0,this.shake=Math.max(0,this.shake-n*1.8);const _=e.onGround?gt(e.gs/70,0,1)*.05:0,C=this.shake*.5+_+r*.05;t.position.set(this.pos.x+C*ke(s*17,1),this.pos.y+C*ke(s*21,2)+r*.25*ke(s*.9,3),this.pos.z+C*.5*ke(s*19,4)),t.up.set(Math.sin(this.roll)*Math.cos(this.yaw),Math.cos(this.roll),Math.sin(this.roll)*Math.sin(this.yaw)),t.lookAt(this.look)}}const qx=["Chase","Runway side","Tower","Runway front","Landing gear","Wing","Overhead","Tracking"],Yx=new D;class Zx{constructor(){S(this,"view","Runway side");S(this,"pos",new D);S(this,"look",new D);S(this,"init",!1);S(this,"spotZ",-420)}reset(){this.init=!1}update(t,e,n,s){const r=Math.sin(e.heading),a=-Math.cos(e.heading),o=Math.cos(e.heading),l=Math.sin(e.heading),c=this.pos,h=this.look,f=Math.min(1,t.aspect);let u=38,d=!1,m=1;const v=Yx.set(e.x,e.y,e.z);switch(this.view){case"Chase":c.set(e.x-r*52,e.y+11,e.z-a*52),h.set(e.x+r*140,e.y+5,e.z+a*140);break;case"Runway side":{c.set(-70,2.1,this.spotZ),h.copy(v),h.y-=1;const g=c.distanceTo(v);u=gt(2*Math.atan(21/g/f)*180/Math.PI,3,70),d=!0;break}case"Tower":{c.set(-340,40.5,-640),h.copy(v),u=gt(2*Math.atan(26/c.distanceTo(v)/f)*180/Math.PI,2.5,40),d=!0;break}case"Runway front":{c.set(.6,1.6,Math.min(-650,e.z-420)),h.copy(v),u=gt(2*Math.atan(30/c.distanceTo(v)/f)*180/Math.PI,4,40),d=!0;break}case"Landing gear":c.set(e.x+o*8.5-r*3.5,e.y-2.3,e.z+l*8.5-a*3.5),h.set(e.x+o*1.5-r*1.5,e.y-3.2,e.z+l*1.5-a*1.5),u=44,m=.3,d=!0;break;case"Wing":c.set(e.x+o*2.6+r*3.5,e.y+1.1-e.roll*2.6,e.z+l*2.6+a*3.5),h.set(e.x+o*16-r*30,e.y-4-e.roll*16,e.z+l*16-a*30),u=62,m=.3,d=!0;break;case"Overhead":c.set(e.x-r*8,e.y+85,e.z-a*8),h.set(e.x+r*10,e.y,e.z+a*10),u=36;break;case"Tracking":{const g=s*.12+.6;c.set(e.x+Math.cos(g)*58,Math.max(e.y+6+5*Math.sin(s*.2),3),e.z+Math.sin(g)*58),h.copy(v),u=34;break}}d||!this.init?(t.position.copy(c),this.init=!0):t.position.lerp(c,1-Math.exp(-n*6)),t.position.y<1.2&&(t.position.y=1.2),(Math.abs(t.fov-u)>.01||t.near!==m)&&(t.fov=u,t.near=m,t.updateProjectionMatrix()),t.up.set(0,1,0),t.lookAt(h)}}const Io=54;class Kx{constructor(){S(this,"group",new we);S(this,"wings",[]);S(this,"off",[]);S(this,"m",new Qt);S(this,"q",new Je);S(this,"e",new Qe(0,0,0,"YXZ"));S(this,"p",new D);S(this,"s",new D(1,1,1));const t=new mi({color:16052712,side:Ae});for(const n of[-1,1]){const s=new ue;s.setAttribute("position",new pe(new Float32Array([0,0,.45,n*2.1,0,.05,0,0,-.5,0,0,-.5,n*2.1,0,.05,n*1.2,0,-.35]),3));const r=new Yn(s,t,Io);r.frustumCulled=!1,this.wings.push(r),this.group.add(r)}const e=qe(4471);for(let n=0;n<Io;n++){const s=e()*Math.PI*2,r=Math.sqrt(e())*26;this.off.push(Math.cos(s)*r,(e()-.5)*16,Math.sin(s)*r,e()*6.28,.8+e()*.5)}this.group.visible=!1}update(t,e){if(this.group.visible=!!t,!!t){for(let n=0;n<Io;n++){const s=n*5,r=this.off[s+3],a=this.off[s+4],o=r+e*.25*a;this.p.set(t.x+this.off[s]+Math.sin(e*.5*a+r)*4,t.y+this.off[s+1]+Math.sin(e*.8+r)*1.5,t.z+this.off[s+2]+Math.cos(e*.45*a+r)*4);const l=Math.sin(e*7*a+r)*.6;for(let c=0;c<2;c++)this.e.set(0,o,(c===0?1:-1)*l),this.q.setFromEuler(this.e),this.m.compose(this.p,this.q,this.s),this.wings[c].setMatrixAt(n,this.m)}for(const n of this.wings)n.instanceMatrix.needsUpdate=!0}}}const mn=220,Rs=-8600,Ps=-10200,ye=79,ws=81,pd=["park","homes","shops","industry","towers","plaza"],Vi=0,Ar=1,In=2,Ni=3,Hs=4,Vs=5,qi=[];qi[Vi]=[Vi,Ar,In,Hs,Vs];qi[Ar]=[Ar,Vi,In];qi[In]=[In,Ar,Vi,Ni,Hs,Vs];qi[Ni]=[Ni,In];qi[Hs]=[Hs,In,Vs,Vi];qi[Vs]=[Vs,Hs,In,Vi];const jx=qi.map(i=>i.reduce((t,e)=>t|1<<e,0)),Jx=63,Qx=i=>{let t=0;for(let e=i;e;e&=e-1)t++;return t};let t_=null;function md(i,t){return Math.min(ui(i,t),ui(i-100,t-100),ui(i+100,t-100),ui(i-100,t+100),ui(i+100,t+100))}const kl=(i,t)=>Math.abs(i)<950?0:Math.max(1-xe(450,1500,Math.hypot(i-Xs.x,t-Xs.z)),.42*(1-xe(300,800,Math.hypot(i-1900,t+1500))));function e_(i=20261225){const t=ye*ws,e=new Int8Array(t).fill(-1),n=new Uint8Array(t),s=qe(i),r=new Float32Array(6);for(let h=0;h<ws;h++)for(let f=0;f<ye;f++){const u=Rs+f*mn,d=Ps+h*mn,m=h*ye+f;if(md(u,d)<.05)continue;let v=Jx;kl(u,d)<.06&&(v&=-49),n[m]=v}const a=[],o=[[1,0],[-1,0],[0,1],[0,-1]],l=h=>{for(a.push(h);a.length;){const f=a.pop(),u=f%ye,d=(f-u)/ye;let m=0;for(let v=0;v<6;v++)n[f]&1<<v&&(m|=jx[v]);for(const[v,g]of o){const p=u+v,y=d+g;if(p<0||y<0||p>=ye||y>=ws)continue;const M=y*ye+p;if(!n[M]||e[M]>=0)continue;const x=n[M]&m;x!==n[M]&&(n[M]=x||1<<In,a.push(M))}}};let c=0;for(const[h,f]of[[4300,-5200],[5300,1300],[-5700,900],[3e3,-7700],[-4900,-7e3],[-6200,-3300]]){const u=Math.round((h-Rs)/mn),d=Math.round((f-Ps)/mn),m=d*ye+u;!n[m]||!(n[m]&1<<Ni)||(e[m]=Ni,n[m]=1<<Ni,l(m),c++)}for(;;){let h=-1,f=99,u=0;for(let R=0;R<t;R++){if(!n[R]||e[R]>=0)continue;const T=Qx(n[R]);T<f?(f=T,h=R,u=1):T===f&&s()<1/++u&&(h=R)}if(h<0)break;const d=h%ye,m=(h-d)/ye,v=Rs+d*mn,g=Ps+m*mn,p=kl(v,g),y=Math.hypot(v,g+1400)>4300;r[Vi]=.5,r[Ar]=1.9*(1-p),r[In]=.55+1.4*p,r[Ni]=p>.05?0:y?.3:.05,r[Hs]=7*p*p,r[Vs]=3.5*p;for(const[R,T]of o){const E=d+R,L=m+T;if(E<0||L<0||E>=ye||L>=ws)continue;const w=e[L*ye+E];w>=0&&(r[w]*=[2.1,1.6,1.7,2.3,2.4,1.8][w])}let M=0;for(let R=0;R<6;R++)n[h]&1<<R||(r[R]=0),M+=r[R];let x=In;if(M>0){let R=s()*M;for(let T=0;T<6;T++)if(R-=r[T],r[T]>0&&R<=0){x=T;break}}else for(let R=0;R<6;R++)if(n[h]&1<<R){x=R;break}e[h]=x,n[h]=1<<x,l(h),c++}return{zone:e,steps:c}}function gd(){return t_??(t_=e_())}function n_(i,t){const e=Math.round((i-Rs)/mn),n=Math.round((t-Ps)/mn);if(e<0||n<0||e>=ye||n>=ws)return null;const s=gd().zone[n*ye+e];return s<0?null:pd[s]}const Ve=-1.6,Ws=4107;function yc(i,t){const e=1-xe(820,1350,Math.abs(i-90)),n=xe(-4100,-3600,t)*(1-xe(40,120,t));return e*n}function Gl(i){return 600+46*Hi(i/340,3.3,3,Ws+5)+26*Va(i/90,9.1,Ws+6)}function Fi(i,t){const e=Hi(t/900,i/900,3,Ws+9),n=1-xe(2150+420*e,3150+420*e,Math.abs(i)),s=xe(Gl(i),Gl(i)+85,t),r=1-xe(6300,7100,t+500*e);return s*n*r}const $a=330,Mc=24,vd=-430,Ii=0,Xs={x:-2300,z:-3300},xd=(i,t)=>i>-520&&i<820&&t>-3450&&t<170;function ui(i,t){return xd(i,t)||Math.abs(t-$a)<Mc+26||Math.abs(i)<150&&t>0&&t<700||t>Gl(i)-60&&Fi(i,t+60)>0||Fi(i,t)>0?0:1-xe(5600,8600,Math.hypot(i,t+1400))}function Hl(i,t){return n_(i,t)==="park"}function Ke(i,t){const e=yc(i,t),n=Fi(i,t);if(e>=.9999&&n<=0)return 0;const s=Math.hypot(i,t+1400);let r=Ii+xe(9500,17e3,s)*(30+150*(.5+.5*Hi(i/3200,t/3200,3,Ws+3)));return r=_e(r,0,e),n>0&&(r=_e(r,-26-10*Hi(i/500,t/500,2,Ws+10),n)),r}function _d(i,t,e,n){if(e<Ve+1.6||e>1180||n>.5||Math.abs(i-90)<760&&t>-3550&&t<60||Math.abs(i)<95&&t>=60&&t<400||Math.abs(t-$a)<Mc+30)return 0;if(ui(i,t)>.04)return Hl(i,t)?.7:0;if(Math.hypot(i,t+1400)<5600)return Math.abs(i)<500&&t>0?0:.06;const s=Hi(i/520,t/520,3,Ws+20);let r=xe(-.42,-.02,s);r*=1-xe(880,1180,e),r*=1-xe(.3,.5,n);const a=1-xe(1200,3200,Math.hypot(i,t+1200));return gt(r*(.8+.2*a)+.25*a*xe(-.6,0,s),0,1)}const Uo=ne.width/2;function i_(i,t){if(t<=0&&t>=-2800&&Math.abs(i)<=Uo)return{h:0,surface:"runway"};if(t<=60&&t>=-2860&&Math.abs(i)<=Uo+7.5)return{h:0,surface:"paved"};if(i>Uo&&i<180&&(Math.abs(t+62)<20||Math.abs(t+950)<20||Math.abs(t+1400)<20||Math.abs(t+1850)<20||Math.abs(t+2738)<20))return{h:0,surface:"paved"};const e=Ke(i,t);return e<Ve?{h:Ve,surface:"water"}:yc(i,t)>.98?Math.abs(i-180)<11.5&&t<-40&&t>-2760?{h:0,surface:"paved"}:i>230&&i<430&&t<-520&&t>-1280?{h:0,surface:"paved"}:{h:e,surface:"grass"}:{h:e,surface:e>40?"terrain":"grass"}}function Rn(i,t,e,n,s,r,a,o,l){const c=new $i(i,t,e).toNonIndexed();c.translate(n,s,r);const h=c.getAttribute("position").count,f=new Float32Array(h*3);for(let u=0;u<h;u++)f[u*3]=a,f[u*3+1]=o,f[u*3+2]=l;return c.setAttribute("color",new pe(f,3)),c}function s_(){const i=[[-.85,-1.35],[.85,-1.35],[-.85,1.35],[.85,1.35]].map(([t,e])=>Rn(.28,.66,.66,t,.33,e,.04,.04,.04));return Wa([Rn(1.85,.62,4.5,0,.62,0,1,1,1),Rn(1.66,.55,2.3,0,1.2,.25,.16,.2,.26),Rn(1.5,.14,.06,0,.72,-2.26,3,3,2.6),Rn(1.5,.12,.06,0,.78,2.26,3,.15,.1),...i])}function r_(){const i=[[-1.1,-4.6],[1.1,-4.6],[-1.1,2.2],[1.1,2.2],[-1.1,3.6],[1.1,3.6]].map(([t,e])=>Rn(.35,1,1,t,.5,e,.04,.04,.04));return Wa([Rn(2.5,2.9,10,0,2.4,1.2,1,1,1),Rn(2.4,2.3,2.2,0,1.75,-5.2,.5,.52,.56),Rn(2,.18,.06,0,.95,-6.32,3,3,2.6),Rn(2.2,.16,.06,0,1.1,6.22,3,.15,.1),...i])}const No=7600,Fo=3300,fa=[15921906,14277340,1842464,2829875,9080210,11735579,2047882,10263708,15196884,3104068,15790320,4474960];class a_{constructor(t=300,e=46,n=26){S(this,"group",new we);S(this,"meshes");S(this,"cars",[]);S(this,"m",new Qt);S(this,"q",[new Je,new Je,new Je,new Je]);S(this,"p",new D);S(this,"one",new D(1.3,1.3,1.3));const s=new Xt({vertexColors:!0,roughness:.45,metalness:.35}),r=new Yn(s_(),s,t+n),a=new Yn(r_(),s,e);this.meshes=[r,a];const o=new D(0,1,0);[-Math.PI/2,Math.PI/2,0,Math.PI].forEach((f,u)=>this.q[u].setFromAxisAngle(o,f));const l=qe(5150),c=new Nt;let h=0;for(let f=0;f<t+e;f++){const u=f>=t,d=l()<.5?1:-1,m=u?2+Math.floor(l()*2):Math.floor(l()*4),v=u?24+l()*3:33-m*2.2+l()*3;this.cars.push({mesh:u?1:0,idx:u?f-t:h++,road:0,lane:m,dir:d,s0:l()*No,v}),c.setHex(u?[16053492,15328472,2903962,11871007,16237873][Math.floor(l()*5)]:fa[Math.floor(l()*fa.length)]),(u?a:r).setColorAt(u?f-t:h-1,c)}for(let f=0;f<n;f++){const u=l()<.5?1:-1;this.cars.push({mesh:0,idx:h++,road:1,lane:Math.floor(l()*2),dir:u,s0:l()*Fo,v:15+l()*5}),c.setHex(fa[Math.floor(l()*fa.length)]),r.setColorAt(h-1,c)}for(const f of this.meshes)f.frustumCulled=!1,f.castShadow=!0,this.group.add(f);this.update(0)}update(t){for(const e of this.cars){let n;if(e.road===0){const s=(e.s0+e.v*t)%No-No/2;this.p.set(e.dir*s,Ii+.14,$a+e.dir*(3+e.lane*6)),n=e.dir>0?0:1}else{const s=(e.s0+e.v*t)%Fo-Fo/2;this.p.set(vd+e.dir*(1.9+e.lane*3.75),.12,-1550-e.dir*s),n=e.dir>0?2:3}this.m.compose(this.p,this.q[n],this.one),this.meshes[e.mesh].setMatrixAt(e.idx,this.m)}for(const e of this.meshes)e.instanceMatrix.needsUpdate=!0}}const Oo=[[.72,.7,.66],[.6,.59,.56],[.8,.78,.74],[.52,.52,.52]],Kh=[[.55,.3,.24],[.62,.4,.31],[.45,.27,.22],[.7,.56,.42]],o_=[[.3,.42,.55],[.26,.34,.4],[.4,.52,.58],[.48,.4,.3],[.22,.3,.3]],l_=[[.78,.8,.82],[.62,.68,.74],[.82,.8,.72],[.5,.56,.5]],jh=[[.9,.88,.82],[.82,.76,.64],[.6,.36,.28],[.74,.78,.8],[.86,.8,.7]],c_=[[.22,.22,.24],[.32,.22,.17],[.45,.24,.17],[.28,.3,.33]],pa={x:Xs.x-380,z:Xs.z+520,r:14,h:450};let zo=null;const Vl=(i,t)=>Math.round((t-Ps)/mn)*ye+Math.round((i-Rs)/mn);function yd(){if(zo)return zo;const i=qe(8812),t=d=>d[Math.floor(i()*d.length)],e=[],n=[],s=[],r={},a=gd(),o=(d,m,v,g,p,y,M,x)=>e.push({x:d,z:m,w:v,d:g,y0:p,y1:y,tint:M,glass:x,seed:i()}),l=(d,m,v,g,p)=>{i()<.7&&o(d+(i()-.5)*v*.3,m+(i()-.5)*g*.3,v*(.25+i()*.2),g*(.25+i()*.2),p,p+2.5+i()*3,[.5,.5,.52],-1)},c=(d,m,v,g,p)=>{const y=i()<.65?.85+i()*.15:.3+i()*.25,M=y>.6?t(o_):t(Oo);let x=0;if(i()<.5&&(x=10+Math.floor(i()*3)*3.3,o(d,m,Math.min(96,v*1.35),Math.min(96,g*1.35),0,x,t(Oo),.55)),p>90&&i()<.55){const R=x+(p-x)*(.55+i()*.15);o(d,m,v,g,x,R,M,y);const T=i()<.4,E=T?R+(p-R)*.6:p;o(d,m,v*.76,g*.76,R,E,M,y),T&&o(d,m,v*.5,g*.5,E,p,M,y),l(d,m,v*(T?.5:.76),g*(T?.5:.76),p)}else o(d,m,v,g,x,p,M,y),l(d,m,v,g,p)};for(let d=0;d<ye;d++)for(let m=0;m<ws;m++){const v=a.zone[m*ye+d];if(v<0)continue;const g=pd[v];if(r[g]=(r[g]??0)+1,g==="park")continue;const p=Rs+d*mn,y=Ps+m*mn,M=md(p,y),x=kl(p,y),R=Math.abs(p)<950,T=Math.hypot(p,y+1400),E=T>4200;if(s.push({x:p,z:y,tint:g==="homes"?[.2+i()*.04,.29+i()*.05,.15]:g==="plaza"?[.46,.44,.4]:g==="industry"?[.27,.27,.28]:[.31,.31,.32]}),g==="plaza"){c(p+(i()-.5)*50,y+(i()-.5)*50,36,36,80+x*190*i());continue}if(g==="homes"&&T<3400){for(let _=0;_<6;_++)for(let C=0;C<4;C++){if(i()>.55+M*.45)continue;const N=i()<.5,O=N?11+i()*5:8+i()*3,I=N?8+i()*3:11+i()*5;n.push({x:p-82+_*33+(i()-.5)*6,z:y-72+C*48+(i()-.5)*8,w:O,d:I,wall:i()<.55?3.3:6.6,roof:2.2+i()*1.6,tint:t(jh),roofTint:t(c_),alongX:N,seed:i()})}continue}const L=g==="industry"||E&&g!=="towers"?1:2,w=198/L;for(let _=0;_<L;_++)for(let C=0;C<L;C++){if(g!=="towers"&&i()>.4+M*.6)continue;const N=p-99+w*(_+.5)+(i()-.5)*w*.1,O=y-99+w*(C+.5)+(i()-.5)*w*.1;if(g==="towers")c(N,O,w*(.36+i()*.2),w*(.36+i()*.2),45+x*(40+Math.pow(i(),1.6)*250));else if(g==="shops"){const I=Math.round((R?12+i()*10:14+i()*36)/3.3)*3.3+1.2,z=w*(.42+i()*.25),F=w*(.42+i()*.25),W=i()<.45;o(N,O,z,F,0,I,t(W?Kh:Oo),W?.05+i()*.15:i()<.3?.7:.2+i()*.2),I>20&&l(N,O,z,F,I)}else g==="industry"?o(N,O,w*(.55+i()*.3),w*(.45+i()*.3),0,9+i()*6,t(l_),i()<.75?-1:.08):o(N,O,w*(.42+i()*.25),w*(.42+i()*.25),0,6.6+Math.floor(i()*3)*3.3+1,i()<.5?t(Kh):t(jh),.12)}}const h=new Map,f=new Map,u=(d,m,v)=>{const g=d.get(m);g?g.push(v):d.set(m,[v])};return e.forEach((d,m)=>u(h,Vl(d.x,d.z),m)),n.forEach((d,m)=>u(f,Vl(d.x,d.z),m)),zo={boxes:e,houses:n,pads:s,zones:r,grid:h,houseGrid:f}}function h_(i,t,e,n=0){if(t>460)return!1;if(t<pa.h&&Math.hypot(i-pa.x,e-pa.z)<pa.r+n)return!0;const s=yd();for(const r of[0,1,-1,ye,-ye,ye+1,ye-1,-ye+1,-ye-1]){const a=Vl(i,e)+r,o=s.grid.get(a);if(o)for(const c of o){const h=s.boxes[c];if(t<h.y1&&t>=h.y0-.5&&Math.abs(i-h.x)<h.w/2+n&&Math.abs(e-h.z)<h.d/2+n)return!0}const l=t<12?s.houseGrid.get(a):void 0;if(l)for(const c of l){const h=s.houses[c];if(t<h.wall+h.roof&&Math.abs(i-h.x)<h.w/2+n&&Math.abs(e-h.z)<h.d/2+n)return!0}}return!1}function u_(i){const t=new Xt({vertexColors:!0,roughness:.85,metalness:0,envMapIntensity:.9});return t.onBeforeCompile=e=>{e.uniforms.uNight=i.uNight,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 info; attribute vec4 face;
varying vec3 vWPos; varying vec3 vWN; varying vec2 vInfo; varying vec4 vFace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = position; vWN = normal; vInfo = info; vFace = face;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uNight; varying vec3 vWPos; varying vec3 vWN; varying vec2 vInfo; varying vec4 vFace;
        float win; vec3 roomGlow; float wallH; float wallRough;
        float h13(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }`).replace("#include <color_fragment>",`
        vec3 wallCol = vColor;
        vec3 N = normalize(vWN);
        vec3 T = cross(vec3(0.0, 1.0, 0.0), N);
        float glass = vInfo.x, seed = vInfo.y;
        float W = vFace.z, H = vFace.w, along = vFace.x, hy = vFace.y;
        // every building has its own bay width; bays are centred so corners stay solid
        float bayW = mix(2.6, 4.4, h13(vec3(seed * 91.0, 1.0, 2.0)));
        float fh = 3.3;
        float nb = max(1.0, floor((W - 1.0) / bayW));
        float margin = (W - nb * bayW) * 0.5;
        vec2 g = vec2((along - margin) / bayW, hy / fh);
        vec2 f = fract(g);
        float ribbon = step(0.62, h13(vec3(seed * 37.0, 5.0, 1.0))) * step(glass, 0.6) * step(0.15, glass);
        vec2 lo = mix(vec2(0.24, 0.3), vec2(0.03, 0.08), glass), hi = mix(vec2(0.76, 0.8), vec2(0.97, 0.94), glass);
        if (ribbon > 0.5) { lo.x = -1.0; hi.x = 2.0; }
        // street level: tall shopfront glazing on anything bigger than a house
        float shop = step(g.y, 1.0) * step(11.0, H) * step(0.0, glass);
        if (shop > 0.5) { lo = vec2(0.05, 0.06); hi = vec2(0.95, 0.86); }
        vec2 aa = fwidth(g) * 1.2 + 0.002;
        win = smoothstep(lo.x - aa.x, lo.x + aa.x, f.x) * smoothstep(hi.x + aa.x, hi.x - aa.x, f.x) * smoothstep(lo.y - aa.y, lo.y + aa.y, f.y) * smoothstep(hi.y + aa.y, hi.y - aa.y, f.y);
        float blur = smoothstep(0.25, 0.8, max(aa.x, aa.y));
        win = mix(win, clamp(hi.x - lo.x, 0.0, 1.0) * (hi.y - lo.y), blur);
        // no windows on corner piers, in the parapet, or on plain walls
        float body = step(0.0, g.x) * step(g.x, nb) * step(hy, H - 1.1) * step(0.0, glass);
        win *= body;
        // --- cast the view ray into the room behind this window (wall space: x along, y up, z in) ---
        vec3 Vw = normalize(vWPos - cameraPosition);
        vec3 V = vec3(dot(Vw, T), Vw.y, max(0.02, dot(Vw, -N)));
        vec3 room = vec3(bayW, fh, 4.6);
        vec3 p = vec3(along - margin, hy, 0.0);
        vec2 q = p.xy / room.xy;
        vec2 t2 = ((floor(q) + step(0.0, V.xy)) * room.xy - p.xy) / V.xy;
        float tBack = room.z / V.z;
        float t = min(min(t2.x, t2.y), tBack);
        vec3 id = vec3(floor(g), floor(seed * 977.0) + N.x * 3.0 + N.z * 7.0);
        float r1 = h13(id), r2 = h13(id + 7.3), r3 = h13(id + 19.1);
        vec3 paint = mix(vec3(0.82, 0.78, 0.7), vec3(0.55, 0.66, 0.74), r2) * (0.75 + 0.25 * r3);
        vec3 hit = p + V * t;
        vec3 rc;
        if (t == tBack) {
          float by = fract(hit.y / room.y), bx = fract(hit.x / room.x + r1);
          rc = paint * (by < 0.34 ? 0.45 + 0.2 * r3 : 1.0); // furniture along the bottom
          if (r3 > 0.55 && by > 0.45 && by < 0.75 && bx > 0.3 && bx < 0.6) rc = vec3(0.2, 0.26, 0.34); // a picture or a screen
        } else if (t == t2.y) rc = V.y > 0.0 ? vec3(0.9) : mix(vec3(0.36, 0.27, 0.19), vec3(0.4, 0.4, 0.42), r2);
        else rc = paint * 0.72;
        rc *= 1.0 - 0.5 * clamp(t / 7.5, 0.0, 1.0);
        if (r1 > 0.78 && shop < 0.5) rc = vec3(0.78, 0.76, 0.7) * (0.82 + 0.18 * step(0.5, fract(f.y * 9.0))); // blinds
        float lit = step(r2, 0.12 + 0.32 * uNight) * step(0.12, r3);
        vec3 lamp = mix(vec3(1.0, 0.78, 0.5), vec3(0.75, 0.86, 1.0), step(0.8, r1));
        rc = mix(rc, vec3(0.3, 0.36, 0.44), blur);
        roomGlow = rc * lamp * lit * uNight * 1.15 * win;
        // tinted glass on curtain-wall towers; daytime rooms are dimmer than the street
        vec3 inside = rc * mix(0.42, 0.16, uNight) * mix(vec3(1.0), vColor * 1.5, smoothstep(0.5, 0.9, glass));
        // procedural noise: every bay gets its own shade and roughness; weathering streaks run down from the top
        float bay = h13(vec3(floor(g), floor(seed * 61.0)));
        float streak = 0.9 + 0.1 * h13(vec3(floor(along * 1.5), floor(seed * 53.0), 1.0));
        float grime = 1.0 - 0.18 * smoothstep(H * 0.55, H, hy) * h13(vec3(floor(along * 0.7), 3.0, floor(seed * 29.0)));
        wallCol *= streak * grime * (0.92 + 0.16 * bay);
        wallCol *= mix(1.0, 0.55, smoothstep(0.5, 0.9, glass)); // dark mullions on glass towers
        wallCol *= hy > H - 1.1 ? 0.78 : 1.0; // parapet cap
        wallCol *= 1.0 - 0.14 * (1.0 - blur) * smoothstep(0.07, 0.0, f.y) * body; // floor line
        wallCol *= 0.72 + 0.28 * smoothstep(0.0, 5.0, hy); // dirt and shade near the street
        wallRough = 0.55 + 0.4 * h13(vec3(floor(g) + 3.7, floor(seed * 61.0)));
        vec2 pj = abs(f - 0.5);
        wallH = (-0.1 * win - 0.02 * smoothstep(0.47, 0.5, max(pj.x, pj.y)) * body) * (1.0 - blur);
        diffuseColor.rgb *= mix(wallCol, inside, win);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(wallRough, 0.06, win);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // bump mapping from the height field (screen-space derivatives)
          vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
          float dhx = dFdx(wallH), dhy = dFdy(wallH);
          vec3 b1 = cross(dpy, normal), b2 = cross(normal, dpx);
          float det = dot(dpx, b1);
          normal = normalize(abs(det) * normal - sign(det) * (dhx * b1 + dhy * b2));
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += roomGlow;`)},t}class d_{constructor(){S(this,"group",new we);S(this,"uniforms",{uNight:{value:0}});S(this,"zones",{});S(this,"count",0);const t=yd();this.zones=t.zones,this.count=t.boxes.length+t.houses.length;const e=[],n=[],s=[],r=[],a=[],o=[],l=[],c=[],h=[],f=[],u=[],d=[],m=[],v=(I,z,F)=>{const W=l.length/3;for(const B of I)l.push(B[0],B[1],B[2]),c.push(z[0],z[1],z[2]),h.push(F[0],F[1],F[2]);for(let B=1;B<I.length-1;B++)f.push(W,W+B,W+B+1)},g=(I,z,F,W,B,et,rt,ft,V)=>{const mt=I-F/2,$=I+F/2,K=z-W/2,ct=z+W/2,Z=et-B,ut=[[mt,ct,$,ct,0,1,F],[$,ct,$,K,1,0,W],[$,K,mt,K,0,-1,F],[mt,K,mt,ct,-1,0,W]];for(const[vt,bt,At,tt,ht,U,yt]of ut){const nt=e.length/3;e.push(vt,B,bt,At,B,tt,At,et,tt,vt,et,bt),r.push(0,0,yt,Z,yt,0,yt,Z,yt,Z,yt,Z,0,Z,yt,Z);for(let xt=0;xt<4;xt++)n.push(ht,0,U),a.push(rt[0],rt[1],rt[2]),s.push(ft,V);o.push(nt,nt+1,nt+2,nt,nt+2,nt+3)}};for(const I of t.boxes){g(I.x,I.z,I.w,I.d,I.y0,I.y1,I.tint,I.glass,I.seed);const z=.24+.14*I.seed;v([[I.x-I.w/2,I.y1,I.z-I.d/2],[I.x-I.w/2,I.y1,I.z+I.d/2],[I.x+I.w/2,I.y1,I.z+I.d/2],[I.x+I.w/2,I.y1,I.z-I.d/2]],[0,1,0],[z,z,z*1.04])}for(const I of t.houses){g(I.x,I.z,I.w,I.d,0,I.wall,I.tint,.1,I.seed);const z=.5,F=I.x-I.w/2-z,W=I.x+I.w/2+z,B=I.z-I.d/2-z,et=I.z+I.d/2+z,rt=I.wall,ft=I.wall+I.roof,V=I.roofTint;if(I.alongX){const mt=I.d/2+z,$=Math.hypot(I.roof,mt),K=mt/$,ct=I.roof/$;v([[F,rt,et],[W,rt,et],[W,ft,I.z],[F,ft,I.z]],[0,K,ct],V),v([[W,rt,B],[F,rt,B],[F,ft,I.z],[W,ft,I.z]],[0,K,-ct],V),v([[F+z,rt,B+z],[F+z,rt,et-z],[F+z,ft,I.z]],[-1,0,0],I.tint),v([[W-z,rt,et-z],[W-z,rt,B+z],[W-z,ft,I.z]],[1,0,0],I.tint)}else{const mt=I.w/2+z,$=Math.hypot(I.roof,mt),K=mt/$,ct=I.roof/$;v([[W,rt,et],[W,rt,B],[I.x,ft,B],[I.x,ft,et]],[ct,K,0],V),v([[F,rt,B],[F,rt,et],[I.x,ft,et],[I.x,ft,B]],[-ct,K,0],V),v([[F+z,rt,et-z],[W-z,rt,et-z],[I.x,ft,et-z]],[0,0,1],I.tint),v([[W-z,rt,B+z],[F+z,rt,B+z],[I.x,ft,B+z]],[0,0,-1],I.tint)}}for(const I of t.pads){const z=u.length/3,F=Ii+.06;u.push(I.x-99,F,I.z-99,I.x+99,F,I.z-99,I.x+99,F,I.z+99,I.x-99,F,I.z+99);for(let W=0;W<4;W++)d.push(I.tint[0],I.tint[1],I.tint[2]);m.push(z,z+2,z+1,z,z+3,z+2)}const p=(I,z,F,W)=>{const B=new ue;return B.setAttribute("position",new qt(I,3)),B.setAttribute("color",new qt(z,3)),B.setAttribute("normal",new qt(W??new Float32Array(I.length).map((et,rt)=>rt%3===1?1:0),3)),B.setIndex(F),B},y=p(e,a,o,n);y.setAttribute("info",new qt(s,2)),y.setAttribute("face",new qt(r,4));const M=new Xt({vertexColors:!0,roughness:.9,side:Ae}),x=new Jt(p(u,d,m),new Xt({vertexColors:!0,roughness:.95,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));x.receiveShadow=!0,this.group.add(new Jt(y,u_(this.uniforms)),new Jt(p(l,h,f,c),M),x);const R=new Xt({color:13223613,roughness:.8}),T=Xs.x-380,E=Xs.z+520,L=new Jt(new Zn(6,13,330,12),R);L.position.set(T,Ii+165,E);const w=new Jt(new Zn(24,15,22,20),new Xt({color:9410723,roughness:.4,metalness:.5}));w.position.set(T,Ii+300,E);const _=new Jt(new Zn(.8,3.5,120,6),R);_.position.set(T,Ii+390,E),this.group.add(L,w,_);const C=(I,z)=>{const F=Tn(256,64,W=>{W.fillStyle="#34363a",W.fillRect(0,0,256,64);const B=z*2;for(let et=1;et<B;et++){const rt=et/B*256;et===z?(W.fillStyle="#b9b9b0",W.fillRect(rt-5,0,10,64)):(W.fillStyle="#e8e8e2",W.fillRect(rt-1.5,0,3,30))}W.fillStyle="#e8e8e2",W.fillRect(3,0,3,64),W.fillRect(250,0,3,64)});return F.wrapT=Fs,F.repeat.set(1,I/24),F.anisotropy=8,new Xt({map:F,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})},N=new Jt(new ln(Mc*2,9e3),C(9e3,4));N.rotation.set(-Math.PI/2,0,Math.PI/2),N.position.set(0,Ii+.12,$a);const O=new Jt(new ln(15,3500),C(3500,2));O.rotation.x=-Math.PI/2,O.position.set(vd,.1,-1550),N.receiveShadow=O.receiveShadow=!0,this.group.add(N,O)}setNight(t){this.uniforms.uNight.value=t}}const hr=26e3,f_=[["NORDIC 52",-18e3,9e3,1.9,210,9400],["POLAR 908",14e3,-2e4,-2.6,190,7300],["LAKEAIR 12",6e3,16e3,.3,120,2400],["KESTREL 77",-9e3,-15e3,1.1,150,4300],["SUMMIT 340",2e4,4e3,-1.3,170,5800],["CARGO 6",-3e3,22e3,-.4,130,3100]],Jh=i=>((i+hr)%(2*hr)+2*hr)%(2*hr)-hr;function p_(i,t=[]){t.length=0;for(const[e,n,s,r,a,o]of f_)t.push({id:e,x:Jh(n+Math.sin(r)*a*i),z:Jh(s-Math.cos(r)*a*i),alt:o,heading:r});return t}function Bo(i,t){const e=t.x-i.x,n=t.z-i.z,s=Math.sin(i.heading),r=Math.cos(i.heading);return{x:e*r+n*s,y:e*s-n*r}}const ma=118;class m_{constructor(t){S(this,"root");S(this,"g");S(this,"last",-1);this.root=document.createElement("canvas"),this.root.id="radar";const e=Math.min(3,window.devicePixelRatio||1);this.root.width=this.root.height=ma*e,this.g=this.root.getContext("2d"),this.g.scale(e,e),t.appendChild(this.root)}show(t){this.root.classList.toggle("on",t)}draw(t,e,n,s){if(t-this.last<.1&&t>=this.last)return;this.last=t;const r=this.g,a=ma/2,o=a-3,l=o/s;r.clearRect(0,0,ma,ma),r.save(),r.beginPath(),r.arc(a,a,o,0,7),r.fillStyle="rgba(6,18,34,0.42)",r.fill(),r.strokeStyle="rgba(255,255,255,0.45)",r.lineWidth=1,r.stroke(),r.clip(),r.beginPath(),r.arc(a,a,o/2,0,7),r.strokeStyle="rgba(255,255,255,0.2)",r.stroke();const c=t*1.6;r.beginPath(),r.moveTo(a,a),r.lineTo(a+Math.sin(c)*o,a-Math.cos(c)*o),r.strokeStyle="rgba(120,255,170,0.28)",r.stroke();const h=Bo(e,{x:0,z:0}),f=Bo(e,{x:0,z:-2800});r.beginPath(),r.moveTo(a+h.x*l,a-h.y*l),r.lineTo(a+f.x*l,a-f.y*l),r.strokeStyle="#fff",r.lineWidth=2.5,r.stroke(),r.font="600 8px system-ui, sans-serif",r.textAlign="center";for(const u of n){const d=Bo(e,u);let m=d.x*l,v=-d.y*l;const g=Math.hypot(m,v);if(g>o-5){if(!u.near)continue;m*=(o-5)/g,v*=(o-5)/g}const p=u.near||Math.hypot(d.x,d.y)<2500&&Math.abs(u.alt-e.y)<400;r.fillStyle=p?"#ff9a3d":"#8dffb5",r.beginPath(),r.moveTo(a+m,a+v-4),r.lineTo(a+m+4,a+v),r.lineTo(a+m,a+v+4),r.lineTo(a+m-4,a+v),r.closePath(),r.fill();const y=Math.round(Math.max(0,u.alt)/Un/100);r.fillText(`${u.id.split(" ")[0].slice(0,3)}${u.id.split(" ")[1]??""} ${String(y).padStart(2,"0")}`,a+m,a+v+(v>o-22?-7:13))}r.restore(),r.fillStyle="#fff",r.beginPath(),r.moveTo(a,a-6),r.lineTo(a+4.5,a+5),r.lineTo(a,a+2.5),r.lineTo(a-4.5,a+5),r.closePath(),r.fill()}}const Sc="flare.flight.v1";function g_(i=Date.now()){try{const t=JSON.parse(localStorage.getItem(Sc)??"null");return!t||typeof t.landAt!="number"?null:i-t.landAt>24*36e5?(Wl(),null):t}catch{return null}}function Qh(i){try{localStorage.setItem(Sc,JSON.stringify(i))}catch{}return i}function Wl(){try{localStorage.removeItem(Sc)}catch{}}const Ea=5600,yr=120,tu=2300,v_=0,x_=-1400,__=Math.atan(yr*yr/(Ea*Di));function Aa(i){const t=yr/Ea*i;return{t:i,x:v_-Ea*Math.cos(t),y:tu+6*Math.sin(i*.21),z:x_-Ea*Math.sin(t),heading:Math.atan2(Math.sin(t),Math.cos(t)),pitch:2.5*Lt+.4*Lt*Math.sin(i*.33),roll:__+1.2*Lt*Math.sin(i*.27),aileron:0,elevator:0,rudder:0,flaps:0,spoilers:0,reverser:0,gear:[0,0,0],wheelSpin:[0,0,0],slip:0,n1:.62,ias:yr,gs:yr,vs:0,agl:tu,onGround:!1,windX:0,windZ:0}}function y_(i){const t=Math.max(0,Math.ceil(i/1e3)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return e>0?`${e}:${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`:`${n}:${String(s).padStart(2,"0")}`}const eu=36,M_=13,S_=26,nu=9,iu=[{id:"KESTREL 414",text:"Flare 220, traffic, twelve o clock, opposite direction, just above you. Maintain your altitude.",turn:Math.PI,v:140,side:-40,up:100,ahead:0},{id:"SUMMIT 185",text:"Flare 220, faster traffic passing on your right, same direction. Maintain speed and heading.",turn:.02,v:165,side:46,up:36,ahead:0},{id:"LAKEAIR 731",text:"Flare 220, traffic crossing left to right, just below you. Maintain your altitude.",turn:.5,v:130,side:0,up:-60,ahead:220}];function su(i,t={id:"",text:"",t0:0,x:0,y:0,z:0,heading:0,visible:!1}){const e=Math.floor((i-nu)/eu),n=nu+e*eu;if(t.visible=e>=0&&i-n<S_,e<0)return t;const s=iu[e%iu.length],r=n+M_,a=Aa(r),o=a.heading+s.turn,l=Math.sin(a.heading),c=-Math.cos(a.heading),h=Math.cos(a.heading),f=Math.sin(a.heading);return t.id=s.id,t.text=s.text,t.t0=n,t.heading=o,t.x=a.x+h*s.side+l*s.ahead+Math.sin(o)*s.v*(i-r),t.z=a.z+f*s.side+c*s.ahead-Math.cos(o)*s.v*(i-r),t.y=a.y+s.up,t}function un(i){const t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild}const ee=(i,t)=>i.querySelector(t),Md='<svg viewBox="0 0 76 52" fill="none"><path d="M4 40 L50 8 L72 6 L40 30 Z" fill="#ff6b1a"/><path d="M4 40 L40 30 L58 42 Z" fill="#f5f7fa"/><path d="M8 48 Q38 50 70 34" stroke="#f5f7fa" stroke-width="3" stroke-linecap="round"/></svg>',Fe={stats:'<svg viewBox="0 0 24 24"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>',sound:'<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',mute:'<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4zM17 9l5 6M22 9l-5 6"/></svg>',settings:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',help:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17h.01"/></svg>',camera:'<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',recal:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/></svg>',wind:'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"><path d="M12 20V5M6 11l6-6 6 6"/></svg>'};function Ei(i,t,e=2200){const n=un(`<div class="toast">${t}</div>`);i.appendChild(n),requestAnimationFrame(()=>n.classList.add("on")),setTimeout(()=>{n.classList.remove("on"),setTimeout(()=>n.remove(),400)},e)}const w_='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="9" r="5"/><path d="M14 44 V26 a10 10 0 0 1 20 0 V44"/><path d="M15 22 L34 38"/><rect x="20" y="29" width="9" height="7" rx="1.5" fill="currentColor" stroke="none"/></svg>';class b_{constructor(t,e){S(this,"root");S(this,"flight",null);S(this,"ready",!1);S(this,"shownAt",0);S(this,"beltOn",!0);S(this,"autoOff",!1);S(this,"towerUntil",0);this.h=e,this.root=un(`<div id="cruise" class="screen">
      <div class="c-top">
        <div class="c-tag" data-f="tag">AUTOPILOT</div>
        <div class="c-clock" data-f="clock">2:00</div>
        <div class="c-label" data-f="label"></div>
      </div>
      <button class="c-belt" data-a="belt" aria-label="Seatbelt sign">${w_}</button>
      <div class="c-score" data-f="score"></div>
      <div class="c-bottom">
        <button class="btn primary big" data-a="descend">START DESCENT</button>
        <button class="btn primary big" data-a="retry">TRY AGAIN</button>
        <button class="btn ghost" data-a="menu">MENU</button>
        <div class="c-links"><button class="link" data-a="skip">Skip wait</button><button class="link" data-a="end">End flight</button></div>
      </div>
    </div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]");s&&(s.dataset.a==="belt"?this.setBelt(!this.beltOn):e[s.dataset.a]())})}f(t){return ee(this.root,`[data-f="${t}"]`)}setBelt(t,e=!0){this.beltOn=t,this.root.classList.toggle("belt",t),e&&this.h.belt(t)}show(t){this.flight=t,this.ready=!1,this.shownAt=performance.now(),this.autoOff=!1,this.root.classList.remove("failed","ready"),this.setBelt(!0,!1);const e=t.score,n=e.items.filter(s=>s.points<s.max).sort((s,r)=>s.points/s.max-r.points/r.max)[0];this.f("score").textContent=`TAKE-OFF ${e.total} · ${n?n.note:e.rating}`,this.f("score").classList.remove("gone"),this.update(Date.now()),this.root.classList.add("on")}showFailed(t,e="TAKE-OFF FAILED",n='Stay on the centreline, wait for "rotate", then tilt back.'){this.flight=null,this.root.classList.remove("ready","belt"),this.root.classList.add("failed","on"),this.f("tag").textContent=e,this.f("clock").textContent=t,this.f("label").textContent=n,this.f("score").textContent=""}tower(t){this.f("label").textContent=t,this.root.classList.add("talk"),this.towerUntil=performance.now()+8e3}hide(){this.root.classList.remove("on")}update(t){const e=this.flight;if(!e)return!1;const n=e.landAt-t,s=n<=0;this.f("tag").textContent=s?"TIME TO LAND":"AUTOPILOT · LANDS IN",this.f("clock").textContent=s?"NOW":y_(n),performance.now()>this.towerUntil&&(this.f("label").textContent="",this.root.classList.remove("talk")),this.root.classList.toggle("ready",s);const r=performance.now()-this.shownAt;!s&&!this.autoOff&&r>5e3&&(this.autoOff=!0,this.beltOn&&this.setBelt(!1)),r>9e3&&this.f("score").classList.add("gone");const a=s&&!this.ready;return a&&!this.beltOn&&this.setBelt(!0),this.ready=s,a}}class T_{constructor(t){S(this,"calibrated",!1);S(this,"needsRecalibration",!1);this.motion=t;const e=()=>{this.calibrated&&(this.needsRecalibration=!0)};window.addEventListener("orientationchange",e),screen.orientation?.addEventListener?.("change",e)}async calibrate(){const t=await this.motion.requestPermission();return t==="active"&&(this.motion.calibrate(),this.calibrated=!0,this.needsRecalibration=!1),t}recalibrate(){return this.motion.status!=="active"?!1:(this.motion.calibrate(),this.calibrated=!0,this.needsRecalibration=!1,!0)}}class E_{constructor(){S(this,"roll",0);S(this,"pitch",0);S(this,"active",!1);S(this,"keys",new Set);S(this,"onAction",()=>{});window.addEventListener("keydown",t=>{if(t.target?.tagName==="INPUT")return;const e=t.key.length===1?t.key.toLowerCase():t.key;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e)&&t.preventDefault(),!t.repeat&&(this.keys.add(e),e==="r"?this.onAction("restart"):e==="p"||e==="Escape"?this.onAction("pause"):e==="c"?this.onAction("camera"):e==="`"&&this.onAction("dev"),["a","d","w","s","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&(this.active=!0))}),window.addEventListener("keyup",t=>this.keys.delete(t.key.length===1?t.key.toLowerCase():t.key)),window.addEventListener("blur",()=>this.keys.clear())}update(t){const e=(...a)=>a.some(o=>this.keys.has(o)),n=(e("d","ArrowRight")?1:0)-(e("a","ArrowLeft")?1:0),s=(e("s","ArrowUp")?1:0)-(e("w","ArrowDown")?1:0),r=(a,o)=>{const l=o===0?3.2:1.7;return gt(a+gt(o-a,-l*t,l*t),-1,1)};this.roll=r(this.roll,n),this.pitch=r(this.pitch,s*.8)}}function Xl(i,t){return[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]]}function A_(i,t,e,n){const s=t*Lt,r=i*Lt,a=-e*Lt,o=Math.cos(s/2),l=Math.cos(r/2),c=Math.cos(a/2),h=Math.sin(s/2),f=Math.sin(r/2),u=Math.sin(a/2);let d=[h*l*c+o*f*u,o*f*c-h*l*u,o*l*u-h*f*c,o*l*c+h*f*u];d=Xl(d,[-Math.SQRT1_2,0,0,Math.SQRT1_2]);const m=-n*Lt/2;return Xl(d,[0,0,Math.sin(m),Math.cos(m)])}function C_(i){const t=-i[0],e=-i[1],n=-i[2],s=i[3];return[2*(t*e-s*n),1-2*(t*t+n*n),2*(e*n+s*t)]}function R_(i){return{roll:-Math.asin(Math.max(-1,Math.min(1,i[0]))),pitch:-Math.atan2(i[2],i[1])}}function P_(i,t){return Xl([-i[0],-i[1],-i[2],i[3]],t)}function ru(i,t,e,n){const s=Math.abs(i);if(s<=t)return 0;const r=Math.min(1,(s-t)/(e-t)*n);return Math.sign(i)*(.6*r+.4*r*r*r)}function L_(){const i=screen.orientation;if(i&&typeof i.angle=="number")return i.angle;const t=window.orientation;return typeof t=="number"?(t+360)%360:0}class D_{constructor(){S(this,"status","unknown");S(this,"sensitivity",1);S(this,"invertPitch",!1);S(this,"rollDeg",0);S(this,"pitchDeg",0);S(this,"samples",0);S(this,"q",[0,0,0,1]);S(this,"neutralQ",[0,0,0,1]);S(this,"rawRoll",0);S(this,"rawPitch",0);S(this,"fRoll",0);S(this,"fPitch",0);S(this,"nRoll",0);S(this,"nPitch",0);S(this,"lastT",0);S(this,"rejected",0);S(this,"listening",!1);S(this,"simulated",!1);S(this,"onEvent",t=>{this.simulated||t.beta===null||t.gamma===null||this.ingest(t.alpha??0,t.beta,t.gamma,L_(),performance.now()/1e3)})}get supported(){return typeof window<"u"&&"DeviceOrientationEvent"in window}async requestPermission(){if(!this.supported)return this.status="unsupported";const t=DeviceOrientationEvent;try{if(typeof t.requestPermission=="function"&&await t.requestPermission()!=="granted")return this.status="denied"}catch{return this.status="denied"}this.listening||(window.addEventListener("deviceorientation",this.onEvent,!0),this.listening=!0),this.status!=="active"&&(this.status="waiting");const e=this.samples;return await new Promise(n=>setTimeout(n,900)),this.samples===e&&!this.simulated?this.status="unsupported":this.status="active"}ingest(t,e,n,s,r){this.q=A_(t,e,n,s);const a=R_(C_(this.q)),o=a.roll/Lt,l=a.pitch/Lt;if(this.samples>0&&this.rejected<3&&(Math.abs(o-this.rawRoll)>Ti.spikeDeg||Math.abs(l-this.rawPitch)>Ti.spikeDeg)){this.rejected++;return}this.rejected=0,this.rawRoll=o,this.rawPitch=l;const c=this.samples?Math.min(.1,Math.max(.001,r-this.lastT)):1;this.lastT=r;const h=this.samples?1-Math.exp(-c/Ti.smoothingTau):1;this.fRoll+=(o-this.fRoll)*h,this.fPitch+=(l-this.fPitch)*h,this.samples++,this.status==="waiting"&&(this.status="active"),this.rollDeg=this.fRoll-this.nRoll,this.pitchDeg=I_(this.fPitch-this.nPitch)}calibrate(){this.neutralQ=[...this.q],this.fRoll=this.rawRoll,this.fPitch=this.rawPitch,this.nRoll=this.fRoll,this.nPitch=this.fPitch,this.rollDeg=this.pitchDeg=0}relative(){return P_(this.neutralQ,this.q)}read(){const t=ru(this.pitchDeg,Ti.deadZoneDeg,Ti.pitchRangeDeg,this.sensitivity);return{roll:ru(this.rollDeg,Ti.deadZoneDeg,Ti.rollRangeDeg,this.sensitivity),pitch:this.invertPitch?-t:t}}simulate(t){this.simulated=t,t&&(this.status="active")}dispose(){this.listening&&window.removeEventListener("deviceorientation",this.onEvent,!0),this.listening=!1}}function I_(i){return((i+180)%360+360)%360-180}class U_{constructor(t){S(this,"roll",0);S(this,"pitch",0);S(this,"invertPitch",!1);S(this,"el");S(this,"knob");S(this,"id",null);S(this,"ox",0);S(this,"oy",0);S(this,"radius",70);S(this,"enabled",!1);S(this,"down",t=>{!this.enabled||this.id!==null||t.target.closest("button, .panel, input, select")||(this.id=t.pointerId,this.ox=t.clientX,this.oy=t.clientY,this.el.style.left=this.ox+"px",this.el.style.top=this.oy+"px",this.el.style.display="block",this.el.classList.remove("idle"),t.preventDefault())});S(this,"move",t=>{if(t.pointerId!==this.id)return;let e=t.clientX-this.ox,n=t.clientY-this.oy;const s=Math.hypot(e,n);s>this.radius&&(e*=this.radius/s,n*=this.radius/s),this.knob.style.transform=`translate(calc(-50% + ${e}px), calc(-50% + ${n}px))`;const r=o=>Math.sign(o)*Math.pow(Math.abs(o),1.4);this.roll=gt(r(e/this.radius),-1,1);const a=gt(r(n/this.radius),-1,1);this.pitch=this.invertPitch?-a:a});S(this,"up",t=>{t.pointerId===this.id&&this.release()});this.host=t,this.el=document.createElement("div"),this.el.className="joystick",this.knob=document.createElement("div"),this.knob.className="joystick-knob",this.el.appendChild(this.knob),t.appendChild(this.el),t.addEventListener("pointerdown",this.down),window.addEventListener("pointermove",this.move),window.addEventListener("pointerup",this.up),window.addEventListener("pointercancel",this.up)}setEnabled(t){this.enabled=t,t||this.release(),this.el.classList.toggle("idle",t),t&&this.id===null&&this.park()}park(){this.el.style.left=`calc(100% - ${this.radius+46}px - env(safe-area-inset-right))`,this.el.style.top=`calc(100% - ${this.radius+40}px - env(safe-area-inset-bottom))`,this.el.style.display=this.enabled?"block":"none",this.knob.style.transform="translate(-50%, -50%)"}release(){this.id=null,this.roll=this.pitch=0,this.el.classList.add("idle"),this.park()}dispose(){this.host.removeEventListener("pointerdown",this.down),window.removeEventListener("pointermove",this.move),window.removeEventListener("pointerup",this.up),window.removeEventListener("pointercancel",this.up),this.el.remove()}}class N_{constructor(t){S(this,"motion",new D_);S(this,"keyboard",new E_);S(this,"touch");S(this,"calibration");S(this,"mode","touch");this.touch=new U_(t),this.calibration=new T_(this.motion)}setMode(t){this.mode=t}setFlying(t){this.touch.setEnabled(t&&this.mode!=="motion")}setOptions(t){this.motion.sensitivity=t.sensitivity,this.motion.invertPitch=t.invertPitch,this.touch.invertPitch=t.invertPitch}read(t){this.keyboard.update(t);let e=this.keyboard.pitch,n=this.keyboard.roll;if(this.mode==="motion"&&this.motion.status==="active"){const s=this.motion.read();e+=s.pitch,n+=s.roll}else e+=this.touch.pitch,n+=this.touch.roll;return{pitch:Math.max(-1,Math.min(1,e)),roll:Math.max(-1,Math.min(1,n)),throttle:null}}}function di(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Cr(i,t,e,n){const s=Math.floor(i),r=Math.floor(t),a=i-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=v=>(v%e+e)%e,f=di(h(s),h(r),n),u=di(h(s+1),h(r),n),d=di(h(s),h(r+1),n),m=di(h(s+1),h(r+1),n);return f+(u-f)*l+(d-f)*c+(f-u-d+m)*l*c}function Kn(i,t,e,n,s){let r=0,a=.5,o=0;for(let l=0;l<n;l++)r+=a*Cr(i,t,e,s+l),o+=a,a*=.5,i*=2,t*=2,e*=2;return r/o}function qa(i,t,e){const n=new Uint8Array(i*i*4);for(let r=0;r<i;r++)for(let a=0;a<i;a++)t(a,r,n,(r*i+a)*4);const s=new ki(n,i,i,Oe);return s.wrapS=s.wrapT=Fs,s.magFilter=We,s.minFilter=Pn,s.generateMipmaps=!0,s.anisotropy=8,e&&(s.colorSpace=Ge),s.needsUpdate=!0,s}function F_(){return qa(256,(t,e,n,s)=>{const r=Kn(t/256*16,e/256*16,16,4,11),a=di(t,e,5)*.25;n[s]=Math.min(255,(r*.85+a)*255),n[s+1]=Kn(t/256*4,e/256*4,4,4,23)*255,n[s+2]=Kn(t/256*32,e/256*32,32,2,31)*255,n[s+3]=255},!1)}function O_(){const t=new Float32Array(65536);for(let e=0;e<256;e++)for(let n=0;n<256;n++){const s=n/256,r=e/256;let a=Kn(s*8,r*8,8,5,41);a+=.45*(1-Math.abs(2*Cr(s*16+a*1.5,r*16,16,7)-1)),a+=.2*(1-Math.abs(2*Cr(s*32,r*32+a,32,9)-1)),t[e*256+n]=a}return qa(256,(e,n,s,r)=>{const a=t[n*256+(e+1)%256]-t[n*256+(e+256-1)%256],o=t[(n+1)%256*256+e]-t[(n+256-1)%256*256+e],l=-a*9,c=-o*9,h=Math.hypot(l,c,1);s[r]=l/h*127+128,s[r+1]=c/h*127+128,s[r+2]=1/h*127+128,s[r+3]=255},!1)}function Mr(i,t,e){return qa(512,(s,r,a,o)=>{const l=Kn(s/512*4,r/512*4,4,4,e),c=di(s,r,e+3),h=di(s>>1,r>>1,e+9)>.93?26:0,f=s%128<2?-10:0,u=i+(l-.5)*t*2.2+(c-.5)*t+h+f;a[o]=u*.98,a[o+1]=u,a[o+2]=u*1.03,a[o+3]=255},!0)}function z_(){return Tn(256,1024,(i,t,e)=>{i.clearRect(0,0,t,e);const n=qe(77);for(let s=0;s<520;s++){const r=n()<.5?-1:1,a=t/2+r*(t*.11+(n()-.5)*t*.09)+(n()-.5)*t*.22*n(),o=Math.pow(n(),1.6)*e*.85,l=40+n()*240,c=i.createLinearGradient(0,e-o,0,e-o-l),h=.05+n()*.12;c.addColorStop(0,"rgba(8,8,9,0)"),c.addColorStop(.15,`rgba(8,8,9,${h})`),c.addColorStop(1,"rgba(8,8,9,0)"),i.fillStyle=c,i.fillRect(a-1.6,e-o-l,2.2+n()*2.4,l)}})}function B_(){const t=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){const r=s/128-.5,a=n/128-.5,o=Math.hypot(r,a)*2,l=Kn(s/128*4,n/128*4,4,4,53);let c=1-o-(.5-l)*1.1;c=Math.max(0,Math.min(1,c*3.2));const h=(n*128+s)*4;t[h]=t[h+1]=t[h+2]=255,t[h+3]=c*c*(3-2*c)*255}const e=new ki(t,128,128,Oe);return e.magFilter=We,e.minFilter=Pn,e.generateMipmaps=!0,e.needsUpdate=!0,e}function Sd(){return Tn(64,64,(i,t)=>{const e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)},!1)}function k_(){return Tn(256,128,(i,t,e)=>{i.fillStyle="#31506b",i.fillRect(0,0,t,e);const n=qe(5);for(let s=0;s<16;s++)for(let r=0;r<4;r++){const a=30+n()*26;i.fillStyle=`hsl(${205+n()*12},${32+n()*14}%,${a}%)`,i.fillRect(s*16+1,r*32+2,14,28)}i.fillStyle="#c9ced4";for(let s=0;s<=4;s++)i.fillRect(0,s*32-1,t,2.5)})}function ko(i,t,e){return Tn(128,64,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.fillStyle=t,n.font="bold 46px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,s/2,r/2+3)})}function G_(i){return Tn(512,512,(t,e,n)=>{t.clearRect(0,0,e,n),t.fillStyle="#eceae4",t.font='900 440px "Arial Narrow", "Helvetica Neue", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.save(),t.translate(e/2,n/2+20),t.scale(.86,1.12),t.fillText(i,0,0),t.restore();const s=qe(i.length*31+7);t.globalCompositeOperation="destination-out";for(let r=0;r<900;r++)t.fillStyle=`rgba(0,0,0,${s()*.35})`,t.fillRect(s()*e,s()*n,2+s()*7,1+s()*3)})}function ga(i){const e=[[118,118,120],[74,104,52],[196,180,140],[122,98,70]][i];return qa(256,(n,s,r,a)=>{const o=Kn(n/256*8,s/256*8,8,4,40+i*9),l=di(n,s,60+i);let c=.72+.5*(o-.5)+.16*(l-.5),h=e[0],f=e[1],u=e[2];if(i===0)(n%64<2||s%64<2)&&(c*=.8),Kn(n/256*4,s/256*4,4,3,77)>.62&&l>.5&&(c*=.82);else if(i===1){c+=.14*(Cr(n/256*64,s/256*8,64,81)-.5);const d=Kn(n/256*4,s/256*4,4,2,83);h+=26*(d-.5),f+=14*(d-.5)}else i===2?c+=.1*(Cr(n/256*4,s/256*32,32,85)-.5):(l>.93&&(c*=.7),h+=14*(o-.5));r[a]=Math.max(0,Math.min(255,h*c)),r[a+1]=Math.max(0,Math.min(255,f*c)),r[a+2]=Math.max(0,Math.min(255,u*c)),r[a+3]=255},!0)}const li=160;class H_{constructor(){S(this,"points");S(this,"pos",new Float32Array(li*3));S(this,"vel",new Float32Array(li*3));S(this,"data",new Float32Array(li*3));S(this,"life",new Float32Array(li));S(this,"maxLife",new Float32Array(li));S(this,"next",0);S(this,"uniforms",{uMap:{value:Sd()},uScale:{value:600},uColor:{value:new Nt(14211286)}});const t=new ue;t.setAttribute("position",new pe(this.pos,3)),t.setAttribute("aData",new pe(this.data,3)),this.points=new cc(t,new Ce({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aData; uniform float uScale; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = min(aData.x * uScale / max(-mv.z, 1.0), 420.0); vA = aData.y; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uMap; uniform vec3 uColor; varying float vA;
        void main(){ float a = texture2D(uMap, gl_PointCoord).a * vA; if (a < 0.004) discard; gl_FragColor = vec4(uColor * 1.6, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.points.frustumCulled=!1,this.points.renderOrder=6}burst(t,e,n,s,r=!1){const a=Math.round(5+16*s);for(let o=0;o<a;o++){const l=this.next;this.next=(this.next+1)%li,this.pos.set([t.x+(Math.random()-.5)*.8,t.y+Math.random()*.3,t.z+(Math.random()-.5)*1.2],l*3),this.vel.set([e*.25+(Math.random()-.5)*2.5,.6+Math.random()*(r?3.5:1.6),n*.25+(Math.random()-.5)*2.5],l*3),this.maxLife[l]=this.life[l]=(r?.7:1.6)+Math.random()*(.8+s),this.data[l*3]=(r?.7:1.1)+s*1.6}}trail(t,e){const n=this.next;this.next=(this.next+1)%li,this.pos.set([t.x,t.y,t.z],n*3),this.vel.set([(Math.random()-.5)*.6,(Math.random()-.5)*.4,(Math.random()-.5)*.6],n*3),this.maxLife[n]=this.life[n]=3.2,this.data[n*3]=e}update(t,e,n){this.uniforms.uScale.value=e,this.uniforms.uColor.value.set(n?13161176:14342356);for(let s=0;s<li;s++){if(this.life[s]<=0){this.data[s*3+1]=0;continue}this.life[s]-=t;const r=1-this.life[s]/this.maxLife[s],a=Math.exp(-t*2.2);this.vel[s*3]*=a,this.vel[s*3+2]*=a,this.vel[s*3+1]*=Math.exp(-t*.8);for(let o=0;o<3;o++)this.pos[s*3+o]+=this.vel[s*3+o]*t;this.data[s*3]+=t*2.6,this.data[s*3+1]=.42*Math.min(1,r*9)*(1-r)*(1-r)}this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("aData").needsUpdate=!0}}const va=1400;class V_{constructor(){S(this,"lines");S(this,"seeds",new Float32Array(va*3));S(this,"arr",new Float32Array(va*6));for(let e=0;e<va*3;e++)this.seeds[e]=Math.random();const t=new ue;t.setAttribute("position",new pe(this.arr,3)),this.lines=new Cv(t,new Qu({color:13622246,transparent:!0,opacity:.26,depthWrite:!1})),this.lines.frustumCulled=!1,this.lines.visible=!1,this.lines.renderOrder=7}update(t,e,n,s,r,a){if(this.lines.visible=a>0,!this.lines.visible)return;const o=46,l=-n*.6,c=-9-s,h=-r*.6,f=1/Math.hypot(l,c,h),u=.7+Math.hypot(l,h)*.014;for(let d=0;d<va;d++){const m=this.seeds,v=M=>(M%o+o)%o-o/2,g=v(m[d*3]*o+l*t-e.x)+e.x,p=v(m[d*3+1]*o+c*t-e.y)+e.y,y=v(m[d*3+2]*o+h*t-e.z)+e.z;this.arr.set([g,p,y,g-l*f*u,p-c*f*u,y-h*f*u],d*6)}this.lines.geometry.getAttribute("position").needsUpdate=!0}}function W_(i){for(const[t,e]of Vn.ratings)if(i>=t)return e;return"ROUGH LANDING"}function X_(i,t,e){if(t.failure||!i)return{total:0,rating:t.failure??"NO LANDING",failed:!0,categories:[],penalties:[],feedback:[t.failureDetail??"The aircraft did not land on the runway."],touchdown:i,flags:t};const n=Math.abs(i.vsFpm),s=Math.abs(i.offsetM),r=e.vRef/ie,a=Math.max(r-i.speedKt,i.speedKt-(r+Vn.speedWindowKt),0),o=i.pitchDeg>=1.5&&i.pitchDeg<=7.5?2:Math.max(0,2-.6*Math.min(Math.abs(i.pitchDeg-1.5),Math.abs(i.pitchDeg-7.5))),l=[{key:"smooth",label:"Landing smoothness",points:vs(n,Vn.smoothness),max:35},{key:"centre",label:"Centreline accuracy",points:vs(s,Vn.centreline),max:25},{key:"zone",label:"Touchdown zone",points:vs(i.distanceM,Vn.zone),max:15},{key:"heading",label:"Heading alignment",points:vs(Math.abs(i.headingErrDeg),Vn.heading),max:10},{key:"speed",label:"Landing speed",points:vs(a,Vn.speed),max:10},{key:"attitude",label:"Wings level and pitch",points:vs(Math.abs(i.bankDeg),Vn.bank)+o,max:5}],c=[];t.bounces>0&&c.push({label:t.bounces>1?"Multiple bounces":"Bounced landing",points:Math.min(16,8*t.bounces)}),n>400&&c.push({label:"Hard touchdown",points:Math.min(15,(n-400)/15)}),t.noseFirst&&c.push({label:"Nose wheel touched first",points:15}),t.tailStrike&&c.push({label:"Tail strike",points:25}),t.excursion&&c.push({label:"Left the runway",points:20}),t.heldUpTraffic&&c.push({label:"Flight behind had to go around",points:10}),i.distanceM>900&&c.push({label:"Long landing",points:Math.min(15,5+(i.distanceM-900)/50)}),Math.abs(i.bankDeg)>6&&c.push({label:"Excessive bank",points:Math.min(10,(Math.abs(i.bankDeg)-6)*2)}),i.pitchDeg>9&&c.push({label:"Excessive pitch",points:Math.min(8,(i.pitchDeg-9)*3)});let h=l.reduce((f,u)=>f+u.points,0)-c.reduce((f,u)=>f+u.points,0);return h=Math.max(0,Math.min(100,Math.round(h))),{total:h,rating:W_(h),failed:!1,categories:l,penalties:c,feedback:$_(i,t,l,a,r),touchdown:i,flags:t}}function $_(i,t,e,n,s){const r=[],a=Math.abs(i.vsFpm),o=i.offsetM>0?"right":"left",l=c=>{const h=e.find(f=>f.key===c);return h.max-h.points};return t.bounces&&r.push("The aircraft bounced. Hold a steady nose-up attitude instead of pulling harder after touchdown."),t.noseFirst&&r.push("The nose wheel touched first. Raise the nose a little more in the flare so the main wheels land first."),t.tailStrike&&r.push("The tail touched the runway. Flare more gently."),t.heldUpTraffic&&r.push("You landed long with Summit 185 close behind, so it had to go around. Touch down near the white blocks or go around yourself."),t.excursion&&r.push("The aircraft left the runway during rollout. Keep steering along the centreline."),a<=180&&l("smooth")<5?r.push(a<=100?"Your main wheels touched down beautifully.":"Excellent flare."):a>500?r.push("That was a hard touchdown. Start tilting back at about 30 feet to slow the descent."):a>250&&r.push("Firm touchdown. Flare a little earlier and hold it."),i.distanceM>560?r.push(i.speedKt>s+10?"You carried too much speed and floated past the target.":"You raised the nose too early and floated past the target."):i.distanceM<150&&r.push(`You touched down only ${Math.round(i.distanceM)} m past the threshold. Aim for the large white blocks.`),Math.abs(i.offsetM)>2&&r.push(`Your approach was stable, but you touched down ${Math.abs(i.offsetM).toFixed(1)} m ${o} of the centreline.`),Math.abs(i.headingErrDeg)>3&&r.push("The nose was not lined up with the runway. Correct the crosswind slightly earlier."),Math.abs(i.bankDeg)>3&&r.push("Try to keep the wings level through touchdown."),n>5&&r.push(i.speedKt<s?"You were slow at touchdown. Avoid holding the nose up for too long.":"You were fast at touchdown. Avoid diving at the runway."),r.length===0&&r.push("A clean, well-judged landing."),r.slice(0,3)}function wd(i){const t=ne.glideDeg;return i>t+.5?4:i>t+.17?3:i>t-.17?2:i>t-.5?1:0}const pn=ne.length,wn=ne.width/2;function Ie(i,t,e,n,s,r=1){const a=new ue,o=Math.min(i,e),l=Math.max(i,e),c=Math.min(t,n),h=Math.max(t,n);return a.setAttribute("position",new qt([o,s,h,l,s,h,o,s,c,l,s,h,l,s,c,o,s,c],3)),a.setAttribute("uv",new qt([o/r,h/r,l/r,h/r,o/r,c/r,l/r,h/r,l/r,c/r,o/r,c/r],2)),a.setAttribute("normal",new qt([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),a}class q_{constructor(t){S(this,"group",new we);S(this,"asphalt");S(this,"papi",[]);S(this,"papiState",-1);S(this,"lights");this.lights=t;const e=x=>({polygonOffset:!0,polygonOffsetFactor:x,polygonOffsetUnits:x*2});this.asphalt=new Xt({map:Mr(52,20,3),roughness:.88,metalness:0,envMapIntensity:.6,...e(-1)});const n=new Xt({map:Mr(74,16,8),roughness:.92,...e(-.5)}),s=new Xt({color:15131868,map:Mr(215,26,12),roughness:.78,...e(-2)}),r=new xn;r.add(Ie(-wn-7.5,60,wn+7.5,-pn-60,0,24),n),r.add(Ie(-wn,0,wn,-pn,0,22),this.asphalt);const a=(x,R,T,E)=>r.add(Ie(x,R,T,E,0,6),s);for(const x of[0,1]){const R=E=>x===0?-E:-pn+E;for(let E=0;E<6;E++)for(const L of[-1,1])a(L*(2.2+E*3.4),R(6),L*(2.2+E*3.4+1.8),R(36));for(const E of[-1,1])a(E*9,R(ne.aimDistance),E*17,R(ne.aimDistance+45));const T=[[150,3],[450,2],[600,2],[750,1],[900,1]];for(const[E,L]of T)for(let w=0;w<L;w++)for(const _ of[-1,1])a(_*(9+w*3),R(E),_*(9+w*3+1.8),R(E+22.5))}for(let x=-95;x>-pn+95;x-=50)a(-.45,x,.45,x-30);for(const x of[-1,1])a(x*(wn-1.4),0,x*(wn-.5),-pn);r.build(this.group,{receive:!0});const o=x=>new Xt({map:G_(x),transparent:!0,alphaTest:.35,roughness:.8,...e(-3)}),l=new Jt(new ln(21,21),o(ne.ident));l.rotation.x=-Math.PI/2,l.position.set(0,0,-58);const c=new Jt(new ln(21,21),o("09"));c.rotation.set(-Math.PI/2,0,Math.PI),c.position.set(0,0,-pn+58);const h=new mi({map:z_(),transparent:!0,depthWrite:!1,...e(-4)}),f=new Jt(new ln(34,760),h);f.rotation.x=-Math.PI/2,f.position.set(0,0,-470);const u=new Jt(new ln(34,760),h);u.rotation.set(-Math.PI/2,0,Math.PI),u.position.set(0,0,-pn+470);for(const x of[l,c,f,u])x.receiveShadow=!0,this.group.add(x);const d=16774880,m=3211114,v=16724e3,g=16756768;for(let x=0;x<=pn;x+=60)for(const R of[-1,1])t.add(R*(wn+1.5),.4,-x,x>pn-600?g:d,1.25);for(let x=15;x<pn;x+=30)t.add(0,.12,-x,x>pn-300?v:d,.75);for(let x=-wn;x<=wn;x+=3)t.add(x,.3,1.5,m,1.3),t.add(x,.3,-pn-1.5,v,1.3);const p=new Xt({color:14263572,roughness:.6,metalness:.3}),y=new xn;for(let x=60;x<=720;x+=60){const R=2.6+x*.004,T=x===300,E=T?15:3.2;for(let _=-E;_<=E+.01;_+=T?2.5:1.6)t.add(_,R+.25,x,d,1.5);x>300&&t.add(0,R+.6,x,16777215,2.4,.08+(720-x)/60*.11);const L=x<100?0:Ve-3,w=R-L;for(const _ of[-.55,.55])for(const C of[-.55,.55])y.add(Wt(.1,w,.1),p,Ut(_,L+w/2,x+C));for(let _=L+3.2;_<R;_+=1.6)y.add(Wt(1.2,.07,.07),p,Ut(0,_,x-.55)),y.add(Wt(1.2,.07,.07),p,Ut(0,_,x+.55)),y.add(Wt(.07,.07,1.2),p,Ut(-.55,_,x)),y.add(Wt(.07,.07,1.2),p,Ut(.55,_,x)),y.add(Wt(1.55,.05,.05),p,Ut(0,_-.8,x-.55,0,0,.8));if(y.add(Wt(E*2+.8,.12,.14),p,Ut(0,R,x)),y.add(Wt(E*1.2+.6,.1,.12),p,Ut(0,R-1.5,x)),T)for(const _ of[-13,13])y.add(Wt(.16,w,.16),p,Ut(_,L+w/2,x))}const M=new Xt({color:14729754,roughness:.7});for(let x=0;x<4;x++){const R=-(wn+15+x*9);y.add(Wt(1.1,.5,1.3),M,Ut(R,.55,-300)),y.add(Wt(.12,.5,.12),M,Ut(R,.25,-300)),this.papi.push(t.add(R,.75,-300+.8,16777215,3.2))}y.build(this.group,{cast:!1,receive:!0})}updatePapi(t,e,n){const s=Math.hypot(n+ne.aimDistance,t+wn+28),r=wd(Math.atan2(e-.75,Math.max(1,s))/Lt);if(r!==this.papiState){this.papiState=r;for(let a=0;a<4;a++)this.lights.setColor(this.papi[a],a>=4-r?16777215:16718352)}}setWet(t){this.asphalt.roughness=.88-.68*t,this.asphalt.color.setScalar(1-.35*t),this.asphalt.envMapIntensity=.6+1.2*t}}const ur=ne.width/2;class Y_{constructor(t){S(this,"group",new we);S(this,"blocks",[]);S(this,"shadowMesh");S(this,"sock",new we);S(this,"movers",[]);S(this,"glass");S(this,"template");const e=V=>({polygonOffset:!0,polygonOffsetFactor:V,polygonOffsetUnits:V*2}),n={taxi:new Xt({map:Mr(88,16,21),roughness:.9,...e(-.6)}),apron:new Xt({map:Mr(128,14,33),roughness:.9,...e(-.6)}),yellow:new Xt({color:14726165,roughness:.8,...e(-2)}),road:new Xt({color:5000786,roughness:.95,...e(-.6)}),concrete:new Xt({color:13223613,roughness:.85}),white:new Xt({color:15527664,roughness:.6}),grey:new Xt({color:9409948,roughness:.7,metalness:.2}),dark:new Xt({color:2895926,roughness:.7}),glass:new Xt({map:k_(),roughness:.12,metalness:.75,envMapIntensity:1.4,emissive:16762496,emissiveIntensity:0}),cab:new Xt({color:1913922,roughness:.08,metalness:.9,envMapIntensity:1.5}),hangar:new Xt({color:11975874,roughness:.55,metalness:.45}),orange:new Xt({color:15886875,roughness:.6}),red:new Xt({color:13121068,roughness:.6}),blue:new Xt({color:2776476,roughness:.6}),tyre:new Xt({color:1513498,roughness:.95})};n.glass.map.wrapS=n.glass.map.wrapT=Fs,this.glass=n.glass;const s=new xn,r=(V,mt,$,K,ct,Z,ut=0)=>{s.add(Wt(K,Z,ct),V,Ut(mt,ut+Z/2,$)),ut===0&&this.blocks.push({x:mt,z:$,w:K,d:ct,h:Z})},a=180;s.add(Ie(a-11.5,-40,a+11.5,-2760,0,20),n.taxi);for(const V of[-62,-950,-1400,-1850,-2738])s.add(Ie(ur+7.5,V-14,a-11.5,V+14,0,20),n.taxi),s.add(Ie(ur+7.5,V-.15,a,V+.15,0),n.yellow);s.add(Ie(a-.15,-40,a+.15,-2760,0),n.yellow),s.add(Ie(230,-520,470,-1280,0,26),n.apron);for(const V of[-700,-1100])s.add(Ie(a+11.5,V-14,230,V+14,0,20),n.taxi),s.add(Ie(a,V-.15,300,V+.15,0),n.yellow);for(const V of[-835,-975])s.add(Ie(300,V-.15,440,V+.15,0),n.yellow);s.add(Ie(299.85,-700,300.15,-1100,0),n.yellow),s.add(Ie(-470,-840,-230,-1090,0,26),n.apron),s.add(Ie(-230,-946,-ur-7.5,-974,0,20),n.taxi),s.add(Ie(-230,-960.15,-ur-7.5,-959.85,0),n.yellow),s.add(Ie(585,-300,597,-1500,0),n.road),s.add(Ie(597,-1488,880,-1500,0),n.road),s.add(Ie(-250,-560,-238,-840,0),n.road),n.glass.map.repeat.set(4,1),r(n.glass,515,-900,90,280,16),s.add(Wt(104,1.4,296),n.white,Ut(513,17.1,-900,0,0,.045)),s.add(Wt(8,3,296),n.white,Ut(563,19.2,-900)),r(n.concrete,575,-900,30,200,9),r(n.concrete,520,-1075,70,50,11);for(const V of[-800,-870,-940,-1010])s.add(Wt(40,2.9,3.2),n.white,Ut(450,5.2,V)),s.add(Me(2.6,2.6,3.3,12),n.white,Ut(430,5.2,V)),s.add(Wt(9,2.7,3),n.white,Ut(424,5,V+5,0,.9,0)),s.add(Wt(.6,3.8,.6),n.grey,Ut(430,1.9,V)),s.add(Wt(.6,3.8,.6),n.grey,Ut(452,1.9,V));for(const V of[-560,-720,-900,-1080,-1240])s.add(Me(.28,.4,26,8),n.grey,Ut(474,13,V)),s.add(Wt(1.2,1.6,5),n.dark,Ut(473.4,26.4,V)),t.add(473,26,V,16773590,5);const l=-340,c=-640;s.add(Me(3.6,5.2,34,10),n.concrete,Ut(l,17,c)),s.add(Me(7.4,4.2,3.4,12),n.concrete,Ut(l,35.6,c)),s.add(Me(7.2,6.6,4.2,12),n.cab,Ut(l,39.4,c)),s.add(Me(8.2,8.2,.7,12),n.white,Ut(l,41.8,c)),s.add(Me(.12,.12,9,6),n.grey,Ut(l,46.5,c)),s.add(Me(.08,.08,5,6),n.grey,Ut(l+2.5,44.5,c+1)),s.add(Wt(3.4,.5,.9),n.white,Ut(l-2,43.2,c-2)),this.blocks.push({x:l,z:c,w:9,d:9,h:41}),t.add(l,51.2,c,16722458,2.2),r(n.concrete,-330,-715,62,34,9),r(n.white,-292,-770,36,24,6),r(n.concrete,-390,-770,44,22,7);for(const V of[-900,-1020]){r(n.hangar,-435,V,62,78,13);const mt=new Zn(130,130,62,16,1,!0,Math.PI/2-.305,.61);mt.rotateZ(Math.PI/2),s.add(mt,n.hangar,Ut(-435,-111,V)),s.add(Wt(.4,11,60),n.dark,Ut(-403.8,5.5,V))}const h=(V,mt,$,K,ct)=>{const Z=(vt,bt,At)=>new Qt().makeRotationY(K).setPosition(mt,0,$).multiply(Ut(vt,bt,At)),ut=(vt,bt)=>{for(const At of[-1,1])for(const tt of[-1,1])V.add(Me(.45,.45,.35,10),n.tyre,Z(At*bt/2,.45,tt*vt/2.6).multiply(Ut(0,0,0,0,0,Math.PI/2)))};if(ct==="fuel"){V.add(Wt(2.5,2.4,2.4),n.white,Z(0,1.9,-3.6));const vt=Me(1.25,1.25,6.4,12);vt.rotateX(Math.PI/2),V.add(vt,n.orange,Z(0,2.1,1)),V.add(Wt(2.4,.4,9.4),n.dark,Z(0,.75,-.2)),ut(9,2.5)}else ct==="tug"?(V.add(Wt(2.2,1,4.2),n.white,Z(0,.95,0)),V.add(Wt(1.6,.9,1.4),n.dark,Z(0,1.8,.8)),ut(3.6,2.2)):ct==="van"?(V.add(Wt(2,1.9,4.8),n.white,Z(0,1.35,0)),V.add(Wt(1.9,.7,1.4),n.dark,Z(0,1.85,-1.4)),V.add(Wt(1.2,.25,.5),n.orange,Z(0,2.4,0)),ut(4,2)):ct==="cart"?(V.add(Wt(1.6,.25,2.8),n.grey,Z(0,.6,0)),V.add(Wt(1.5,1.1,2.6),n.blue,Z(0,1.3,0)),ut(2.4,1.6)):(V.add(Wt(2.2,1.2,5.6),n.white,Z(0,1,0)),V.add(Wt(1.8,.3,6.6),n.grey,Z(0,3.1,-.6).multiply(Ut(0,0,0,.5,0,0))),ut(5,2.2))};h(s,392,-812,.3,"fuel"),h(s,388,-998,-.2,"fuel"),h(s,372,-835,Math.PI/2,"tug"),h(s,418,-858,1.2,"stairs"),h(s,404,-952,.6,"van");for(let V=0;V<4;V++)h(s,398+V*3.4,-988+V%2*.4,Math.PI/2,V===0?"tug":"cart");for(let V=0;V<5;V++)h(s,455,-620-V*6,Math.PI/2,V%2?"van":"cart");h(s,-300,-880,.4,"van");const f=new Map,u=(V,mt,$,K,ct="#111",Z="#f2c21a")=>{const ut=V+Z;f.has(ut)||f.set(ut,new Xt({map:ko(V,ct,Z),roughness:.6,emissive:16777215,emissiveMap:ko(V,ct,Z),emissiveIntensity:.25})),s.add(Wt(K,K*.5,.25),f.get(ut),Ut(mt,K*.25+.35,$)),s.add(Wt(.1,.4,.1),n.dark,Ut(mt-K*.3,.2,$)),s.add(Wt(.1,.4,.1),n.dark,Ut(mt+K*.3,.2,$))};["A1","A2","A3","A4"].forEach((V,mt)=>u(V,ur+16,[-62,-950,-1850,-2738][mt]+20,2.4)),u("27-09",a-22,-40,3.2,"#fff","#c22");for(let V=1;V<=8;V++)u(String(9-V),-36.5,-V*300,1.7,"#fff","#111");const d=-560,m=720,v=28,g=-3480,p=new mi({color:10133670,transparent:!0,opacity:.3,side:Ae,depthWrite:!1}),y=[],M=(V,mt,$,K)=>{const ct=Math.hypot($-V,K-mt),Z=new ln(ct,2.4),ut=new Jt(Z,p);ut.position.set((V+$)/2,1.2,(mt+K)/2),ut.rotation.y=Math.atan2(mt-K,$-V),this.group.add(ut);for(let vt=0;vt<=ct;vt+=30)y.push(V+($-V)*vt/ct,mt+(K-mt)*vt/ct)};M(d,v,-90,v),M(90,v,m,v),M(m,v,m,g),M(m,g,d,g),M(d,g,d,v);const x=new Yn(Wt(.12,2.6,.12),n.grey,y.length/2),R=new Qt;for(let V=0;V<y.length/2;V++)x.setMatrixAt(V,R.makeTranslation(y[V*2],1.3,y[V*2+1]));this.group.add(x),s.build(this.group,{cast:!1,receive:!0});const T=new Jt(Me(.09,.12,6.5,8),n.white);T.position.set(-78,3.25,-255),this.group.add(T);const E=new Zn(.2,.5,3.4,12,4,!0);E.rotateX(Math.PI/2),E.translate(0,0,1.75);const L=ko("","#fff","#f26a1b"),_=L.image.getContext("2d");_.fillStyle="#fff";for(let V=0;V<3;V++)_.fillRect(0,8+V*22,128,10);const C=new Jt(E,new Xt({map:L,side:Ae,roughness:.8}));this.sock.add(C),this.sock.position.set(-78,6.3,-255),this.group.add(this.sock);const N=Hx(fd());this.template=N,N.position.set(408,3.53,-835),N.rotation.y=-Math.PI/2;const O=N.clone();O.position.set(408,3.53,-975);const I=N.clone();I.rotation.y=Math.PI,this.group.add(N,O,I),this.movers.push({obj:I,update:V=>I.position.set(a,3.53,-2600+V*7%2300)});for(const[V,mt]of[[0,9],[140,6]]){const $=new we,K=new xn;h(K,0,0,0,V?"tug":"van"),K.build($),this.group.add($),this.movers.push({obj:$,update:ct=>{const Z=(ct*mt+V)%1400,ut=Z<700;$.position.set(ut?250:262,0,ut?-560-Z:-1260+(Z-700)),$.rotation.y=ut?0:Math.PI}})}const z=qe(606),F=[];for(const[V,mt,$,K]of[])for(let ct=0;ct<$;ct++){const Z=V+(z()-.5)*2*K,ut=mt+(z()-.5)*2*K;F.push(Z,Ke(Z,ut),ut,z()),z()<.6&&t.add(Z,Ke(Z,ut)+5,ut,16760944,1.6)}const W=Wt(1,1,1);W.translate(0,.5,0);const B=new Yn(W,new Xt({roughness:.8}),F.length/4),et=new Ga(.75,.55,4);et.rotateY(Math.PI/4),et.translate(0,1.27,0);const rt=new Yn(et,new Xt({color:6962736,roughness:.85}),F.length/4),ft=new Nt;for(let V=0;V<F.length/4;V++){const mt=F[V*4+3];R.compose(new D(F[V*4],F[V*4+1]-.3,F[V*4+2]),new Je().setFromAxisAngle(new D(0,1,0),mt*3),new D(9+mt*6,5+mt*2.5,8+mt*4)),B.setMatrixAt(V,R),rt.setMatrixAt(V,R),B.setColorAt(V,ft.setHSL(.09,.2,.72+.2*mt))}this.group.add(B,rt),this.shadowMesh=new Jt(new ue,new mi({color:659488,transparent:!0,opacity:.42,depthWrite:!1,...e(-5)})),this.group.add(this.shadowMesh);for(let V=-1030;V<=-770;V+=20)t.add(469.5,6+V*7%5,V,16767392,1.5)}makeTraffic(){const t=this.template.clone();return t.rotation.order="YXZ",t}setSun(t,e){const n=[];if(t.y>.05){const s=Math.min(9,1/Math.tan(Math.asin(t.y))),r=-t.x/Math.hypot(t.x,t.z)*s,a=-t.z/Math.hypot(t.x,t.z)*s;for(const o of this.blocks){const l=[];for(const h of[-1,1])for(const f of[-1,1]){const u=o.x+h*o.w/2,d=o.z+f*o.d/2;l.push([u,d],[u+r*o.h,d+a*o.h])}const c=Z_(l);for(let h=1;h<c.length-1;h++)n.push(c[0][0],0,c[0][1],c[h+1][0],0,c[h+1][1],c[h][0],0,c[h][1])}}this.shadowMesh.geometry.dispose(),this.shadowMesh.geometry=new ue,this.shadowMesh.geometry.setAttribute("position",new qt(n,3)),this.shadowMesh.visible=n.length>0&&e<.5,this.glass.emissiveIntensity=e?.9:t.y<.2?.35:0}update(t,e,n){for(const r of this.movers)r.update(t);const s=Math.hypot(e,n);this.sock.rotation.set(0,Math.atan2(e,n)+.08*Math.sin(t*2.3),0),this.sock.children[0].rotation.x=Math.max(.06,1.25-s*.2)+.04*Math.sin(t*5.1)}}function Z_(i){i=i.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);const t=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]),e=[],n=[];for(const s of i){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=0;)e.pop();e.push(s)}for(const s of i.slice().reverse()){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],s)<=0;)n.pop();n.push(s)}return e.slice(0,-1).concat(n.slice(0,-1))}class K_{constructor(){S(this,"points");S(this,"pos",[]);S(this,"col",[]);S(this,"size",[]);S(this,"uniforms",{uIntensity:{value:1},uScale:{value:600},uFog:{value:0},uTime:{value:0}});S(this,"colorAttr",null);this.points=new cc(new ue)}add(t,e,n,s,r=1,a=0){const o=new Nt(s);return this.pos.push(t,e,n),this.col.push(o.r,o.g,o.b),this.size.push(r,a),this.pos.length/3-1}build(){const t=this.points.geometry;t.setAttribute("position",new qt(this.pos,3)),this.colorAttr=new qt(this.col,3),t.setAttribute("color",this.colorAttr),t.setAttribute("aSize",new qt(this.size,2)),t.computeBoundingSphere(),this.points.material=new Ce({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:Ds,vertexShader:`
        attribute vec2 aSize; attribute vec3 color; uniform float uIntensity; uniform float uScale; uniform float uFog; uniform float uTime;
        varying vec3 vColor;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float d = -mv.z;
          float px = aSize.x * uScale / max(d, 1.0);
          float fogF = exp(-pow(uFog * d * 0.55, 2.0)); // lights punch through fog further than surfaces
          float flash = aSize.y > 0.0 ? step(0.86, fract(uTime * 2.0 - aSize.y)) * 3.0 : 1.0;
          // tiny distant lights keep a minimum size but lose brightness instead
          float fade = clamp(px / 2.2, 0.15, 1.0);
          gl_PointSize = clamp(px, 2.2, 46.0);
          vColor = color * uIntensity * fogF * fade * flash;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vColor;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = pow(max(0.0, 1.0 - d), 2.2);
          gl_FragColor = vec4(vColor * a * 2.6, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.points.frustumCulled=!1,this.points.renderOrder=5}setColor(t,e){const n=new Nt(e);this.colorAttr.setXYZ(t,n.r,n.g,n.b),this.colorAttr.needsUpdate=!0}update(t,e,n,s){this.uniforms.uIntensity.value=t,this.uniforms.uFog.value=e,this.uniforms.uScale.value=n,this.uniforms.uTime.value=s}}class j_{constructor(t,e){S(this,"sun",new fx(16777215,3));S(this,"hemi",new cx(16777215,4473924,1));S(this,"landing",new ux(16773848,0,900,.32,.6,1.2));S(this,"dir",new D(0,1,0));S(this,"envTarget",null);this.scene=t;const n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(e,e),n.camera.near=10,n.camera.far=900;const s=46;n.camera.left=-s,n.camera.right=s,n.camera.top=s,n.camera.bottom=-s,n.bias=-4e-4,n.normalBias=.06,t.add(this.sun,this.sun.target,this.hemi,this.landing,this.landing.target)}apply(t,e){this.dir.copy(e),this.sun.color.set(t.sunColor),this.sun.intensity=t.sunIntensity,this.hemi.color.set(t.hemiSky),this.hemi.groundColor.set(t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.scene.environmentIntensity=t.envIntensity,this.landing.intensity=t.night?26e3:t.rain||t.fogDensity>3e-4?5e3:0}follow(t,e,n){this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(this.dir,420),this.sun.shadow.radius=gt(1+n*.09,1,9);const s=Math.sin(e),r=-Math.cos(e);this.landing.position.set(t.x+s*4,t.y-1.5,t.z+r*4),this.landing.target.position.set(t.x+s*260,t.y-34,t.z+r*260)}captureEnvironment(t,e,n,s){const r=new Wu(n,{type:vn,generateMipmaps:!1}),a=new Hu(5,6e4,r);a.position.copy(e);const o=s.map(f=>f.visible);s.forEach(f=>f.visible=!1);const l=this.scene.environment;this.scene.environment=null,a.update(t,this.scene),s.forEach((f,u)=>f.visible=o[u]);const c=new Rl(t),h=c.fromCubemap(r.texture);c.dispose(),r.dispose(),l?.dispose(),this.envTarget?.dispose(),this.envTarget=h,this.scene.environment=h.texture}}class J_{constructor(t){S(this,"group",new we);S(this,"sunDir",new D);S(this,"sky");S(this,"skyUniforms",{uZenith:{value:new Nt},uHorizon:{value:new Nt},uSun:{value:new D(0,1,0)},uSunColor:{value:new Nt},uGain:{value:2}});S(this,"veil");S(this,"sun");S(this,"stars");S(this,"clouds");S(this,"cloudUniforms",{uMap:{value:null},uLit:{value:new Nt},uDark:{value:new Nt},uFog:{value:new Nt},uOpacity:{value:1},uSun:{value:new D},uGain:{value:2}});this.sky=new Jt(new ks(5e4,32,16),new Ce({uniforms:this.skyUniforms,side:Xe,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunColor; uniform float uGain; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir);
          float h = max(d.y, 0.0);
          vec3 col = mix(uHorizon, uZenith, pow(h, 0.45));
          col = mix(col, uHorizon * 1.06, exp(-h * 10.0) * 0.55);
          if (d.y < 0.0) col = mix(uHorizon, uHorizon * 0.55, clamp(-d.y * 5.0, 0.0, 1.0));
          float sd = max(dot(d, uSun), 0.0);
          col += uSunColor * (pow(sd, 1400.0) * 40.0 + pow(sd, 60.0) * 0.5 + pow(sd, 7.0) * 0.14);
          gl_FragColor = vec4(col * uGain, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.group.add(this.sky),this.veil=new Jt(new ks(49e3,24,12),new mi({side:Xe,transparent:!0,depthWrite:!1,fog:!1})),this.veil.renderOrder=1,this.group.add(this.veil),this.sun=new Ju(new lc({map:Sd(),color:16773840,blending:Ds,depthWrite:!1,fog:!1,transparent:!0})),this.sun.renderOrder=2,this.group.add(this.sun);const e=qe(99),n=new Float32Array(700*3);for(let r=0;r<700;r++){const a=e()*Math.PI*2,o=Math.asin(.06+e()*.94);n.set([Math.cos(a)*Math.cos(o)*46e3,Math.sin(o)*46e3,Math.sin(a)*Math.cos(o)*46e3],r*3)}const s=new ue;s.setAttribute("position",new pe(n,3)),this.stars=new cc(s,new td({color:14674175,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1})),this.stars.renderOrder=2,this.group.add(this.stars),this.clouds=this.buildClouds(t),this.group.add(this.clouds)}buildClouds(t){const e=qe(2027),n=[];for(let h=0;h<t;h++){const f=(e()*1.5-.75)*Math.PI+(e()<.2?Math.PI:0),u=8e3+e()*13e3,d=Math.sin(f)*u,m=-Math.cos(f)*u+500,v=1900+e()*900,g=1100+e()*1900,p=420+e()*520,y=26+Math.floor(e()*22);for(let M=0;M<y;M++){const x=e()*2-1,R=e()*2-1,T=Math.pow(e(),1.5)*(1-.6*(x*x+R*R)/2);n.push({p:new D(d+x*g,v+T*p,m+R*g*.6),s:(360+e()*420)*(1-.35*T),shade:T})}}const s=new D(0,150,2500);n.sort((h,f)=>f.p.distanceToSquared(s)-h.p.distanceToSquared(s));const r=new ln(1,1),a=new Float32Array(n.length);this.cloudUniforms.uMap.value=B_();const o=new Ce({uniforms:this.cloudUniforms,transparent:!0,depthWrite:!1,vertexShader:`
        attribute float aShade; varying vec2 vUv; varying float vShade; varying float vDist; varying vec3 vDir;
        void main() {
          vec4 c = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float s = length(instanceMatrix[0].xyz);
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vec3 wp = c.xyz + (right * position.x + up * position.y) * s;
          vUv = uv; vShade = aShade + position.y * 0.35; vDist = distance(cameraPosition, wp); vDir = normalize(wp - cameraPosition);
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }`,fragmentShader:`
        uniform sampler2D uMap; uniform vec3 uLit; uniform vec3 uDark; uniform vec3 uFog; uniform float uOpacity; uniform vec3 uSun; uniform float uGain;
        varying vec2 vUv; varying float vShade; varying float vDist; varying vec3 vDir;
        void main() {
          float a = texture2D(uMap, vUv).a * uOpacity;
          if (a < 0.01) discard;
          float lit = clamp(vShade * 0.85 + 0.3 + (vUv.y - 0.5) * 0.5, 0.0, 1.0);
          float toward = pow(max(dot(vDir, uSun), 0.0), 6.0);
          vec3 col = mix(uDark, uLit, lit) + uLit * toward * 0.35;
          col = mix(col, uFog, clamp(1.0 - exp(-vDist * 0.000028), 0.0, 0.75));
          gl_FragColor = vec4(col * uGain, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),l=new Yn(r,o,n.length),c=new Qt;return n.forEach((h,f)=>{c.makeScale(h.s,h.s,h.s).setPosition(h.p),l.setMatrixAt(f,c),a[f]=h.shade}),r.setAttribute("aShade",new Ll(a,1)),l.frustumCulled=!1,l.renderOrder=3,l}apply(t){const e=t.sunElev*Lt,n=t.sunAzim*Lt;this.sunDir.set(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)).normalize();const s=this.skyUniforms;s.uZenith.value.set(t.skyZenith),s.uHorizon.value.set(t.skyHorizon),s.uSun.value.copy(this.sunDir),s.uSunColor.value.set(t.sunColor).multiplyScalar(t.night?.05:1),s.uGain.value=1/t.exposure;const r=this.veil.material;r.color.set(t.veilColor).multiplyScalar(.9/t.exposure),r.opacity=t.overcast,this.veil.visible=t.overcast>.01,this.sun.visible=t.overcast<.5,this.sun.position.copy(this.sunDir).multiplyScalar(44e3),this.sun.scale.setScalar(t.sunElev<12?9e3:6500),this.sun.material.color.set(t.sunColor).multiplyScalar(1.6),this.stars.visible=t.night>.5,this.cloudUniforms.uLit.value.set(t.cloudLit),this.cloudUniforms.uDark.value.set(t.cloudDark),this.cloudUniforms.uFog.value.set(t.fogColor),this.cloudUniforms.uOpacity.value=t.cloudOpacity,this.cloudUniforms.uSun.value.copy(this.sunDir),this.cloudUniforms.uGain.value=1.15/t.exposure,this.clouds.visible=t.cloudOpacity>.01}update(t,e){this.sky.position.set(e.position.x,0,e.position.z),this.veil.position.copy(this.sky.position),this.stars.position.copy(this.sky.position),this.sun.position.copy(this.sunDir).multiplyScalar(44e3).add(this.sky.position),this.clouds.position.x+=2.2*t,this.clouds.position.x>3e3&&(this.clouds.position.x=-3e3)}}const bd=24e3,bs=.2,Q_=i=>bd*(bs*i+(1-bs)*i*i*i);function au(i){const t=i/bd;let e=Math.max(-1,Math.min(1,t));for(let n=0;n<5;n++)e-=(bs*e+(1-bs)*e*e*e-t)/(bs+3*(1-bs)*e*e);return e}const ou=()=>new Promise(i=>setTimeout(i,0));class t1{constructor(){S(this,"mesh");S(this,"n",0);S(this,"h");S(this,"step",3)}sample(t,e){const n=this.n,s=Math.max(0,Math.min(n-1.001,(au(t)+1)/2*(n-1))),r=Math.max(0,Math.min(n-1.001,(au(e)+1)/2*(n-1))),a=s|0,o=r|0,l=s-a,c=r-o,h=this.h,f=o*n+a;return(h[f]*(1-l)+h[f+1]*l)*(1-c)+(h[f+n]*(1-l)+h[f+n+1]*l)*c}async build(t,e){this.n=t;const n=this.h=new Float32Array(t*t),s=new Float32Array(t);for(let _=0;_<t;_++)s[_]=Q_(_/(t-1)*2-1);let r=performance.now();for(let _=0;_<t;_++){const C=s[_];for(let N=0;N<t;N++)n[_*t+N]=Ke(s[N],C);performance.now()-r>40&&(e(_/t*.55),await ou(),r=performance.now())}const a=new Uint8Array(t*t*4),o=new Uint8Array(t*t*4);for(let _=0;_<t;_++){const C=s[_],N=Math.max(0,_-1),O=Math.min(t-1,_+1);for(let I=0;I<t;I++){const z=s[I],F=Math.max(0,I-1),W=Math.min(t-1,I+1),B=n[_*t+I],et=(n[_*t+W]-n[_*t+F])/(s[W]-s[F]),rt=(n[O*t+I]-n[N*t+I])/(s[O]-s[N]),ft=1/Math.hypot(et,1,rt),V=-et*ft,mt=ft,$=-rt*ft,K=(_*t+I)*4;o[K]=V*127+128,o[K+1]=mt*127+128,o[K+2]=$*127+128,o[K+3]=255;const ct=1-mt,Z=.5+.5*Hi(z/95,C/95,3,61),ut=.5+.5*Va(z/21,C/21,62);let vt=86+30*Z,bt=118+22*Z,At=56+14*Z;yc(z,C)>.5&&(vt=104+22*Z,bt=132+16*Z,At=66+10*Z);const ht=ui(z,C);if(ht>.04&&!Hl(z,C)){const lt=Math.min(1,ht*1.6),It=96+20*Z;vt+=(It-vt)*lt,bt+=(It*.99-bt)*lt,At+=(It*.97-At)*lt}const U=_d(z,C,B,ct);if(U>0){const lt=Math.min(1,U*1.1);vt+=(26-vt)*lt,bt+=(48-bt)*lt,At+=(30-At)*lt}const yt=Math.min(1,xe(.2,.4,ct)+.9*xe(900,1250,B));if(yt>0){const lt=84+46*Z;vt+=(lt*1.04-vt)*yt,bt+=(lt-bt)*yt,At+=(lt*.95-At)*yt}const nt=xe(1e3,1420,B+320*(Z-.5))*(1-.8*xe(.36,.62,ct));if(nt>0&&(vt+=(240-vt)*nt,bt+=(244-bt)*nt,At+=(250-At)*nt),B<Ve+2.4){const lt=1-xe(Ve+.4,Ve+2.4,B);if(vt+=(150-vt)*lt,bt+=(140-bt)*lt,At+=(118-At)*lt,B<Ve){const It=xe(0,6,Ve-B);vt+=(20-vt)*It,bt+=(78-bt)*It,At+=(84-At)*It}}const xt=.88+.16*ut;a[K]=Math.min(255,vt*xt),a[K+1]=Math.min(255,bt*xt),a[K+2]=Math.min(255,At*xt),a[K+3]=255}performance.now()-r>40&&(e(.55+_/t*.4),await ou(),r=performance.now())}const l=(_,C)=>{const N=new ki(_,t,t,Oe);return N.magFilter=We,N.minFilter=Pn,N.generateMipmaps=!0,N.anisotropy=8,C&&(N.colorSpace=Ge),N.needsUpdate=!0,N},c=this.step,h=(t-1)/c+1,f=new Float32Array(h*h*3),u=new Float32Array(h*h*2),d=new Float32Array(h*h*3);for(let _=0;_<h;_++)for(let C=0;C<h;C++){const N=_*h+C,O=_*c*t+C*c;f[N*3]=s[C*c],f[N*3+1]=n[O],f[N*3+2]=s[_*c],u[N*2]=(C*c+.5)/t,u[N*2+1]=(_*c+.5)/t,d[N*3]=(o[O*4]-128)/127,d[N*3+1]=(o[O*4+1]-128)/127,d[N*3+2]=(o[O*4+2]-128)/127}const m=new Uint32Array((h-1)*(h-1)*6);let v=0;for(let _=0;_<h-1;_++)for(let C=0;C<h-1;C++){const N=_*h+C,O=N+1,I=N+h,z=I+1;m[v++]=N,m[v++]=I,m[v++]=O,m[v++]=O,m[v++]=I,m[v++]=z}const g=new ue;g.setAttribute("position",new pe(f,3)),g.setAttribute("uv",new pe(u,2)),g.setAttribute("normal",new pe(d,3)),g.setAttribute("color",new pe(new Float32Array(h*h*3).fill(1),3)),g.setIndex(new pe(m,1)),g.computeBoundingSphere();const p=new Xt({map:l(a,!0),normalMap:l(o,!1),normalMapType:Lu,vertexColors:!0,roughness:.94,metalness:0,envMapIntensity:.55,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),y=F_(),M=512,x=-9e3,R=-10600,T=18e3,E=new Uint8Array(M*M*4);for(let _=0;_<M;_++)for(let C=0;C<M;C++){const N=x+(C+.5)/M*T,O=R+(_+.5)/M*T,I=(_*M+C)*4,z=Fi(N,O);if(z>.45||xd(N,O))continue;if(z>0||Fi(N,O+70)>0||Fi(N+70,O)>0||Fi(N-70,O)>0){E[I+2]=255;continue}if(ui(N,O)>.04){Hl(N,O)?E[I+1]=255:E[I]=255;continue}const F=Math.max(0,Math.min(1,.62+.9*Hi(N/420,O/420,3,77)));E[I+1]=F*255,E[I+3]=(1-F)*255}const L=new ki(E,M,M,Oe);L.magFilter=L.minFilter=We,L.needsUpdate=!0;const w=[ga(0),ga(1),ga(2),ga(3)];p.onBeforeCompile=_=>{_.uniforms.detailMap={value:y},_.uniforms.splatMap={value:L},w.forEach((C,N)=>_.uniforms["tile"+N]={value:C}),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = position;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D detailMap; uniform sampler2D splatMap; uniform sampler2D tile0; uniform sampler2D tile1; uniform sampler2D tile2; uniform sampler2D tile3;
varying vec3 vWPos;`).replace("#include <map_fragment>",`#include <map_fragment>
          vec3 dA = texture2D(detailMap, vWPos.xz * 0.043).rgb;
          vec3 dB = texture2D(detailMap, vWPos.xz * 0.0037).rgb;
          float dC = texture2D(detailMap, vWPos.xz * 0.31).b;
          diffuseColor.rgb *= (0.5 + 0.75 * dA.r) * (0.74 + 0.52 * dB.g) * (0.78 + 0.44 * dC);
          float gloss = 0.0;
          vec2 suv = (vWPos.xz - vec2(-9000.0, -10600.0)) / 18000.0;
          if (suv.x > 0.0 && suv.x < 1.0 && suv.y > 0.0 && suv.y < 1.0) {
            vec4 w = texture2D(splatMap, suv);
            float ws = w.r + w.g + w.b + w.a;
            float camD = length(cameraPosition - vWPos);
            float k = smoothstep(0.05, 0.5, ws) * (1.0 - smoothstep(1500.0, 6000.0, camD));
            if (k > 0.001) {
              vec2 tuv = vWPos.xz * 0.09;
              // each layer sampled at two scales so the tiling does not show from the air
              vec3 sp = (w.r * texture2D(tile0, tuv).rgb * (0.6 + 0.8 * texture2D(tile0, tuv * 0.13).g)
                + w.g * texture2D(tile1, tuv * 1.3).rgb * (0.6 + 0.8 * texture2D(tile1, tuv * 0.11).g)
                + w.b * texture2D(tile2, tuv).rgb
                + w.a * texture2D(tile3, tuv * 0.7).rgb * (0.7 + 0.6 * texture2D(tile3, tuv * 0.09).r)) / max(ws, 0.001);
              diffuseColor.rgb = mix(diffuseColor.rgb, sp * (0.82 + 0.36 * dB.g), k);
              gloss = w.r / max(ws, 0.001) * k * smoothstep(0.45, 0.7, dB.g); // roughness variation: worn, shinier patches of pavement
            }
          }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.38, gloss);`)},this.mesh=new Jt(g,p),this.mesh.receiveShadow=!0,this.mesh.name="terrain",e(1)}applySun(t){const e=this.mesh.geometry,n=e.getAttribute("position"),s=e.getAttribute("color"),r=s.array,a=n.array;if(t.y<=.02){r.fill(1),s.needsUpdate=!0;return}for(let o=0;o<n.count;o++){const l=a[o*3],c=a[o*3+1],h=a[o*3+2];let f=1;for(let d=45;d<11e3;d*=1.27){const m=c+t.y*d;if(m>3300)break;const v=(m-this.sample(l+t.x*d,h+t.z*d))/d;if(v<f&&(f=v,v<-.04))break}const u=xe(-.025,.035,f);r[o*3]=.4+.6*u,r[o*3+1]=.43+.57*u,r[o*3+2]=.5+.5*u}s.needsUpdate=!0}}function e1(){const i=Tn(256,128,t=>{t.clearRect(0,0,256,128);const e=qe(77);for(let n=0;n<150;n++){const s=e()*6.283,r=Math.sqrt(e())*54,a=64+Math.cos(s)*r,o=64+Math.sin(s)*r*.92,l=30+(1-o/128)*26+e()*10;t.fillStyle=`hsl(${88+e()*34}, ${42+e()*20}%, ${l}%)`,t.beginPath(),t.ellipse(a,o,5+e()*5,2.6+e()*2.4,e()*3.14,0,6.283),t.fill()}t.fillStyle="#6b5440",t.fillRect(128,0,128,128);for(let n=0;n<60;n++)t.fillStyle=`rgba(${e()<.5?"40,28,18":"150,125,98"},${.25+e()*.3})`,t.fillRect(128+e()*128,0,1+e()*3,128)});return i.anisotropy=4,i}function Go(i){const t=qe(i),e=[],n=[],s=[],r=[],a=new D,o=new D,l=new D,c=new D,h=new D,f=(v,g,p,y,M)=>{e.push(v.x,v.y,v.z),n.push(g.x,g.y,g.z),s.push(p,y),r.push(M,M,M)},u=(v,g)=>{const p=new D(0,1,0),y=t()*3.14,M=[[new D(Math.cos(y),0,Math.sin(y)),p],[new D(-Math.sin(y),0,Math.cos(y)),p],[new D(Math.cos(y),0,Math.sin(y)),new D(-Math.sin(y),0,Math.cos(y))]];for(const[x,R]of M){const T=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(const[E,L]of T)a.copy(v).addScaledVector(x,E*g).addScaledVector(R,L*g*.9),h.copy(a).sub(v).normalize().multiplyScalar(.5).add(p).normalize(),f(a,h,.25+E*.24,.5+L*.48,1)}},d=(v,g,p,y,M)=>{const x=v.clone().addScaledVector(g,p),R=y*.6;l.set(g.y,-g.x,0),l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize(),c.crossVectors(g,l).normalize();for(let E=0;E<3;E++){const L=E/3*6.283,w=(E+1)/3*6.283,_=(B,et,rt,ft,V)=>{V.copy(l).multiplyScalar(Math.cos(B)).addScaledVector(c,Math.sin(B)),ft.copy(et).addScaledVector(V,rt)},C=new D,N=new D,O=new D,I=new D,z=new D,F=new D;_(L,v,y,C,z),_(L,x,R,N,z),_(w,v,y,O,F),_(w,x,R,I,F);const W=.75+.25*M/2;f(C,z,.56,0,W),f(O,F,.94,0,W),f(I,F,.94,1,W),f(C,z,.56,0,W),f(I,F,.94,1,W),f(N,z,.56,1,W)}if(M===0){u(x,.15+t()*.05);return}M===1&&u(x,.13);const T=t()*6.283;for(let E=0;E<3;E++){const L=T+E/3*6.283+(t()-.5)*.7,w=.55+t()*.4,_=g.clone().multiplyScalar(Math.cos(w)).addScaledVector(l.clone().multiplyScalar(Math.cos(L)).addScaledVector(c,Math.sin(L)),Math.sin(w)).normalize();_.y=Math.max(_.y,.15),_.normalize(),d(v.clone().addScaledVector(g,p*(.8+.2*t())),_,p*(.72+t()*.12),R,M-1),l.set(g.y,-g.x,0),l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize(),c.crossVectors(g,l).normalize()}};d(new D(0,0,0),new D(0,1,0),.36,.03,2),u(o.set(0,.74,0),.19);const m=new ue;return m.setAttribute("position",new qt(e,3)),m.setAttribute("normal",new qt(n,3)),m.setAttribute("uv",new qt(s,2)),m.setAttribute("color",new qt(r,3)),m}function n1(i){const t=new we;t.name="vegetation";const e=qe(8123),n=1500,s=new Map;let r=0;for(let y=0;y<i*14&&r<i;y++){const M=e()<.72,x=(e()*2-1)*(M?2600:5200),R=M?900-e()*5200:7500-e()*15500,T=Ke(x,R);if(T<Ve+1.6)continue;const E=Math.hypot(Ke(x+8,R)-T,Ke(x,R+8)-T)/8,L=1-1/Math.sqrt(1+E*E);if(e()>_d(x,R,T,L))continue;const w=Math.floor(x/n)+","+Math.floor(R/n);s.has(w)||s.set(w,[]),s.get(w).push(x,T-.4,R,15+e()*13,e()),r++}const a=[Go(11),Go(29),Go(53)],o=new Xt({map:e1(),alphaTest:.4,vertexColors:!0,roughness:.95,metalness:0,side:Ae,envMapIntensity:.4});o.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal *= faceDirection;`)};const l=new Qt,c=new Je,h=new D,f=new D,u=new Nt,d=new D(0,1,0);for(const y of s.values())for(let M=0;M<a.length;M++){const x=y.length/5,R=Math.floor((x+a.length-1-M)/a.length);if(R<=0)continue;const T=new Yn(a[M],o,R);for(let E=0;E<R;E++){const L=E*a.length+M,w=y[L*5+3],_=y[L*5+4];f.set(y[L*5],y[L*5+1],y[L*5+2]),c.setFromAxisAngle(d,_*6.28),h.set(w*(.9+.3*_),w*.85,w*(.9+.3*_)),T.setMatrixAt(E,l.compose(f,c,h)),T.setColorAt(E,u.setHSL(.2+.12*_,.3,.4+.2*(_*7%1)))}T.computeBoundingSphere(),T.receiveShadow=!1,t.add(T)}const m=new pc(1,1),v=m.getAttribute("position");for(let y=0;y<v.count;y++){const M=.78+.44*(Math.abs(Math.sin(v.getX(y)*12.9+v.getY(y)*78.2+v.getZ(y)*37.7)*43758.5)%1);v.setXYZ(y,v.getX(y)*M,v.getY(y)*M*.7,v.getZ(y)*M)}m.computeVertexNormals();const g=[];for(let y=0;y<26e3&&g.length<1100*5;y++){const M=(e()*2-1)*2300,x=560+e()*200;if(Math.abs(M)<70&&x<140)continue;const R=Ke(M,x);R<Ve-.9||R>Ve+3.2||g.push(M,R,x,1.2+e()*e()*5.5,e())}const p=new Yn(m,new Xt({color:10721932,roughness:.92,flatShading:!0}),g.length/5);for(let y=0;y<g.length/5;y++){const M=g[y*5+4],x=g[y*5+3];f.set(g[y*5],g[y*5+1]-x*.15,g[y*5+2]),c.setFromEuler(new Qe(M*.6,M*6.28,M*.4)),h.set(x*(.8+M*.7),x*(.5+M*.5),x),p.setMatrixAt(y,l.compose(f,c,h)),p.setColorAt(y,u.setHSL(.09,.08+.08*M,.42+.2*M))}return p.receiveShadow=!0,t.add(p),t}class i1{constructor(){S(this,"mesh");S(this,"uniforms",{uTime:{value:0},uShallow:{value:new Nt(3122074)},uDeep:{value:new Nt(741219)},uNormalMap:{value:null},uDepthMap:{value:null},uRipple:{value:1},uFlowMap:{value:null},uReflect:{value:null},uTexMat:{value:new Qt},uReflOn:{value:0}});S(this,"rt",new hn(512,512,{type:vn}));S(this,"vcam",new He);S(this,"clip",new ci(new D(0,1,0),-Ve-.05));S(this,"v1",new D);S(this,"v2",new D);S(this,"material");const a=new Uint8Array(262144);for(let m=0;m<256;m++)for(let v=0;v<256;v++){const g=-4200+(v+.5)/256*8400,p=-200+(m+.5)/256*8400,y=Ve-Ke(g,p),M=(m*256+v)*4;a[M]=Math.max(0,Math.min(255,y/14*255)),a[M+3]=255}const o=new ki(a,256,256,Oe);o.magFilter=o.minFilter=We,o.needsUpdate=!0,this.uniforms.uDepthMap.value=o,this.uniforms.uNormalMap.value=O_(),this.uniforms.uReflect.value=this.rt.texture;const l=128,c=new Uint8Array(l*l*4);for(let m=0;m<l;m++)for(let v=0;v<l;v++){const g=-4200+(v+.5)/l*8400,p=-200+(m+.5)/l*8400,y=120;let M=Ke(g+y,p)-Ke(g-y,p),x=Ke(g,p+y)-Ke(g,p-y);const R=Math.hypot(M,x)+.001,T=Math.min(1,R/6);M=M/R*T,x=x/R*T;const E=.55*(1-T);M+=Math.sin(p/700+g/1900)*E,x+=Math.cos(g/800-p/2300)*E;const L=(m*l+v)*4;c[L]=127.5+127.5*Math.max(-1,Math.min(1,M)),c[L+1]=127.5+127.5*Math.max(-1,Math.min(1,x)),c[L+3]=255}const h=new ki(c,l,l,Oe);h.magFilter=h.minFilter=We,h.needsUpdate=!0,this.uniforms.uFlowMap.value=h;const f=new ln(8400,8400,1,1);f.rotateX(-Math.PI/2),f.translate(0/2,Ve,8e3/2);const u=this.material=new Xt({color:16777215,roughness:.09,metalness:0,envMapIntensity:1.25}),d=this.uniforms;u.onBeforeCompile=m=>{Object.assign(m.uniforms,d),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos; varying vec4 vRefl; uniform mat4 uTexMat;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = position; vRefl = uTexMat * vec4(position, 1.0);`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uTime; uniform float uRipple; uniform vec3 uShallow; uniform vec3 uDeep;
          uniform sampler2D uNormalMap; uniform sampler2D uDepthMap; uniform sampler2D uFlowMap; uniform sampler2D uReflect; uniform float uReflOn; varying vec3 vWPos; varying vec4 vRefl;`).replace("#include <color_fragment>",`#include <color_fragment>
          vec2 dUv = vec2((vWPos.x + 4200.0) / 8400.0, (vWPos.z + 200.0) / 8400.0);
          float depth = texture2D(uDepthMap, dUv).r;
          if (depth < 0.006) discard; // land: the lake surface must not show through flat ground
          vec2 wuv = vWPos.xz;
          // flow map: the ripple pattern is carried along the flow direction. Two copies half
          // a cycle apart are cross-faded so the stretching never shows.
          vec2 flow = texture2D(uFlowMap, dUv).rg * 2.0 - 1.0;
          float ph0 = fract(uTime * 0.11), ph1 = fract(uTime * 0.11 + 0.5);
          vec3 fA = texture2D(uNormalMap, wuv * 0.021 - flow * ph0 * 0.4).xyz * 2.0 - 1.0;
          vec3 fB = texture2D(uNormalMap, wuv * 0.021 + 0.37 - flow * ph1 * 0.4).xyz * 2.0 - 1.0;
          vec3 n1 = mix(fA, fB, abs(1.0 - 2.0 * ph0));
          vec3 n2 = texture2D(uNormalMap, mat2(0.8, -0.6, 0.6, 0.8) * wuv * 0.0061 + vec2(-0.006, 0.009) * uTime).xyz * 2.0 - 1.0;
          vec3 n3 = texture2D(uNormalMap, mat2(0.6, 0.8, -0.8, 0.6) * wuv * 0.083 + vec2(0.03, -0.021) * uTime).xyz * 2.0 - 1.0;
          float camDist = length(cameraPosition - vWPos);
          float fine = 1.0 - smoothstep(60.0, 900.0, camDist);
          vec2 slope = (n1.xy * 0.55 + n2.xy * 0.8 + n3.xy * 0.45 * fine) * uRipple;
          float patchy = 0.75 + 0.5 * texture2D(uNormalMap, wuv * 0.0011 + 0.002 * uTime).b;
          vec3 wcol = mix(uShallow, uDeep, smoothstep(0.0, 0.1, depth));
          wcol *= (0.55 + 0.3 * (n2.x * 0.5 + 0.5) * patchy);
          float foam = (1.0 - smoothstep(0.0, 0.018, depth)) * (0.55 + 0.45 * sin(uTime * 1.3 + wuv.x * 0.21 + n1.x * 5.0));
          wcol = mix(wcol, vec3(0.82, 0.9, 0.9), clamp(foam, 0.0, 1.0) * 0.0);
          diffuseColor.rgb = wcol;`).replace("#include <normal_fragment_maps>",`
          float fadeN = 1.0 / (1.0 + camDist * 0.0011);
          vec3 wn = normalize(vec3(-slope.x * fadeN * 0.42, 1.0, -slope.y * fadeN * 0.42));
          normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);`).replace("#include <opaque_fragment>",`
          // planar reflection: the scene rendered from a mirrored camera, sampled with ripple distortion
          if (uReflOn > 0.0) {
            vec2 ruv = vRefl.xy / vRefl.w + slope * 0.022 * fadeN;
            vec3 refl = texture2D(uReflect, clamp(ruv, 0.002, 0.998)).rgb;
            float fres = 0.03 + 0.97 * pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 4.0);
            outgoingLight = mix(outgoingLight, refl, clamp(fres, 0.0, 0.82) * uReflOn);
          }
          #include <opaque_fragment>`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness + 0.1 * smoothstep(300.0, 6000.0, length(cameraPosition - vWPos));")},this.mesh=new Jt(f,u),this.mesh.receiveShadow=!0,this.mesh.name="water"}setColors(t,e,n){this.uniforms.uShallow.value.set(t),this.uniforms.uDeep.value.set(e),this.uniforms.uRipple.value=n}renderReflection(t,e,n){const s=this.vcam;s.fov=n.fov,s.aspect=n.aspect,s.near=n.near,s.far=n.far,s.projectionMatrix.copy(n.projectionMatrix),s.projectionMatrixInverse.copy(n.projectionMatrixInverse),n.updateMatrixWorld(),s.position.set(n.position.x,2*Ve-n.position.y,n.position.z),n.getWorldDirection(this.v1),this.v2.set(0,1,0).transformDirection(n.matrixWorld),s.up.set(this.v2.x,-this.v2.y,this.v2.z),s.lookAt(s.position.x+this.v1.x,s.position.y-this.v1.y,s.position.z+this.v1.z),s.updateMatrixWorld(),this.uniforms.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);const r=t.getRenderTarget(),a=t.clippingPlanes,o=t.shadowMap.autoUpdate;this.mesh.visible=!1,t.shadowMap.autoUpdate=!1,t.clippingPlanes=[this.clip],t.setRenderTarget(this.rt),t.clear(),t.render(e,s),t.setRenderTarget(r),t.clippingPlanes=a,t.shadowMap.autoUpdate=o,this.mesh.visible=!0,this.uniforms.uReflOn.value=1}reflectionOff(){this.uniforms.uReflOn.value=0}update(t){this.uniforms.uTime.value=t}}const Ai={sunElev:36,sunAzim:42,skyZenith:2056132,skyHorizon:11719662,exposure:.43,sunIntensity:9.5,sunColor:16773596,hemiSky:11127039,hemiGround:5661503,hemiIntensity:1.25,envIntensity:1,fogColor:10929898,fogDensity:46e-6,overcast:0,veilColor:10134702,cloudLit:16777215,cloudDark:10465478,cloudOpacity:.95,lights:.55,rain:0,wet:0,night:0,waterShallow:3126182,waterDeep:745332,ripple:1},lu={clear:Ai,sunset:{...Ai,sunElev:6.5,sunAzim:24,skyZenith:3758236,skyHorizon:16234112,exposure:.6,sunIntensity:7.5,sunColor:16756848,hemiSky:13213864,hemiGround:4866104,hemiIntensity:1.1,fogColor:14725260,fogDensity:5e-5,cloudLit:16765600,cloudDark:9074832,lights:1,waterShallow:4886410,waterDeep:1326933},sunrise:{...Ai,sunElev:8,sunAzim:-128,skyZenith:4876968,skyHorizon:15975596,exposure:.6,sunIntensity:7,sunColor:16762010,hemiSky:12628176,hemiGround:4472892,hemiIntensity:1.2,fogColor:14205120,fogDensity:7e-5,cloudLit:16767168,cloudDark:8423592,lights:1},overcast:{...Ai,sunElev:42,sunIntensity:2.2,sunColor:15265525,hemiSky:13620958,hemiGround:5659730,hemiIntensity:3,envIntensity:.6,exposure:.55,fogColor:11121339,fogDensity:9e-5,overcast:.93,veilColor:10792374,cloudLit:12896977,cloudDark:8226190,lights:.9,waterShallow:5146246,waterDeep:1853524,ripple:1.1},rain:{...Ai,sunElev:40,sunIntensity:1.2,sunColor:14673646,hemiSky:11186876,hemiGround:4738632,hemiIntensity:2.6,envIntensity:.55,exposure:.5,fogColor:9081756,fogDensity:22e-5,overcast:1,veilColor:8358033,cloudLit:10133929,cloudDark:6054763,lights:1.5,rain:1,wet:1,waterShallow:3959404,waterDeep:1587780,ripple:1.5},fog:{...Ai,sunElev:30,sunIntensity:2,sunColor:15790318,hemiSky:13949148,hemiGround:6317148,hemiIntensity:2.8,envIntensity:.5,exposure:.55,fogColor:12830924,fogDensity:75e-5,overcast:1,veilColor:12830924,cloudOpacity:0,lights:1.8,wet:.3,waterShallow:6064778,waterDeep:2774368,ripple:.6},night:{...Ai,sunElev:24,sunAzim:-60,skyZenith:264470,skyHorizon:726832,sunIntensity:.9,sunColor:10336511,hemiSky:2900596,hemiGround:791068,hemiIntensity:1.7,envIntensity:.4,exposure:1.05,fogColor:660002,fogDensity:5e-5,overcast:.97,veilColor:462108,cloudLit:2766160,cloudDark:791072,cloudOpacity:.7,lights:4.2,night:1,waterShallow:797242,waterDeep:266010,ripple:.9}},xa=3.53,s1=6,wc=104,Ls=[-950,-1400,-1850],cu=27,r1=39,a1=40,xs=66,hu=13,uu=27;function o1(i,t,e){const s=-300-(t+45);if(i<s){e.x=0,e.z=-300-i,e.heading=0;return}const r=Math.PI/2*45,a=i-s;if(a<r){const o=a/45;e.x=45-45*Math.cos(o),e.z=t+45-45*Math.sin(o),e.heading=o;return}e.x=Math.min(150,45+(a-r)),e.z=t,e.heading=Math.PI/2}class l1{constructor(t,e=0){S(this,"followerAbortAt",1/0);S(this,"tmp",{x:0,y:0,z:0,heading:0,pitch:0,visible:!1,onRunway:!1});this.kind=t,this.approachNo=e}get secondApproach(){return this.approachNo>0}lander(t,e){if(this.kind==="disabled"){this.landing(t,cu,!1,!0,e);const n=t-cu;if(n>0){const s=xs/4.6,r=n<s?xs*n-2.3*n*n:xs*s-2.3*s*s;e.x=Math.min(9,n*.9)*(n<s?Math.sin(n*1.7)*.4+.6:1),e.z=-300-r,e.heading=Math.min(.2,n*.02),e.pitch=0,e.onRunway=!0}return e}return this.landing(t,s1,this.kind==="slowVacate",!this.secondApproach,e)}follower(t,e){if(this.landing(Math.min(t,this.followerAbortAt),wc,!1,!this.secondApproach,e),t>this.followerAbortAt){const n=t-this.followerAbortAt;e.z-=72*n,e.y+=Math.min(n*n*1.5,8*n),e.pitch=Math.min(10,n*4)*Lt,e.onRunway=!1}return e}landing(t,e,n,s,r){if(r.visible=s,r.pitch=0,r.y=xa,r.onRunway=!1,!r.visible)return r;if(t<e){const f=-300+69*(e-t);return r.x=0,r.z=f,r.heading=0,r.y=xa+(f+300)*Math.tan(3*Lt)*Math.min(1,(e-t)/1.5+.3),r.pitch=4.5*Lt,r}const a=n?1.9:3.4,o=n?-1850:-950,l=t-e,c=(xs-hu)/a,h=l<c?xs*l-.5*a*l*l:xs*c-.5*a*c*c+hu*(l-c);return o1(h,o,r),r.pitch=l<2.5?4.5*Lt*(1-l/2.5):0,r.onRunway=Math.abs(r.x)<42,r}holder(t,e){e.visible=!0,e.y=xa,e.pitch=0,e.x=100,e.z=-62,e.heading=-Math.PI/2,e.onRunway=!1;const n=this.kind==="departure";if(!(this.kind==="lineUp"||n||this.kind==="incursion"))return e;const r=n?4:this.kind==="incursion"?a1:20,a=this.kind==="incursion"?10:8,o=30,l=Math.max(0,t-r)*a,c=100-o;if(l<c)e.x=100-l;else{const h=Math.min(Math.PI/2,(l-c)/o);e.x=o-o*Math.sin(h),e.z=-62-o+o*Math.cos(h),e.heading=-Math.PI/2+h;const f=l-c-Math.PI/2*o;f>0&&(e.z=-92-Math.min(18,f))}if(e.onRunway=e.x<42,n&&t>uu){const h=t-uu,f=3,u=70/f,d=h<u?.5*f*h*h:.5*f*u*u+72*(h-u);e.x=0,e.heading=0,e.z=-110-d;const m=Math.max(0,h-u);e.pitch=Math.min(12,Math.max(0,h-u+2.5)*4)*Lt,e.y=xa+m*m*1.2+Math.max(0,m-3)*9,e.onRunway=m<.6}return e}shouldCall(t,e){return this.kind==="incursion"?this.holder(t,this.tmp).onRunway:this.kind==="disabled"?t>=r1:this.occupiedAt(e)||this.occupiedAt(e+8)}get sudden(){return this.kind==="incursion"||this.kind==="disabled"}occupiedAt(t){return this.lander(t,this.tmp).onRunway||this.holder(t,this.tmp).onRunway}}const Ca={flareHeight:9.5,flareSink:.35,lateralTarget:0,holdBank:0,pitchBias:0,goAroundBelow:0};class c1{constructor(t,e,n={...Ca}){S(this,"integ",0);S(this,"going",!1);S(this,"exit",null);this.spec=t,this.maxBank=e,this.opt=n}update(t,e){const n=this.opt,s=t.onGround[0]||t.onGround[1],r=t.x-n.lateralTarget;let a;if(s&&t.vacate){(this.exit===null||t.z-this.exit>260)&&(this.exit=Ls.find(p=>t.z-p>(t.gs*t.gs-100)/(2*3.2)+25)??Ls[Ls.length-1]);const u=this.exit,d=t.z-u,m=d<60?10:Math.sqrt(100+2*2.9*(d-60)),v=d<52||t.x>12,g=gt(v?2.2*(Math.PI/2-t.heading)-(t.heading>.8?.04*d:0):-(.06*t.x+.3*t.vx)-1.5*t.heading,-1,1);return{pitch:t.gs>m?1:0,roll:g,throttle:null}}if(s)a=gt(-(.06*r+.3*t.vx)-1.5*t.heading,-1,1);else{const u=t.agl<25?1.6:1;let d=gt(-(.0032*u*r+.05*u*t.vx),-18*Lt,18*Lt);n.holdBank&&t.agl<12&&(d=n.holdBank),a=gt(d/this.maxBank,-1,1)}if(s)return{pitch:0,roll:a,throttle:null};if(n.goAroundBelow&&(t.agl<n.goAroundBelow||this.going))return this.going=!0,{pitch:.55,roll:a,throttle:null};const o=Math.tan(ne.glideDeg*Lt),l=(t.z+ne.aimDistance)*o;let c=-t.gs*o+gt(.22*(l-t.agl),-2.5,2.5),h=0;n.flareHeight>0&&t.agl<n.flareHeight&&(c=Math.max(c,-(n.flareSink+(3.3-n.flareSink)*(t.agl/n.flareHeight))),h=n.pitchBias);const f=c-t.vy;return this.integ=gt(this.integ+.1*f*e,-.6,.6),{pitch:gt(.28*f+this.integ+h,-1,1),roll:a,throttle:null}}}const h1={clear:"Clear skies",sunrise:"Sunrise",sunset:"Golden sunset",overcast:"Overcast",rain:"Rain",fog:"Fog",night:"Night"};function ys(i=new Date){return i.toISOString().slice(0,10)}function u1(i=new Date){return Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate()+1)-i.getTime()}function _a(i=ys()){const t=Ex("flare-daily-"+i),e=qe(t),n=h=>{let f=e()*h.reduce((u,d)=>u+d[1],0);for(const[u,d]of h)if((f-=d)<=0)return u;return h[0][0]},s=n([["beginner",3],["advanced",3],["expert",1.5]]),r=n([["clear",5],["sunset",2],["sunrise",1],["overcast",1.5],["rain",1.2],["fog",.8],["night",1.2]]),a=s==="beginner"?0:s==="advanced"?1:2,o=e()<.5?-1:1,l=(25+e()*60)*o,c=4+e()*6+a*(2+e()*5)+(r==="rain"?3:0);return{id:"daily-"+i,ranked:!0,airport:"alpine-bay",aircraft:"fl220",runway:ne.ident,weather:r,difficulty:s,startAlt:(640+e()*60)*Un,startDist:3600,startOffset:(18+e()*22)*(e()<.5?-1:1),startHeading:0,airspeed:135*ie,wind:{dirDeg:(ne.headingDeg+l+360)%360,speed:c*ie,gust:(1+e()*2+a*1.5)*ie,turbulence:.25+.2*a+(r==="rain"?.2:0),shear:0,seed:t},surprise:n(s==="beginner"?[["none",1.5],["gust",2],["departure",1.5],["pressure",1.5],["slowVacate",1],["lineUp",1],["incursion",1],["disabled",1]]:[["none",1],["gust",1.5],["shear",1.5],["departure",1.5],["pressure",1.5],["slowVacate",1],["lineUp",1],["incursion",2],["disabled",1.5]]),seed:t}}function dr(i={}){const t={id:"practice",ranked:!1,airport:"alpine-bay",aircraft:"fl220",runway:ne.ident,weather:"clear",difficulty:"beginner",startAlt:668*Un,startDist:3600,startOffset:24,startHeading:0,airspeed:135*ie,wind:{dirDeg:200,speed:8*ie,gust:2*ie,turbulence:.25,shear:0,seed:20261},surprise:"none",seed:20261},e={...t,...i,wind:{...t.wind,...i.wind??{}}};return i.windKt!==void 0&&(e.wind.speed=i.windKt*ie),i.windDir!==void 0&&(e.wind.dirDeg=i.windDir),e}const _s={cl:0,cd:0,cy:0,stalled:!1,groundEffect:0};function d1(i,t,e,n,s){const r=Tx(gt(1-n/i.span,0,1)),a=i.cl0+i.clAlpha*i.alphaStall,o=t>i.alphaStall;let l=o?Math.max(.7,a-3.2*(t-i.alphaStall)):i.cl0+i.clAlpha*t;l=Math.max(l,-.5),l*=(1+.09*r)*(1-.6*s);let c=i.cd0+i.kInduced*(1-.4*r)*l*l+.07*s+.6*e*e;return o&&(c+=1.4*(t-i.alphaStall)),_s.cl=l,_s.cd=c,_s.cy=-i.cySide*e,_s.stalled=o,_s.groundEffect=r,_s}function f1(i){const t=i.cl0+i.clAlpha*i.alphaStall;return Math.sqrt(2*i.mass*9.80665/(1.225*i.wingArea*t))}const p1={runway:{roll:.018,brake:1,side:.7},paved:{roll:.02,brake:1,side:.7},grass:{roll:.09,brake:.45,side:.3},water:{roll:.6,brake:0,side:.2},terrain:{roll:.3,brake:.4,side:.4}};function m1(i,t,e,n,s){if(t<=0)return 0;const r=Math.min(t,i.travel),a=n>0?(r-e)/n:0;let o=i.k*r+i.c*(a<0?.3:1)*a;return t>i.travel&&(o+=i.k*12*(t-i.travel)+i.c*4*Math.max(0,-s)),Math.max(0,o)}class Ho{constructor(){S(this,"t",0);S(this,"x",0);S(this,"y",0);S(this,"z",0);S(this,"vx",0);S(this,"vy",0);S(this,"vz",0);S(this,"heading",0);S(this,"pitch",0);S(this,"roll",0);S(this,"p",0);S(this,"q",0);S(this,"r",0);S(this,"throttle",0);S(this,"n1",0);S(this,"flaps",1);S(this,"spoilers",0);S(this,"reverser",0);S(this,"brake",0);S(this,"aileron",0);S(this,"elevator",0);S(this,"rudder",0);S(this,"gearComp",[0,0,0]);S(this,"gearLoad",[0,0,0]);S(this,"onGround",[!1,!1,!1]);S(this,"gearSurface",["runway","runway","runway"]);S(this,"wheelSpin",[0,0,0]);S(this,"wheelSlip",[0,0,0]);S(this,"ias",0);S(this,"gs",0);S(this,"alpha",0);S(this,"beta",0);S(this,"agl",0);S(this,"loadFactor",1);S(this,"stalled",!1);S(this,"stallWarn",!1);S(this,"groundEffect",0);S(this,"crashed",!1);S(this,"goAround",!1);S(this,"vacate",!1);S(this,"takeoff",!1);S(this,"holdBrake",!1);S(this,"engineLoss",0);S(this,"free",!1)}}const Ci=[0,0,0];class g1{constructor(t,e,n){S(this,"s",new Ho);S(this,"events",[]);S(this,"atInt",0);S(this,"trimThr",.2);S(this,"prevV",0);S(this,"wowTime",0);S(this,"airTime",0);S(this,"noseTime",0);S(this,"vStall");this.spec=t,this.assist=e,this.env=n,this.vStall=f1(t)}reset(t){const e=this.s=new Ho,n=this.spec;e.x=t.x,e.z=t.z,e.y=t.alt-n.main.y,e.heading=t.headingOffset,e.pitch=n.trimPitch,this.env.windAt(e.x,e.y,e.z,0,Ci);const s=t.glideDeg*Lt;e.vx=Math.sin(e.heading)*Math.cos(s)*t.airspeed+Ci[0],e.vy=-Math.sin(s)*t.airspeed,e.vz=-Math.cos(e.heading)*Math.cos(s)*t.airspeed+Ci[2];const r=.5*Wh*t.airspeed*t.airspeed*n.wingArea,a=n.mass*Di/r,l=(r*(n.cd0+n.kInduced*a*a)-n.mass*Di*Math.sin(s))/n.maxThrust;e.n1=e.throttle=gt((l-n.idleThrust)/(1-n.idleThrust),0,1),this.trimThr=e.throttle,this.atInt=0,this.prevV=t.airspeed,this.wowTime=this.airTime=this.noseTime=0,this.events.length=0,this.step(0,{pitch:0,roll:0,throttle:null})}resetOnRunway(t){const e=this.s=new Ho;e.x=0,e.z=t,e.y=-this.spec.main.y-.12,e.takeoff=!0,e.holdBrake=!0,e.flaps=.45,this.trimThr=0,this.atInt=0,this.prevV=0,this.wowTime=this.airTime=this.noseTime=0,this.events.length=0;for(let n=0;n<240;n++)this.step(1/120,{pitch:0,roll:0,throttle:null});e.t=0,this.events.length=0}step(t,e){const n=this.s,s=this.spec,r=this.env,a=this.assist,o=gt(e.pitch,-1,1),l=gt(e.roll,-1,1);this.events.length=0;const c=Math.cos(n.heading),h=Math.sin(n.heading),f=Math.cos(n.pitch),u=Math.sin(n.pitch),d=Math.cos(n.roll),m=Math.sin(n.roll),v=h*f,g=u,p=-c*f,y=c,M=h,x=-h*u,R=f,T=c*u,E=y*d-x*m,L=-R*m,w=M*d-T*m,_=x*d+y*m,C=R*d,N=T*d+M*m;r.windAt(n.x,n.y,n.z,n.t,Ci);const O=n.vx-Ci[0],I=n.vy-Ci[1],z=n.vz-Ci[2],F=Math.max(1,Math.hypot(O,I,z)),W=O/F,B=I/F,et=z/F,rt=W*v+B*g+et*p,ft=W*_+B*C+et*N,V=W*E+B*L+et*w,mt=Math.atan2(-ft,rt),$=Math.asin(gt(V,-1,1)),K=n.onGround[0]||n.onGround[1],ct=n.onGround[0]&&n.onGround[1],Z=K||n.onGround[2];K?this.wowTime+=t:this.wowTime=0,Z?this.airTime=0:this.airTime+=t,n.onGround[2]&&K?this.noseTime+=t:this.noseTime=0;const ut=Math.hypot(n.vx,n.vz),vt=!n.takeoff&&(this.wowTime>.55||n.spoilers>0&&this.airTime<.35)?1:0;n.spoilers=gt(n.spoilers+(vt?2.4:-3)*t,0,1);const bt=this.noseTime>.3&&ut>25&&!n.crashed&&!n.takeoff;if(n.reverser=gt(n.reverser+(bt?.8:-.8)*t,0,1),n.takeoff&&!n.crashed)n.brake=n.holdBrake?1:0;else if(n.vacate&&!n.crashed){const st=this.noseTime>.5?o>.15?.62+.38*o:ut>26?.62:0:0;n.brake=gt(n.brake+gt(st-n.brake,-2.5*t,1.6*t),0,1)}else n.brake=gt(n.brake+(this.noseTime>.8||K&&n.crashed?.7:-2)*t,0,.62);let At=n.throttle;if(n.crashed)At=0;else if(n.takeoff)At=n.holdBrake?0:Math.min(.92,At+.4*t);else if(K)At=n.reverser>.85&&ut>31?.72:n.vacate&&n.reverser<.1&&o<.15&&ut<24?gt((24-ut)*.05,0,.3):0;else if(e.throttle!==null)At=gt(e.throttle,0,1);else if(n.goAround)At=Math.min(.92,At+.7*t);else if(a.autoThrottle)if(n.agl<8&&n.t>1)At=Math.max(0,At-.55*t);else{const st=s.vApp-F,Ft=t>0?(F-this.prevV)/t:0;this.atInt=gt(this.atInt+.006*st*t,-.25,.25);const le=gt(this.trimThr+.03*st-.05*Ft+this.atInt,0,1);At+=gt(le-At,-.5*t,.5*t)}this.prevV=F,n.throttle=At,t>0&&(n.n1+=(At-n.n1)*(1-Math.exp(-t/s.spoolTime)));let tt=s.maxThrust*(s.idleThrust+(1-s.idleThrust)*n.n1)*(1-n.engineLoss);n.reverser>.85?tt=-.45*s.maxThrust*n.n1:n.reverser>.05&&(tt=s.maxThrust*s.idleThrust*.3);const ht=d1(s,mt,$,n.agl+2.6,n.spoilers),U=.5*Wh*F*F*s.wingArea;let yt=U*ht.cl,nt=U*ht.cd;const xt=U*ht.cy;n.crashed&&(yt*=.2,nt*=3,tt=0);let lt=L*et-w*B,It=w*W-E*et,Tt=E*B-L*W;const P=Math.hypot(lt,It,Tt)||1;lt/=P,It/=P,Tt/=P;const b=s.mass;let X=yt*lt-nt*W+xt*E+tt*v,J=yt*It-nt*B+xt*L+tt*g-b*Di,at=yt*Tt-nt*et+xt*w+tt*p;const Q=h,Dt=-c,_t=c,Ct=h,Kt=n.vx*Q+n.vz*Dt,dt=n.vx*_t+n.vz*Ct;let Pt=1e9;for(let st=0;st<3;st++){const Ft=st===2?s.nose:s.main,le=st===0?-Ft.x:st===1?Ft.x:0,Le=n.x+E*le+_*Ft.y-v*Ft.z,oe=n.y+L*le+C*Ft.y-g*Ft.z,tn=n.z+w*le+N*Ft.y-p*Ft.z,Ne=r.groundAt(Le,tn),Jn=oe-Ne.h;st<2&&Jn<Pt&&(Pt=Jn);const Ks=n.onGround[st],en=m1(Ft,-Jn,n.gearComp[st],t,n.vy);n.gearComp[st]=gt(-Jn,0,Ft.travel),n.gearLoad[st]=en,n.onGround[st]=Jn<0,n.gearSurface[st]=Ne.surface,n.onGround[st]&&!Ks&&this.events.push({type:"gearTouch",gear:st,vs:n.vy,surface:Ne.surface,load:en}),!n.onGround[st]&&Ks&&this.events.push({type:"gearLift",gear:st,vs:n.vy,surface:Ne.surface,load:0});const Yi=Kt/Ft.wheelR;if(n.onGround[st]){J+=en;const vi=p1[Ne.surface],Zi=Ne.surface==="runway"||Ne.surface==="paved"?r.friction:1,Ki=st<2?n.brake*s.brakeMu*vi.brake*Zi:0,js=-gt(Kt/.4,-1,1)*en*(vi.roll+Ki),xi=-en*gt(dt*.6,-vi.side*Zi,vi.side*Zi);X+=js*Q+xi*_t,at+=js*Dt+xi*Ct,n.wheelSlip[st]=Math.abs(Yi-n.wheelSpin[st])*Ft.wheelR,n.wheelSpin[st]+=(Yi-n.wheelSpin[st])*Math.min(1,t*13)}else n.wheelSlip[st]=0,n.wheelSpin[st]*=Math.exp(-t*.12)}if(n.crashed){const st=Math.exp(-t*(n.gearSurface[0]==="water"?2.2:.9));n.vx*=st,n.vz*=st}const Gt=gt(F/s.vRef,.25,1.15);let Ht=l*a.maxBank,Rt=s.rollOmega*Gt;ct?(Ht=0,Rt=5):K&&(Ht*=.3,Rt=3.5);const te=Rt*Rt*(Ht-n.roll)-2*s.rollZeta*Rt*n.p+(Z?0:r.turbRoll(n.t)*s.turbulenceGain);let Vt=o>=0?s.trimPitch+o*(s.maxPitchUp-s.trimPitch):s.trimPitch+o*(s.trimPitch-s.maxPitchDown),re=s.pitchOmega*Gt;const k=Math.asin(gt(B,-1,1));a.stallProtection?Vt=Math.min(Vt,k+s.alphaStall-2.5*Lt):ht.stalled&&(Vt-=3*Lt+2*(mt-s.alphaStall)),K&&(Vt=n.vacate?0:Math.max(0,o)*4.5*Lt*gt((F-40)/25,0,1),re=1.15,n.takeoff&&(Vt=Math.max(0,o)*18*Lt*gt((F-s.vRef*.84)/8,0,1),re=1.5)),n.crashed&&(Vt=0,re=1.5);const St=re*re*(Vt-n.pitch)-2*s.pitchZeta*re*n.q+(Z?0:r.turbPitch(n.t)*s.turbulenceGain);let j;if(K){const st=Math.atan2(dt,Math.max(5,Kt)),Ft=(ut<18?15:9-6*gt(ut/60,0,1))*Lt,le=n.gearSurface[0]==="grass"||n.gearSurface[1]==="grass";j=l*Ft+(ut>8?1.4*st:0)+(le?.05*Math.sin(n.t*7.3)*gt(ut/30,0,1):0)}else{const st=n.free?0:a.decrab*xe(18,5,n.agl)*(n.t>1?1:0);j=Di/F*Math.tan(n.roll)*f+(1-st)*1.6*$+st*1.2*Fa(-n.heading)+n.engineLoss*.035}const it=(j-n.r)/s.yawTau;n.vx+=X/b*t,n.vy+=J/b*t,n.vz+=at/b*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.p+=te*t,n.q+=St*t,n.r+=it*t,n.roll=gt(n.roll+n.p*t,-1.2,1.2),n.pitch=gt(n.pitch+n.q*t,-.5,.5),n.heading=Fa(n.heading+n.r*t),n.t+=t,n.ias=F,n.gs=Math.hypot(n.vx,n.vz),n.alpha=mt,n.beta=$,n.agl=Pt,n.loadFactor=yt/(b*Di),n.stalled=ht.stalled&&!Z,n.stallWarn=!Z&&(mt>s.alphaStall-3*Lt||F<this.vStall*1.07),n.groundEffect=ht.groundEffect;const wt=1-Math.exp(-t*14);n.aileron+=(gt((Ht-n.roll)*2.6-n.p*.7,-1,1)-n.aileron)*wt,n.elevator+=(gt((Vt-n.pitch)*7-n.q*1.2+.12,-1,1)-n.elevator)*wt,n.rudder+=(gt((j-n.r)*2.5,-1,1)-n.rudder)*wt}}class v1{constructor(t){this.cfg=t}components(){const t=(this.cfg.dirDeg-ne.headingDeg)*Lt;return{head:this.cfg.speed*Math.cos(t),cross:this.cfg.speed*Math.sin(t)}}windAt(t,e,n,s,r){const a=this.cfg,o=a.seed,l=.65*ke(s*.23,o+1)+.35*ke(s*.71,o+2),c=Math.max(0,a.speed+a.gust*l),h=9*ke(s*.17,o+3)*gt(a.gust/4+.3,0,1.5)*Lt,f=(a.dirDeg-ne.headingDeg)*Lt+h,u=.78+.22*gt(e/110,0,1.3),d=c*u;if(r[0]=-d*Math.sin(f),r[2]=d*Math.cos(f),r[1]=a.turbulence*1.3*ke(s*.9,o+4),a.shear>0&&(r[2]-=a.shear*5.5*xe(130,35,e)*(.6+.4*ke(s*.3,o+5))),a.pulse&&s>a.pulse.t0&&s<a.pulse.t0+a.pulse.dur){const v=Math.sin(Math.PI*(s-a.pulse.t0)/a.pulse.dur);r[0]-=a.pulse.cross*v*v,r[2]+=a.pulse.head*v*v}const m=a.turbulence;r[0]+=m*1.1*ke(s*1.4,o+6),r[2]+=m*.9*ke(s*1.1,o+7)}turbRoll(t){const e=this.cfg.pulse;let n=0;if(e&&e.cross&&t>e.t0&&t<e.t0+e.dur){const s=Math.sin(Math.PI*(t-e.t0)/e.dur);n=-Math.sign(e.cross)*.4*s*s*Math.min(1,Math.abs(e.cross)/7)}return n+this.cfg.turbulence*.3*(ke(t*1.6,this.cfg.seed+8)+.5*ke(t*3.7,this.cfg.seed+9))}turbPitch(t){return this.cfg.turbulence*.08*ke(t*1.9,this.cfg.seed+10)}}function x1(i,t={}){const e={...ud[i]};return t.guidance===!1&&(e.guidance=!1),e}function _1(i,t,e){if(e(i.x,i.y,i.z))return!0;const n=Math.cos(i.heading),s=Math.sin(i.heading),r=Math.cos(i.pitch),a=Math.sin(i.pitch),o=Math.cos(i.roll),l=Math.sin(i.roll),c=s*r,h=a,f=-n*r,u=-s*a,d=r,m=n*a,v=n*o-u*l,g=-d*l,p=s*o-m*l,y=u*o+n*l,M=d*o,x=m*o+s*l;for(const[,R,T,E]of t.strikes)if(e(i.x+v*R+y*T-c*E,i.y+g*R+M*T-h*E,i.z+p*R+x*T-f*E))return!0;return!1}function bc(i,t,e){const n=Math.cos(i.heading),s=Math.sin(i.heading),r=Math.cos(i.pitch),a=Math.sin(i.pitch),o=Math.cos(i.roll),l=Math.sin(i.roll),c=s*r,h=a,f=-n*r,u=-s*a,d=r,m=n*a,v=n*o-u*l,g=-d*l,p=s*o-m*l,y=u*o+n*l,M=d*o,x=m*o+s*l;for(const[R,T,E,L]of t.strikes){const w=i.y+g*T+M*E-h*L,_=i.x+v*T+y*E-c*L,C=i.z+p*T+x*E-f*L,N=e.groundAt(_,C);if(w<N.h)return{part:R,surface:N.surface}}return null}class y1{constructor(t){S(this,"phase","approach");S(this,"touchdown",null);S(this,"touchdownTime",-1);S(this,"failTime",-1);S(this,"flags",{bounces:0,noseFirst:!1,tailStrike:!1,excursion:!1,failure:null,failureDetail:null});S(this,"events",[]);S(this,"maxImpactFpm",0);S(this,"towerCalled",!1);S(this,"mustVacate",!1);S(this,"vacated",!1);S(this,"goAround",!1);S(this,"goAroundDone",!1);S(this,"airborneAfterTd",!1);S(this,"spoilersSeen",!1);S(this,"reverseSeen",!1);S(this,"minAglSeen",1e9);S(this,"maxIasNearRunway",0);S(this,"phys",null);S(this,"resultAt",-1);this.spec=t}get complete(){return this.resultAt>=0&&(this.phys?this.phys.s.t>=this.resultAt:!0)}update(t,e,n={occupied:!1,occupiedOnArrival:!1}){const s=t.s;if(this.phys=t,this.events.length=0,this.phase==="failed"){this.resultAt<0&&s.t>this.failTime+2.4&&(this.resultAt=s.t);return}const r=s.onGround[0]||s.onGround[1];this.minAglSeen=Math.min(this.minAglSeen,s.agl),s.z<300&&(this.maxIasNearRunway=Math.max(this.maxIasNearRunway,s.ias));for(const o of e){if(o.type!=="gearTouch")continue;const l=o.vs/vc;if(this.maxImpactFpm=Math.max(this.maxImpactFpm,-l),o.surface==="water")return this.fail(s.t,"LANDED IN THE LAKE","You touched down in the water short of the runway. Keep the two white and two red lights beside the runway.");if(o.gear===2){if(!this.touchdown&&!M1(e,o)&&(this.flags.noseFirst=!0,-l>420))return this.fail(s.t,"NOSE GEAR COLLAPSE","The nose wheel hit the runway first and hard. Tilt back to raise the nose before touchdown.");this.events.push({type:"noseTouch",t:s.t,gear:2,vsFpm:l,surface:o.surface});continue}if(!this.touchdown&&(n.occupied||this.towerCalled))return this.fail(s.t,"RUNWAY OCCUPIED","The tower told you to go around because another aircraft was on the runway. Pull back and climb away, then you get a fresh approach.");if(-l>Vn.crashFpm)return this.fail(s.t,"CRASH LANDING",`The aircraft hit the ground at ${Math.round(-l)} ft/min. Reduce the descent before touchdown.`);if(o.surface!=="runway"){if(s.z>0)return this.fail(s.t,"LANDED SHORT","You touched down before the runway. Hold the glide path a little longer.");if(!this.touchdown)return this.fail(s.t,"MISSED THE RUNWAY","You touched down beside the runway. Line up with the centreline earlier.")}this.touchdown?this.airborneAfterTd&&(this.airborneAfterTd=!1):(this.touchdown={vsFpm:l,offsetM:s.x,distanceM:-(s.z+this.spec.main.z),speedKt:s.ias/ie,bankDeg:s.roll/Lt,pitchDeg:s.pitch/Lt,headingErrDeg:s.heading/Lt},this.touchdownTime=s.t,this.phase="rollout",n.vacateBy!==void 0&&(this.mustVacate=!0,s.vacate=!0)),this.events.push({type:"mainTouch",t:s.t,gear:o.gear,vsFpm:l,surface:o.surface})}const a=bc(s,this.spec,t.env);if(a){if(a.surface==="water")return this.fail(s.t,"DITCHED IN THE LAKE","The aircraft hit the water. Reduce your descent rate earlier.");if(a.part==="wing")return this.fail(s.t,"WING STRIKE","A wingtip hit the ground. Level the wings before touchdown.");if(a.part==="engine")return this.fail(s.t,"ENGINE STRIKE","An engine pod hit the ground. Keep the bank angle small near the runway.");if(a.part==="tail"){if(!this.flags.tailStrike&&(this.flags.tailStrike=!0,s.vy<-1.8||s.pitch>11.5*Lt))return this.fail(s.t,"TAIL STRIKE","The tail hit the runway hard. Flare gently, only a few degrees.")}else return this.fail(s.t,"CRASH",a.surface==="terrain"?"The aircraft hit terrain.":"The fuselage hit the ground.")}if(this.touchdown)!r&&s.agl>.3&&!this.airborneAfterTd&&(this.airborneAfterTd=!0,this.flags.bounces++,this.events.push({type:"bounce",t:s.t})),r&&(s.gearSurface[0]==="grass"||s.gearSurface[1]==="grass")&&!this.flags.excursion&&(this.flags.excursion=!0),s.spoilers>.05&&!this.spoilersSeen&&(this.spoilersSeen=!0,this.events.push({type:"spoilers",t:s.t})),s.reverser>.85&&!this.reverseSeen&&(this.reverseSeen=!0,this.events.push({type:"reverse",t:s.t})),this.mustVacate&&this.resultAt<0?!this.vacated&&Math.abs(s.x)>50&&s.gearSurface[0]!=="runway"&&s.gearSurface[1]!=="runway"?(this.vacated=!0,this.resultAt=s.t+2.2,this.events.push({type:"radio",t:s.t,who:"tower",detail:"Flare 220, runway vacated, thank you. Summit 185, cleared to land."})):n.vacateBy!==void 0&&s.t>n.vacateBy&&(this.flags.heldUpTraffic=!0,this.resultAt=s.t+3.5,this.events.push({type:"tower",t:s.t,detail:"Summit 185, go around. Runway still occupied."})):(this.resultAt<0&&s.t>this.touchdownTime+5&&r&&(this.resultAt=s.t),this.resultAt<0&&s.t>this.touchdownTime+14&&(this.resultAt=s.t)),this.resultAt>=0&&s.t>=this.resultAt&&(s.vacate=!1),s.gs<.5&&this.phase!=="stopped"&&(this.phase="stopped",this.events.push({type:"stopped",t:s.t})),s.z<-2855&&r&&(this.flags.excursion=!0);else{if(this.phase=s.agl<15?"flare":"approach",!this.towerCalled&&n.occupiedOnArrival&&(s.agl<95||n.sudden)&&s.agl>10&&(this.towerCalled=!0,this.events.push({type:"tower",t:s.t,banner:!!n.sudden,detail:n.sudden?"Flare 220, go around! I say again, go around! Aircraft on the runway!":"Flare 220, go around. Traffic on the runway."})),!this.goAround&&this.minAglSeen<115&&s.agl>8&&(s.vy>1.5&&s.agl>this.minAglSeen+22||s.vy>.6&&s.pitch>6.5*Lt&&s.agl>this.minAglSeen+5)&&(this.goAround=!0,s.goAround=!0,this.events.push({type:"goAround",t:s.t})),this.goAround&&!this.goAroundDone&&s.agl>125&&s.vy>0&&(this.goAroundDone=!0,this.events.push({type:"goAroundDone",t:s.t})),this.goAround)return;if(s.z<-2800*.62){const o=this.maxIasNearRunway>this.spec.vApp+8*ie;return this.fail(s.t,"OVERSHOOT",o?"You approached too fast and floated past the landing zone.":this.minAglSeen<12?"You flared too early and floated past the landing zone.":"You stayed too high and flew past the landing zone.")}if(s.t>150||s.y>900||Math.abs(s.x)>4e3)return this.fail(s.t,"APPROACH ABANDONED","The aircraft left the approach area.")}}pilotGoAround(t){this.goAround||this.touchdown||this.phase==="failed"||(this.goAround=!0,t.s.goAround=!0,this.minAglSeen=Math.min(this.minAglSeen,110),this.events.push({type:"goAround",t:t.s.t}))}fail(t,e,n){this.phase="failed",this.phys&&(this.phys.s.crashed=!0),this.failTime=t,this.flags.failure=e,this.flags.failureDetail=n,this.events.push({type:"fail",t,detail:e})}}function M1(i,t){for(const e of i){if(e===t)return!1;if(e.type==="gearTouch"&&e.gear<2)return!0}return!1}function S1(i,t=0,e=0){return{t:i.t,x:i.x,y:i.y,z:i.z,heading:i.heading,pitch:i.pitch,roll:i.roll,aileron:i.aileron,elevator:i.elevator,rudder:i.rudder,flaps:i.flaps,spoilers:i.spoilers,reverser:i.reverser,gear:[i.gearComp[0],i.gearComp[1],i.gearComp[2]],wheelSpin:[i.wheelSpin[0],i.wheelSpin[1],i.wheelSpin[2]],slip:Math.max(i.wheelSlip[0],i.wheelSlip[1]),n1:i.n1,ias:i.ias,gs:i.gs,vs:i.vy,agl:i.agl,onGround:i.onGround[0]||i.onGround[1],windX:t,windZ:e}}function Ra(i,t,e,n){const s=n??{};s.gear??(s.gear=[0,0,0]),s.wheelSpin??(s.wheelSpin=[0,0,0]),s.t=_e(i.t,t.t,e),s.x=_e(i.x,t.x,e),s.y=_e(i.y,t.y,e),s.z=_e(i.z,t.z,e),s.heading=i.heading+Fa(t.heading-i.heading)*e,s.pitch=_e(i.pitch,t.pitch,e),s.roll=_e(i.roll,t.roll,e),s.aileron=_e(i.aileron,t.aileron,e),s.elevator=_e(i.elevator,t.elevator,e),s.rudder=_e(i.rudder,t.rudder,e),s.flaps=_e(i.flaps,t.flaps,e),s.spoilers=_e(i.spoilers,t.spoilers,e),s.reverser=_e(i.reverser,t.reverser,e);for(let r=0;r<3;r++)s.gear[r]=_e(i.gear[r],t.gear[r],e),s.wheelSpin[r]=_e(i.wheelSpin[r],t.wheelSpin[r],e);return s.slip=_e(i.slip,t.slip,e),s.n1=_e(i.n1,t.n1,e),s.ias=_e(i.ias,t.ias,e),s.gs=_e(i.gs,t.gs,e),s.vs=_e(i.vs,t.vs,e),s.agl=_e(i.agl,t.agl,e),s.onGround=e<.5?i.onGround:t.onGround,s.windX=_e(i.windX,t.windX,e),s.windZ=_e(i.windZ,t.windZ,e),s}class w1{constructor(t=30){S(this,"frames",[]);S(this,"events",[]);S(this,"nextT",0);this.rate=t}record(t){t.t+1e-9<this.nextT||(this.frames.push({...t,gear:[...t.gear],wheelSpin:[...t.wheelSpin]}),this.nextT=t.t+1/this.rate)}addEvents(t){for(const e of t)this.events.push({...e})}get duration(){return this.frames.length?this.frames[this.frames.length-1].t:0}sample(t,e){const n=this.frames;if(t<=n[0].t)return Ra(n[0],n[0],0,e);const s=n.length-1;if(t>=n[s].t)return Ra(n[s],n[s],0,e);let r=0,a=s;for(;a-r>1;){const o=r+a>>1;n[o].t<=t?r=o:a=o}return Ra(n[r],n[a],(t-n[r].t)/(n[a].t-n[r].t),e)}}const b1={tower:"TOWER",you:"YOU",kestrel:"KESTREL 414",lakeair:"LAKEAIR 731",summit:"SUMMIT 185"};function T1(i,t,e){const s=`wind ${String(Math.round(i.wind.dirDeg/10)*10||360).padStart(3,"0")} at ${Math.round(i.wind.speed/ie)}`;if(e>0){const l=[{t:2,who:"tower",text:`Flare 220, the runway is clear. ${s}. Cleared to land.`,banner:!0},{t:7,who:"you",text:"Cleared to land, Flare 220."}];return t==="incursion"&&l.push({t:41.5,who:"kestrel",text:"Kestrel 414, taxiing onto the runway."}),l}const r=[{t:1.2,who:"you",text:"Lakeshore Tower, Flare 220, on final, runway 27."},{t:5,who:"tower",text:t==="disabled"?"Flare 220, Lakeshore Tower. Number two behind Lakeair on short final. Continue approach.":"Flare 220, Lakeshore Tower. Number two. Traffic ahead is touching down. Continue approach."}],a=t,o=l=>{r.push({t:18.5,who:"summit",text:"Lakeshore Tower, Summit 185, on final behind the Flare."}),r.push(l?{t:23,who:"tower",text:"Summit 185, cleared to land, number two behind the Flare. Flare 220, keep coming and land short, or turn around. Your decision.",banner:!0,decide:!0}:{t:22.5,who:"tower",text:"Summit 185, number two behind the Flare. Continue approach.",look:!0})};return a==="departure"?(r.push({t:10,who:"tower",text:"Kestrel 414, behind the landing traffic, line up and wait."}),r.push({t:14,who:"kestrel",text:"Line up and wait, Kestrel 414."}),o(!1),r.push({t:26,who:"tower",text:`Kestrel 414, ${s}. Cleared for take-off. Traffic on short final.`}),r.push({t:29.5,who:"kestrel",text:"Rolling, Kestrel 414."}),r.push({t:33,who:"tower",text:"Flare 220, traffic is departing ahead of you. Continue. Expect late landing clearance.",banner:!0}),r.push({t:47,who:"tower",text:"Flare 220, departing traffic is airborne. Cleared to land.",banner:!0}),r):(r.push({t:11,who:"kestrel",text:"Tower, Kestrel 414, holding short runway 27, ready for departure."}),a==="lineUp"?(r.push({t:15,who:"tower",text:"Kestrel 414, line up and wait runway 27."}),o(!1),r):(r.push({t:14.5,who:"tower",text:"Kestrel 414, hold short. Traffic on final."}),a==="slowVacate"?(o(!1),r.push({t:26,who:"tower",text:"Lakeair 731, expedite vacating. Traffic on final."}),r.push({t:29.5,who:"lakeair",text:"Lakeair 731, we missed the exit. Taking the next one."}),r):a==="disabled"?(o(!1),r.push({t:30,who:"lakeair",text:"Mayday, Lakeair 731, burst tyre, we are stopping on the runway!"}),r.push({t:34,who:"tower",text:"Lakeair 731, roger, emergency vehicles are rolling."}),r):(o(a==="pressure"),a==="pressure"?(r.push({t:38,who:"tower",text:`Flare 220, ${s}. Cleared to land.`}),r):(r.push({t:29,who:"tower",text:`Flare 220, ${s}. Runway 27, cleared to land.`,banner:!0}),r.push({t:34,who:"you",text:"Cleared to land, Flare 220."}),a==="incursion"&&r.push({t:41.5,who:"kestrel",text:"Kestrel 414, taxiing onto the runway."}),r))))}const E1=-110,A1=122*ie,Vo=136*ie,C1=1e3*Un,du=1e3,R1=34;class P1{constructor(t,e){S(this,"phase","hold");S(this,"events",[]);S(this,"failure",null);S(this,"maxOff",0);S(this,"liftoffIas",0);S(this,"liftoffT",-1);S(this,"tailStrike",!1);S(this,"birdHit",!1);S(this,"flock",null);S(this,"gearUp",!1);S(this,"resultAt",-1);S(this,"said",new Set);S(this,"stallTime",0);S(this,"sinkTime",0);S(this,"minDist",1e9);S(this,"endOff",0);S(this,"t",0);this.spec=t,this.opts=e}get complete(){return this.resultAt>=0&&this.t>=this.resultAt}once(t,e){this.said.has(t)||(this.said.add(t),this.events.push({...e,t:this.t}))}fail(t,e,n){this.phase="failed",this.failure=e,n&&(t.s.crashed=!0),t.s.holdBrake=!0,this.resultAt=this.t+3,this.events.push({type:"fail",t:this.t,detail:e})}update(t,e){const n=t.s;if(this.t=n.t,this.events.length=0,this.phase==="failed"||this.phase==="done")return;const s=n.onGround[0]||n.onGround[1]||n.onGround[2];if(this.phase==="hold"){n.t>.6&&this.once("clr",{type:"radio",who:"tower",banner:!0,detail:`Flare 220, wind ${this.opts.windText}, runway ${ne.ident}, cleared for take-off.`}),n.t>4.4&&this.once("rb",{type:"radio",who:"you",detail:"Cleared for take-off, Flare 220."}),n.t>6&&(this.phase="roll",n.holdBrake=!1);return}let r=bc(n,this.spec,t.env);if(!r&&(n.onGround[0]||n.onGround[1])&&n.pitch>9.5*Lt&&(r={part:"tail",surface:"runway"}),r)if(r.part==="tail"&&s&&!n.crashed)this.tailStrike||(this.tailStrike=!0,this.events.push({type:"radio",t:n.t,who:"tower",banner:!0,detail:"Tail strike! You pulled the nose up too far."}));else{this.fail(t,r.surface==="water"?"Hit the water":`${r.part[0].toUpperCase()}${r.part.slice(1)} hit the ground`,!0);return}if(this.phase==="roll"){if(this.maxOff=Math.max(this.maxOff,Math.abs(n.x)),n.ias>80*ie&&this.once("80",{type:"callout",detail:"Eighty knots"}),n.ias>A1&&this.once("v1",{type:"callout",detail:"V one"}),n.ias>Vo&&this.once("vr",{type:"callout",detail:"Rotate"}),s&&n.gearSurface.some((h,f)=>n.onGround[f]&&h!=="runway"&&h!=="paved")&&n.gs>8){this.fail(t,"Left the runway",!1);return}if(s&&n.z<-2760){this.fail(t,"Ran out of runway",!1);return}!s&&n.agl>1.2&&(this.phase="climb",this.liftoffIas=n.ias,this.liftoffT=n.t);return}if(n.t>this.liftoffT+1.5&&e.some(h=>h.type==="gearTouch")){this.fail(t,"Came back down after take-off",Math.abs(n.x)>ne.width/2||n.z<-2800);return}n.agl>12&&n.vy>1&&(this.gearUp||(this.gearUp=!0,this.events.push({type:"gearUp",t:n.t})),this.once("pos",{type:"callout",detail:"Positive rate. Gear up."})),n.stallWarn&&(this.stallTime+=1/120),n.vy<-.5&&(this.sinkTime+=1/120);const a=Math.max(30,n.gs),o=n.vx/a,l=n.vz/a;this.opts.birds&&!this.flock&&n.y>150*Un&&(this.flock={x:n.x+o*du,y:n.y,z:n.z+l*du,t0:n.t,passed:!1},this.events.push({type:"birds",t:n.t}));const c=this.flock;if(c&&!c.passed){const h=c.x-n.x,f=c.z-n.z,u=h*o+f*l,d=Math.hypot(h,f);this.minDist=Math.min(this.minDist,d),c.y=n.y+n.vy*gt(u/a,0,20),d<R1&&!this.birdHit?(this.birdHit=!0,c.passed=!0,n.engineLoss=.5,this.events.push({type:"birdStrike",t:n.t})):u<-20&&(c.passed=!0,this.events.push({type:"radio",t:n.t,who:"tower",detail:"Flare 220, you are clear of the birds. Nicely done."}))}n.y+this.spec.main.y>=C1&&(!c||c.passed)&&(this.phase="done",this.endOff=Math.abs(n.x),this.resultAt=n.t+3.2,this.events.push({type:"depDone",t:n.t}))}hint(t){const e=t.s;return this.phase==="hold"?{text:"Hold steady. Power comes up by itself.",urgent:!1}:this.phase==="roll"?e.ias>=Vo?{text:"ROTATE: TILT BACK",urgent:!0}:Math.abs(e.x)>5?{text:e.x>0?"Steer left":"Steer right",urgent:Math.abs(e.x)>12}:{text:"Stay on the centreline",urgent:!1}:this.phase==="climb"?this.flock&&!this.flock.passed?{text:"BIRDS: BANK AWAY",urgent:!0}:e.stallWarn?{text:"Nose too high",urgent:!0}:e.vy<2?{text:"Tilt back to climb",urgent:!0}:this.birdHit?{text:"Engine damaged. Keep climbing.",urgent:!1}:{text:"Hold the nose up",urgent:!1}:null}score(){const t=[],e=Math.round(30*gt(1-(this.maxOff-2)/16,0,1));t.push({label:"Centreline",points:e,max:30,note:`${this.maxOff.toFixed(1)} m off at worst`});const n=(this.liftoffIas-Vo)/ie,s=this.tailStrike?0:Math.round(30*gt(1-(n-14)/16,0,1)*gt(1+(n+1)/9,0,1));t.push({label:"Rotation",points:s,max:30,note:this.tailStrike?"Tail strike":n<-1?`Too early: lifted off at ${Math.round(this.liftoffIas/ie)} kt, before rotate speed`:n>14?`Late: lifted off at ${Math.round(this.liftoffIas/ie)} kt`:`Lifted off at ${Math.round(this.liftoffIas/ie)} kt`});const r=Math.round(20*gt(1-this.stallTime/3-this.sinkTime/3,0,1));t.push({label:"Climb",points:r,max:20,note:this.stallTime>.3?"Nose too high":this.sinkTime>.3?"Lost height":"Steady"}),this.opts.birds?t.push({label:"Birds",points:this.birdHit?0:20,max:20,note:this.birdHit?"Bird strike, engine damaged":`Avoided by ${Math.round(this.minDist)} m`}):t.push({label:"Track",points:Math.round(20*gt(1-(this.endOff-60)/240,0,1)),max:20,note:`${Math.round(this.endOff)} m off the runway line`});const a=t.reduce((l,c)=>l+c.points,0),o=a>=92?"TEXTBOOK":a>=78?"SMOOTH":a>=60?"SAFE":"ROUGH";return{total:a,rating:o,items:t}}}const L1={clear:1,sunrise:1,sunset:1,overcast:1,rain:.62,fog:.9,night:1};class D1{constructor(t,e={}){S(this,"spec");S(this,"tuning");S(this,"wind");S(this,"physics");S(this,"landing");S(this,"recorder",new w1);S(this,"events",[]);S(this,"distanceFlown",0);S(this,"traffic");S(this,"pulseAnnounced",!1);S(this,"radio");S(this,"radioIdx",0);S(this,"welcomed",!1);S(this,"second",!1);S(this,"kind","none");S(this,"approachNo",0);S(this,"w",[0,0,0]);S(this,"dep",null);S(this,"free",!1);S(this,"freeEnd",null);this.challenge=t,this.spec=Nx[t.aircraft],this.tuning=x1(t.difficulty,e),e.departure?.free&&(this.tuning={...this.tuning,maxBank:Math.max(this.tuning.maxBank,40*Lt)});const n=this.tuning,s=e.departure?2:e.approachNo??(e.secondApproach?2:0);this.approachNo=s;const r=qe(t.seed+991)();this.kind=e.departure?"none":s===0?t.surprise:s===1?r<.5?"none":r<.75?"gust":"incursion":"none",this.traffic=new l1(this.kind,s),this.radio=e.departure?[]:T1(t,this.kind,s),this.second=s>0;const a=qe(t.seed+77)()<.5?-1:1,o=t.difficulty==="beginner"?.65:1,l=(t.startDist-1250)/t.airspeed,c=this.kind==="gust"?{t0:l,dur:5.5,cross:a*15*ie*o,head:0}:this.kind==="shear"?{t0:l+7,dur:6.5,cross:0,head:-14*ie*o}:void 0;this.wind=new v1({pulse:c,...t.wind,speed:t.wind.speed*(t.ranked?1:n.windScale),turbulence:t.wind.turbulence*n.turbScale,shear:Math.max(t.wind.shear,n.shear)});const h={groundAt:i_,windAt:(f,u,d,m,v)=>this.wind.windAt(f,u,d,m,v),turbRoll:f=>this.wind.turbRoll(f),turbPitch:f=>this.wind.turbPitch(f),friction:L1[t.weather]};if(this.physics=new g1(this.spec,n,h),this.landing=new y1(this.spec),e.departure?.free){this.free=!0,this.physics.reset({x:0,z:3200,alt:260,headingOffset:0,airspeed:t.airspeed,glideDeg:0}),this.physics.s.free=!0,this.recorder.record(this.frame());return}if(e.departure){const f=String(Math.round(t.wind.dirDeg/10)*10||360).padStart(3,"0");this.dep=new P1(this.spec,{birds:e.departure.birds,windText:`${f} at ${Math.round(t.wind.speed/ie)}`}),this.physics.resetOnRunway(E1),this.recorder.record(this.frame());return}this.physics.reset({x:t.startOffset,z:t.startDist,alt:t.startAlt,headingOffset:t.startHeading,airspeed:t.airspeed,glideDeg:3}),this.recorder.record(this.frame())}get state(){return this.physics.s}step(t,e){const n=this.physics.s;if(this.free){const l=this.freeEnd;if(this.physics.step(t,l?{pitch:0,roll:0,throttle:0}:e),this.events=[],!l){const c=bc(n,this.spec,this.physics.env),h=(f,u,d)=>{this.freeEnd={title:f,why:u,at:n.t},d&&(n.crashed=!0,this.landing.phase="failed",this.landing.failTime=n.t,this.events.push({type:"fail",t:n.t,detail:u}))};_1(n,this.spec,h_)?h("CRASHED","Hit a building",!0):c?h("CRASHED",c.surface==="water"?"Hit the water":`${c.part[0].toUpperCase()}${c.part.slice(1)} hit the ground`,!0):n.t>6&&(n.onGround[0]||n.onGround[1])&&n.gs<1.5&&h("LANDED",n.gearSurface[0]==="runway"?"Down and stopped on the runway":"Down and stopped",!1)}this.distanceFlown+=n.gs*t,this.recorder.record(this.frame());return}const s=this.dep;if(s){const l=s.phase==="failed"||s.phase==="hold";this.physics.step(t,l?{pitch:0,roll:0,throttle:null}:s.phase==="done"?{pitch:.55,roll:0,throttle:null}:e),s.update(this.physics,this.physics.events),s.phase==="failed"&&this.landing.failTime<0&&(this.landing.phase="failed",this.landing.failTime=n.t),this.events=s.events,this.distanceFlown+=n.gs*t,this.recorder.record(this.frame());return}this.physics.step(t,this.landing.phase==="failed"?{pitch:0,roll:0,throttle:0}:e);const r=n.t+Math.max(0,n.z)/Math.max(30,n.gs);this.landing.update(this.physics,this.physics.events,{occupied:this.traffic.occupiedAt(n.t),occupiedOnArrival:this.traffic.shouldCall(n.t,r),pressure:this.kind==="pressure",sudden:this.traffic.sudden,vacateBy:this.approachNo===0?wc-9:void 0}),this.landing.flags.heldUpTraffic&&this.traffic.followerAbortAt===1/0&&(this.traffic.followerAbortAt=n.t),this.events=this.landing.events;const a=this.wind.cfg.pulse;a&&!this.pulseAnnounced&&n.t>=a.t0&&!this.landing.touchdown&&(this.pulseAnnounced=!0,this.events.push({type:"tower",t:n.t,detail:a.head?"Caution, wind shear on final.":`Wind gust from the ${a.cross>0?"right":"left"}.`}));const o=this.landing;for(;this.radioIdx<this.radio.length&&this.radio[this.radioIdx].t<=n.t;){const l=this.radio[this.radioIdx++];o.towerCalled||o.goAround||o.touchdown||o.phase==="failed"||this.events.push({type:"radio",t:n.t,who:l.who,detail:l.text,banner:l.banner,decide:l.decide,look:l.look})}o.touchdown&&!this.welcomed&&n.t>o.touchdownTime+2.6&&o.phase!=="failed"&&(this.welcomed=!0,this.events.push(o.mustVacate?{type:"radio",t:n.t,who:"tower",banner:!0,detail:"Flare 220, vacate right at the first exit. Summit 185 is on final behind you."}:{type:"radio",t:n.t,who:"tower",detail:"Flare 220, welcome to Lakeshore City. Vacate right when able."})),this.events.length&&this.recorder.addEvents(this.events),this.distanceFlown+=n.gs*t,this.recorder.record(this.frame())}frame(){const t=this.physics.s;return this.wind.windAt(t.x,t.y,t.z,t.t,this.w),S1(t,this.w[0],this.w[2])}score(){return X_(this.landing.touchdown,this.landing.flags,this.spec)}}function I1(i,t,e,n=!1){if(i.onGround[0]||i.onGround[1]){if(!i.vacate)return null;const l=Ls.find(f=>i.z>f+25)??Ls[Ls.length-1],c=i.z-l;return i.x>6||i.heading>.3?{text:"Keep turning · clear the runway",urgent:!1}:c<75?i.gs>15?{text:"BRAKE · TILT BACK",urgent:!0}:{text:"EXIT NOW · TILT RIGHT",urgent:!0}:(i.gs*i.gs-144)/(2*3.2)>c-90&&i.gs>14?{text:"BRAKE · TILT BACK",urgent:!1}:{text:`Exit right in ${Math.round(c/10)*10} m`,urgent:!1}}if(i.goAround)return{text:"Climb away",urgent:!1};if(n)return{text:"TURN AROUND · PULL BACK",urgent:!0};const s=i.agl/.3048;if(i.stallWarn)return{text:"Lower the nose",urgent:!0};if(s<34&&s>6&&i.vy<-1.7)return{text:"FLARE NOW",urgent:!0};if(s<34)return i.vy>-.5&&s>12?{text:"Hold steady",urgent:!1}:null;if(Math.abs(i.roll)>14*Lt&&s<200)return{text:"Level your wings",urgent:!0};const r=i.z+ne.aimDistance;if(r>150){const l=Math.atan2(i.agl,r)/Lt;if(l>ne.glideDeg+.75)return{text:i.pitch>t.trimPitch+1*Lt?"Lower the nose":"Too high",urgent:!1};if(l<ne.glideDeg-.75)return{text:"Reduce descent",urgent:l<ne.glideDeg-1.3}}const a=i.x+i.vx*4,o=Math.max(6,Math.min(30,i.z*.012+6));return a>o?{text:"Steer slightly left",urgent:!1}:a<-o?{text:"Steer slightly right",urgent:!1}:Math.abs(i.ias-t.vApp)>9*ie?{text:"Watch your speed",urgent:!1}:i.t<5&&Math.abs(e)>2.5*ie?{text:e>0?"Crosswind from the right":"Crosswind from the left",urgent:!1}:null}const Td=[{id:"first",name:"FIRST TOUCHDOWN",text:"Complete your first successful landing."},{id:"butter",name:"BUTTER PILOT",text:"Achieve a score of 95 or higher."},{id:"centre",name:"DEAD CENTRE",text:"Land within 0.5 metres of the centreline."},{id:"crosswind",name:"CROSSWIND MASTER",text:"Land safely with a crosswind of 12 knots or more."},{id:"night",name:"NIGHT OWL",text:"Complete a night landing."},{id:"week",name:"PERFECT WEEK",text:"Complete seven consecutive daily challenges."},{id:"captain",name:"CAPTAIN",text:"Complete 100 successful landings."},{id:"legend",name:"LEGEND",text:"Achieve a perfect score of 100."}];function U1(i,t,e,n,s){const r=i.stats;r.flights++,r.distance+=s;let a=!1;const o=!t.failed&&t.touchdown;if(o){const h=t.touchdown;r.landings++,r.totalScore+=t.total,a=t.total>r.best&&r.best>0,r.best=Math.max(r.best,t.total),r.smoothestFpm=r.smoothestFpm===null?Math.abs(h.vsFpm):Math.min(r.smoothestFpm,Math.abs(h.vsFpm)),r.closestCentre=r.closestCentre===null?Math.abs(h.offsetM):Math.min(r.closestCentre,Math.abs(h.offsetM)),e.weather==="night"&&r.nightLandings++,Math.abs(n)>=12*ie&&r.crosswindLandings++}else r.failures++;const l=[],c=(h,f)=>{f&&!i.achievements[h]&&(i.achievements[h]=new Date().toISOString(),l.push(Td.find(u=>u.id===h).name))};if(o){const h=t.touchdown;c("first",!0),c("butter",t.total>=95),c("centre",Math.abs(h.offsetM)<=.5),c("crosswind",Math.abs(n)>=12*ie&&t.total>=70),c("night",e.weather==="night"),c("captain",r.landings>=100),c("legend",t.total>=100)}return c("week",i.streak.current>=7),{unlocked:l,personalBest:a}}class N1{constructor(){S(this,"available",!1)}async submit(){return null}async top(){return null}}class F1{constructor(){S(this,"hapticsEnabled",!0)}haptic(t){if(this.hapticsEnabled)try{navigator.vibrate?.(t)}catch{}}get hapticsSupported(){return typeof navigator<"u"&&"vibrate"in navigator}async share(t,e,n){try{if(n&&navigator.canShare){const s=new File([n],"flare-landing.png",{type:"image/png"});if(navigator.canShare({files:[s]}))return await navigator.share({title:t,text:e,files:[s]}),"shared"}if(navigator.share)return await navigator.share({title:t,text:e}),"shared"}catch(s){if(s.name==="AbortError")return"failed"}if(n){const s=document.createElement("a");return s.href=URL.createObjectURL(n),s.download="flare-landing.png",s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),2e3),"downloaded"}try{return await navigator.clipboard.writeText(e),"copied"}catch{return"failed"}}onPause(t){document.addEventListener("visibilitychange",()=>{document.hidden&&t()}),window.addEventListener("pagehide",t),window.addEventListener("blur",t)}onResume(t){document.addEventListener("visibilitychange",()=>{document.hidden||t()})}async tryPortrait(){try{await screen.orientation?.lock?.("portrait")}catch{}}get isTouch(){return matchMedia("(pointer: coarse)").matches}}const fu="flare.save.v1",O1=()=>({settings:{control:"auto",sensitivity:1,invertPitch:!1,guidance:!0,quality:"auto",practiceDifficulty:"beginner",practiceWeather:"clear",haptics:!0,volume:{master:.9,engines:.7,environment:.7,callouts:1,music:.5,ui:.7},muted:!1},stats:{flights:0,landings:0,failures:0,best:0,totalScore:0,smoothestFpm:null,closestCentre:null,distance:0,nightLandings:0,crosswindLandings:0},daily:{},achievements:{},streak:{current:0,longest:0,lastDate:null}}),z1=3;class B1{constructor(){S(this,"data");const t=O1();try{const e=localStorage.getItem(fu);if(e){const n=JSON.parse(e);t.settings={...t.settings,...n.settings,volume:{...t.settings.volume,...n.settings?.volume??{}}},t.stats={...t.stats,...n.stats},t.daily=n.daily??{},t.achievements=n.achievements??{},t.streak={...t.streak,...n.streak}}}catch{}this.data=t}save(){try{localStorage.setItem(fu,JSON.stringify(this.data))}catch{}}attemptsLeft(t){return Math.max(0,z1-(this.data.daily[t]?.attempts.length??0))}beginDaily(t){var n;const e=(n=this.data.daily)[t]??(n[t]={attempts:[],best:0});return e.attempts.push(0),this.save(),e.attempts.length-1}finishDaily(t,e,n){var o;const s=(o=this.data.daily)[t]??(o[t]={attempts:[0],best:0});s.attempts[e]=n;const r=n>s.best;s.best=Math.max(s.best,n);const a=this.data.streak;if(a.lastDate!==t){const l=new Date(t+"T00:00:00Z");l.setUTCDate(l.getUTCDate()-1),a.current=a.lastDate===l.toISOString().slice(0,10)?a.current+1:1,a.longest=Math.max(a.longest,a.current),a.lastDate=t}return this.save(),r}}class k1{constructor(t,e,n){S(this,"root");S(this,"raf",0);S(this,"done",()=>{});S(this,"cancelCb",()=>{});this.input=e,this.onGesture=n,this.root=un(`<div id="calibrate" class="screen modal"><div class="panel">
      <div class="stage"><div class="phone large" data-f="phone"></div><div class="tilt-pad" data-f="pad" style="display:none"><i></i></div></div>
      <div class="big-line" data-f="l1">Hold your phone comfortably</div>
      <p data-f="l2">Your current position will become your neutral flight position.</p>
      <div class="status" data-f="status"></div>
      <div class="actions">
        <button class="btn primary" data-a="cal">CALIBRATE</button>
        <button class="btn primary" data-a="fly" style="display:none">START FLIGHT</button>
      </div>
      <div class="actions" style="margin-top:10px">
        <button class="btn ghost small" data-a="touch">USE TOUCH CONTROLS</button>
        <button class="btn ghost small" data-a="back">BACK</button>
      </div>
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",s=>{const r=s.target.closest("[data-a]")?.dataset.a;r&&(this.onGesture(),r==="cal"?this.calibrate():r==="fly"?this.finish("motion"):r==="touch"?this.finish("touch"):r==="back"&&(this.hide(),this.cancelCb()))})}show(t,e){this.done=t,this.cancelCb=e,this.set("Hold your phone comfortably","Your current position will become your neutral flight position.","",!1),this.stage(!1);const n=ee(this.root,'[data-a="cal"]');n.textContent="CALIBRATE",n.className="btn primary",this.root.classList.add("on")}hide(){this.root.classList.remove("on"),cancelAnimationFrame(this.raf)}set(t,e,n,s){ee(this.root,'[data-f="l1"]').textContent=t,ee(this.root,'[data-f="l2"]').textContent=e;const r=ee(this.root,'[data-f="status"]');r.textContent=n,r.classList.toggle("warn",s)}stage(t){ee(this.root,'[data-f="phone"]').style.display=t?"none":"",ee(this.root,'[data-f="pad"]').style.display=t?"":"none",ee(this.root,'[data-a="fly"]').style.display=t?"":"none"}async calibrate(){this.set("Calibrating…","Keep the phone still for a moment.","",!1);const t=await this.input.calibration.calibrate();if(t==="active"){this.input.setMode("motion"),this.set("Sensors responding","Tilt left and right, forward and back. The aircraft behind follows your phone.","Neutral position set",!1);const e=ee(this.root,'[data-a="cal"]');e.textContent="RECALIBRATE",e.className="btn ghost",this.stage(!0);const n=ee(this.root,'[data-f="pad"] i'),s=()=>{const r=this.input.motion.read(),a=n.parentElement.offsetWidth*.4;n.style.transform=`translate(${r.roll*a}px, ${r.pitch*a}px)`,this.raf=requestAnimationFrame(s)};cancelAnimationFrame(this.raf),s()}else t==="denied"?this.set("Motion access was denied","You can fly with the on-screen stick instead. To use tilt controls, allow Motion & Orientation access for this site and try again.","Touch controls available",!0):this.set("No motion sensors found","This device is not reporting its orientation. You can fly with the on-screen stick, the mouse or the keyboard.","Touch and keyboard controls available",!0)}finish(t){t==="motion"&&this.input.calibration.recalibrate(),this.input.setMode(t),this.hide(),this.done(t)}}class G1{constructor(t,e){S(this,"root");S(this,"out");const n=(r,a,o,l,c,h=1)=>`<label>${a}<input type="range" data-k="${r}" min="${o}" max="${l}" step="${h}" value="${c}"><span data-o="${r}">${c}</span></label>`;this.root=un(`<div id="dev">
      <b>FLARE dev</b><pre data-f="out"></pre>
      ${n("windKt","wind kt",0,40,8)}${n("windDir","wind from",0,350,200,10)}${n("altFt","start alt ft",100,1500,460,10)}${n("speedKt","speed kt",110,170,135)}${n("dist","distance m",800,6e3,2500,100)}
      <label>weather<select data-k="weather">${["clear","sunset","sunrise","overcast","rain","fog","night"].map(r=>`<option>${r}</option>`).join("")}</select></label>
      <label>difficulty<select data-k="difficulty">${["beginner","advanced","expert"].map(r=>`<option>${r}</option>`).join("")}</select></label>
      <button data-a="restart">restart with these</button>
      <div>scenarios (autopilot flies):</div>
      ${["autoland","no flare","early flare","late flare","offset 60 m","bank at touchdown","hands off"].map(r=>`<button data-s="${r}">${r}</button>`).join("")}
      <div style="margin-top:6px">sensor simulator:</div>
      <label>enable<input type="checkbox" data-k="sim"></label>
      ${n("beta","beta",0,90,45)}${n("gamma","gamma",-45,45,0)}
    </div>`),t.appendChild(this.root),this.out=this.root.querySelector('[data-f="out"]');const s=r=>this.root.querySelector(`[data-k="${r}"]`);this.root.addEventListener("input",r=>{const a=r.target,o=this.root.querySelector(`[data-o="${a.dataset.k}"]`);o&&(o.textContent=a.value),["sim","beta","gamma"].includes(a.dataset.k)&&e.simulate(s("sim").checked,+s("beta").value,+s("gamma").value)}),this.root.addEventListener("click",r=>{const a=r.target;a.dataset.a==="restart"&&e.restart({windKt:+s("windKt").value,windDir:+s("windDir").value,altFt:+s("altFt").value,speedKt:+s("speedKt").value,dist:+s("dist").value,weather:s("weather").value,difficulty:s("difficulty").value}),a.dataset.s&&e.scenario(a.dataset.s)})}toggle(){this.root.classList.toggle("on")}get open(){return this.root.classList.contains("on")}update(t,e,n,s,r,a){let o=`fps ${t.toFixed(0)}  dpr ${e.toFixed(2)}
draw calls ${n}  tris ${(s/1e3).toFixed(0)}k
input p ${a.pitch.toFixed(2)} r ${a.roll.toFixed(2)}`;r&&(o+=`
ias ${(r.ias/ie).toFixed(1)} kt  gs ${(r.gs/ie).toFixed(1)}
vs ${(r.vy/vc).toFixed(0)} fpm  agl ${(r.agl/Un).toFixed(0)} ft
pitch ${(r.pitch*57.3).toFixed(1)} roll ${(r.roll*57.3).toFixed(1)} hdg ${(r.heading*57.3).toFixed(1)}
aoa ${(r.alpha*57.3).toFixed(1)} beta ${(r.beta*57.3).toFixed(1)} n ${r.loadFactor.toFixed(2)}
thr ${r.throttle.toFixed(2)} n1 ${r.n1.toFixed(2)} ge ${r.groundEffect.toFixed(2)}
x ${r.x.toFixed(1)} z ${r.z.toFixed(0)}
gear ${r.gearComp.map(l=>l.toFixed(2)).join(" ")} spl ${r.spoilers.toFixed(1)} rev ${r.reverser.toFixed(1)}`),this.out.textContent=o}}class H1{constructor(t,e){S(this,"root");S(this,"f",{});S(this,"hintShown",0);S(this,"hintText","");S(this,"lastText",0);S(this,"radioUntil",0);S(this,"decideUntil",0);S(this,"decideDur",7);S(this,"towerUntil",0);this.root=un(`<div id="hud" class="screen">
      <div class="hud-top">
        <div class="t1">${ne.name} · RWY ${ne.ident}</div>
        <div class="t2"><span data-f="dist"></span><span><span data-f="windArrow" style="display:inline-block">${Fe.wind}</span> <span data-f="wind"></span></span><span data-f="hdg"></span></div>
        <div class="papi-mini" data-f="papi"><i></i><i></i><i></i><i></i></div>
      </div>
      <div class="hud-btns">
        <button class="icon-btn" data-a="camera" aria-label="Change view">${Fe.camera}</button>
        <button class="icon-btn" data-a="recalibrate" aria-label="Recalibrate">${Fe.recal}</button>
        <button class="icon-btn" data-a="sound" aria-label="Sound">${Fe.sound}</button>
        <button class="icon-btn" data-a="pause" aria-label="Pause">${Fe.pause}</button>
      </div>
      <div class="tape left">
        <div class="unit">AIRSPEED KT</div><div class="big" data-f="ias">135</div>
        <div class="scale"><div class="ticks" data-f="iasTicks"></div><div class="band" data-f="band"></div><div class="ptr"></div></div>
        <div class="warn" data-f="stall">STALL</div>
      </div>
      <div class="tape right">
        <div class="unit">RADIO ALT FT</div><div class="big" data-f="alt">450</div>
        <div class="scale"><div class="ticks" data-f="altTicks"></div><div class="ptr"></div></div>
        <div class="unit">V/S FT/MIN</div><div class="sub" data-f="vs">-700</div>
        <div class="vs-bar"><i data-f="vsDot"></i></div>
      </div>
      <div class="tower" data-f="tower"><span class="label">TOWER</span><b data-f="towerText"></b></div>
      <div class="cockpit" data-f="cockpit"><i></i><i></i><b></b></div>
      <div class="radio" data-f="radio"><span data-f="radioWho"></span> <span data-f="radioText"></span></div>
      <div class="decide" data-f="decide">
        <div class="label">Summit 185 is cleared to land behind you</div>
        <div class="dbtns"><button class="btn primary small" data-a="commit">KEEP COMING</button><button class="btn ghost small" data-a="goAround">TURN AROUND</button></div>
        <div class="dbar"><i data-f="dbar"></i></div>
      </div>
      <div class="hint" data-f="hint"></div>
      <div class="yoke" data-f="yoke" hidden><svg viewBox="0 0 120 74"><path d="M12 10 v24 a12 12 0 0 0 12 12 h72 a12 12 0 0 0 12 -12 v-24" fill="none" stroke="#f5f7fa" stroke-width="9" stroke-linecap="round"/><rect x="49" y="40" width="22" height="28" rx="6" fill="#f5f7fa"/><circle cx="60" cy="54" r="4" fill="#ff6b1a"/></svg></div>
      <div class="guide"><div class="loc"><i data-f="loc"></i></div><div class="gs"><i data-f="gs"></i></div></div>
    </div>`),t.appendChild(this.root),this.root.querySelectorAll("[data-f]").forEach(n=>this.f[n.dataset.f]=n),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]");if(!s)return;const r=s.dataset.a;if(r==="sound"){const a=e.sound();s.innerHTML=a?Fe.mute:Fe.sound,s.classList.toggle("off",a)}else e[r]()})}setMuted(t){const e=ee(this.root,'[data-a="sound"]');e.innerHTML=t?Fe.mute:Fe.sound,e.classList.toggle("off",t)}radio(t,e,n){this.f.radioWho.textContent=t+":",this.f.radioText.textContent=e,this.f.radio.classList.add("on"),this.radioUntil=n+Math.min(7,2.5+e.length*.05)}decide(t,e=0,n=7){this.f.decide.classList.toggle("on",t),this.decideDur=n,this.decideUntil=t?e+n:0}setDeparture(t){this.root.classList.toggle("dep",t)}setView(t){this.f.cockpit.classList.toggle("on",t)}tower(t,e,n=!1){this.f.towerText.textContent=t,this.f.tower.classList.add("on"),this.f.tower.classList.toggle("urgent",n),this.root.classList.toggle("alarm",n),this.towerUntil=e+5.5}show(t){this.f.yoke.style.display=t?"":"none",this.f.tower.classList.remove("on"),this.root.classList.remove("alarm"),this.f.radio.classList.remove("on"),this.decide(!1),ee(this.root,'[data-a="recalibrate"]').style.display=t?"":"none",this.root.classList.add("on"),this.f.hint.classList.remove("on"),this.hintText="",this.hintShown=-10}hide(){this.root.classList.remove("on")}update(t,e,n,s,r={pitch:0,roll:0},a=null,o=null){const l=this.f;l.yoke.style.transform=`translateY(${r.pitch*12}px) rotate(${r.roll*55}deg) scale(${1-r.pitch*.06})`,this.towerUntil&&s>this.towerUntil&&(l.tower.classList.remove("on"),this.root.classList.remove("alarm"),this.towerUntil=0),this.radioUntil&&s>this.radioUntil&&(l.radio.classList.remove("on"),this.radioUntil=0),this.decideUntil&&(l.dbar.style.width=`${Math.max(0,(this.decideUntil-s)/this.decideDur)*100}%`,s>this.decideUntil&&this.decide(!1));const c=t.ias/ie,h=Math.max(0,t.agl/Un),f=t.vs/vc;l.iasTicks.style.transform=`translateY(${c%10*2}px)`,l.altTicks.style.transform=`translateY(${h%20*1}px)`;const u=e.vRef/ie-4,d=e.vApp/ie+8;l.band.style.top=`calc(50% - ${(d-c)*2}px)`,l.band.style.height=`${(d-u)*2}px`;const m=t.z+ne.aimDistance,v=gt(-t.x/Math.max(12,Math.min(60,12+t.z*.02)),-1,1);l.loc.style.transform=`translateX(${v*120}px) rotate(45deg)`;const g=Math.atan2(t.agl,Math.max(30,m))/Lt,p=t.onGround||m<60?0:gt((ne.glideDeg-g)/1,-1,1);if(l.gs.style.transform=`translateY(${p*34}px) rotate(45deg)`,l.vsDot.style.left=`${50+gt(f/1200,-1,1)*50}%`,l.stall.classList.toggle("on",n),s-this.lastText<.08)return;this.lastText=s,l.ias.textContent=String(Math.round(c)),l.alt.textContent=String(h>50?Math.round(h/10)*10:Math.round(h)),l.vs.textContent=(f>0?"+":"")+String(Math.round(f/10)*10),l.dist.style.color=a!==null?"#ff6a5c":"",l.dist.style.fontWeight=a!==null?"700":"",o?l.dist.textContent=o:a!==null?l.dist.textContent=a>0?`SUMMIT 185 LANDS IN ${Math.ceil(a)} s`:"SUMMIT 185 GOING AROUND":l.dist.textContent=t.z>0?`${(t.z/1e3).toFixed(1)} km`:t.onGround?`${Math.round(-t.z)} m`:"OVER RWY";const y=Math.hypot(t.windX,t.windZ),M=(Math.atan2(-t.windX,t.windZ)/Lt+ne.headingDeg+720)%360;l.wind.textContent=`${String(Math.round(M/10)*10||360).padStart(3,"0")}° / ${Math.round(y/ie)} KT`,l.windArrow.style.transform=`rotate(${Math.atan2(t.windX,-t.windZ)/Lt}deg)`,l.hdg.textContent=`HDG ${String(Math.round((t.heading/Lt+ne.headingDeg+360)%360)||360).padStart(3,"0")}°`;const x=wd(Math.atan2(t.y,Math.max(1,m))/Lt);l.papi.querySelectorAll("i").forEach((R,T)=>R.classList.toggle("w",T>=4-x)),l.papi.style.visibility=t.onGround||m<0?"hidden":"visible"}setHint(t,e){const n=this.f.hint;if(!t){e-this.hintShown>1.2&&(n.classList.remove("on"),this.hintText="");return}t.text!==this.hintText&&(e-this.hintShown>1||t.urgent)?(this.hintText=t.text,this.hintShown=e,n.textContent=t.text,n.classList.toggle("urgent",t.urgent),n.classList.add("on")):t.text===this.hintText&&(this.hintShown=Math.max(this.hintShown,e-.6))}}class V1{constructor(t,e){S(this,"root");S(this,"timer",0);this.root=un(`<div id="menu" class="screen">
      <div class="top">
        <div class="logo">${Md}<span>FLARE</span></div>
        <div class="icons">
          <button class="icon-btn" data-a="stats" aria-label="Statistics">${Fe.stats}</button>
          <button class="icon-btn" data-a="sound" aria-label="Sound">${Fe.sound}</button>
          <button class="icon-btn" data-a="settings" aria-label="Settings">${Fe.settings}</button>
          <button class="icon-btn" data-a="help" aria-label="How to play">${Fe.help}</button>
        </div>
      </div>
      <div class="challenge">
        <div class="label">Daily landing challenge</div>
        <h1>${ne.name}</h1>
        <div class="meta"><span>Runway <b>${ne.ident}</b></span><span data-f="wind"></span><span data-f="wx"></span></div>
        <div class="sub"><span class="chip" data-f="diff"></span><span class="chip" data-f="left"></span><span class="chip" data-f="next"></span></div>
      </div>
      <div class="bottom">
        <button class="btn primary big" data-a="start">START LANDING</button>
        <button class="btn ghost" data-a="takeoff">FULL FLIGHT · TAKE OFF <span class="new">NEW</span></button>
        <button class="btn ghost" data-a="free">FREE FLIGHT · FLY ANYWHERE <span class="new">NEW</span></button>
        <button class="btn ghost" data-a="practice">PRACTICE MODE</button>
        <div class="tilt-demo"><div class="phone"></div><span data-f="howto">Tilt your phone to fly</span></div>
      </div>
    </div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]");if(!s)return;const r=s.dataset.a;if(r==="sound"){const a=e.sound();s.innerHTML=a?Fe.mute:Fe.sound,s.classList.toggle("off",a)}else e[r]()})}setMuted(t){const e=ee(this.root,'[data-a="sound"]');e.innerHTML=t?Fe.mute:Fe.sound,e.classList.toggle("off",t)}show(t,e,n,s){ee(this.root,'[data-f="wind"]').innerHTML=`Wind <b>${Math.round(t.wind.speed/ie)} KT</b>`,ee(this.root,'[data-f="wx"]').textContent=h1[t.weather],ee(this.root,'[data-f="diff"]').textContent=ud[t.difficulty].label,ee(this.root,'[data-f="left"]').textContent=e>0?`${e} ranked attempt${e===1?"":"s"} left`:`Today's best ${n??0}`,ee(this.root,'[data-a="start"]').textContent=e>0?"START LANDING":"FLY AGAIN (UNRANKED)",ee(this.root,'[data-f="howto"]').textContent=s?"Tilt your phone to fly":"Arrow keys or drag to fly";const r=()=>{const a=u1(),o=Math.floor(a/36e5),l=Math.floor(a%36e5/6e4);ee(this.root,'[data-f="next"]').textContent=`Next in ${o}h ${String(l).padStart(2,"0")}m`};r(),clearInterval(this.timer),this.timer=window.setInterval(r,3e4),this.root.classList.add("on")}hide(){this.root.classList.remove("on"),clearInterval(this.timer)}}class W1{constructor(t){S(this,"root");this.root=un(`<div id="loading" class="screen on"><div>
      <div class="logo">${Md}<span>FLARE</span></div>
      <div class="bar"><i></i></div><div class="label" data-f="msg">Preparing</div><div data-f="err"></div></div></div>`),t.appendChild(this.root)}progress(t,e){ee(this.root,".bar i").style.width=`${Math.round(t*100)}%`,ee(this.root,'[data-f="msg"]').textContent=`${e} · ${Math.round(t*100)}%`}error(t,e,n){const s=un(`<div class="error-box"><b>${t}</b><p style="color:var(--dim);font-size:14px;line-height:1.5">${e}</p><div class="actions"></div></div>`);for(const[a,o]of n){const l=un(`<button class="btn ghost small">${a}</button>`);l.onclick=o,ee(s,".actions").appendChild(l)}const r=ee(this.root,'[data-f="err"]');r.innerHTML="",r.appendChild(s),this.root.classList.add("on")}hide(){this.root.classList.remove("on")}}class X1{constructor(t,e){S(this,"root");this.root=un(`<div class="screen modal" id="pause"><div class="panel" style="text-align:center;max-width:400px">
      <h2 data-f="title">PAUSED</h2><p data-f="msg">Your flight is frozen exactly where you left it.</p>
      <div class="actions"><button class="btn primary" data-a="resume">RESUME</button></div>
      <div class="actions" style="margin-top:10px"><button class="btn ghost small" data-a="recalibrate">RECALIBRATE</button><button class="btn ghost small" data-a="restart">RESTART</button><button class="btn ghost small" data-a="menu">MAIN MENU</button></div>
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]")?.dataset.a;s&&e[s]()})}show(t,e,n){ee(this.root,'[data-f="title"]').textContent=t,ee(this.root,'[data-f="msg"]').textContent=e,ee(this.root,'[data-a="recalibrate"]').style.display=n?"":"none",this.root.classList.add("on")}hide(){this.root.classList.remove("on")}get open(){return this.root.classList.contains("on")}}class $1{constructor(t,e){S(this,"root");S(this,"slider");S(this,"dragging",!1);this.root=un(`<div id="replay" class="screen">
      <div class="tag chip">REPLAY · YOUR ACTUAL FLIGHT</div>
      <div class="bar">
        <button class="btn ghost small" data-a="toggle">PAUSE</button>
        <input type="range" min="0" max="1" step="0.001" value="0">
        <div class="seg" data-f="speeds">${[.25,.5,1,2].map(r=>`<button data-s="${r}" class="${r===1?"on":""}">${r}x</button>`).join("")}</div>
        <select data-f="view">${qx.map(r=>`<option>${r}</option>`).join("")}</select>
        <button class="btn ghost small on" data-a="slowmo">SLOW-MO TOUCHDOWN: ON</button>
        <button class="btn primary small" data-a="exit">DONE</button>
      </div></div>`),t.appendChild(this.root),this.slider=ee(this.root,'input[type="range"]'),this.slider.addEventListener("input",()=>{this.dragging=!0,e.seek(parseFloat(this.slider.value))}),this.slider.addEventListener("change",()=>this.dragging=!1);const n=ee(this.root,'[data-f="view"]');n.style.cssText="background:rgba(255,255,255,.08);color:#fff;border:1px solid var(--line);border-radius:10px;padding:7px 10px;font:inherit;font-size:13px",n.addEventListener("change",()=>e.view(n.value));let s=!0;this.root.addEventListener("click",r=>{const a=r.target,o=a.closest("[data-s]");if(o){e.speed(parseFloat(o.dataset.s)),this.root.querySelectorAll("[data-s]").forEach(c=>c.classList.toggle("on",c===o));return}const l=a.closest("[data-a]")?.dataset.a;l==="toggle"?a.closest("[data-a]").textContent=e.toggle()?"PAUSE":"PLAY":l==="slowmo"?(s=!s,e.slowmo(s),a.closest("[data-a]").textContent=`SLOW-MO TOUCHDOWN: ${s?"ON":"OFF"}`):l==="exit"&&e.exit()})}show(t){ee(this.root,'[data-f="view"]').value=t,ee(this.root,'[data-a="toggle"]').textContent="PAUSE",this.root.classList.add("on")}setProgress(t){this.dragging||(this.slider.value=String(t))}hide(){this.root.classList.remove("on")}}class q1{constructor(t,e){S(this,"root");S(this,"raf",0);this.root=un(`<div id="results" class="screen"><div class="panel">
      <div class="label" data-f="mode"></div>
      <div class="rating" data-f="rating"></div>
      <div class="score"><span data-f="score">0</span><small> / 100</small><span data-f="pb"></span></div>
      <div class="label">${ne.name} · RUNWAY ${ne.ident}</div>
      <div data-f="body"></div>
      <div class="actions">
        <button class="btn primary small" data-a="again">FLY AGAIN</button>
        <button class="btn ghost small" data-a="replay">REPLAY</button>
        <button class="btn ghost small" data-a="menu">MENU</button>
      </div>
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]")?.dataset.a;s==="details"?this.root.classList.toggle("open"):s&&e[s]()})}show(t,e){ee(this.root,'[data-f="mode"]').textContent=e.ranked?`Daily challenge · ${e.attemptsLeft} ranked attempt${e.attemptsLeft===1?"":"s"} left`:"Practice flight";const n=ee(this.root,'[data-f="rating"]');n.textContent=t.rating,n.classList.toggle("fail",t.failed),ee(this.root,'[data-f="pb"]').innerHTML=e.personalBest&&!t.failed?'<span class="pb">PERSONAL BEST</span>':"";const s=t.touchdown;let r="";s&&!t.failed&&(r+=`<div class="key"><div><b>${Math.round(s.vsFpm)}</b>ft/min</div><div><b>${Math.round(s.distanceM)} m</b>touchdown</div><div><b>${Math.abs(s.offsetM).toFixed(1)} m</b>off centre</div></div>`);const a=t.penalties.length?t.penalties.map(h=>h.label):t.feedback.slice(0,1).map(h=>h.split(". ")[0].replace(/\.$/,""));r+=a.slice(0,2).map(h=>`<div class="why">${h}</div>`).join(""),r+='<button class="more" data-a="details">Details</button><div class="details">',s&&!t.failed&&(r+=`<div class="measures">
        <div>Vertical speed <b>${Math.round(s.vsFpm)} ft/min</b></div><div>Centreline offset <b>${Math.abs(s.offsetM).toFixed(1)} m ${Math.abs(s.offsetM)<.05?"":s.offsetM>0?"R":"L"}</b></div>
        <div>Touchdown distance <b>${Math.round(s.distanceM)} m</b></div><div>Landing speed <b>${Math.round(s.speedKt)} kt</b></div>
        <div>Bank angle <b>${Math.abs(s.bankDeg).toFixed(1)}°</b></div><div>Heading error <b>${Math.abs(s.headingErrDeg).toFixed(1)}°</b></div></div>`,r+=t.categories.map(h=>`<div class="cat"><div class="h"><span>${h.label}</span><b>${h.points.toFixed(h.points%1?1:0)} / ${h.max}</b></div><div class="track"><i data-w="${h.points/h.max*100}"></i></div></div>`).join(""),r+=t.penalties.map(h=>`<div class="penalty"><span>${h.label}</span><span>−${h.points.toFixed(0)}</span></div>`).join("")),r+=t.feedback.map(h=>`<div class="feedback">${h}</div>`).join(""),e.unlocked.length&&(r+=`<div class="feedback" style="border-color:var(--good)">Achievement unlocked: ${e.unlocked.join(", ")}</div>`),r+='<button class="more" data-a="share">Share result</button></div>',this.root.classList.remove("open"),ee(this.root,'[data-f="body"]').innerHTML=r,this.root.classList.add("on");const o=ee(this.root,'[data-f="score"]'),l=performance.now();cancelAnimationFrame(this.raf);const c=()=>{const h=Math.min(1,(performance.now()-l)/1300);o.textContent=String(Math.round(t.total*(1-Math.pow(1-h,3)))),h<1&&(this.raf=requestAnimationFrame(c))};c(),setTimeout(()=>this.root.querySelectorAll(".track i").forEach(h=>h.style.width=h.dataset.w+"%"),60)}hide(){this.root.classList.remove("on"),cancelAnimationFrame(this.raf)}}function Y1(i,t){const s=document.createElement("canvas");s.width=1080,s.height=1350;const r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,1350);a.addColorStop(0,"#12305a"),a.addColorStop(1,"#071426"),r.fillStyle=a,r.fillRect(0,0,1080,1350),r.save(),r.translate(1080/2-150,120),r.scale(4,4),r.fillStyle="#ff6b1a",r.beginPath(),r.moveTo(4,40),r.lineTo(50,8),r.lineTo(72,6),r.lineTo(40,30),r.fill(),r.fillStyle="#f5f7fa",r.beginPath(),r.moveTo(4,40),r.lineTo(40,30),r.lineTo(58,42),r.fill(),r.restore(),r.textAlign="center",r.fillStyle="#f5f7fa";const o=(l,c,h,f="#f5f7fa",u=0)=>{r.font=h,r.fillStyle=f,r.letterSpacing=u+"px",r.fillText(l,1080/2,c)};return o("FLARE",420,"italic 800 110px Helvetica, Arial, sans-serif","#f5f7fa",26),o(t?"DAILY LANDING CHALLENGE":"PRACTICE LANDING",500,"600 34px Helvetica, Arial, sans-serif","rgba(245,247,250,0.7)",8),o(ne.name,600,"800 64px Helvetica, Arial, sans-serif","#f5f7fa",10),o(`${i.total}/100`,810,"800 210px Helvetica, Arial, sans-serif"),o(i.rating,900,"800 58px Helvetica, Arial, sans-serif","#ff8a3d",8),i.touchdown&&!i.failed&&(o(`Vertical speed: ${Math.round(i.touchdown.vsFpm)} ft/min`,1010,"500 38px Helvetica, Arial, sans-serif","rgba(245,247,250,0.85)"),o(`Centreline offset: ${Math.abs(i.touchdown.offsetM).toFixed(1)} m`,1064,"500 38px Helvetica, Arial, sans-serif","rgba(245,247,250,0.85)")),o("“Can you beat my landing?”",1230,"italic 600 44px Helvetica, Arial, sans-serif"),new Promise(l=>s.toBlob(c=>l(c),"image/png"))}class Z1{constructor(t,e,n){S(this,"root");this.store=e,this.onChange=n,this.root=un('<div class="screen modal" id="panels"></div>'),t.appendChild(this.root),this.root.addEventListener("click",s=>{const r=s.target;(r===this.root||r.closest('[data-a="close"]'))&&this.hide();const a=r.closest("[data-set]");a&&(this.apply(a.dataset.set,a.dataset.v),this.settings())}),this.root.addEventListener("input",s=>{const r=s.target;r.dataset.set&&this.apply(r.dataset.set,r.type==="checkbox"?String(r.checked):r.value)})}get open(){return this.root.classList.contains("on")}hide(){this.root.classList.remove("on")}show(t){this.root.innerHTML=`<div class="panel">${t}<div class="actions"><button class="btn primary small" data-a="close">DONE</button></div></div>`,this.root.classList.add("on")}apply(t,e){const n=this.store.data.settings;t.startsWith("vol.")?n.volume[t.slice(4)]=parseFloat(e):t==="sensitivity"?n.sensitivity=parseFloat(e):e==="true"||e==="false"?n[t]=e==="true":n[t]=e,this.store.save(),this.onChange()}settings(){const t=this.store.data.settings,e=(r,a,o)=>`<div class="seg">${o.map(([l,c])=>`<button class="${a===l?"on":""}" data-set="${r}" data-v="${l}">${c}</button>`).join("")}</div>`,n=(r,a,o=0,l=1)=>`<input type="range" min="${o}" max="${l}" step="0.05" value="${a}" data-set="${r}">`,s=(r,a)=>`<input type="checkbox" ${a?"checked":""} data-set="${r}" style="width:20px;height:20px;accent-color:var(--orange)">`;this.show(`<h2>SETTINGS</h2>
      <div class="row"><span>Controls</span>${e("control",t.control,[["auto","Auto"],["motion","Tilt"],["touch","Touch"]])}</div>
      <div class="row"><span>Tilt sensitivity</span>${n("sensitivity",t.sensitivity,.5,1.6)}</div>
      <div class="row"><span>Invert pitch</span>${s("invertPitch",t.invertPitch)}</div>
      <div class="row"><span>Flight guidance hints</span>${s("guidance",t.guidance)}</div>
      <div class="row"><span>Practice difficulty</span>${e("practiceDifficulty",t.practiceDifficulty,[["beginner","Beginner"],["advanced","Advanced"],["expert","Expert"]])}</div>
      <div class="row"><span>Practice weather</span><select data-set="practiceWeather">${["clear","sunset","sunrise","overcast","rain","fog","night"].map(r=>`<option ${t.practiceWeather===r?"selected":""}>${r}</option>`).join("")}</select></div>
      <div class="row"><span>Graphics</span>${e("quality",t.quality,[["auto","Auto"],["low","Low"],["medium","Med"],["high","High"],["ultra","Ultra"]])}</div>
      <div class="row"><span>Haptic feedback</span>${s("haptics",t.haptics)}</div>
      <div class="row"><span>Master volume</span>${n("vol.master",t.volume.master)}</div>
      <div class="row"><span>Engines</span>${n("vol.engines",t.volume.engines)}</div>
      <div class="row"><span>Environment</span>${n("vol.environment",t.volume.environment)}</div>
      <div class="row"><span>Callouts</span>${n("vol.callouts",t.volume.callouts)}</div>
      <div class="row"><span>Music</span>${n("vol.music",t.volume.music)}</div>
      <div class="row"><span>Interface</span>${n("vol.ui",t.volume.ui)}</div>
      <p>Graphics changes apply the next time the game loads. Keyboard: arrows or WASD fly, P pauses, C changes camera, R recalibrates or restarts.</p>`)}stats(){const t=this.store.data,e=t.stats,n=e.flights?Math.round(e.landings/e.flights*100):0,s=(a,o)=>`<div class="row"><span>${a}</span><span class="v">${o}</span></div>`,r=Object.keys(t.daily).sort().slice(-7).reverse();this.show(`<h2>STATISTICS</h2>
      ${s("Flights",String(e.flights))}${s("Successful landings",`${e.landings} (${n}%)`)}${s("Best score",String(e.best))}
      ${s("Average score",e.landings?(e.totalScore/e.landings).toFixed(1):"–")}
      ${s("Smoothest touchdown",e.smoothestFpm===null?"–":`${Math.round(e.smoothestFpm)} ft/min`)}
      ${s("Closest to centreline",e.closestCentre===null?"–":`${e.closestCentre.toFixed(2)} m`)}
      ${s("Daily streak",`${t.streak.current} (longest ${t.streak.longest})`)}
      ${s("Distance flown",`${(e.distance/1e3).toFixed(0)} km`)}
      <h2 style="margin-top:18px">RECENT DAILY RESULTS</h2>
      ${r.length?r.map(a=>s(a,`best ${t.daily[a].best} · ${t.daily[a].attempts.length} attempt${t.daily[a].attempts.length===1?"":"s"}`)).join(""):"<p>No daily challenges flown yet.</p>"}
      <h2 style="margin-top:18px">ACHIEVEMENTS</h2>
      ${Td.map(a=>`<div class="row" style="opacity:${t.achievements[a.id]?1:.45}"><span><b>${a.name}</b><br><span style="color:var(--dim);font-size:12px">${a.text}</span></span><span class="v">${t.achievements[a.id]?"✓":""}</span></div>`).join("")}
      <p>Global leaderboards are not connected in this build, so no rankings are shown.</p>`)}help(){this.show(`<h2>HOW TO PLAY</h2>
      <p><b style="color:#fff">Tilt left or right</b> to bank and steer toward the runway centreline.</p>
      <p><b style="color:#fff">Tilt the top edge away</b> to lower the nose and descend faster. <b style="color:#fff">Tilt it toward you</b> to raise the nose.</p>
      <p>Follow the lights beside the runway: two white and two red means you are on the correct glide path.</p>
      <p>At about 30 feet, <b style="color:#fff">gently tilt back</b> to flare. Touch down softly on the main wheels, on the centreline, near the large white blocks.</p>
      <p>Small, smooth corrections score best. You get three ranked attempts each day and unlimited practice.</p>`)}}class K1{constructor(){S(this,"stages",[])}add(t,e,n){return this.stages.push({name:t,weight:e,run:n}),this}async load(t){const e=this.stages.reduce((s,r)=>s+r.weight,0);let n=0;for(const s of this.stages){t(n/e,s.name),await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));try{await s.run(r=>t((n+s.weight*r)/e,s.name))}catch(r){throw new Error(`${s.name} failed: ${r.message}`)}n+=s.weight}t(1,"Ready"),this.stages=[]}}class j1{constructor(t,e,n){S(this,"acc",0);S(this,"last",0);S(this,"raf",0);S(this,"running",!1);S(this,"maxFps",0);S(this,"lastRender",0);this.step=t,this.fixed=e,this.render=n}start(){if(this.running)return;this.running=!0,this.last=performance.now();const t=e=>{if(!this.running||(this.raf=requestAnimationFrame(t),this.maxFps&&e-this.lastRender<1e3/this.maxFps-1))return;const n=Math.max(0,Math.min(.1,(e-this.last)/1e3));this.last=e,this.lastRender=e,this.acc+=n;let s=0;for(;this.acc>=this.step&&s++<16;)this.fixed(this.step),this.acc-=this.step;this.acc>this.step&&(this.acc=0),this.render(this.acc/this.step,n)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}resync(){this.last=performance.now(),this.acc=0}}class Tc{constructor(t){S(this,"fps",60);S(this,"frameMs",16.7);S(this,"pixelRatio",1);S(this,"level");S(this,"preset");S(this,"slow",0);S(this,"fast",0);S(this,"minRatio",.6);S(this,"touch",!1);S(this,"shed",0);S(this,"onResize",()=>{});S(this,"onShed",()=>{});this.level=t==="auto"?Tc.detect():t,this.preset=Fx[this.level],this.pixelRatio=Math.min(window.devicePixelRatio||1,this.preset.maxPixelRatio),this.touch=matchMedia("(pointer: coarse)").matches,this.touch&&(this.minRatio=Math.min(1.3,this.pixelRatio))}static detect(){const t=matchMedia("(pointer: coarse)").matches,e=navigator.hardwareConcurrency||4;return t?e>=4?"medium":"low":e>=8?"high":"medium"}frame(t){this.frameMs+=(t*1e3-this.frameMs)*.05,this.fps=1e3/this.frameMs,this.frameMs>21?(this.slow+=t,this.fast=0):this.frameMs<14?(this.fast+=t,this.slow=0):this.slow=this.fast=0;const e=Math.min(window.devicePixelRatio||1,this.preset.maxPixelRatio);this.slow>1.5&&this.pixelRatio>this.minRatio?(this.pixelRatio=Math.max(this.minRatio,this.pixelRatio*.85),this.slow=0,this.onResize()):this.slow>2.5&&this.shed<2?(this.shed++,this.slow=0,this.onShed(this.shed)):this.fast>6&&this.pixelRatio<e&&(this.pixelRatio=Math.min(e,this.pixelRatio*1.1),this.fast=0,this.onResize())}}const Ts=class Ts{constructor(t,e,n){S(this,"renderer");S(this,"scene",new bv);S(this,"camera",new He(40,1,2,7e4));S(this,"camA",new He);S(this,"camB",new He);S(this,"composer",null);S(this,"perf");S(this,"store",new B1);S(this,"platform",new F1);S(this,"leaderboard",new N1);S(this,"audio",new Xx);S(this,"input");S(this,"terrain",new t1);S(this,"water");S(this,"sky");S(this,"lighting");S(this,"lights",new K_);S(this,"runway");S(this,"airport");S(this,"smoke",new H_);S(this,"rain",new V_);S(this,"aircraft");S(this,"weather",lu.clear);S(this,"weatherKind",null);S(this,"mode","loading");S(this,"paused",!1);S(this,"session");S(this,"challenge");S(this,"autopilot",null);S(this,"prev");S(this,"cur");S(this,"view",{});S(this,"chase",new $x);S(this,"replayCam",new Zx);S(this,"cineBlend",0);S(this,"callouts",new Wx);S(this,"time",0);S(this,"lastInput",{pitch:0,roll:0});S(this,"pendingFx",[]);S(this,"score",null);S(this,"dailyIndex",-1);S(this,"dailyKey","");S(this,"replay",{t:0,speed:1,playing:!0,slowmo:!0,evIndex:0});S(this,"sprayAcc",0);S(this,"trafficMesh",[]);S(this,"ts",{x:0,y:0,z:0,heading:0,pitch:0,visible:!1,onRunway:!1});S(this,"goArounds",0);S(this,"depOpts",null);S(this,"pendingDep",null);S(this,"birds",new Kx);S(this,"city");S(this,"cars");S(this,"radar");S(this,"contacts",[]);S(this,"cruise");S(this,"cruiseT",0);S(this,"passing",su(0));S(this,"passCalled",-1);S(this,"cruiseSide",1);S(this,"cutKind","behind");S(this,"flight",null);S(this,"lastSurprise",null);S(this,"cutUntil",0);S(this,"real",0);S(this,"inCut",!1);S(this,"loop");S(this,"ui");S(this,"loading");S(this,"menu");S(this,"calib");S(this,"hud");S(this,"results");S(this,"panels");S(this,"pauseUi");S(this,"replayBar");S(this,"dev");S(this,"handsOff",!1);S(this,"pendingChallenge");S(this,"tmp",new D);this.canvas=t,this.params=n,this.ui=e,this.loading=new W1(e);const s=n.get("q");this.perf=new Tc(s&&["low","medium","high","ultra"].includes(s)?s:this.store.data.settings.quality),this.input=new N_(e),this.loop=new j1(Ox,r=>this.fixedUpdate(r),(r,a)=>this.render(r,a))}async start(){try{if(this.renderer=new wv({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",stencil:!1}),!this.renderer.capabilities.isWebGL2)throw new Error("WebGL 2 is not available")}catch{this.loading.error("3D graphics are not available","FLARE needs WebGL 2. Try updating your browser, enabling hardware acceleration, or opening the game on a newer device. A simplified 2D fallback is not included in this build.",[["Try again",()=>location.reload()]]);return}const t=this.renderer;t.outputColorSpace=Ge,t.toneMapping=Zl,t.shadowMap.enabled=!0,t.shadowMap.type=Yl,this.canvas.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.loop.stop(),this.audio.suspend(),this.loading.error("Graphics were interrupted","The device reclaimed the graphics context. Your statistics are saved.",[["Reload",()=>location.reload()]])}),t.debug.onShaderError=(s,r,a,o)=>{console.error("Shader failed to compile"),this.loading.error("A shader failed to compile","This graphics driver rejected one of the game shaders. Try the Low graphics setting.",[["Use low graphics",()=>{location.search="?q=low"}],["Reload",()=>location.reload()]])};const e=this.perf.preset,n=new K1;n.add("Assembling aircraft",2,()=>{this.aircraft=new Vx,this.scene.add(this.aircraft.root)}).add("Shaping mountains",6,s=>this.terrain.build(e.terrainGrid,s).then(()=>{this.scene.add(this.terrain.mesh)})).add("Planting forests",2,()=>{this.scene.add(n1(Math.round(e.trees*.6)))}).add("Building airport",3,()=>{this.runway=new q_(this.lights),this.airport=new Y_(this.lights),this.lights.build(),this.scene.add(this.runway.group,this.airport.group,this.lights.points),this.trafficMesh=[this.airport.makeTraffic(),this.airport.makeTraffic(),this.airport.makeTraffic()],this.scene.add(...this.trafficMesh),this.city=new d_,this.cars=new a_,this.scene.add(this.city.group,this.cars.group)}).add("Filling the lake",1,()=>{this.water=new i1,this.scene.add(this.water.mesh)}).add("Lighting the scene",2,()=>{this.sky=new J_(e.clouds),this.scene.add(this.sky.group,this.smoke.points,this.rain.lines,this.birds.group),this.lighting=new j_(this.scene,e.shadowSize),this.scene.fog=new oc(16777215,3e-5),this.setupPipeline(),this.buildUi(),this.newAttract(),this.applyWeather(this.challenge.weather),this.resize(),this.renderer.compile(this.scene,this.camera)});try{await n.load((s,r)=>this.loading.progress(s,r))}catch(s){console.error(s),this.loading.error("Loading failed",String(s.message),[["Try again",()=>location.reload()],["Use low graphics",()=>{location.search="?q=low"}]]);return}window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),250)),this.perf.onResize=()=>this.resize(),this.platform.onPause(()=>this.pause("PAUSED","Your flight is frozen exactly where you left it.")),this.applySettings(),this.loading.hide(),this.showMenu(),this.loop.start(),this.params.get("dev")&&this.dev.toggle()}setupPipeline(){if(!this.perf.preset.bloom)return;const t=this.renderer.getDrawingBufferSize(new ot),e=new hn(t.x,t.y,{type:vn,samples:4});this.composer=new yx(this.renderer,e),this.composer.addPass(new wx(this.scene,this.camera)),this.composer.addPass(new Gs(new ot(t.x/2,t.y/2),.2,.5,1.15)),this.composer.addPass(new Sx)}resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(this.perf.pixelRatio),this.renderer.setSize(t,e,!1),this.composer?.setPixelRatio(this.perf.pixelRatio),this.composer?.setSize(t,e);for(const n of[this.camera,this.camA,this.camB])n.aspect=t/e,n.updateProjectionMatrix()}buildUi(){const t=this.ui,e=()=>{this.audio.init(),this.audio.click()};this.menu=new V1(t,{start:()=>{e(),this.beginFlight(!0)},practice:()=>{e(),this.beginFlight(!1)},takeoff:()=>{e(),this.beginFlight(!1,!1,!0)},free:()=>{e(),this.beginFlight(!1,!1,!0,!0)},stats:()=>{e(),this.panels.stats()},settings:()=>{e(),this.panels.settings()},help:()=>{e(),this.panels.help()},sound:()=>this.toggleMute()}),this.calib=new k1(t,this.input,()=>this.audio.init()),this.hud=new H1(t,{pause:()=>this.pause("PAUSED","Your flight is frozen exactly where you left it."),recalibrate:()=>{this.input.calibration.recalibrate()&&Ei(t,"Neutral position reset")},sound:()=>this.toggleMute(),camera:()=>{const n=this.chase.nextMode();Ei(t,`View: ${n==="chase"?"behind":n}`,900)},commit:()=>{this.cutUntil=Math.min(this.cutUntil,this.real+.5),this.hud.decide(!1),this.audio.radio("Committed to land, Flare 220.","you"),this.hud.radio("YOU","Committed to land, Flare 220.",this.time)},goAround:()=>{this.cutUntil=Math.min(this.cutUntil,this.real+.5),this.hud.decide(!1),this.session.landing.pilotGoAround(this.session.physics),this.audio.radio("Going around, Flare 220.","you"),this.hud.tower("Going around. Pull back and climb.",this.time)}}),this.results=new q1(t,{again:()=>{this.audio.click(),this.results.hide(),this.beginFlight(this.challenge.id.startsWith("daily"),!0)},replay:()=>{this.audio.click(),this.startReplay()},share:()=>this.share(),menu:()=>{this.audio.click(),this.results.hide(),this.showMenu()}}),this.perf.onShed=n=>{const s=this.scene.getObjectByName("vegetation");s&&s.children.forEach((r,a)=>{r.isInstancedMesh&&a%3!==0&&(r.visible=!1)}),n>=2&&this.cars&&(this.cars.group.visible=!1)},this.radar=new m_(t),this.cruise=new b_(t,{descend:()=>{e(),this.cruise.hide(),Wl(),this.flight=null,this.beginFlight(!1,!0)},end:()=>{this.cruise.hide(),Wl(),this.flight=null,this.showMenu()},skip:()=>{this.flight&&(this.flight.landAt=Date.now(),Qh(this.flight))},retry:()=>{e(),this.cruise.hide(),this.beginFlight(!1,!0,!0,!!this.depOpts?.free)},menu:()=>{this.audio.click(),this.cruise.hide(),this.showMenu()},belt:n=>{this.audio.init(),this.audio.seatbelt(n)}}),this.panels=new Z1(t,this.store,()=>this.applySettings()),this.pauseUi=new X1(t,{resume:()=>this.resume(),recalibrate:()=>{this.input.calibration.recalibrate(),this.resume(),Ei(t,"Neutral position reset")},restart:()=>{this.pauseUi.hide(),this.paused=!1,this.audio.resume(),this.startSession(this.challenge,null,!1,this.depOpts),this.enterFlight()},menu:()=>{this.pauseUi.hide(),this.paused=!1,this.audio.resume(),this.showMenu()}}),this.replayBar=new $1(t,{seek:n=>{this.replay.t=n*this.session.recorder.duration,this.replay.evIndex=this.session.recorder.events.findIndex(s=>s.t>this.replay.t),this.replay.evIndex<0&&(this.replay.evIndex=1e9)},speed:n=>this.replay.speed=n,view:n=>{this.replayCam.view=n,this.replayCam.reset()},toggle:()=>this.replay.playing=!this.replay.playing,slowmo:n=>this.replay.slowmo=n,exit:()=>{this.replayBar.hide(),this.mode="results",this.replayCam.view="Runway side",this.results.show(this.score,{ranked:this.challenge.ranked,personalBest:!1,attemptsLeft:this.store.attemptsLeft(ys()),unlocked:[]})}}),this.dev=new G1(t,{restart:n=>this.devFlight(dr({windKt:n.windKt,windDir:n.windDir,startAlt:n.altFt*Un,airspeed:n.speedKt*ie,startDist:n.dist,weather:n.weather,difficulty:n.difficulty}),null),scenario:n=>{const s={autoland:{},"no flare":{flareHeight:0},"early flare":{flareHeight:30,flareSink:.15},"late flare":{flareHeight:2.2},"offset 60 m":{lateralTarget:60},"bank at touchdown":{holdBank:20*Lt}};this.devFlight(dr({startOffset:20}),n==="hands off"?"off":{...Ca,...s[n]})},simulate:(n,s,r)=>{this.input.motion.simulate(n),n&&(this.input.motion.ingest(0,s,r,0,performance.now()/1e3),this.input.calibration.calibrated||this.input.calibration.recalibrate(),this.input.setMode("motion"))}}),this.input.keyboard.onAction=n=>{n==="dev"?this.dev.toggle():n==="pause"?this.paused?this.resume():this.mode==="flight"&&this.pause("PAUSED","Your flight is frozen exactly where you left it."):n==="camera"&&(this.mode==="flight"||this.mode==="menu")?Ei(t,`Camera: ${this.chase.nextMode()}`,900):n==="restart"&&(this.mode==="results"?(this.results.hide(),this.cruise.hide(),this.beginFlight(!1,!0)):this.mode==="flight"&&(this.input.mode==="motion"&&this.input.calibration.recalibrate()?Ei(t,"Neutral position reset"):(this.startSession(this.challenge,null,!1,this.depOpts),this.enterFlight())))}}applySettings(){const t=this.store.data.settings;this.input.setOptions({sensitivity:t.sensitivity,invertPitch:t.invertPitch}),this.platform.hapticsEnabled=t.haptics,this.audio.setVolumes(t.volume,t.muted),this.menu?.setMuted(t.muted),this.hud?.setMuted(t.muted)}toggleMute(){const t=this.store.data.settings;return t.muted=!t.muted,this.store.save(),this.audio.init(),this.applySettings(),t.muted}applyWeather(t){if(t===this.weatherKind)return;this.weatherKind=t;const e=this.weather=lu[t];this.sky.apply(e),this.lighting.apply(e,this.sky.sunDir);const n=this.scene.fog;n.color.set(e.fogColor),n.density=e.fogDensity,this.renderer.toneMappingExposure=e.exposure,this.terrain.applySun(e.night?new D(0,-1,0):this.sky.sunDir),this.airport.setSun(this.sky.sunDir,e.night),this.city.setNight(e.night?1:e.lights>1?.35:0),this.water.setColors(e.waterShallow,e.waterDeep,e.ripple),this.runway.setWet(e.wet),this.aircraft.lightBoost=e.night?1:e.lights>1?.4:0,this.sky.update(0,this.camera),this.lighting.captureEnvironment(this.renderer,new D(0,30,900),this.perf.preset.reflections,[this.water.mesh,this.aircraft.root,this.lights.points,this.smoke.points,this.rain.lines])}startSession(t,e=null,n=!1,s=null){this.challenge=t,this.depOpts=s,this.session=new D1(t,{guidance:this.store.data.settings.guidance,approachNo:n?this.goArounds:0,departure:s??void 0}),this.autopilot=e&&e!=="off"?new c1(this.session.spec,this.session.tuning.maxBank,e):null,this.handsOff=e==="off",this.prev=this.session.frame(),this.cur=this.session.frame(),this.callouts.reset(this.session.state.agl),this.chase.reset(),this.replayCam.reset(),this.cineBlend=0,this.cutUntil=0,this.score=null,this.pendingFx.length=0,this.applyWeather(t.weather)}newAttract(){const t=_a();this.startSession({...t,ranked:!1,startOffset:0,surprise:"none",wind:{...t.wind,turbulence:.12,gust:.5}},{...Ca}),this.challenge=t}showMenu(){this.mode="menu",this.hud.hide(),this.replayBar.hide(),this.input.setFlying(!1),this.newAttract();const t=ys();if(this.flight=g_(),this.flight){this.enterCruise();return}this.menu.show(_a(),this.store.attemptsLeft(t),this.store.data.daily[t]?.best??null,this.platform.isTouch)}enterCruise(){this.mode="cruise",this.menu.hide(),this.hud.hide(),this.results.hide(),this.input.setFlying(!1),this.cruiseT=0,this.passCalled=-1,this.prev=Aa(0),this.cur=Aa(0),this.chase.reset(),this.cineBlend=0,this.aircraft.gearUp=!0,this.aircraft.snapGear(),this.cruise.show(this.flight)}finishDeparture(){const t=this.session.dep;if(this.hud.hide(),this.input.setFlying(!1),t.phase==="failed"){this.mode="results",this.cruise.showFailed(t.failure??"Take-off failed");return}const e=Number(this.params.get("cruise"))||2;this.flight=Qh({started:Date.now(),landAt:Date.now()+e*6e4,score:t.score()}),this.audio.success(),this.enterCruise()}beginFlight(t,e=!1,n=!1,s=!1){const r=ys(),a=this.store.data.settings;let o;if(this.pendingDep=null,s)this.pendingDep={birds:!1,free:!0},o=dr({difficulty:a.practiceDifficulty,weather:a.practiceWeather});else if(n){const c=Number(localStorage.getItem("flare.depIndex")??0)||0;try{localStorage.setItem("flare.depIndex",String(c+1))}catch{}this.pendingDep={birds:[!0,!1,!0,!0,!1][c%5]},o=dr({difficulty:a.practiceDifficulty,weather:a.practiceWeather})}else if(t)o=this.store.attemptsLeft(r)>0?_a(r):{..._a(r),ranked:!1,id:"daily-unranked"};else{const c=["incursion","pressure","disabled","departure","gust","slowVacate",a.practiceDifficulty==="beginner"?"none":"shear","lineUp","none"],h=Number(localStorage.getItem("flare.practiceIndex")??0)||0,f=c[h%c.length];try{localStorage.setItem("flare.practiceIndex",String(h+1))}catch{}o=dr({difficulty:a.practiceDifficulty,weather:a.practiceWeather,surprise:f})}this.pendingChallenge=o;const l=a.control==="motion"||a.control==="auto"&&this.platform.isTouch;this.menu.hide(),l&&!(e&&this.input.mode==="motion"&&this.input.motion.status==="active")?(this.mode="calibrate",this.calib.show(()=>this.launch(),()=>this.showMenu())):(l?this.input.calibration.recalibrate():this.input.setMode("touch"),this.launch())}launch(){const t=this.pendingChallenge;this.dailyIndex=-1,this.goArounds=0,t.ranked&&(this.dailyKey=ys(),this.dailyIndex=this.store.beginDaily(this.dailyKey)),this.startSession(t,null,!1,this.pendingDep),this.enterFlight(),this.platform.tryPortrait()}enterFlight(){this.mode="flight",this.results.hide(),this.menu.hide(),this.hud.show(this.input.mode==="motion"),this.hud.setDeparture(!!this.session.dep||this.session.free),this.input.setFlying(!this.autopilot&&!this.handsOff),this.audio.init(),this.loop.resync()}devFlight(t,e){this.menu.hide(),this.results.hide(),this.calib.hide(),this.replayBar.hide(),this.startSession(t,e),this.enterFlight()}pause(t,e){if(this.paused||this.mode!=="flight"){document.hidden&&this.audio.suspend();return}this.paused=!0,this.audio.suspend(),this.pauseUi.show(t,e,this.input.mode==="motion")}resume(){this.paused&&(this.input.mode==="motion"&&this.input.calibration.needsRecalibration&&this.input.calibration.recalibrate(),this.paused=!1,this.pauseUi.hide(),this.audio.resume(),this.loop.resync())}finishFlight(){const t=this.session,e=this.score=t.score();this.mode="results",this.hud.hide(),this.input.setFlying(!1);let n=!1,s=[];if(!this.autopilot&&!this.handsOff){this.dailyIndex>=0&&this.store.finishDaily(this.dailyKey,this.dailyIndex,e.total);const r=U1(this.store.data,e,this.challenge,t.wind.components().cross,t.distanceFlown);n=r.personalBest,s=r.unlocked,this.store.save(),this.challenge.ranked&&this.leaderboard.available&&this.leaderboard.submit({challengeId:this.challenge.id,score:e.total,touchdown:e.touchdown,replay:t.recorder.frames})}!e.failed&&e.total>=90&&this.audio.success(),this.results.show(e,{ranked:this.challenge.ranked,personalBest:n,attemptsLeft:this.store.attemptsLeft(ys()),unlocked:s})}startReplay(){this.results.hide(),this.mode="replay",this.replay.t=0,this.replay.evIndex=0,this.replay.playing=!0,this.replayCam.view="Runway side";const t=this.session.landing.touchdown;this.replayCam.spotZ=t?-t.distanceM-60:-300,this.replayCam.reset(),this.replayBar.show(this.replayCam.view)}async share(){if(!this.score)return;const t=this.score,e=await Y1(t,this.challenge.ranked),n=`FLARE · ${this.challenge.ranked?"Daily Landing Challenge":"Practice"} · Lakeshore City · ${t.total}/100 ${t.rating}. Can you beat my landing?`,s=await this.platform.share("FLARE",n,e);s==="downloaded"?Ei(this.ui,"Result card saved"):s==="copied"&&Ei(this.ui,"Result copied")}fixedUpdate(t){if(this.paused||this.mode==="loading"||this.mode==="replay")return;if(this.mode==="cruise"){this.cruiseT+=t,this.prev=this.cur,this.cur=Aa(this.cruiseT);return}const e=this.session;let n=this.input.read(t);if(this.mode==="menu"||this.mode==="calibrate"){const s=this.autopilot.update(e.state,t);this.mode==="calibrate"?n={pitch:gt(s.pitch+n.pitch*.8,-1,1),roll:gt(s.roll*.4+n.roll,-1,1),throttle:null}:n=s,e.step(t,n),(e.state.agl<55||e.landing.phase==="failed"||Math.abs(e.state.x)>300)&&this.newAttract()}else if(this.mode==="flight"){if(this.autopilot?n=this.autopilot.update(e.state,t):this.handsOff&&(n={pitch:0,roll:0,throttle:null}),this.input.mode==="motion"&&this.input.calibration.needsRecalibration&&!this.autopilot){this.pause("SCREEN ROTATED","Hold your phone comfortably, then resume. Your new position becomes neutral.");return}if(e.free){if(e.step(t,n),this.handleEvents(e.events),e.freeEnd&&e.state.t>e.freeEnd.at+(e.state.crashed?3:1)){this.hud.hide(),this.input.setFlying(!1),this.mode="results",this.cruise.showFailed(e.freeEnd.why,e.freeEnd.title,e.state.crashed?"The city is solid. Keep your wingtips clear.":"Nicely done.");return}this.lastInput=n,this.prev=this.cur,this.cur=e.frame();return}if(e.dep){if(e.step(t,n),this.handleEvents(e.events),e.dep.complete){this.finishDeparture();return}this.lastInput=n,this.prev=this.cur,this.cur=e.frame();return}if(e.step(this.real<this.cutUntil&&this.cutKind!=="abort"?t*.2:t,n),this.handleEvents(e.events),e.landing.goAroundDone){this.reapproach();return}const s=this.callouts.update(e.state.agl);s&&!e.landing.touchdown&&this.audio.callout(s),e.landing.complete&&this.finishFlight()}else this.mode==="results"&&(e.step(t,{pitch:0,roll:0,throttle:null}),this.handleEvents(e.events));this.lastInput=n,this.prev=this.cur,this.cur=e.frame()}reapproach(){this.goArounds++;const t=this.autopilot?{...Ca}:this.handsOff?"off":null;this.startSession(this.challenge,t,!0),this.enterFlight(),this.hud.radio("TOWER","Good go-around, Flare 220. Turning you back onto final.",this.time)}handleEvents(t){for(const e of t){this.pendingFx.push({...e});const n=gt(Math.abs(e.vsFpm??0)/600,0,1.3);if(e.type==="mainTouch")this.audio.touchdown(e.vsFpm??0),this.chase.addShake(.25+n*1.6),this.platform.haptic(n<.3?18:n<.7?45:[90,40,60]);else if(e.type==="noseTouch")this.audio.noseTouch(),this.chase.addShake(.3),this.platform.haptic(12);else if(e.type==="radio"){if(this.mode!=="flight"&&this.mode!=="results")continue;const s=e.who??"tower";this.audio.radio(e.detail??"",s),e.banner&&this.mode==="flight"?(this.hud.tower(e.detail??"",this.time),this.platform.haptic(25)):this.hud.radio(b1[s],e.detail??"",this.time),e.look&&this.mode==="flight"&&!this.autopilot&&(this.cutKind="behind",this.cutUntil=this.real+3.2),e.decide&&this.mode==="flight"&&!this.autopilot&&(this.cutKind="behind",this.cutUntil=this.real+Ts.CUT_SECONDS,this.hud.decide(!0,this.time,Ts.CUT_SECONDS))}else if(e.type==="tower"&&this.mode==="flight"){const s=e.detail??"";!this.autopilot&&/^Summit 185, go around/.test(s)?(this.cutKind="abort",this.cutUntil=this.real+3.8):!this.autopilot&&/go around/i.test(s)?(this.cutKind="runway",this.cutUntil=this.real+3):this.cutUntil=Math.min(this.cutUntil,this.real),this.hud.decide(!1),this.hud.tower(e.banner?"GO AROUND! DON'T LAND. Aircraft on the runway.":e.detail??"",this.time,!!e.banner),e.banner&&(this.audio.alarm(),this.chase.addShake(.4)),this.audio.radio(e.detail??""),this.platform.haptic(e.banner?[120,60,120,60,200]:[40,60,40])}else e.type==="callout"&&this.mode==="flight"?(this.audio.callout(e.detail??""),this.hud.radio("COCKPIT",e.detail??"",this.time)):e.type==="gearUp"?this.audio.noseTouch():e.type==="birds"&&this.mode==="flight"?(this.hud.tower("BIRDS AHEAD! Bank left or right.",this.time,!0),this.audio.alarm(),this.audio.radio("Flare 220, caution, flock of birds, twelve o clock."),this.platform.haptic([120,60,120,60,200])):e.type==="birdStrike"?(this.audio.touchdown(900),this.audio.alarm(),this.chase.addShake(1.8),this.platform.haptic([200,80,200]),this.hud.tower("BIRD STRIKE. Engine damaged. Keep the nose up.",this.time,!0),this.audio.radio("Bird strike. Engine two damaged.","you")):e.type==="depDone"&&this.mode==="flight"?(this.hud.tower("Autopilot engaged. You can let go.",this.time),this.audio.radio("Flare 220, contact departure. Good day.")):e.type==="goAround"&&this.mode==="flight"?this.hud.tower("Going around. Keep climbing.",this.time):e.type==="spoilers"?this.audio.spoilers():e.type==="reverse"?this.audio.reverse():e.type==="fail"&&(this.audio.crash(),this.chase.addShake(2.2),this.platform.haptic([120,60,120]))}}render(t,e){if(this.mode==="loading")return;const n=this.paused?0:e;this.time+=n,this.real+=n;const s=this.session;let r,a=n;if(this.mode==="replay"){const m=this.replay,v=s.recorder;let g=m.speed;const p=s.landing.touchdownTime;for(m.slowmo&&p>0&&m.t>p-1.2&&m.t<p+1.6&&(g*=.3),a=m.playing?e*g:0,m.t+=a,m.t>=v.duration&&(m.t=0,m.evIndex=0,this.replayCam.reset()),r=v.sample(m.t,this.view);m.evIndex<v.events.length&&v.events[m.evIndex].t<=m.t;)this.pendingFx.push(v.events[m.evIndex++]);this.replayBar.setProgress(m.t/v.duration)}else r=Ra(this.prev,this.cur,this.paused?1:t,this.view);for(let m=0;m<3;m++){const v=m===0?s.traffic.lander(r.t,this.ts):m===1?s.traffic.holder(r.t,this.ts):s.traffic.follower(r.t,this.ts),g=this.trafficMesh[m];g.visible=v.visible&&this.mode!=="cruise",g.position.set(v.x,v.y,v.z),g.rotation.set(v.pitch,-v.heading,0)}if(this.mode==="cruise"){const m=su(r.t,this.passing),v=this.trafficMesh[0];v.visible=m.visible,v.position.set(m.x,m.y,m.z),v.rotation.set(.04,-m.heading,0),m.visible&&m.t0!==this.passCalled&&!this.cruise.root.classList.contains("ready")&&(this.passCalled=m.t0,this.cruise.tower(m.text),this.audio.radio(m.text),this.platform.haptic([40,60,40]),setTimeout(()=>{this.mode==="cruise"&&this.audio.radio("Traffic in sight, maintaining, Flare 220.","you")},6500))}if(this.mode==="cruise"&&!this.paused)for(const m of[-1,1])this.smoke.trail(this.aircraft.root.localToWorld(this.tmp.set(m*5.7,-1.6,2)),2.4);this.cars.update(this.time),this.drawRadar(r),this.aircraft.gearUp=this.mode==="cruise"||!!s.dep?.gearUp&&this.mode!=="menu",this.birds.update(s.dep?.flock&&this.mode!=="cruise"?s.dep.flock:null,this.time),this.mode==="cruise"&&this.cruise.update(Date.now())&&(this.platform.haptic([80,60,80,60,160]),setTimeout(()=>this.audio.radio("Flare 220, start your descent. Runway 27 at Lakeshore City."),1800)),this.aircraft.apply(r,a),this.aircraft.root.updateMatrixWorld(!0);const o=this.weather.wet>.5;for(const m of this.pendingFx)if(m.type==="mainTouch"||m.type==="noseTouch"){const v=Math.sin(r.heading)*r.gs,g=-Math.cos(r.heading)*r.gs;this.smoke.burst(this.aircraft.wheelWorld(m.gear??0,this.tmp),v,g,gt(Math.abs(m.vsFpm??100)/500,.15,1),o)}if(this.pendingFx.length=0,r.onGround&&a>0){this.sprayAcc+=a;const m=Math.sin(r.heading)*r.gs,v=-Math.cos(r.heading)*r.gs;if((r.slip>6||o&&r.gs>18)&&this.sprayAcc>.045){this.sprayAcc=0;for(const g of[0,1])this.smoke.burst(this.aircraft.wheelWorld(g,this.tmp),m,v,o?.25:gt(r.slip/60,.05,.6),o)}}this.updateCamera(r,e);const l=this.camera,c=this.renderer.domElement.height/(2*Math.tan(l.fov*Lt/2));this.sky.update(n,l),this.water.update(this.time),this.lighting.follow(this.aircraft.root.position,r.heading,Math.max(0,r.agl)),this.airport.update(this.time,r.windX,r.windZ),this.runway.updatePapi(l.position.x,r.y,r.z),this.lights.update(this.weather.lights,this.weather.fogDensity,c,this.time),this.smoke.update(a,c,o);const h=Math.sin(r.heading)*r.gs,f=-Math.cos(r.heading)*r.gs;if(this.rain.update(this.time,l.position,h,r.vs,f,this.weather.rain),this.mode==="flight"&&s.free){const m=Math.max(Math.abs(r.x),Math.abs(r.z+1400))>13e3;this.hud.update(r,s.spec,s.state.stallWarn,this.time,this.lastInput,null,"FREE FLIGHT"),this.hud.setHint(m?{text:"Edge of the map: turn back",urgent:!0}:r.t<8?{text:"Fly anywhere. Tilt to turn.",urgent:!1}:null,this.time)}else if(this.mode==="flight"&&s.dep){const m=s.dep,v=m.phase==="hold"?`RUNWAY ${ne.ident} · LINED UP`:m.phase==="roll"?`RUNWAY LEFT ${Math.max(0,Math.round((ne.length+r.z)/10)*10)} m`:m.phase==="done"?"AUTOPILOT ON":"CLIMB TO 1000 FT";this.hud.update(r,s.spec,s.state.stallWarn,this.time,this.lastInput,null,v),this.hud.setHint(this.autopilot?null:m.hint(s.physics),this.time)}else this.mode==="flight"&&(this.hud.update(r,s.spec,s.state.stallWarn,this.time,this.lastInput,s.landing.mustVacate?wc-9-r.t:null),this.hud.setHint((s.tuning.guidance||s.landing.towerCalled||s.state.vacate)&&!this.autopilot?I1(s.state,s.spec,s.wind.components().cross,s.landing.towerCalled):null,this.time));this.audio.update(r,{rain:this.weather.rain,stall:this.mode==="flight"&&s.state.stallWarn,active:!this.paused}),this.perf.frame(e),this.dev.open&&this.dev.update(this.perf.fps,this.perf.pixelRatio,this.renderer.info.render.calls,this.renderer.info.render.triangles,s.state,this.lastInput);const u=this.chase.mode==="cockpit"&&this.cineBlend<=0&&!this.inCut&&(this.mode==="flight"||this.mode==="menu");this.aircraft.root.visible=!u,this.hud.setView(u&&this.mode==="flight"),this.perf.preset.reflections>=256&&!this.perf.touch&&this.perf.shed===0&&this.mode!=="cruise"&&l.position.y<900&&l.position.z>-500?(this.smoke.points.visible=this.rain.lines.visible=!1,this.water.renderReflection(this.renderer,this.scene,l),this.smoke.points.visible=this.rain.lines.visible=!0):this.water.reflectionOff(),this.composer?this.composer.render(e):this.renderer.render(this.scene,l),this.aircraft.root.visible=!0}drawRadar(t){const e=(this.mode==="flight"||this.mode==="cruise")&&!this.inCut;if(this.radar.show(e),!e)return;const n=this.mode==="cruise",s=p_(n?this.cruiseT+400:t.t+400,this.contacts);if(n&&this.passing.visible&&s.push({id:this.passing.id,x:this.passing.x,z:this.passing.z,alt:this.passing.y,heading:this.passing.heading,near:!0}),!n){const r=this.session.traffic,a=["LAKEAIR 731","KESTREL 414","SUMMIT 185"];for(let l=0;l<3;l++){const c=l===0?r.lander(t.t,this.ts):l===1?r.holder(t.t,this.ts):r.follower(t.t,this.ts);c.visible&&s.push({id:a[l],x:c.x,z:c.z,alt:c.y,heading:c.heading,near:l===2||c.onRunway})}const o=this.session.dep?.flock;o&&!o.passed&&s.push({id:"BIRDS",x:o.x,z:o.z,alt:o.y,heading:0,near:!0})}this.radar.draw(this.time,t,s,n?9e3:7e3)}updateCamera(t,e){const n=this.camera,s=this.session.landing,r=(this.mode==="flight"?this.session.wind.cfg.turbulence:.1)*(t.onGround?0:1);if(this.mode==="replay"){this.replayCam.update(n,t,e,this.time);return}const a=this.mode==="flight"&&this.real<this.cutUntil;if(a&&this.cutKind!=="behind"){const c=this.session.traffic;let h=c.follower(t.t,this.ts);this.cutKind==="runway"?(h=c.holder(t.t,this.ts),!h.onRunway&&!c.lander(t.t,this.ts).visible&&c.holder(t.t,this.ts),n.position.set(h.x+34,4.5,Math.min(h.z,-40)-105),n.lookAt(h.x*.6+t.x*.4,h.y+6+t.y*.06,h.z+40)):(n.position.set(t.x+55,5,t.z-70),n.lookAt(h.x,h.y+4,h.z)),n.up.set(0,1,0);const f=this.cutKind==="abort"?n.aspect<1?15:8:n.aspect<1?34:20;(n.fov!==f||n.near!==3)&&(n.fov=f,n.near=3,n.updateProjectionMatrix()),this.inCut=!0;return}if(a){const c=this.session.traffic.follower(t.t,this.ts),h=Math.sin(t.heading),f=-Math.cos(t.heading),u=gt(1-(this.cutUntil-this.real)/Ts.CUT_SECONDS,0,1);n.position.set(t.x+h*430+Math.cos(t.heading)*(14-10*u),t.y-15+3*u,t.z+f*430+Math.sin(t.heading)*(14-10*u)),n.up.set(0,1,0),n.lookAt(t.x*.75+c.x*.25,t.y+5+(c.y-t.y)*.08,t.z*.75+c.z*.25);const d=n.aspect<1?15-2*u:7.5-u;n.fov=d,n.near=5,n.updateProjectionMatrix(),this.inCut=!0;return}if(this.inCut&&(this.inCut=!1,this.chase.reset()),this.chase.orbit=this.mode==="menu"||this.mode==="calibrate"?.16*Math.sin(this.time*.11)+.1:0,this.mode==="cruise"){this.cruiseSide+=((this.passing.visible?0:1)-this.cruiseSide)*(1-Math.exp(-e*1.3));const c=this.cruiseSide,h=t.heading+(Math.PI+.04)*(1-c)+(.42+.18*Math.sin(this.time*.05))*c,f=n.aspect<1?150+30*c:190;n.position.set(t.x+Math.sin(h)*f,t.y+16+5*Math.sin(this.time*.07),t.z-Math.cos(h)*f),n.up.set(0,1,0),n.lookAt(t.x+Math.sin(t.heading)*90*(1-c),t.y+(n.aspect<1?14:8)+22*(1-c),t.z-Math.cos(t.heading)*90*(1-c)),(n.fov!==58||n.near!==2)&&(n.fov=58,n.near=2,n.updateProjectionMatrix()),this.chase.reset();return}const o=this.mode==="results"&&s.touchdownTime>=0||(this.mode==="flight"||this.mode==="results")&&s.failTime>=0&&t.t>s.failTime+.9;if(o&&this.cineBlend===0&&(this.replayCam.view=s.failTime>=0?"Tracking":"Runway side",this.replayCam.spotZ=t.z-240,this.replayCam.reset()),this.cineBlend=gt(this.cineBlend+(o?e/1.4:-e*4),0,1),this.cineBlend<=0){this.chase.update(n,t,e,this.time,r,Ke);return}this.replayCam.view==="Runway side"&&t.z<this.replayCam.spotZ-420&&(this.replayCam.spotZ=t.z-260),this.chase.update(this.camA,t,e,this.time,r,Ke),this.replayCam.update(this.camB,t,e,this.time);const l=xe(0,1,this.cineBlend);n.position.lerpVectors(this.camA.position,this.camB.position,l),n.quaternion.slerpQuaternions(this.camA.quaternion,this.camB.quaternion,l),n.fov=this.camA.fov+(this.camB.fov-this.camA.fov)*l,n.near=1,n.updateProjectionMatrix()}};S(Ts,"CUT_SECONDS",7);let $l=Ts;const J1=document.getElementById("game"),Q1=document.getElementById("ui"),Ed=new $l(J1,Q1,new URLSearchParams(location.search));window.flare=Ed;Ed.start();document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("contextmenu",i=>i.preventDefault());

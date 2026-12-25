var Sd=Object.defineProperty;var wd=(s,t,e)=>t in s?Sd(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var y=(s,t,e)=>wd(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hl="170",bd=0,wc=1,Td=2,Vl=1,Ed=2,Vn=3,fi=0,He=1,Ee=2,qn=0,Ts=1,Rs=2,bc=3,Tc=4,Ad=5,Li=100,Cd=101,Rd=102,Pd=103,Ld=104,Dd=200,Id=201,Ud=202,Nd=203,ko=204,Go=205,Fd=206,Od=207,Bd=208,zd=209,kd=210,Gd=211,Hd=212,Vd=213,Wd=214,Ho=0,Vo=1,Wo=2,Ps=3,Xo=4,$o=5,qo=6,Yo=7,au=0,Xd=1,$d=2,di=0,ou=1,lu=2,cu=3,Wl=4,qd=5,hu=6,uu=7,du=300,Ls=301,Ds=302,Zo=303,Ko=304,Ba=306,Is=1e3,Ui=1001,jo=1002,ln=1003,Yd=1004,Rr=1005,qe=1006,qa=1007,Rn=1008,Jn=1009,fu=1010,pu=1011,yr=1012,Xl=1013,zi=1014,Pn=1015,wn=1016,$l=1017,ql=1018,Us=1020,mu=35902,gu=1021,vu=1022,Ge=1023,xu=1024,_u=1025,Es=1026,Ns=1027,Yl=1028,Zl=1029,yu=1030,Kl=1031,jl=1033,ya=33776,Ma=33777,Sa=33778,wa=33779,Jo=35840,Qo=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,vl=37820,xl=37821,ba=36492,_l=36494,yl=36495,Mu=36283,Ml=36284,Sl=36285,wl=36286,Zd=3200,Kd=3201,Su=0,wu=1,ci="",ke="srgb",Vs="srgb-linear",za="linear",ue="srgb",ji=7680,Ec=519,jd=512,Jd=513,Qd=514,bu=515,tf=516,ef=517,nf=518,sf=519,bl=35044,Ac="300 es",$n=2e3,Pa=2001;class Ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ya=Math.PI/180,La=180/Math.PI;function Yn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Ie(s,t,e){return Math.max(t,Math.min(e,s))}function rf(s,t){return(s%t+t)%t}function Za(s,t,e){return(1-e)*s+e*t}function An(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,i,r,a,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],v=i[0],g=i[3],p=i[6],S=i[1],M=i[4],x=i[7],P=i[2],E=i[5],A=i[8];return r[0]=a*v+o*S+l*P,r[3]=a*g+o*M+l*E,r[6]=a*p+o*x+l*A,r[1]=c*v+h*S+f*P,r[4]=c*g+h*M+f*E,r[7]=c*p+h*x+f*A,r[2]=d*v+u*S+m*P,r[5]=d*g+u*M+m*E,r[8]=d*p+u*x+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=e*f+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=f*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ka=new Yt;function Tu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Da(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function af(){const s=Da("canvas");return s.style.display="block",s}const Cc={};function cr(s){s in Cc||(Cc[s]=!0,console.warn(s))}function of(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function lf(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cf(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?za:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function As(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Rc=[.64,.33,.3,.6,.15,.06],Pc=[.2126,.7152,.0722],Lc=[.3127,.329],Dc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ic=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Vs]:{primaries:Rc,whitePoint:Lc,transfer:za,toXYZ:Dc,fromXYZ:Ic,luminanceCoefficients:Pc,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Rc,whitePoint:Lc,transfer:ue,toXYZ:Dc,fromXYZ:Ic,luminanceCoefficients:Pc,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});let Ji;class hf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=Da("canvas")),Ji.width=t.width,Ji.height=t.height;const n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Da("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let uf=0;class Eu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ja(i[a].image)):r.push(ja(i[a]))}else r=ja(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ja(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let df=0;class Ve extends Ws{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Ui,i=Ui,r=qe,a=Rn,o=Ge,l=Jn,c=Ve.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Yn(),this.name="",this.source=new Eu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=du;Ve.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,i=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(u+1)/2,P=(p+1)/2,E=(h+d)/4,A=(f+v)/4,D=(m+g)/4;return M>x&&M>P?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=E/n,r=A/n):x>P?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=D/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=A/r,i=D/r),this.set(n,i,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(f-v)/S,this.z=(d-h)/S,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ff extends Ws{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Eu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends ff{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Au extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pf extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ke{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3];const d=r[a+0],u=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(f!==v||l!==d||c!==u||h!==m){let g=1-o;const p=l*d+c*u+h*m+f*v,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const P=Math.sqrt(M),E=Math.atan2(P,p*S);g=Math.sin(g*E)/P,o=Math.sin(o*E)/P}const x=o*S;if(l=l*g+d*x,c=c*g+u*x,h=h*g+m*x,f=f*g+v*x,g===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=P,c*=P,h*=P,f*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),d=l(n/2),u=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ja=new I,Uc=new Ke;class Vi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Lr.subVectors(this.max,js),Qi.subVectors(t.a,js),ts.subVectors(t.b,js),es.subVectors(t.c,js),ni.subVectors(ts,Qi),ii.subVectors(es,ts),xi.subVectors(Qi,es);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-xi.z,xi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,xi.z,0,-xi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-xi.y,xi.x,0];return!Qa(e,Qi,ts,es,Lr)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,Qi,ts,es,Lr))?!1:(Dr.crossVectors(ni,ii),e=[Dr.x,Dr.y,Dr.z],Qa(e,Qi,ts,es,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Bn=[new I,new I,new I,new I,new I,new I,new I,new I],vn=new I,Pr=new Vi,Qi=new I,ts=new I,es=new I,ni=new I,ii=new I,xi=new I,js=new I,Lr=new I,Dr=new I,_i=new I;function Qa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){_i.fromArray(s,r);const o=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const mf=new Vi,Js=new I,to=new I;class Wi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);const e=Js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(to.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(to)),this.expandByPoint(Js.copy(t.center).sub(to))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new I,eo=new I,Ir=new I,si=new I,no=new I,Ur=new I,io=new I;class Jl{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){eo.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),si.copy(this.origin).sub(eo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ir),o=si.dot(this.direction),l=-si.dot(Ir),c=si.lengthSq(),h=Math.abs(1-a*a);let f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){const v=1/h;f*=v,d*=v,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(eo).addScaledVector(Ir,d),u}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),i=zn.dot(zn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,i,r){no.subVectors(e,t),Ur.subVectors(n,t),io.crossVectors(no,Ur);let a=this.direction.dot(io),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,t);const l=o*this.direction.dot(Ur.crossVectors(si,Ur));if(l<0)return null;const c=o*this.direction.dot(no.cross(si));if(c<0||l+c>a)return null;const h=-o*si.dot(io);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,n,i,r,a,o,l,c,h,f,d,u,m,v,g){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,d,u,m,v,g)}set(t,e,n,i,r,a,o,l,c,h,f,d,u,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=a*h,u=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,u=l*f,m=c*h,v=c*f;e[0]=d+v*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,u=l*f,m=c*h,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,u=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,u=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-v*f}else if(t.order==="XZY"){const d=a*l,u=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gf,t,vf)}lookAt(t,e,n){const i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ri.crossVectors(n,nn),ri.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ri.crossVectors(n,nn)),ri.normalize(),Nr.crossVectors(nn,ri),i[0]=ri.x,i[4]=Nr.x,i[8]=nn.x,i[1]=ri.y,i[5]=Nr.y,i[9]=nn.y,i[2]=ri.z,i[6]=Nr.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],v=n[6],g=n[10],p=n[14],S=n[3],M=n[7],x=n[11],P=n[15],E=i[0],A=i[4],D=i[8],b=i[12],_=i[1],C=i[5],U=i[9],N=i[13],G=i[2],X=i[6],F=i[10],K=i[14],z=i[3],st=i[7],dt=i[11],vt=i[15];return r[0]=a*E+o*_+l*G+c*z,r[4]=a*A+o*C+l*X+c*st,r[8]=a*D+o*U+l*F+c*dt,r[12]=a*b+o*N+l*K+c*vt,r[1]=h*E+f*_+d*G+u*z,r[5]=h*A+f*C+d*X+u*st,r[9]=h*D+f*U+d*F+u*dt,r[13]=h*b+f*N+d*K+u*vt,r[2]=m*E+v*_+g*G+p*z,r[6]=m*A+v*C+g*X+p*st,r[10]=m*D+v*U+g*F+p*dt,r[14]=m*b+v*N+g*K+p*vt,r[3]=S*E+M*_+x*G+P*z,r[7]=S*A+M*C+x*X+P*st,r[11]=S*D+M*U+x*F+P*dt,r[15]=S*b+M*N+x*K+P*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*f-i*c*f-r*o*d+n*c*d+i*o*u-n*l*u)+v*(+e*l*u-e*c*d+r*a*d-i*a*u+i*c*h-r*l*h)+g*(+e*c*f-e*o*u-r*a*f+n*a*u+r*o*h-n*c*h)+p*(-i*o*h-e*l*f+e*o*d+i*a*f-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],v=t[13],g=t[14],p=t[15],S=f*g*c-v*d*c+v*l*u-o*g*u-f*l*p+o*d*p,M=m*d*c-h*g*c-m*l*u+a*g*u+h*l*p-a*d*p,x=h*v*c-m*f*c+m*o*u-a*v*u-h*o*p+a*f*p,P=m*f*l-h*v*l-m*o*d+a*v*d+h*o*g-a*f*g,E=e*S+n*M+i*x+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=S*A,t[1]=(v*d*r-f*g*r-v*i*u+n*g*u+f*i*p-n*d*p)*A,t[2]=(o*g*r-v*l*r+v*i*c-n*g*c-o*i*p+n*l*p)*A,t[3]=(f*l*r-o*d*r-f*i*c+n*d*c+o*i*u-n*l*u)*A,t[4]=M*A,t[5]=(h*g*r-m*d*r+m*i*u-e*g*u-h*i*p+e*d*p)*A,t[6]=(m*l*r-a*g*r-m*i*c+e*g*c+a*i*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*u+e*l*u)*A,t[8]=x*A,t[9]=(m*f*r-h*v*r-m*n*u+e*v*u+h*n*p-e*f*p)*A,t[10]=(a*v*r-m*o*r+m*n*c-e*v*c-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*u-e*o*u)*A,t[12]=P*A,t[13]=(h*v*i-m*f*i+m*n*d-e*v*d-h*n*g+e*f*g)*A,t[14]=(m*o*i-a*v*i-m*n*l+e*v*l+a*n*g-e*o*g)*A,t[15]=(a*f*i-h*o*i+h*n*l-e*f*l-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,v=a*h,g=a*f,p=o*f,S=l*c,M=l*h,x=l*f,P=n.x,E=n.y,A=n.z;return i[0]=(1-(v+p))*P,i[1]=(u+x)*P,i[2]=(m-M)*P,i[3]=0,i[4]=(u-x)*E,i[5]=(1-(d+p))*E,i[6]=(g+S)*E,i[7]=0,i[8]=(m+M)*A,i[9]=(g-S)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ns.set(i[0],i[1],i[2]).length();const a=ns.set(i[4],i[5],i[6]).length(),o=ns.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],xn.copy(this);const c=1/r,h=1/a,f=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,e.setFromRotationMatrix(xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=$n){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let u,m;if(o===$n)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Pa)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=$n){const l=this.elements,c=1/(e-t),h=1/(n-i),f=1/(a-r),d=(e+t)*c,u=(n+i)*h;let m,v;if(o===$n)m=(a+r)*f,v=-2*f;else if(o===Pa)m=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ns=new I,xn=new Qt,gf=new I(0,0,0),vf=new I(1,1,1),ri=new I,Nr=new I,nn=new I,Nc=new Qt,Fc=new Ke;class je{constructor(t=0,e=0,n=0,i=je.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}je.DEFAULT_ORDER="XYZ";class Cu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xf=0;const Oc=new I,is=new Ke,kn=new Qt,Fr=new I,Qs=new I,_f=new I,yf=new Ke,Bc=new I(1,0,0),zc=new I(0,1,0),kc=new I(0,0,1),Gc={type:"added"},Mf={type:"removed"},ss={type:"childadded",child:null},so={type:"childremoved",child:null};class be extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new I,e=new je,n=new Ke,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Yt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Bc,t)}rotateY(t){return this.rotateOnAxis(zc,t)}rotateZ(t){return this.rotateOnAxis(kc,t)}translateOnAxis(t,e){return Oc.copy(t).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bc,t)}translateY(t){return this.translateOnAxis(zc,t)}translateZ(t){return this.translateOnAxis(kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fr.copy(t):Fr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Qs,Fr,this.up):kn.lookAt(Fr,Qs,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(kn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gc),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mf),so.child=t,this.dispatchEvent(so),so.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gc),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}be.DEFAULT_UP=new I(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new I,Gn=new I,ro=new I,Hn=new I,rs=new I,as=new I,Hc=new I,ao=new I,oo=new I,lo=new I,co=new we,ho=new we,uo=new we;class fn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_n.subVectors(t,e),i.cross(_n);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){_n.subVectors(i,e),Gn.subVectors(n,e),ro.subVectors(t,e);const a=_n.dot(_n),o=_n.dot(Gn),l=_n.dot(ro),c=Gn.dot(Gn),h=Gn.dot(ro),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return co.setScalar(0),ho.setScalar(0),uo.setScalar(0),co.fromBufferAttribute(t,e),ho.fromBufferAttribute(t,n),uo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(co,r.x),a.addScaledVector(ho,r.y),a.addScaledVector(uo,r.z),a}static isFrontFacing(t,e,n,i){return _n.subVectors(n,e),Gn.subVectors(t,e),_n.cross(Gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),_n.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return fn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;rs.subVectors(i,n),as.subVectors(r,n),ao.subVectors(t,n);const l=rs.dot(ao),c=as.dot(ao);if(l<=0&&c<=0)return e.copy(n);oo.subVectors(t,i);const h=rs.dot(oo),f=as.dot(oo);if(h>=0&&f<=h)return e.copy(i);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(rs,a);lo.subVectors(t,r);const u=rs.dot(lo),m=as.dot(lo);if(m>=0&&u<=m)return e.copy(r);const v=u*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(as,o);const g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Hc.subVectors(r,i),o=(f-h)/(f-h+(u-m)),e.copy(i).addScaledVector(Hc,o);const p=1/(g+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Or={h:0,s:0,l:0};function fo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=rf(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fo(a,r,t+1/3),this.g=fo(a,r,t),this.b=fo(a,r,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const n=Ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return se.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ie(Oe.r*255,0,255))*65536+Math.round(Ie(Oe.g*255,0,255))*256+Math.round(Ie(Oe.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,i=Oe.g,r=Oe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=ke){se.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,i=Oe.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Or);const n=Za(ai.h,Or.h,e),i=Za(ai.s,Or.s,e),r=Za(ai.l,Or.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Nt;Nt.NAMES=Ru;let Sf=0;class mi extends Ws{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Yn(),this.name="",this.blending=Ts,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Go,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class pi extends mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new I,Br=new ot;class de{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bl,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bl&&(t.usage=this.usage),t}}class Pu extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Lu extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wf=0;const un=new Qt,po=new be,os=new I,sn=new Vi,tr=new Vi,Le=new I;class fe extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tu(t)?Lu:Pu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(sn.min,tr.min),sn.expandByPoint(Le),Le.addVectors(sn.max,tr.max),sn.expandByPoint(Le)):(sn.expandByPoint(tr.min),sn.expandByPoint(tr.max))}sn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(t,c),Le.add(os)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new I,l[D]=new I;const c=new I,h=new I,f=new I,d=new ot,u=new ot,m=new ot,v=new I,g=new I;function p(D,b,_){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,_),d.fromBufferAttribute(r,D),u.fromBufferAttribute(r,b),m.fromBufferAttribute(r,_),h.sub(c),f.sub(c),u.sub(d),m.sub(d);const C=1/(u.x*m.y-m.x*u.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(C),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(C),o[D].add(v),o[b].add(v),o[_].add(v),l[D].add(g),l[b].add(g),l[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,b=S.length;D<b;++D){const _=S[D],C=_.start,U=_.count;for(let N=C,G=C+U;N<G;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new I,x=new I,P=new I,E=new I;function A(D){P.fromBufferAttribute(i,D),E.copy(P);const b=o[D];M.copy(b),M.sub(P.multiplyScalar(P.dot(b))).normalize(),x.crossVectors(E,b);const C=x.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,C)}for(let D=0,b=S.length;D<b;++D){const _=S[D],C=_.start,U=_.count;for(let N=C,G=C+U;N<G;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,f=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){const m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let u=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new de(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vc=new Qt,yi=new Jl,zr=new Wi,Wc=new I,kr=new I,Gr=new I,Hr=new I,mo=new I,Vr=new I,Xc=new I,Wr=new I;class jt extends be{constructor(t=new fe,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(mo.fromBufferAttribute(f,t),a?Vr.addScaledVector(mo,h):Vr.addScaledVector(mo.sub(e),h))}e.add(Vr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(zr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(zr,Wc)===null||yi.origin.distanceToSquared(Wc)>(t.far-t.near)**2))&&(Vc.copy(r).invert(),yi.copy(t.ray).applyMatrix4(Vc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),M=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=S,P=M;x<P;x+=3){const E=o.getX(x),A=o.getX(x+1),D=o.getX(x+2);i=Xr(this,p,t,n,c,h,f,E,A,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const S=o.getX(g),M=o.getX(g+1),x=o.getX(g+2);i=Xr(this,a,t,n,c,h,f,S,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),M=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=S,P=M;x<P;x+=3){const E=x,A=x+1,D=x+2;i=Xr(this,p,t,n,c,h,f,E,A,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const S=g,M=g+1,x=g+2;i=Xr(this,a,t,n,c,h,f,S,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function bf(s,t,e,n,i,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===fi,o),l===null)return null;Wr.copy(o),Wr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Wr);return c<e.near||c>e.far?null:{distance:c,point:Wr.clone(),object:s}}function Xr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,kr),s.getVertexPosition(l,Gr),s.getVertexPosition(c,Hr);const h=bf(s,t,e,n,kr,Gr,Hr,Xc);if(h){const f=new I;fn.getBarycoord(Xc,kr,Gr,Hr,f),i&&(h.uv=fn.getInterpolatedAttribute(i,o,l,c,f,new ot)),r&&(h.uv1=fn.getInterpolatedAttribute(r,o,l,c,f,new ot)),a&&(h.normal=fn.getInterpolatedAttribute(a,o,l,c,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};fn.getNormal(kr,Gr,Hr,d.normal),h.face=d,h.barycoord=f}return h}class Xi extends fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function m(v,g,p,S,M,x,P,E,A,D,b){const _=x/A,C=P/D,U=x/2,N=P/2,G=E/2,X=A+1,F=D+1;let K=0,z=0;const st=new I;for(let dt=0;dt<F;dt++){const vt=dt*C-N;for(let H=0;H<X;H++){const mt=H*_-U;st[v]=mt*S,st[g]=vt*M,st[p]=G,c.push(st.x,st.y,st.z),st[v]=0,st[g]=0,st[p]=E>0?1:-1,h.push(st.x,st.y,st.z),f.push(H/A),f.push(1-dt/D),K+=1}}for(let dt=0;dt<D;dt++)for(let vt=0;vt<A;vt++){const H=d+vt+X*dt,mt=d+vt+X*(dt+1),V=d+(vt+1)+X*(dt+1),$=d+(vt+1)+X*dt;l.push(H,mt,$),l.push(mt,V,$),z+=6}o.addGroup(u,z,b),u+=z,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Xe(s){const t={};for(let e=0;e<s.length;e++){const n=Fs(s[e]);for(const i in n)t[i]=n[i]}return t}function Tf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Du(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Mr={clone:Fs,merge:Xe};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Tf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Iu extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new I,$c=new ot,qc=new ot;class $e extends Iu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=La*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return La*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,$c,qc),e.subVectors(qc,$c)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ya*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ls=-90,cs=1;class Uu extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $e(ls,cs,t,e);i.layers=this.layers,this.add(i);const r=new $e(ls,cs,t,e);r.layers=this.layers,this.add(r);const a=new $e(ls,cs,t,e);a.layers=this.layers,this.add(a);const o=new $e(ls,cs,t,e);o.layers=this.layers,this.add(o);const l=new $e(ls,cs,t,e);l.layers=this.layers,this.add(l);const c=new $e(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Nu extends Ve{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fu extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Nu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xi(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:qn});r.uniforms.tEquirect.value=e;const a=new jt(i,r),o=e.minFilter;return e.minFilter===Rn&&(e.minFilter=qe),new Uu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const go=new I,Cf=new I,Rf=new Yt;class Ri{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=go.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(go),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rf.getNormalMatrix(t),i=this.coplanarPoint(go).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Wi,$r=new I;class Ql{constructor(t=new Ri,e=new Ri,n=new Ri,i=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],f=i[6],d=i[7],u=i[8],m=i[9],v=i[10],g=i[11],p=i[12],S=i[13],M=i[14],x=i[15];if(n[0].setComponents(l-r,d-c,g-u,x-p).normalize(),n[1].setComponents(l+r,d+c,g+u,x+p).normalize(),n[2].setComponents(l+a,d+h,g+m,x+S).normalize(),n[3].setComponents(l-a,d-h,g-m,x-S).normalize(),n[4].setComponents(l-o,d-f,g-v,x-M).normalize(),e===$n)n[5].setComponents(l+o,d+f,g+v,x+M).normalize();else if(e===Pa)n[5].setComponents(o,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if($r.x=i.normal.x>0?t.max.x:t.min.x,$r.y=i.normal.y>0?t.max.y:t.min.y,$r.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ou(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Pf(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){const m=f[d],v=f[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){const v=f[u];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class on extends fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const S=p*d-a;for(let M=0;M<c;M++){const x=M*f-r;m.push(x,-S,0),v.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const M=S+c*p,x=S+c*(p+1),P=S+1+c*(p+1),E=S+1+c*p;u.push(M,x,E),u.push(x,P,E)}this.setIndex(u),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.widthSegments,t.heightSegments)}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,Bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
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
#endif`,kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,_p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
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
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Rp=`struct PhysicalMaterial {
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
}`,Pp=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,Bm=`#define DISTANCE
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
}`,zm=`#define DISTANCE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,e0=`#define STANDARD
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
}`,n0=`#define TOON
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
}`,i0=`#define TOON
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
}`,s0=`uniform float size;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 color;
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
}`,l0=`uniform float rotation;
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
}`,c0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:If,alphamap_pars_fragment:Uf,alphatest_fragment:Nf,alphatest_pars_fragment:Ff,aomap_fragment:Of,aomap_pars_fragment:Bf,batching_pars_vertex:zf,batching_vertex:kf,begin_vertex:Gf,beginnormal_vertex:Hf,bsdfs:Vf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:Zf,color_fragment:Kf,color_pars_fragment:jf,color_pars_vertex:Jf,color_vertex:Qf,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:wp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:vp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:_p,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Mp,lights_pars_begin:Sp,lights_toon_fragment:bp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ep,lights_phong_pars_fragment:Ap,lights_physical_fragment:Cp,lights_physical_pars_fragment:Rp,lights_fragment_begin:Pp,lights_fragment_maps:Lp,lights_fragment_end:Dp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:Bp,map_particle_fragment:zp,map_particle_pars_fragment:kp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Vp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:$p,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:Zp,normal_pars_fragment:Kp,normal_pars_vertex:jp,normal_vertex:Jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:am,project_vertex:om,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:vm,skinning_vertex:xm,skinnormal_vertex:_m,specularmap_fragment:ym,specularmap_pars_fragment:Mm,tonemapping_fragment:Sm,tonemapping_pars_fragment:wm,transmission_fragment:bm,transmission_pars_fragment:Tm,uv_pars_fragment:Em,uv_pars_vertex:Am,uv_vertex:Cm,worldpos_vertex:Rm,background_vert:Pm,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Im,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:Om,distanceRGBA_vert:Bm,distanceRGBA_frag:zm,equirect_vert:km,equirect_frag:Gm,linedashed_vert:Hm,linedashed_frag:Vm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:$m,meshlambert_frag:qm,meshmatcap_vert:Ym,meshmatcap_frag:Zm,meshnormal_vert:Km,meshnormal_frag:jm,meshphong_vert:Jm,meshphong_frag:Qm,meshphysical_vert:t0,meshphysical_frag:e0,meshtoon_vert:n0,meshtoon_frag:i0,points_vert:s0,points_frag:r0,shadow_vert:a0,shadow_frag:o0,sprite_vert:l0,sprite_frag:c0},wt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Tn={basic:{uniforms:Xe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Xe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Xe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Xe([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Xe([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Xe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Xe([wt.points,wt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Xe([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Xe([wt.common,wt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Xe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Xe([wt.sprite,wt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Xe([wt.common,wt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Xe([wt.lights,wt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Tn.physical={uniforms:Xe([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const qr={r:0,b:0,g:0},Si=new je,h0=new Qt;function u0(s,t,e,n,i,r,a){const o=new Nt(0);let l=r===!0?0:1,c,h,f=null,d=0,u=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function v(S){let M=!1;const x=m(S);x===null?p(o,l):x&&x.isColor&&(p(x,1),M=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,M){const x=m(M);x&&(x.isCubeTexture||x.mapping===Ba)?(h===void 0&&(h=new jt(new Xi(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Fs(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Si.copy(M.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Si)),h.material.toneMapped=se.getTransfer(x.colorSpace)!==ue,(f!==x||d!==x.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,f=x,d=x.version,u=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new jt(new on(2,2),new Ae({name:"BackgroundMaterial",uniforms:Fs(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=se.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,f=x,d=x.version,u=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,M){S.getRGB(qr,Du(s)),n.buffers.color.setClear(qr.r,qr.g,qr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:v,addToRenderList:g}}function d0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(_,C,U,N,G){let X=!1;const F=f(N,U,C);r!==F&&(r=F,c(r.object)),X=u(_,N,U,G),X&&m(_,N,U,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(_,C,U,N),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function f(_,C,U){const N=U.wireframe===!0;let G=n[_.id];G===void 0&&(G={},n[_.id]=G);let X=G[C.id];X===void 0&&(X={},G[C.id]=X);let F=X[N];return F===void 0&&(F=d(l()),X[N]=F),F}function d(_){const C=[],U=[],N=[];for(let G=0;G<e;G++)C[G]=0,U[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:_,attributes:{},index:null}}function u(_,C,U,N){const G=r.attributes,X=C.attributes;let F=0;const K=U.getAttributes();for(const z in K)if(K[z].location>=0){const dt=G[z];let vt=X[z];if(vt===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(vt=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(vt=_.instanceColor)),dt===void 0||dt.attribute!==vt||vt&&dt.data!==vt.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function m(_,C,U,N){const G={},X=C.attributes;let F=0;const K=U.getAttributes();for(const z in K)if(K[z].location>=0){let dt=X[z];dt===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(dt=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(dt=_.instanceColor));const vt={};vt.attribute=dt,dt&&dt.data&&(vt.data=dt.data),G[z]=vt,F++}r.attributes=G,r.attributesNum=F,r.index=N}function v(){const _=r.newAttributes;for(let C=0,U=_.length;C<U;C++)_[C]=0}function g(_){p(_,0)}function p(_,C){const U=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;U[_]=1,N[_]===0&&(s.enableVertexAttribArray(_),N[_]=1),G[_]!==C&&(s.vertexAttribDivisor(_,C),G[_]=C)}function S(){const _=r.newAttributes,C=r.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==_[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function M(_,C,U,N,G,X,F){F===!0?s.vertexAttribIPointer(_,C,U,G,X):s.vertexAttribPointer(_,C,U,N,G,X)}function x(_,C,U,N){v();const G=N.attributes,X=U.getAttributes(),F=C.defaultAttributeValues;for(const K in X){const z=X[K];if(z.location>=0){let st=G[K];if(st===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),st!==void 0){const dt=st.normalized,vt=st.itemSize,H=t.get(st);if(H===void 0)continue;const mt=H.buffer,V=H.type,$=H.bytesPerElement,ct=V===s.INT||V===s.UNSIGNED_INT||st.gpuType===Xl;if(st.isInterleavedBufferAttribute){const Z=st.data,ht=Z.stride,xt=st.offset;if(Z.isInstancedInterleavedBuffer){for(let _t=0;_t<z.locationSize;_t++)p(z.location+_t,Z.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _t=0;_t<z.locationSize;_t++)g(z.location+_t);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let _t=0;_t<z.locationSize;_t++)M(z.location+_t,vt/z.locationSize,V,dt,ht*$,(xt+vt/z.locationSize*_t)*$,ct)}else{if(st.isInstancedBufferAttribute){for(let Z=0;Z<z.locationSize;Z++)p(z.location+Z,st.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Z=0;Z<z.locationSize;Z++)g(z.location+Z);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let Z=0;Z<z.locationSize;Z++)M(z.location+Z,vt/z.locationSize,V,dt,vt*$,vt/z.locationSize*Z*$,ct)}}else if(F!==void 0){const dt=F[K];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(z.location,dt);break;case 3:s.vertexAttrib3fv(z.location,dt);break;case 4:s.vertexAttrib4fv(z.location,dt);break;default:s.vertexAttrib1fv(z.location,dt)}}}}S()}function P(){D();for(const _ in n){const C=n[_];for(const U in C){const N=C[U];for(const G in N)h(N[G].object),delete N[G];delete C[U]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const U in C){const N=C[U];for(const G in N)h(N[G].object),delete N[G];delete C[U]}delete n[_.id]}function A(_){for(const C in n){const U=n[C];if(U[_.id]===void 0)continue;const N=U[_.id];for(const G in N)h(N[G].object),delete N[G];delete U[_.id]}}function D(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function f0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(s.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*d[v];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function p0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==Ge&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const D=A===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Jn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Pn&&!D)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:P,maxSamples:E}}function m0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Ri,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=s.get(f);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const S=r?0:n,M=S*4;let x=p.clippingState||null;l.value=x,x=h(m,d,M,u);for(let P=0;P!==M;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=u+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,x=u;M!==v;++M,x+=4)a.copy(f[M]).applyMatrix4(S,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function g0(s){let t=new WeakMap;function e(a,o){return o===Zo?a.mapping=Ls:o===Ko&&(a.mapping=Ds),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Zo||o===Ko)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Fu(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class tc extends Iu{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ys=4,Yc=[.125,.215,.35,.446,.526,.582],Di=20,vo=new tc,Zc=new Nt;let xo=null,_o=0,yo=0,Mo=!1;const Pi=(1+Math.sqrt(5))/2,hs=1/Pi,Kc=[new I(-Pi,hs,0),new I(Pi,hs,0),new I(-hs,0,Pi),new I(hs,0,Pi),new I(0,Pi,-hs),new I(0,Pi,hs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Tl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){xo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xo,_o,yo),this._renderer.xr.enabled=Mo,t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:wn,format:Ge,colorSpace:Vs,depthBuffer:!1},i=jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v0(r)),this._blurMaterial=x0(r,t,e)}return i}_compileMaterial(t){const e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,vo)}_sceneToCubeUV(t,e,n,i){const o=new $e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Zc),h.toneMapping=di,h.autoClear=!1;const u=new pi({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),m=new jt(new Xi,u);let v=!1;const g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,v=!0):(u.color.copy(Zc),v=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;Yr(i,S*M,p>2?M:0,M,M),h.setRenderTarget(i),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ls||t.mapping===Ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,vo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kc[(i-r-1)%Kc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new jt(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Di-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Di;g>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Di}`);const p=[];let S=0;for(let A=0;A<Di;++A){const D=A/v,b=Math.exp(-D*D/2);p.push(b),A===0?S+=b:A<g&&(S+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;const x=this._sizeLods[i],P=3*x*(i>M-ys?i-M+ys:0),E=4*(this._cubeSize-x);Yr(e,P,E,3*x,2*x),l.setRenderTarget(e),l.render(f,vo)}}function v0(s){const t=[],e=[],n=[];let i=s;const r=s-ys+1+Yc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-ys?l=Yc[a-s+ys-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,v=3,g=2,p=1,S=new Float32Array(v*m*u),M=new Float32Array(g*m*u),x=new Float32Array(p*m*u);for(let E=0;E<u;E++){const A=E%3*2/3-1,D=E>2?0:-1,b=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];S.set(b,v*m*E),M.set(d,g*m*E);const _=[E,E,E,E,E,E];x.set(_,p*m*E)}const P=new fe;P.setAttribute("position",new de(S,v)),P.setAttribute("uv",new de(M,g)),P.setAttribute("faceIndex",new de(x,p)),t.push(P),i>ys&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jc(s,t,e){const n=new pn(s,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function x0(s,t,e){const n=new Float32Array(Di),i=new I(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ec(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Jc(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Qc(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function ec(){return`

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
	`}function _0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Zo||l===Ko,h=l===Ls||l===Ds;if(c||h){let f=t.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Tl(s)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const u=o.image;return c&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new Tl(s)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function y0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function M0(s,t,e,n){const i={},r=new WeakMap;function a(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const v=d.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}d.removeEventListener("dispose",a),delete i[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const m in d)t.update(d[m],s.ARRAY_BUFFER);const u=f.morphAttributes;for(const m in u){const v=u[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],s.ARRAY_BUFFER)}}function c(f){const d=[],u=f.index,m=f.attributes.position;let v=0;if(u!==null){const S=u.array;v=u.version;for(let M=0,x=S.length;M<x;M+=3){const P=S[M+0],E=S[M+1],A=S[M+2];d.push(P,E,E,A,A,P)}}else if(m!==void 0){const S=m.array;v=m.version;for(let M=0,x=S.length/3-1;M<x;M+=3){const P=M+0,E=M+1,A=M+2;d.push(P,E,E,A,A,P)}}else return;const g=new(Tu(d)?Lu:Pu)(d,1);g.version=v;const p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function S0(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(s.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function f(d,u,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,u[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,v,0,m);let p=0;for(let S=0;S<m;S++)p+=u[S]*v[S];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function w0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function b0(s,t,e){const n=new WeakMap,i=new we;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let _=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var u=_;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let P=o.attributes.position.count*x,E=1;P>t.maxTextureSize&&(E=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*E*4*f),D=new Au(A,P,E,f);D.type=Pn,D.needsUpdate=!0;const b=x*4;for(let C=0;C<f;C++){const U=p[C],N=S[C],G=M[C],X=P*E*4*C;for(let F=0;F<U.count;F++){const K=F*b;m===!0&&(i.fromBufferAttribute(U,F),A[X+K+0]=i.x,A[X+K+1]=i.y,A[X+K+2]=i.z,A[X+K+3]=0),v===!0&&(i.fromBufferAttribute(N,F),A[X+K+4]=i.x,A[X+K+5]=i.y,A[X+K+6]=i.z,A[X+K+7]=0),g===!0&&(i.fromBufferAttribute(G,F),A[X+K+8]=i.x,A[X+K+9]=i.y,A[X+K+10]=i.z,A[X+K+11]=G.itemSize===4?i.w:1)}}d={count:f,texture:D,size:new ot(P,E)},n.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function T0(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Bu extends Ve{constructor(t,e,n,i,r,a,o,l,c,h=Es){if(h!==Es&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Es&&(n=zi),n===void 0&&h===Ns&&(n=Us),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const zu=new Ve,th=new Bu(1,1),ku=new Au,Gu=new pf,Hu=new Nu,eh=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Xs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=eh[i];if(r===void 0&&(r=new Float32Array(i),eh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ka(s,t){let e=nh[t];e===void 0&&(e=new Int32Array(t),nh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function E0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function A0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function P0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;rh.set(n),s.uniformMatrix2fv(this.addr,!1,rh),Re(e,n)}}function L0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;sh.set(n),s.uniformMatrix3fv(this.addr,!1,sh),Re(e,n)}}function D0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;ih.set(n),s.uniformMatrix4fv(this.addr,!1,ih),Re(e,n)}}function I0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function U0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function O0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function k0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function G0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(th.compareFunction=bu,r=th):r=zu,e.setTexture2D(t||r,i)}function H0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gu,i)}function V0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Hu,i)}function W0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ku,i)}function X0(s){switch(s){case 5126:return E0;case 35664:return A0;case 35665:return C0;case 35666:return R0;case 35674:return P0;case 35675:return L0;case 35676:return D0;case 5124:case 35670:return I0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return W0}}function $0(s,t){s.uniform1fv(this.addr,t)}function q0(s,t){const e=Xs(t,this.size,2);s.uniform2fv(this.addr,e)}function Y0(s,t){const e=Xs(t,this.size,3);s.uniform3fv(this.addr,e)}function Z0(s,t){const e=Xs(t,this.size,4);s.uniform4fv(this.addr,e)}function K0(s,t){const e=Xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function j0(s,t){const e=Xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function J0(s,t){const e=Xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Q0(s,t){s.uniform1iv(this.addr,t)}function tg(s,t){s.uniform2iv(this.addr,t)}function eg(s,t){s.uniform3iv(this.addr,t)}function ng(s,t){s.uniform4iv(this.addr,t)}function ig(s,t){s.uniform1uiv(this.addr,t)}function sg(s,t){s.uniform2uiv(this.addr,t)}function rg(s,t){s.uniform3uiv(this.addr,t)}function ag(s,t){s.uniform4uiv(this.addr,t)}function og(s,t,e){const n=this.cache,i=t.length,r=ka(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||zu,r[a])}function lg(s,t,e){const n=this.cache,i=t.length,r=ka(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Gu,r[a])}function cg(s,t,e){const n=this.cache,i=t.length,r=ka(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Hu,r[a])}function hg(s,t,e){const n=this.cache,i=t.length,r=ka(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ku,r[a])}function ug(s){switch(s){case 5126:return $0;case 35664:return q0;case 35665:return Y0;case 35666:return Z0;case 35674:return K0;case 35675:return j0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}class dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=X0(e.type)}}class fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ug(e.type)}}class pg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const So=/(\w+)(\])?(\[|\.)?/g;function ah(s,t){s.seq.push(t),s.map[t.id]=t}function mg(s,t,e){const n=s.name,i=n.length;for(So.lastIndex=0;;){const r=So.exec(n),a=So.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ah(e,c===void 0?new dg(o,s,t):new fg(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new pg(o),ah(e,f)),e=f}}}class Ta{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);mg(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function oh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const gg=37297;let vg=0;function xg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const lh=new Yt;function _g(s){se._getMatrix(lh,se.workingColorSpace,s);const t=`mat3( ${lh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(s)){case za:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ch(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+xg(s.getShaderSource(t),a)}else return i}function yg(s,t){const e=_g(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mg(s,t){let e;switch(t){case ou:e="Linear";break;case lu:e="Reinhard";break;case cu:e="Cineon";break;case Wl:e="ACESFilmic";break;case hu:e="AgX";break;case uu:e="Neutral";break;case qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zr=new I;function Sg(){se.getLuminanceCoefficients(Zr);const s=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function bg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function hr(s){return s!==""}function hh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(s){return s.replace(Eg,Cg)}const Ag=new Map;function Cg(s,t){let e=Kt[t];if(e===void 0){const n=Ag.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}const Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(s){return s.replace(Rg,Pg)}function Pg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function fh(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Lg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Vl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ed?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Dg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ls:case Ds:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ig(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ds:t="ENVMAP_MODE_REFRACTION";break}return t}function Ug(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case au:t="ENVMAP_BLENDING_MULTIPLY";break;case Xd:t="ENVMAP_BLENDING_MIX";break;case $d:t="ENVMAP_BLENDING_ADD";break}return t}function Ng(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Fg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Lg(e),c=Dg(e),h=Ig(e),f=Ug(e),d=Ng(e),u=wg(e),m=bg(r),v=i.createProgram();let g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),p.length>0&&(p+=`
`)):(g=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),p=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Kt.tonemapping_pars_fragment:"",e.toneMapping!==di?Mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,yg("linearToOutputTexel",e.outputColorSpace),Sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),a=El(a),a=hh(a,e),a=uh(a,e),o=El(o),o=hh(o,e),o=uh(o,e),a=dh(a),o=dh(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+g+a,x=S+p+o,P=oh(i,i.VERTEX_SHADER,M),E=oh(i,i.FRAGMENT_SHADER,x);i.attachShader(v,P),i.attachShader(v,E),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(C){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(P).trim(),G=i.getShaderInfoLog(E).trim();let X=!0,F=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,P,E);else{const K=ch(i,P,"vertex"),z=ch(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+K+`
`+z)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||G==="")&&(F=!1);F&&(C.diagnostics={runnable:X,programLog:U,vertexShader:{log:N,prefix:g},fragmentShader:{log:G,prefix:p}})}i.deleteShader(P),i.deleteShader(E),D=new Ta(i,v),b=Tg(i,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,gg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}let Og=0;class Bg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new zg(t),e.set(t,n)),n}}class zg{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}}function kg(s,t,e,n,i,r,a){const o=new Cu,l=new Bg,c=new Set,h=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures;let u=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,_,C,U,N){const G=U.fog,X=N.geometry,F=b.isMeshStandardMaterial?U.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),z=K&&K.mapping===Ba?K.image.height:null,st=m[b.type];b.precision!==null&&(u=i.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vt=dt!==void 0?dt.length:0;let H=0;X.morphAttributes.position!==void 0&&(H=1),X.morphAttributes.normal!==void 0&&(H=2),X.morphAttributes.color!==void 0&&(H=3);let mt,V,$,ct;if(st){const oe=Tn[st];mt=oe.vertexShader,V=oe.fragmentShader}else mt=b.vertexShader,V=b.fragmentShader,l.update(b),$=l.getVertexShaderID(b),ct=l.getFragmentShaderID(b);const Z=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),xt=N.isInstancedMesh===!0,_t=N.isBatchedMesh===!0,St=!!b.map,J=!!b.matcap,at=!!K,L=!!b.aoMap,pt=!!b.lightMap,et=!!b.bumpMap,yt=!!b.normalMap,lt=!!b.displacementMap,It=!!b.emissiveMap,Et=!!b.metalnessMap,R=!!b.roughnessMap,w=b.anisotropy>0,W=b.clearcoat>0,Q=b.dispersion>0,rt=b.iridescence>0,tt=b.sheen>0,Dt=b.transmission>0,Mt=w&&!!b.anisotropyMap,Ct=W&&!!b.clearcoatMap,Zt=W&&!!b.clearcoatNormalMap,ut=W&&!!b.clearcoatRoughnessMap,Pt=rt&&!!b.iridescenceMap,Gt=rt&&!!b.iridescenceThicknessMap,Ht=tt&&!!b.sheenColorMap,Rt=tt&&!!b.sheenRoughnessMap,te=!!b.specularMap,Vt=!!b.specularColorMap,re=!!b.specularIntensityMap,O=Dt&&!!b.transmissionMap,bt=Dt&&!!b.thicknessMap,j=!!b.gradientMap,nt=!!b.alphaMap,Tt=b.alphaTest>0,it=!!b.alphaHash,Ft=!!b.extensions;let le=di;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(le=s.toneMapping);const Pe={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:mt,fragmentShader:V,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:ct,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:_t,batchingColor:_t&&N._colorsTexture!==null,instancing:xt,instancingColor:xt&&N.instanceColor!==null,instancingMorph:xt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Vs,alphaToCoverage:!!b.alphaToCoverage,map:St,matcap:J,envMap:at,envMapMode:at&&K.mapping,envMapCubeUVHeight:z,aoMap:L,lightMap:pt,bumpMap:et,normalMap:yt,displacementMap:d&&lt,emissiveMap:It,normalMapObjectSpace:yt&&b.normalMapType===wu,normalMapTangentSpace:yt&&b.normalMapType===Su,metalnessMap:Et,roughnessMap:R,anisotropy:w,anisotropyMap:Mt,clearcoat:W,clearcoatMap:Ct,clearcoatNormalMap:Zt,clearcoatRoughnessMap:ut,dispersion:Q,iridescence:rt,iridescenceMap:Pt,iridescenceThicknessMap:Gt,sheen:tt,sheenColorMap:Ht,sheenRoughnessMap:Rt,specularMap:te,specularColorMap:Vt,specularIntensityMap:re,transmission:Dt,transmissionMap:O,thicknessMap:bt,gradientMap:j,opaque:b.transparent===!1&&b.blending===Ts&&b.alphaToCoverage===!1,alphaMap:nt,alphaTest:Tt,alphaHash:it,combine:b.combine,mapUv:St&&v(b.map.channel),aoMapUv:L&&v(b.aoMap.channel),lightMapUv:pt&&v(b.lightMap.channel),bumpMapUv:et&&v(b.bumpMap.channel),normalMapUv:yt&&v(b.normalMap.channel),displacementMapUv:lt&&v(b.displacementMap.channel),emissiveMapUv:It&&v(b.emissiveMap.channel),metalnessMapUv:Et&&v(b.metalnessMap.channel),roughnessMapUv:R&&v(b.roughnessMap.channel),anisotropyMapUv:Mt&&v(b.anisotropyMap.channel),clearcoatMapUv:Ct&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(b.sheenRoughnessMap.channel),specularMapUv:te&&v(b.specularMap.channel),specularColorMapUv:Vt&&v(b.specularColorMap.channel),specularIntensityMapUv:re&&v(b.specularIntensityMap.channel),transmissionMapUv:O&&v(b.transmissionMap.channel),thicknessMapUv:bt&&v(b.thicknessMap.channel),alphaMapUv:nt&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(yt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(St||nt),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:H,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:St&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:It&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ee,flipSided:b.side===He,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function p(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)_.push(C),_.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(S(_,b),M(_,b),_.push(s.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function S(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const _=m[b.type];let C;if(_){const U=Tn[_];C=Mr.clone(U.uniforms)}else C=b.uniforms;return C}function P(b,_){let C;for(let U=0,N=h.length;U<N;U++){const G=h[U];if(G.cacheKey===_){C=G,++C.usedTimes;break}}return C===void 0&&(C=new Fg(s,_,b,r),h.push(C)),C}function E(b){if(--b.usedTimes===0){const _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:D}}function Gg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Hg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ph(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function mh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f,d,u,m,v,g){let p=s[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},s[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),t++,p}function o(f,d,u,m,v,g){const p=a(f,d,u,m,v,g);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):e.push(p)}function l(f,d,u,m,v,g){const p=a(f,d,u,m,v,g);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||Hg),n.length>1&&n.sort(d||ph),i.length>1&&i.sort(d||ph)}function h(){for(let f=t,d=s.length;f<d;f++){const u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Vg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new mh,s.set(n,[a])):i>=r.length?(a=new mh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Wg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Nt};break;case"SpotLight":e={position:new I,direction:new I,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Xg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let $g=0;function qg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Yg(s){const t=new Wg,e=Xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new Qt,a=new Qt;function o(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,m=0,v=0,g=0,p=0,S=0,M=0,x=0,P=0,E=0,A=0;c.sort(qg);for(let b=0,_=c.length;b<_;b++){const C=c[b],U=C.color,N=C.intensity,G=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*N,f+=U.g*N,d+=U.b*N;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],N);A++}else if(C.isDirectionalLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const K=C.shadow,z=e.get(C);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=X,n.directionalShadowMatrix[u]=C.shadow.matrix,S++}n.directional[u]=F,u++}else if(C.isSpotLight){const F=t.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(U).multiplyScalar(N),F.distance=G,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[v]=F;const K=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,K.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=K.matrix,C.castShadow){const z=e.get(C);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=X,x++}v++}else if(C.isRectAreaLight){const F=t.get(C);F.color.copy(U).multiplyScalar(N),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=F,g++}else if(C.isPointLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){const K=C.shadow,z=e.get(C);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,z.shadowCameraNear=K.camera.near,z.shadowCameraFar=K.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=F,m++}else if(C.isHemisphereLight){const F=t.get(C);F.skyColor.copy(C.color).multiplyScalar(N),F.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=F,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==u||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==S||D.numPointShadows!==M||D.numSpotShadows!==x||D.numSpotMaps!==P||D.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,D.directionalLength=u,D.pointLength=m,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=S,D.numPointShadows=M,D.numSpotShadows=x,D.numSpotMaps=P,D.numLightProbes=A,n.version=$g++)}function l(c,h){let f=0,d=0,u=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const M=c[p];if(M.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(M.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(M.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function gh(s){const t=new Yg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Zg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new gh(s),t.set(i,[o])):r>=a.length?(o=new gh(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Kg extends mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jg extends mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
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
}`;function tv(s,t,e){let n=new Ql;const i=new ot,r=new ot,a=new we,o=new Kg({depthPacking:Kd}),l=new jg,c={},h=e.maxTextureSize,f={[fi]:He,[He]:fi,[Ee]:Ee},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Jg,fragmentShader:Qg}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const m=new fe;m.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new jt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let p=this.type;this.render=function(E,A,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const b=s.getRenderTarget(),_=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(qn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==Vn&&this.type===Vn,G=p===Vn&&this.type!==Vn;for(let X=0,F=E.length;X<F;X++){const K=E[X],z=K.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const st=z.getFrameExtents();if(i.multiply(st),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,z.mapSize.y=r.y)),z.map===null||N===!0||G===!0){const vt=this.type!==Vn?{minFilter:ln,magFilter:ln}:{};z.map!==null&&z.map.dispose(),z.map=new pn(i.x,i.y,vt),z.map.texture.name=K.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const dt=z.getViewportCount();for(let vt=0;vt<dt;vt++){const H=z.getViewport(vt);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),U.viewport(a),z.updateMatrices(K,vt),n=z.getFrustum(),x(A,D,z.camera,K,this.type)}z.isPointLightShadow!==!0&&this.type===Vn&&S(z,D),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,_,C)};function S(E,A){const D=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,D,d,v,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,D,u,v,null)}function M(E,A,D,b){let _=null;const C=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)_=C;else if(_=D.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const U=_.uuid,N=A.uuid;let G=c[U];G===void 0&&(G={},c[U]=G);let X=G[N];X===void 0&&(X=_.clone(),G[N]=X,A.addEventListener("dispose",P)),_=X}if(_.visible=A.visible,_.wireframe=A.wireframe,b===Vn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:f[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,D.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=s.properties.get(_);U.light=D}return _}function x(E,A,D,b,_){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Vn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);const N=t.update(E),G=E.material;if(Array.isArray(G)){const X=N.groups;for(let F=0,K=X.length;F<K;F++){const z=X[F],st=G[z.materialIndex];if(st&&st.visible){const dt=M(E,st,b,_);E.onBeforeShadow(s,E,A,D,N,dt,z),s.renderBufferDirect(D,null,N,dt,E,z),E.onAfterShadow(s,E,A,D,N,dt,z)}}}else if(G.visible){const X=M(E,G,b,_);E.onBeforeShadow(s,E,A,D,N,X,null),s.renderBufferDirect(D,null,N,X,E,null),E.onAfterShadow(s,E,A,D,N,X,null)}}const U=E.children;for(let N=0,G=U.length;N<G;N++)x(U[N],A,D,b,_)}function P(E){E.target.removeEventListener("dispose",P);for(const D in c){const b=c[D],_=E.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const ev={[Ho]:Vo,[Wo]:qo,[Xo]:Yo,[Ps]:$o,[Vo]:Ho,[qo]:Wo,[Yo]:Xo,[$o]:Ps};function nv(s,t){function e(){let O=!1;const bt=new we;let j=null;const nt=new we(0,0,0,0);return{setMask:function(Tt){j!==Tt&&!O&&(s.colorMask(Tt,Tt,Tt,Tt),j=Tt)},setLocked:function(Tt){O=Tt},setClear:function(Tt,it,Ft,le,Pe){Pe===!0&&(Tt*=le,it*=le,Ft*=le),bt.set(Tt,it,Ft,le),nt.equals(bt)===!1&&(s.clearColor(Tt,it,Ft,le),nt.copy(bt))},reset:function(){O=!1,j=null,nt.set(-1,0,0,0)}}}function n(){let O=!1,bt=!1,j=null,nt=null,Tt=null;return{setReversed:function(it){if(bt!==it){const Ft=t.get("EXT_clip_control");bt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const le=Tt;Tt=null,this.setClear(le)}bt=it},getReversed:function(){return bt},setTest:function(it){it?Z(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(it){j!==it&&!O&&(s.depthMask(it),j=it)},setFunc:function(it){if(bt&&(it=ev[it]),nt!==it){switch(it){case Ho:s.depthFunc(s.NEVER);break;case Vo:s.depthFunc(s.ALWAYS);break;case Wo:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case Xo:s.depthFunc(s.EQUAL);break;case $o:s.depthFunc(s.GEQUAL);break;case qo:s.depthFunc(s.GREATER);break;case Yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=it}},setLocked:function(it){O=it},setClear:function(it){Tt!==it&&(bt&&(it=1-it),s.clearDepth(it),Tt=it)},reset:function(){O=!1,j=null,nt=null,Tt=null,bt=!1}}}function i(){let O=!1,bt=null,j=null,nt=null,Tt=null,it=null,Ft=null,le=null,Pe=null;return{setTest:function(oe){O||(oe?Z(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(oe){bt!==oe&&!O&&(s.stencilMask(oe),bt=oe)},setFunc:function(oe,Qe,Ue){(j!==oe||nt!==Qe||Tt!==Ue)&&(s.stencilFunc(oe,Qe,Ue),j=oe,nt=Qe,Tt=Ue)},setOp:function(oe,Qe,Ue){(it!==oe||Ft!==Qe||le!==Ue)&&(s.stencilOp(oe,Qe,Ue),it=oe,Ft=Qe,le=Ue)},setLocked:function(oe){O=oe},setClear:function(oe){Pe!==oe&&(s.clearStencil(oe),Pe=oe)},reset:function(){O=!1,bt=null,j=null,nt=null,Tt=null,it=null,Ft=null,le=null,Pe=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,u=[],m=null,v=!1,g=null,p=null,S=null,M=null,x=null,P=null,E=null,A=new Nt(0,0,0),D=0,b=!1,_=null,C=null,U=null,N=null,G=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,K=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=K>=2);let st=null,dt={};const vt=s.getParameter(s.SCISSOR_BOX),H=s.getParameter(s.VIEWPORT),mt=new we().fromArray(vt),V=new we().fromArray(H);function $(O,bt,j,nt){const Tt=new Uint8Array(4),it=s.createTexture();s.bindTexture(O,it),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ft=0;Ft<j;Ft++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(bt,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(bt+Ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return it}const ct={};ct[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),ct[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ct[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(s.DEPTH_TEST),a.setFunc(Ps),et(!1),yt(wc),Z(s.CULL_FACE),L(qn);function Z(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function ht(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function xt(O,bt){return f[O]!==bt?(s.bindFramebuffer(O,bt),f[O]=bt,O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=bt),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=bt),!0):!1}function _t(O,bt){let j=u,nt=!1;if(O){j=d.get(bt),j===void 0&&(j=[],d.set(bt,j));const Tt=O.textures;if(j.length!==Tt.length||j[0]!==s.COLOR_ATTACHMENT0){for(let it=0,Ft=Tt.length;it<Ft;it++)j[it]=s.COLOR_ATTACHMENT0+it;j.length=Tt.length,nt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,nt=!0);nt&&s.drawBuffers(j)}function St(O){return m!==O?(s.useProgram(O),m=O,!0):!1}const J={[Li]:s.FUNC_ADD,[Cd]:s.FUNC_SUBTRACT,[Rd]:s.FUNC_REVERSE_SUBTRACT};J[Pd]=s.MIN,J[Ld]=s.MAX;const at={[Dd]:s.ZERO,[Id]:s.ONE,[Ud]:s.SRC_COLOR,[ko]:s.SRC_ALPHA,[kd]:s.SRC_ALPHA_SATURATE,[Bd]:s.DST_COLOR,[Fd]:s.DST_ALPHA,[Nd]:s.ONE_MINUS_SRC_COLOR,[Go]:s.ONE_MINUS_SRC_ALPHA,[zd]:s.ONE_MINUS_DST_COLOR,[Od]:s.ONE_MINUS_DST_ALPHA,[Gd]:s.CONSTANT_COLOR,[Hd]:s.ONE_MINUS_CONSTANT_COLOR,[Vd]:s.CONSTANT_ALPHA,[Wd]:s.ONE_MINUS_CONSTANT_ALPHA};function L(O,bt,j,nt,Tt,it,Ft,le,Pe,oe){if(O===qn){v===!0&&(ht(s.BLEND),v=!1);return}if(v===!1&&(Z(s.BLEND),v=!0),O!==Ad){if(O!==g||oe!==b){if((p!==Li||x!==Li)&&(s.blendEquation(s.FUNC_ADD),p=Li,x=Li),oe)switch(O){case Ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFunc(s.ONE,s.ONE);break;case bc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case bc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,M=null,P=null,E=null,A.set(0,0,0),D=0,g=O,b=oe}return}Tt=Tt||bt,it=it||j,Ft=Ft||nt,(bt!==p||Tt!==x)&&(s.blendEquationSeparate(J[bt],J[Tt]),p=bt,x=Tt),(j!==S||nt!==M||it!==P||Ft!==E)&&(s.blendFuncSeparate(at[j],at[nt],at[it],at[Ft]),S=j,M=nt,P=it,E=Ft),(le.equals(A)===!1||Pe!==D)&&(s.blendColor(le.r,le.g,le.b,Pe),A.copy(le),D=Pe),g=O,b=!1}function pt(O,bt){O.side===Ee?ht(s.CULL_FACE):Z(s.CULL_FACE);let j=O.side===He;bt&&(j=!j),et(j),O.blending===Ts&&O.transparent===!1?L(qn):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const nt=O.stencilWrite;o.setTest(nt),nt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),It(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(O){_!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),_=O)}function yt(O){O!==bd?(Z(s.CULL_FACE),O!==C&&(O===wc?s.cullFace(s.BACK):O===Td?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),C=O}function lt(O){O!==U&&(F&&s.lineWidth(O),U=O)}function It(O,bt,j){O?(Z(s.POLYGON_OFFSET_FILL),(N!==bt||G!==j)&&(s.polygonOffset(bt,j),N=bt,G=j)):ht(s.POLYGON_OFFSET_FILL)}function Et(O){O?Z(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function R(O){O===void 0&&(O=s.TEXTURE0+X-1),st!==O&&(s.activeTexture(O),st=O)}function w(O,bt,j){j===void 0&&(st===null?j=s.TEXTURE0+X-1:j=st);let nt=dt[j];nt===void 0&&(nt={type:void 0,texture:void 0},dt[j]=nt),(nt.type!==O||nt.texture!==bt)&&(st!==j&&(s.activeTexture(j),st=j),s.bindTexture(O,bt||ct[O]),nt.type=O,nt.texture=bt)}function W(){const O=dt[st];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(O){mt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),mt.copy(O))}function Rt(O){V.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),V.copy(O))}function te(O,bt){let j=c.get(bt);j===void 0&&(j=new WeakMap,c.set(bt,j));let nt=j.get(O);nt===void 0&&(nt=s.getUniformBlockIndex(bt,O.name),j.set(O,nt))}function Vt(O,bt){const nt=c.get(bt).get(O);l.get(bt)!==nt&&(s.uniformBlockBinding(bt,nt,O.__bindingPointIndex),l.set(bt,nt))}function re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},st=null,dt={},f={},d=new WeakMap,u=[],m=null,v=!1,g=null,p=null,S=null,M=null,x=null,P=null,E=null,A=new Nt(0,0,0),D=0,b=!1,_=null,C=null,U=null,N=null,G=null,mt.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:ht,bindFramebuffer:xt,drawBuffers:_t,useProgram:St,setBlending:L,setMaterial:pt,setFlipSided:et,setCullFace:yt,setLineWidth:lt,setPolygonOffset:It,setScissorTest:Et,activeTexture:R,bindTexture:w,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:rt,texImage2D:Pt,texImage3D:Gt,updateUBOMapping:te,uniformBlockBinding:Vt,texStorage2D:Zt,texStorage3D:ut,texSubImage2D:tt,texSubImage3D:Dt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Ct,scissor:Ht,viewport:Rt,reset:re}}function vh(s,t,e,n){const i=iv(n);switch(e){case gu:return s*t;case xu:return s*t;case _u:return s*t*2;case Yl:return s*t/i.components*i.byteLength;case Zl:return s*t/i.components*i.byteLength;case yu:return s*t*2/i.components*i.byteLength;case Kl:return s*t*2/i.components*i.byteLength;case vu:return s*t*3/i.components*i.byteLength;case Ge:return s*t*4/i.components*i.byteLength;case jl:return s*t*4/i.components*i.byteLength;case ya:case Ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Sa:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qo:case el:return Math.max(s,16)*Math.max(t,8)/4;case Jo:case tl:return Math.max(s,8)*Math.max(t,8)/2;case nl:case il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ba:case _l:case yl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Mu:case Ml:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Sl:case wl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function iv(s){switch(s){case Jn:case fu:return{byteLength:1,components:1};case yr:case pu:case wn:return{byteLength:2,components:1};case $l:case ql:return{byteLength:2,components:4};case zi:case Xl:case Pn:return{byteLength:4,components:1};case mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function sv(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return u?new OffscreenCanvas(R,w):Da("canvas")}function v(R,w,W){let Q=1;const rt=Et(R);if((rt.width>W||rt.height>W)&&(Q=W/Math.max(rt.width,rt.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const tt=Math.floor(Q*rt.width),Dt=Math.floor(Q*rt.height);f===void 0&&(f=m(tt,Dt));const Mt=w?m(tt,Dt):f;return Mt.width=tt,Mt.height=Dt,Mt.getContext("2d").drawImage(R,0,0,tt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Dt+")."),Mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,w,W,Q,rt=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=w;if(w===s.RED&&(W===s.FLOAT&&(tt=s.R32F),W===s.HALF_FLOAT&&(tt=s.R16F),W===s.UNSIGNED_BYTE&&(tt=s.R8)),w===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.R8UI),W===s.UNSIGNED_SHORT&&(tt=s.R16UI),W===s.UNSIGNED_INT&&(tt=s.R32UI),W===s.BYTE&&(tt=s.R8I),W===s.SHORT&&(tt=s.R16I),W===s.INT&&(tt=s.R32I)),w===s.RG&&(W===s.FLOAT&&(tt=s.RG32F),W===s.HALF_FLOAT&&(tt=s.RG16F),W===s.UNSIGNED_BYTE&&(tt=s.RG8)),w===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RG8UI),W===s.UNSIGNED_SHORT&&(tt=s.RG16UI),W===s.UNSIGNED_INT&&(tt=s.RG32UI),W===s.BYTE&&(tt=s.RG8I),W===s.SHORT&&(tt=s.RG16I),W===s.INT&&(tt=s.RG32I)),w===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),W===s.UNSIGNED_INT&&(tt=s.RGB32UI),W===s.BYTE&&(tt=s.RGB8I),W===s.SHORT&&(tt=s.RGB16I),W===s.INT&&(tt=s.RGB32I)),w===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),W===s.UNSIGNED_INT&&(tt=s.RGBA32UI),W===s.BYTE&&(tt=s.RGBA8I),W===s.SHORT&&(tt=s.RGBA16I),W===s.INT&&(tt=s.RGBA32I)),w===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),w===s.RGBA){const Dt=rt?za:se.getTransfer(Q);W===s.FLOAT&&(tt=s.RGBA32F),W===s.HALF_FLOAT&&(tt=s.RGBA16F),W===s.UNSIGNED_BYTE&&(tt=Dt===ue?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,w){let W;return R?w===null||w===zi||w===Us?W=s.DEPTH24_STENCIL8:w===Pn?W=s.DEPTH32F_STENCIL8:w===yr&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zi||w===Us?W=s.DEPTH_COMPONENT24:w===Pn?W=s.DEPTH_COMPONENT32F:w===yr&&(W=s.DEPTH_COMPONENT16),W}function P(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==qe?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function E(R){const w=R.target;w.removeEventListener("dispose",E),D(w),w.isVideoTexture&&h.delete(w)}function A(R){const w=R.target;w.removeEventListener("dispose",A),_(w)}function D(R){const w=n.get(R);if(w.__webglInit===void 0)return;const W=R.source,Q=d.get(W);if(Q){const rt=Q[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(R),Object.keys(Q).length===0&&d.delete(W)}n.remove(R)}function b(R){const w=n.get(R);s.deleteTexture(w.__webglTexture);const W=R.source,Q=d.get(W);delete Q[w.__cacheKey],a.memory.textures--}function _(R){const w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let rt=0;rt<w.__webglFramebuffer[Q].length;rt++)s.deleteFramebuffer(w.__webglFramebuffer[Q][rt]);else s.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[Q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const W=R.textures;for(let Q=0,rt=W.length;Q<rt;Q++){const tt=n.get(W[Q]);tt.__webglTexture&&(s.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(W[Q])}n.remove(R)}let C=0;function U(){C=0}function N(){const R=C;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),C+=1,R}function G(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function X(R,w){const W=n.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){const Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(W,R,w);return}}e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+w)}function F(R,w){const W=n.get(R);if(R.version>0&&W.__version!==R.version){V(W,R,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+w)}function K(R,w){const W=n.get(R);if(R.version>0&&W.__version!==R.version){V(W,R,w);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+w)}function z(R,w){const W=n.get(R);if(R.version>0&&W.__version!==R.version){$(W,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+w)}const st={[Is]:s.REPEAT,[Ui]:s.CLAMP_TO_EDGE,[jo]:s.MIRRORED_REPEAT},dt={[ln]:s.NEAREST,[Yd]:s.NEAREST_MIPMAP_NEAREST,[Rr]:s.NEAREST_MIPMAP_LINEAR,[qe]:s.LINEAR,[qa]:s.LINEAR_MIPMAP_NEAREST,[Rn]:s.LINEAR_MIPMAP_LINEAR},vt={[jd]:s.NEVER,[sf]:s.ALWAYS,[Jd]:s.LESS,[bu]:s.LEQUAL,[Qd]:s.EQUAL,[nf]:s.GEQUAL,[tf]:s.GREATER,[ef]:s.NOTEQUAL};function H(R,w){if(w.type===Pn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===qe||w.magFilter===qa||w.magFilter===Rr||w.magFilter===Rn||w.minFilter===qe||w.minFilter===qa||w.minFilter===Rr||w.minFilter===Rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,st[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,st[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,st[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,dt[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,dt[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ln||w.minFilter!==Rr&&w.minFilter!==Rn||w.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function mt(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",E));const Q=w.source;let rt=d.get(Q);rt===void 0&&(rt={},d.set(Q,rt));const tt=G(w);if(tt!==R.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),rt[tt].usedTimes++;const Dt=rt[R.__cacheKey];Dt!==void 0&&(rt[R.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(w)),R.__cacheKey=tt,R.__webglTexture=rt[tt].texture}return W}function V(R,w,W){let Q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=s.TEXTURE_3D);const rt=mt(R,w),tt=w.source;e.bindTexture(Q,R.__webglTexture,s.TEXTURE0+W);const Dt=n.get(tt);if(tt.version!==Dt.__version||rt===!0){e.activeTexture(s.TEXTURE0+W);const Mt=se.getPrimaries(se.workingColorSpace),Ct=w.colorSpace===ci?null:se.getPrimaries(w.colorSpace),Zt=w.colorSpace===ci||Mt===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let ut=v(w.image,!1,i.maxTextureSize);ut=It(w,ut);const Pt=r.convert(w.format,w.colorSpace),Gt=r.convert(w.type);let Ht=M(w.internalFormat,Pt,Gt,w.colorSpace,w.isVideoTexture);H(Q,w);let Rt;const te=w.mipmaps,Vt=w.isVideoTexture!==!0,re=Dt.__version===void 0||rt===!0,O=tt.dataReady,bt=P(w,ut);if(w.isDepthTexture)Ht=x(w.format===Ns,w.type),re&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Ht,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,Ht,ut.width,ut.height,0,Pt,Gt,null));else if(w.isDataTexture)if(te.length>0){Vt&&re&&e.texStorage2D(s.TEXTURE_2D,bt,Ht,te[0].width,te[0].height);for(let j=0,nt=te.length;j<nt;j++)Rt=te[j],Vt?O&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Rt.width,Rt.height,Pt,Gt,Rt.data):e.texImage2D(s.TEXTURE_2D,j,Ht,Rt.width,Rt.height,0,Pt,Gt,Rt.data);w.generateMipmaps=!1}else Vt?(re&&e.texStorage2D(s.TEXTURE_2D,bt,Ht,ut.width,ut.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut.width,ut.height,Pt,Gt,ut.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,ut.width,ut.height,0,Pt,Gt,ut.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Vt&&re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,Ht,te[0].width,te[0].height,ut.depth);for(let j=0,nt=te.length;j<nt;j++)if(Rt=te[j],w.format!==Ge)if(Pt!==null)if(Vt){if(O)if(w.layerUpdates.size>0){const Tt=vh(Rt.width,Rt.height,w.format,w.type);for(const it of w.layerUpdates){const Ft=Rt.data.subarray(it*Tt/Rt.data.BYTES_PER_ELEMENT,(it+1)*Tt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,it,Rt.width,Rt.height,1,Pt,Ft)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Rt.width,Rt.height,ut.depth,Pt,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Ht,Rt.width,Rt.height,ut.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Rt.width,Rt.height,ut.depth,Pt,Gt,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,Ht,Rt.width,Rt.height,ut.depth,0,Pt,Gt,Rt.data)}else{Vt&&re&&e.texStorage2D(s.TEXTURE_2D,bt,Ht,te[0].width,te[0].height);for(let j=0,nt=te.length;j<nt;j++)Rt=te[j],w.format!==Ge?Pt!==null?Vt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,Rt.width,Rt.height,Pt,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,j,Ht,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?O&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Rt.width,Rt.height,Pt,Gt,Rt.data):e.texImage2D(s.TEXTURE_2D,j,Ht,Rt.width,Rt.height,0,Pt,Gt,Rt.data)}else if(w.isDataArrayTexture)if(Vt){if(re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,Ht,ut.width,ut.height,ut.depth),O)if(w.layerUpdates.size>0){const j=vh(ut.width,ut.height,w.format,w.type);for(const nt of w.layerUpdates){const Tt=ut.data.subarray(nt*j/ut.data.BYTES_PER_ELEMENT,(nt+1)*j/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,ut.width,ut.height,1,Pt,Gt,Tt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Gt,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,ut.width,ut.height,ut.depth,0,Pt,Gt,ut.data);else if(w.isData3DTexture)Vt?(re&&e.texStorage3D(s.TEXTURE_3D,bt,Ht,ut.width,ut.height,ut.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Gt,ut.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,ut.width,ut.height,ut.depth,0,Pt,Gt,ut.data);else if(w.isFramebufferTexture){if(re)if(Vt)e.texStorage2D(s.TEXTURE_2D,bt,Ht,ut.width,ut.height);else{let j=ut.width,nt=ut.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,Ht,j,nt,0,Pt,Gt,null),j>>=1,nt>>=1}}else if(te.length>0){if(Vt&&re){const j=Et(te[0]);e.texStorage2D(s.TEXTURE_2D,bt,Ht,j.width,j.height)}for(let j=0,nt=te.length;j<nt;j++)Rt=te[j],Vt?O&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Pt,Gt,Rt):e.texImage2D(s.TEXTURE_2D,j,Ht,Pt,Gt,Rt);w.generateMipmaps=!1}else if(Vt){if(re){const j=Et(ut);e.texStorage2D(s.TEXTURE_2D,bt,Ht,j.width,j.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,Gt,ut)}else e.texImage2D(s.TEXTURE_2D,0,Ht,Pt,Gt,ut);g(w)&&p(Q),Dt.__version=tt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function $(R,w,W){if(w.image.length!==6)return;const Q=mt(R,w),rt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);const tt=n.get(rt);if(rt.version!==tt.__version||Q===!0){e.activeTexture(s.TEXTURE0+W);const Dt=se.getPrimaries(se.workingColorSpace),Mt=w.colorSpace===ci?null:se.getPrimaries(w.colorSpace),Ct=w.colorSpace===ci||Dt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Zt=w.isCompressedTexture||w.image[0].isCompressedTexture,ut=w.image[0]&&w.image[0].isDataTexture,Pt=[];for(let nt=0;nt<6;nt++)!Zt&&!ut?Pt[nt]=v(w.image[nt],!0,i.maxCubemapSize):Pt[nt]=ut?w.image[nt].image:w.image[nt],Pt[nt]=It(w,Pt[nt]);const Gt=Pt[0],Ht=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type),te=M(w.internalFormat,Ht,Rt,w.colorSpace),Vt=w.isVideoTexture!==!0,re=tt.__version===void 0||Q===!0,O=rt.dataReady;let bt=P(w,Gt);H(s.TEXTURE_CUBE_MAP,w);let j;if(Zt){Vt&&re&&e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,te,Gt.width,Gt.height);for(let nt=0;nt<6;nt++){j=Pt[nt].mipmaps;for(let Tt=0;Tt<j.length;Tt++){const it=j[Tt];w.format!==Ge?Ht!==null?Vt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,it.width,it.height,Ht,it.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,te,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,it.width,it.height,Ht,Rt,it.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,te,it.width,it.height,0,Ht,Rt,it.data)}}}else{if(j=w.mipmaps,Vt&&re){j.length>0&&bt++;const nt=Et(Pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,te,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ut){Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Pt[nt].width,Pt[nt].height,Ht,Rt,Pt[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Pt[nt].width,Pt[nt].height,0,Ht,Rt,Pt[nt].data);for(let Tt=0;Tt<j.length;Tt++){const Ft=j[Tt].image[nt].image;Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,Ft.width,Ft.height,Ht,Rt,Ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,te,Ft.width,Ft.height,0,Ht,Rt,Ft.data)}}else{Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ht,Rt,Pt[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Ht,Rt,Pt[nt]);for(let Tt=0;Tt<j.length;Tt++){const it=j[Tt];Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,Ht,Rt,it.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,te,Ht,Rt,it.image[nt])}}}g(w)&&p(s.TEXTURE_CUBE_MAP),tt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ct(R,w,W,Q,rt,tt){const Dt=r.convert(W.format,W.colorSpace),Mt=r.convert(W.type),Ct=M(W.internalFormat,Dt,Mt,W.colorSpace),Zt=n.get(w),ut=n.get(W);if(ut.__renderTarget=w,!Zt.__hasExternalTextures){const Pt=Math.max(1,w.width>>tt),Gt=Math.max(1,w.height>>tt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,Ct,Pt,Gt,w.depth,0,Dt,Mt,null):e.texImage2D(rt,tt,Ct,Pt,Gt,0,Dt,Mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,rt,ut.__webglTexture,0,et(w)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,rt,ut.__webglTexture,tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Z(R,w,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){const Q=w.depthTexture,rt=Q&&Q.isDepthTexture?Q.type:null,tt=x(w.stencilBuffer,rt),Dt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=et(w);yt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt,tt,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt,tt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,tt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,R)}else{const Q=w.textures;for(let rt=0;rt<Q.length;rt++){const tt=Q[rt],Dt=r.convert(tt.format,tt.colorSpace),Mt=r.convert(tt.type),Ct=M(tt.internalFormat,Dt,Mt,tt.colorSpace),Zt=et(w);W&&yt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,Ct,w.width,w.height):yt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,Ct,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);const rt=Q.__webglTexture,tt=et(w);if(w.depthTexture.format===Es)yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(w.depthTexture.format===Ns)yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function xt(R){const w=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const Q=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",rt)};Q.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=Q}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ht(w.__webglFramebuffer,R)}else if(W){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=s.createRenderbuffer(),Z(w.__webglDepthbuffer[Q],R,!1);else{const rt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Z(w.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(R,w,W){const Q=n.get(R);w!==void 0&&ct(Q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&xt(R)}function St(R){const w=R.texture,W=n.get(R),Q=n.get(w);R.addEventListener("dispose",A);const rt=R.textures,tt=R.isWebGLCubeRenderTarget===!0,Dt=rt.length>1;if(Dt||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=w.version,a.memory.textures++),tt){W.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[Mt]=[];for(let Ct=0;Ct<w.mipmaps.length;Ct++)W.__webglFramebuffer[Mt][Ct]=s.createFramebuffer()}else W.__webglFramebuffer[Mt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)W.__webglFramebuffer[Mt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let Mt=0,Ct=rt.length;Mt<Ct;Mt++){const Zt=n.get(rt[Mt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&yt(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Mt=0;Mt<rt.length;Mt++){const Ct=rt[Mt];W.__webglColorRenderbuffer[Mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Mt]);const Zt=r.convert(Ct.format,Ct.colorSpace),ut=r.convert(Ct.type),Pt=M(Ct.internalFormat,Zt,ut,Ct.colorSpace,R.isXRRenderTarget===!0),Gt=et(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,Pt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,W.__webglColorRenderbuffer[Mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Z(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(tt){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),H(s.TEXTURE_CUBE_MAP,w);for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)ct(W.__webglFramebuffer[Mt][Ct],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ct);else ct(W.__webglFramebuffer[Mt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);g(w)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let Mt=0,Ct=rt.length;Mt<Ct;Mt++){const Zt=rt[Mt],ut=n.get(Zt);e.bindTexture(s.TEXTURE_2D,ut.__webglTexture),H(s.TEXTURE_2D,Zt),ct(W.__webglFramebuffer,R,Zt,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,0),g(Zt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let Mt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Mt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Q.__webglTexture),H(Mt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)ct(W.__webglFramebuffer[Ct],R,w,s.COLOR_ATTACHMENT0,Mt,Ct);else ct(W.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,Mt,0);g(w)&&p(Mt),e.unbindTexture()}R.depthBuffer&&xt(R)}function J(R){const w=R.textures;for(let W=0,Q=w.length;W<Q;W++){const rt=w[W];if(g(rt)){const tt=S(R),Dt=n.get(rt).__webglTexture;e.bindTexture(tt,Dt),p(tt),e.unbindTexture()}}}const at=[],L=[];function pt(R){if(R.samples>0){if(yt(R)===!1){const w=R.textures,W=R.width,Q=R.height;let rt=s.COLOR_BUFFER_BIT;const tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(R),Mt=w.length>1;if(Mt)for(let Ct=0;Ct<w.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<w.length;Ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),Mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const Zt=n.get(w[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,W,Q,0,0,W,Q,rt,s.NEAREST),l===!0&&(at.length=0,L.length=0,at.push(s.COLOR_ATTACHMENT0+Ct),R.depthBuffer&&R.resolveDepthBuffer===!1&&(at.push(tt),L.push(tt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Mt)for(let Ct=0;Ct<w.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const Zt=n.get(w[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function et(R){return Math.min(i.maxSamples,R.samples)}function yt(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(R){const w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function It(R,w){const W=R.colorSpace,Q=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Vs&&W!==ci&&(se.getTransfer(W)===ue?(Q!==Ge||rt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Et(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=F,this.setTexture3D=K,this.setTextureCube=z,this.rebindTextures=_t,this.setupRenderTarget=St,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=yt}function rv(s,t){function e(n,i=ci){let r;const a=se.getTransfer(i);if(n===Jn)return s.UNSIGNED_BYTE;if(n===$l)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return s.BYTE;if(n===pu)return s.SHORT;if(n===yr)return s.UNSIGNED_SHORT;if(n===Xl)return s.INT;if(n===zi)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===wn)return s.HALF_FLOAT;if(n===gu)return s.ALPHA;if(n===vu)return s.RGB;if(n===Ge)return s.RGBA;if(n===xu)return s.LUMINANCE;if(n===_u)return s.LUMINANCE_ALPHA;if(n===Es)return s.DEPTH_COMPONENT;if(n===Ns)return s.DEPTH_STENCIL;if(n===Yl)return s.RED;if(n===Zl)return s.RED_INTEGER;if(n===yu)return s.RG;if(n===Kl)return s.RG_INTEGER;if(n===jl)return s.RGBA_INTEGER;if(n===ya||n===Ma||n===Sa||n===wa)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Qo||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===_l||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mu||n===Ml||n===Sl||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class av extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Se extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ov={type:"move"};class wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ov)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`;class hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ve,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uv extends Ws{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null;const v=new hv,g=e.getContextAttributes();let p=null,S=null;const M=[],x=[],P=new ot;let E=null;const A=new $e;A.viewport=new we;const D=new $e;D.viewport=new we;const b=[A,D],_=new av;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=M[V];return $===void 0&&($=new wo,M[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=M[V];return $===void 0&&($=new wo,M[V]=$),$.getGripSpace()},this.getHand=function(V){let $=M[V];return $===void 0&&($=new wo,M[V]=$),$.getHandSpace()};function N(V){const $=x.indexOf(V.inputSource);if($===-1)return;const ct=M[$];ct!==void 0&&(ct.update(V.inputSource,V.frame,c||a),ct.dispatchEvent({type:V.type,data:V.inputSource}))}function G(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",X);for(let V=0;V<M.length;V++){const $=x[V];$!==null&&(x[V]=null,M[V].disconnect($))}C=null,U=null,v.reset(),t.setRenderTarget(p),u=null,d=null,f=null,i=null,S=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",G),i.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){const $={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,$),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new pn(u.framebufferWidth,u.framebufferHeight,{format:Ge,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let $=null,ct=null,Z=null;g.depth&&(Z=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=g.stencil?Ns:Es,ct=g.stencil?Us:zi);const ht={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(ht),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new pn(d.textureWidth,d.textureHeight,{format:Ge,type:Jn,depthTexture:new Bu(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),mt.setContext(i),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(V){for(let $=0;$<V.removed.length;$++){const ct=V.removed[$],Z=x.indexOf(ct);Z>=0&&(x[Z]=null,M[Z].disconnect(ct))}for(let $=0;$<V.added.length;$++){const ct=V.added[$];let Z=x.indexOf(ct);if(Z===-1){for(let xt=0;xt<M.length;xt++)if(xt>=x.length){x.push(ct),Z=xt;break}else if(x[xt]===null){x[xt]=ct,Z=xt;break}if(Z===-1)break}const ht=M[Z];ht&&ht.connect(ct)}}const F=new I,K=new I;function z(V,$,ct){F.setFromMatrixPosition($.matrixWorld),K.setFromMatrixPosition(ct.matrixWorld);const Z=F.distanceTo(K),ht=$.projectionMatrix.elements,xt=ct.projectionMatrix.elements,_t=ht[14]/(ht[10]-1),St=ht[14]/(ht[10]+1),J=(ht[9]+1)/ht[5],at=(ht[9]-1)/ht[5],L=(ht[8]-1)/ht[0],pt=(xt[8]+1)/xt[0],et=_t*L,yt=_t*pt,lt=Z/(-L+pt),It=lt*-L;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(It),V.translateZ(lt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ht[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Et=_t+lt,R=St+lt,w=et-It,W=yt+(Z-It),Q=J*St/R*Et,rt=at*St/R*Et;V.projectionMatrix.makePerspective(w,W,Q,rt,Et,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function st(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let $=V.near,ct=V.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(ct=v.depthFar)),_.near=D.near=A.near=$,_.far=D.far=A.far=ct,(C!==_.near||U!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,U=_.far),A.layers.mask=V.layers.mask|2,D.layers.mask=V.layers.mask|4,_.layers.mask=A.layers.mask|D.layers.mask;const Z=V.parent,ht=_.cameras;st(_,Z);for(let xt=0;xt<ht.length;xt++)st(ht[xt],Z);ht.length===2?z(_,A,D):_.projectionMatrix.copy(A.projectionMatrix),dt(V,_,Z)};function dt(V,$,ct){ct===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(ct.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=La*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let vt=null;function H(V,$){if(h=$.getViewerPose(c||a),m=$,h!==null){const ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let Z=!1;ct.length!==_.cameras.length&&(_.cameras.length=0,Z=!0);for(let xt=0;xt<ct.length;xt++){const _t=ct[xt];let St=null;if(u!==null)St=u.getViewport(_t);else{const at=f.getViewSubImage(d,_t);St=at.viewport,xt===0&&(t.setRenderTargetTextures(S,at.colorTexture,d.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(S))}let J=b[xt];J===void 0&&(J=new $e,J.layers.enable(xt),J.viewport=new we,b[xt]=J),J.matrix.fromArray(_t.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(_t.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(St.x,St.y,St.width,St.height),xt===0&&(_.matrix.copy(J.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Z===!0&&_.cameras.push(J)}const ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")){const xt=f.getDepthInformation(ct[0]);xt&&xt.isValid&&xt.texture&&v.init(t,xt,i.renderState)}}for(let ct=0;ct<M.length;ct++){const Z=x[ct],ht=M[ct];Z!==null&&ht!==void 0&&ht.update(Z,$,c||a)}vt&&vt(V,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}const mt=new Ou;mt.setAnimationLoop(H),this.setAnimationLoop=function(V){vt=V},this.dispose=function(){}}}const wi=new je,dv=new Qt;function fv(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Du(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,S,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===He&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===He&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=t.get(p),M=S.envMap,x=S.envMapRotation;M&&(g.envMap.value=M,wi.copy(x),wi.x*=-1,wi.y*=-1,wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),g.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(wi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function pv(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const x=M.program;n.uniformBlockBinding(S,x)}function c(S,M){let x=i[S.id];x===void 0&&(m(S),x=h(S),i[S.id]=x,S.addEventListener("dispose",g));const P=M.program;n.updateUBOMapping(S,P);const E=t.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function h(S){const M=f();S.__bindingPointIndex=M;const x=s.createBuffer(),P=S.__size,E=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,P,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,x),x}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const M=i[S.id],x=S.uniforms,P=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,A=x.length;E<A;E++){const D=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,_=D.length;b<_;b++){const C=D[b];if(u(C,E,b,P)===!0){const U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let G=0;for(let X=0;X<N.length;X++){const F=N[X],K=v(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,U+G,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(S,M,x,P){const E=S.value,A=M+"_"+x;if(P[A]===void 0)return typeof E=="number"||typeof E=="boolean"?P[A]=E:P[A]=E.clone(),!0;{const D=P[A];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return P[A]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function m(S){const M=S.uniforms;let x=0;const P=16;for(let A=0,D=M.length;A<D;A++){const b=Array.isArray(M[A])?M[A]:[M[A]];for(let _=0,C=b.length;_<C;_++){const U=b[_],N=Array.isArray(U.value)?U.value:[U.value];for(let G=0,X=N.length;G<X;G++){const F=N[G],K=v(F),z=x%P,st=z%K.boundary,dt=z+st;x+=st,dt!==0&&P-dt<K.storage&&(x+=P-dt),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=K.storage}}}const E=x%P;return E>0&&(x+=P-E),S.__size=x,S.__cache={},this}function v(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){const M=S.target;M.removeEventListener("dispose",g);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class mv{constructor(t={}){const{canvas:e=af(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=di,this.toneMappingExposure=1;const x=this;let P=!1,E=0,A=0,D=null,b=-1,_=null;const C=new we,U=new we;let N=null;const G=new Nt(0);let X=0,F=e.width,K=e.height,z=1,st=null,dt=null;const vt=new we(0,0,F,K),H=new we(0,0,F,K);let mt=!1;const V=new Ql;let $=!1,ct=!1;const Z=new Qt,ht=new Qt,xt=new I,_t=new we,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function at(){return D===null?z:1}let L=n;function pt(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hl}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",it,!1),L===null){const B="webgl2";if(L=pt(B,T),L===null)throw pt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let et,yt,lt,It,Et,R,w,W,Q,rt,tt,Dt,Mt,Ct,Zt,ut,Pt,Gt,Ht,Rt,te,Vt,re,O;function bt(){et=new y0(L),et.init(),Vt=new rv(L,et),yt=new p0(L,et,t,Vt),lt=new nv(L,et),yt.reverseDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),It=new w0(L),Et=new Gg,R=new sv(L,et,lt,Et,yt,Vt,It),w=new g0(x),W=new _0(x),Q=new Pf(L),re=new d0(L,Q),rt=new M0(L,Q,It,re),tt=new T0(L,rt,Q,It),Ht=new b0(L,yt,R),ut=new m0(Et),Dt=new kg(x,w,W,et,yt,re,ut),Mt=new fv(x,Et),Ct=new Vg,Zt=new Zg(et),Gt=new u0(x,w,W,lt,tt,u,l),Pt=new tv(x,tt,yt),O=new pv(L,It,yt,lt),Rt=new f0(L,et,It),te=new S0(L,et,It),It.programs=Dt.programs,x.capabilities=yt,x.extensions=et,x.properties=Et,x.renderLists=Ct,x.shadowMap=Pt,x.state=lt,x.info=It}bt();const j=new uv(x,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(F,K,!1))},this.getSize=function(T){return T.set(F,K)},this.setSize=function(T,B,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,K=B,e.width=Math.floor(T*z),e.height=Math.floor(B*z),q===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(F*z,K*z).floor()},this.setDrawingBufferSize=function(T,B,q){F=T,K=B,z=q,e.width=Math.floor(T*q),e.height=Math.floor(B*q),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(vt)},this.setViewport=function(T,B,q,Y){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,B,q,Y),lt.viewport(C.copy(vt).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(H)},this.setScissor=function(T,B,q,Y){T.isVector4?H.set(T.x,T.y,T.z,T.w):H.set(T,B,q,Y),lt.scissor(U.copy(H).multiplyScalar(z).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(T){lt.setScissorTest(mt=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(T=!0,B=!0,q=!0){let Y=0;if(T){let k=!1;if(D!==null){const ft=D.texture.format;k=ft===jl||ft===Kl||ft===Zl}if(k){const ft=D.texture.type,At=ft===Jn||ft===zi||ft===yr||ft===Us||ft===$l||ft===ql,Ot=Gt.getClearColor(),Bt=Gt.getClearAlpha(),$t=Ot.r,qt=Ot.g,zt=Ot.b;At?(m[0]=$t,m[1]=qt,m[2]=zt,m[3]=Bt,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=$t,v[1]=qt,v[2]=zt,v[3]=Bt,L.clearBufferiv(L.COLOR,0,v))}else Y|=L.COLOR_BUFFER_BIT}B&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Ct.dispose(),Zt.dispose(),Et.dispose(),w.dispose(),W.dispose(),tt.dispose(),re.dispose(),O.dispose(),Dt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Qn),j.removeEventListener("sessionend",qs),tn.stop()};function nt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=It.autoReset,B=Pt.enabled,q=Pt.autoUpdate,Y=Pt.needsUpdate,k=Pt.type;bt(),It.autoReset=T,Pt.enabled=B,Pt.autoUpdate=q,Pt.needsUpdate=Y,Pt.type=k}function it(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ft(T){const B=T.target;B.removeEventListener("dispose",Ft),le(B)}function le(T){Pe(T),Et.remove(T)}function Pe(T){const B=Et.get(T).programs;B!==void 0&&(B.forEach(function(q){Dt.releaseProgram(q)}),T.isShaderMaterial&&Dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,q,Y,k,ft){B===null&&(B=St);const At=k.isMesh&&k.matrixWorld.determinant()<0,Ot=_d(T,B,q,Y,k);lt.setMaterial(Y,At);let Bt=q.index,$t=1;if(Y.wireframe===!0){if(Bt=rt.getWireframeAttribute(q),Bt===void 0)return;$t=2}const qt=q.drawRange,zt=q.attributes.position;let ae=qt.start*$t,me=(qt.start+qt.count)*$t;ft!==null&&(ae=Math.max(ae,ft.start*$t),me=Math.min(me,(ft.start+ft.count)*$t)),Bt!==null?(ae=Math.max(ae,0),me=Math.min(me,Bt.count)):zt!=null&&(ae=Math.max(ae,0),me=Math.min(me,zt.count));const ge=me-ae;if(ge<0||ge===1/0)return;re.setup(k,Y,Ot,q,Bt);let Ye,ce=Rt;if(Bt!==null&&(Ye=Q.get(Bt),ce=te,ce.setIndex(Ye)),k.isMesh)Y.wireframe===!0?(lt.setLineWidth(Y.wireframeLinewidth*at()),ce.setMode(L.LINES)):ce.setMode(L.TRIANGLES);else if(k.isLine){let kt=Y.linewidth;kt===void 0&&(kt=1),lt.setLineWidth(kt*at()),k.isLineSegments?ce.setMode(L.LINES):k.isLineLoop?ce.setMode(L.LINE_LOOP):ce.setMode(L.LINE_STRIP)}else k.isPoints?ce.setMode(L.POINTS):k.isSprite&&ce.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ce.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ce.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const kt=k._multiDrawStarts,On=k._multiDrawCounts,he=k._multiDrawCount,gn=Bt?Q.get(Bt).bytesPerElement:1,Ki=Et.get(Y).currentProgram.getUniforms();for(let en=0;en<he;en++)Ki.setValue(L,"_gl_DrawID",en),ce.render(kt[en]/gn,On[en])}else if(k.isInstancedMesh)ce.renderInstances(ae,ge,k.count);else if(q.isInstancedBufferGeometry){const kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,On=Math.min(q.instanceCount,kt);ce.renderInstances(ae,ge,On)}else ce.render(ae,ge)};function oe(T,B,q){T.transparent===!0&&T.side===Ee&&T.forceSinglePass===!1?(T.side=He,T.needsUpdate=!0,vi(T,B,q),T.side=fi,T.needsUpdate=!0,vi(T,B,q),T.side=Ee):vi(T,B,q)}this.compile=function(T,B,q=null){q===null&&(q=T),p=Zt.get(q),p.init(B),M.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==q&&T.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Y=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ft=k.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){const Ot=ft[At];oe(Ot,q,k),Y.add(Ot)}else oe(ft,q,k),Y.add(ft)}),M.pop(),p=null,Y},this.compileAsync=function(T,B,q=null){const Y=this.compile(T,B,q);return new Promise(k=>{function ft(){if(Y.forEach(function(At){Et.get(At).currentProgram.isReady()&&Y.delete(At)}),Y.size===0){k(T);return}setTimeout(ft,10)}et.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Qe=null;function Ue(T){Qe&&Qe(T)}function Qn(){tn.stop()}function qs(){tn.start()}const tn=new Ou;tn.setAnimationLoop(Ue),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(T){Qe=T,j.setAnimationLoop(T),T===null?tn.stop():tn.start()},j.addEventListener("sessionstart",Qn),j.addEventListener("sessionend",qs),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(B),B=j.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,B,D),p=Zt.get(T,M.length),p.init(B),M.push(p),ht.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),V.setFromProjectionMatrix(ht),ct=this.localClippingEnabled,$=ut.init(this.clippingPlanes,ct),g=Ct.get(T,S.length),g.init(),S.push(g),j.enabled===!0&&j.isPresenting===!0){const ft=x.xr.getDepthSensingMesh();ft!==null&&qi(ft,B,-1/0,x.sortObjects)}qi(T,B,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(st,dt),J=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,J&&Gt.addToRenderList(g,T),this.info.render.frame++,$===!0&&ut.beginShadows();const q=p.state.shadowsArray;Pt.render(q,T,B),$===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,k=g.transmissive;if(p.setupLights(),B.isArrayCamera){const ft=B.cameras;if(k.length>0)for(let At=0,Ot=ft.length;At<Ot;At++){const Bt=ft[At];Yi(Y,k,T,Bt)}J&&Gt.render(T);for(let At=0,Ot=ft.length;At<Ot;At++){const Bt=ft[At];gi(g,T,Bt,Bt.viewport)}}else k.length>0&&Yi(Y,k,T,B),J&&Gt.render(T),gi(g,T,B);D!==null&&(R.updateMultisampleRenderTarget(D),R.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(x,T,B),re.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],$===!0&&ut.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function qi(T,B,q,Y){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||V.intersectsSprite(T)){Y&&_t.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ht);const At=tt.update(T),Ot=T.material;Ot.visible&&g.push(T,At,Ot,q,_t.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||V.intersectsObject(T))){const At=tt.update(T),Ot=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_t.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),_t.copy(At.boundingSphere.center)),_t.applyMatrix4(T.matrixWorld).applyMatrix4(ht)),Array.isArray(Ot)){const Bt=At.groups;for(let $t=0,qt=Bt.length;$t<qt;$t++){const zt=Bt[$t],ae=Ot[zt.materialIndex];ae&&ae.visible&&g.push(T,At,ae,q,_t.z,zt)}}else Ot.visible&&g.push(T,At,Ot,q,_t.z,null)}}const ft=T.children;for(let At=0,Ot=ft.length;At<Ot;At++)qi(ft[At],B,q,Y)}function gi(T,B,q,Y){const k=T.opaque,ft=T.transmissive,At=T.transparent;p.setupLightsView(q),$===!0&&ut.setGlobalState(x.clippingPlanes,q),Y&&lt.viewport(C.copy(Y)),k.length>0&&Zi(k,B,q),ft.length>0&&Zi(ft,B,q),At.length>0&&Zi(At,B,q),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Yi(T,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new pn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?wn:Jn,minFilter:Rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const ft=p.state.transmissionRenderTarget[Y.id],At=Y.viewport||C;ft.setSize(At.z,At.w);const Ot=x.getRenderTarget();x.setRenderTarget(ft),x.getClearColor(G),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),J&&Gt.render(q);const Bt=x.toneMapping;x.toneMapping=di;const $t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),$===!0&&ut.setGlobalState(x.clippingPlanes,Y),Zi(T,q,Y),R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft),et.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let zt=0,ae=B.length;zt<ae;zt++){const me=B[zt],ge=me.object,Ye=me.geometry,ce=me.material,kt=me.group;if(ce.side===Ee&&ge.layers.test(Y.layers)){const On=ce.side;ce.side=He,ce.needsUpdate=!0,Ys(ge,q,Y,Ye,ce,kt),ce.side=On,ce.needsUpdate=!0,qt=!0}}qt===!0&&(R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft))}x.setRenderTarget(Ot),x.setClearColor(G,X),$t!==void 0&&(Y.viewport=$t),x.toneMapping=Bt}function Zi(T,B,q){const Y=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ft=T.length;k<ft;k++){const At=T[k],Ot=At.object,Bt=At.geometry,$t=Y===null?At.material:Y,qt=At.group;Ot.layers.test(q.layers)&&Ys(Ot,B,q,Bt,$t,qt)}}function Ys(T,B,q,Y,k,ft){T.onBeforeRender(x,B,q,Y,k,ft),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(x,B,q,Y,T,ft),k.transparent===!0&&k.side===Ee&&k.forceSinglePass===!1?(k.side=He,k.needsUpdate=!0,x.renderBufferDirect(q,B,Y,k,T,ft),k.side=fi,k.needsUpdate=!0,x.renderBufferDirect(q,B,Y,k,T,ft),k.side=Ee):x.renderBufferDirect(q,B,Y,k,T,ft),T.onAfterRender(x,B,q,Y,k,ft)}function vi(T,B,q){B.isScene!==!0&&(B=St);const Y=Et.get(T),k=p.state.lights,ft=p.state.shadowsArray,At=k.state.version,Ot=Dt.getParameters(T,k.state,ft,B,q),Bt=Dt.getProgramCacheKey(Ot);let $t=Y.programs;Y.environment=T.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(T.isMeshStandardMaterial?W:w).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,$t===void 0&&(T.addEventListener("dispose",Ft),$t=new Map,Y.programs=$t);let qt=$t.get(Bt);if(qt!==void 0){if(Y.currentProgram===qt&&Y.lightsStateVersion===At)return Mc(T,Ot),qt}else Ot.uniforms=Dt.getUniforms(T),T.onBeforeCompile(Ot,x),qt=Dt.acquireProgram(Ot,Bt),$t.set(Bt,qt),Y.uniforms=Ot.uniforms;const zt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=ut.uniform),Mc(T,Ot),Y.needsLights=Md(T),Y.lightsStateVersion=At,Y.needsLights&&(zt.ambientLightColor.value=k.state.ambient,zt.lightProbe.value=k.state.probe,zt.directionalLights.value=k.state.directional,zt.directionalLightShadows.value=k.state.directionalShadow,zt.spotLights.value=k.state.spot,zt.spotLightShadows.value=k.state.spotShadow,zt.rectAreaLights.value=k.state.rectArea,zt.ltc_1.value=k.state.rectAreaLTC1,zt.ltc_2.value=k.state.rectAreaLTC2,zt.pointLights.value=k.state.point,zt.pointLightShadows.value=k.state.pointShadow,zt.hemisphereLights.value=k.state.hemi,zt.directionalShadowMap.value=k.state.directionalShadowMap,zt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,zt.spotShadowMap.value=k.state.spotShadowMap,zt.spotLightMatrix.value=k.state.spotLightMatrix,zt.spotLightMap.value=k.state.spotLightMap,zt.pointShadowMap.value=k.state.pointShadowMap,zt.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=qt,Y.uniformsList=null,qt}function yc(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Ta.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Mc(T,B){const q=Et.get(T);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function _d(T,B,q,Y,k){B.isScene!==!0&&(B=St),R.resetTextureUnits();const ft=B.fog,At=Y.isMeshStandardMaterial?B.environment:null,Ot=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Vs,Bt=(Y.isMeshStandardMaterial?W:w).get(Y.envMap||At),$t=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!q.morphAttributes.position,ae=!!q.morphAttributes.normal,me=!!q.morphAttributes.color;let ge=di;Y.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ge=x.toneMapping);const Ye=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ce=Ye!==void 0?Ye.length:0,kt=Et.get(Y),On=p.state.lights;if($===!0&&(ct===!0||T!==_)){const hn=T===_&&Y.id===b;ut.setState(Y,T,hn)}let he=!1;Y.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==On.state.version||kt.outputColorSpace!==Ot||k.isBatchedMesh&&kt.batching===!1||!k.isBatchedMesh&&kt.batching===!0||k.isBatchedMesh&&kt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&kt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&kt.instancing===!1||!k.isInstancedMesh&&kt.instancing===!0||k.isSkinnedMesh&&kt.skinning===!1||!k.isSkinnedMesh&&kt.skinning===!0||k.isInstancedMesh&&kt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&kt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&kt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&kt.instancingMorph===!1&&k.morphTexture!==null||kt.envMap!==Bt||Y.fog===!0&&kt.fog!==ft||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ut.numPlanes||kt.numIntersection!==ut.numIntersection)||kt.vertexAlphas!==$t||kt.vertexTangents!==qt||kt.morphTargets!==zt||kt.morphNormals!==ae||kt.morphColors!==me||kt.toneMapping!==ge||kt.morphTargetsCount!==ce)&&(he=!0):(he=!0,kt.__version=Y.version);let gn=kt.currentProgram;he===!0&&(gn=vi(Y,B,k));let Ki=!1,en=!1,Zs=!1;const ve=gn.getUniforms(),bn=kt.uniforms;if(lt.useProgram(gn.program)&&(Ki=!0,en=!0,Zs=!0),Y.id!==b&&(b=Y.id,en=!0),Ki||_!==T){lt.buffers.depth.getReversed()?(Z.copy(T.projectionMatrix),lf(Z),cf(Z),ve.setValue(L,"projectionMatrix",Z)):ve.setValue(L,"projectionMatrix",T.projectionMatrix),ve.setValue(L,"viewMatrix",T.matrixWorldInverse);const ti=ve.map.cameraPosition;ti!==void 0&&ti.setValue(L,xt.setFromMatrixPosition(T.matrixWorld)),yt.logarithmicDepthBuffer&&ve.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ve.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,en=!0,Zs=!0)}if(k.isSkinnedMesh){ve.setOptional(L,k,"bindMatrix"),ve.setOptional(L,k,"bindMatrixInverse");const hn=k.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),ve.setValue(L,"boneTexture",hn.boneTexture,R))}k.isBatchedMesh&&(ve.setOptional(L,k,"batchingTexture"),ve.setValue(L,"batchingTexture",k._matricesTexture,R),ve.setOptional(L,k,"batchingIdTexture"),ve.setValue(L,"batchingIdTexture",k._indirectTexture,R),ve.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&ve.setValue(L,"batchingColorTexture",k._colorsTexture,R));const Ks=q.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&Ht.update(k,q,gn),(en||kt.receiveShadow!==k.receiveShadow)&&(kt.receiveShadow=k.receiveShadow,ve.setValue(L,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(bn.envMap.value=Bt,bn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),en&&(ve.setValue(L,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&yd(bn,Zs),ft&&Y.fog===!0&&Mt.refreshFogUniforms(bn,ft),Mt.refreshMaterialUniforms(bn,Y,z,K,p.state.transmissionRenderTarget[T.id]),Ta.upload(L,yc(kt),bn,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ta.upload(L,yc(kt),bn,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ve.setValue(L,"center",k.center),ve.setValue(L,"modelViewMatrix",k.modelViewMatrix),ve.setValue(L,"normalMatrix",k.normalMatrix),ve.setValue(L,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const hn=Y.uniformsGroups;for(let ti=0,ei=hn.length;ti<ei;ti++){const Sc=hn[ti];O.update(Sc,gn),O.bind(Sc,gn)}}return gn}function yd(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Md(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,B,q){Et.get(T.texture).__webglTexture=B,Et.get(T.depthTexture).__webglTexture=q;const Y=Et.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){const q=Et.get(T);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,q=0){D=T,E=B,A=q;let Y=!0,k=null,ft=!1,At=!1;if(T){const Bt=Et.get(T);if(Bt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Bt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Bt.__hasExternalTextures)R.rebindTextures(T,Et.get(T.texture).__webglTexture,Et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const zt=T.depthTexture;if(Bt.__boundDepthTexture!==zt){if(zt!==null&&Et.has(zt)&&(T.width!==zt.image.width||T.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const $t=T.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(At=!0);const qt=Et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?k=qt[B][q]:k=qt[B],ft=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?k=Et.get(T).__webglMultisampledFramebuffer:Array.isArray(qt)?k=qt[q]:k=qt,C.copy(T.viewport),U.copy(T.scissor),N=T.scissorTest}else C.copy(vt).multiplyScalar(z).floor(),U.copy(H).multiplyScalar(z).floor(),N=mt;if(lt.bindFramebuffer(L.FRAMEBUFFER,k)&&Y&&lt.drawBuffers(T,k),lt.viewport(C),lt.scissor(U),lt.setScissorTest(N),ft){const Bt=Et.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Bt.__webglTexture,q)}else if(At){const Bt=Et.get(T.texture),$t=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.__webglTexture,q||0,$t)}b=-1},this.readRenderTargetPixels=function(T,B,q,Y,k,ft,At){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Ot=Ot[At]),Ot){lt.bindFramebuffer(L.FRAMEBUFFER,Ot);try{const Bt=T.texture,$t=Bt.format,qt=Bt.type;if(!yt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-k&&L.readPixels(B,q,Y,k,Vt.convert($t),Vt.convert(qt),ft)}finally{const Bt=D!==null?Et.get(D).__webglFramebuffer:null;lt.bindFramebuffer(L.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,B,q,Y,k,ft,At){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Ot=Ot[At]),Ot){const Bt=T.texture,$t=Bt.format,qt=Bt.type;if(!yt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-k){lt.bindFramebuffer(L.FRAMEBUFFER,Ot);const zt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),L.readPixels(B,q,Y,k,Vt.convert($t),Vt.convert(qt),0);const ae=D!==null?Et.get(D).__webglFramebuffer:null;lt.bindFramebuffer(L.FRAMEBUFFER,ae);const me=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await of(L,me,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.deleteBuffer(zt),L.deleteSync(me),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,q=0){T.isTexture!==!0&&(cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-q),k=Math.floor(T.image.width*Y),ft=Math.floor(T.image.height*Y),At=B!==null?B.x:0,Ot=B!==null?B.y:0;R.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,At,Ot,k,ft),lt.unbindTexture()},this.copyTextureToTexture=function(T,B,q=null,Y=null,k=0){T.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],B=arguments[2],k=arguments[3]||0,q=null);let ft,At,Ot,Bt,$t,qt,zt,ae,me;const ge=T.isCompressedTexture?T.mipmaps[k]:T.image;q!==null?(ft=q.max.x-q.min.x,At=q.max.y-q.min.y,Ot=q.isBox3?q.max.z-q.min.z:1,Bt=q.min.x,$t=q.min.y,qt=q.isBox3?q.min.z:0):(ft=ge.width,At=ge.height,Ot=ge.depth||1,Bt=0,$t=0,qt=0),Y!==null?(zt=Y.x,ae=Y.y,me=Y.z):(zt=0,ae=0,me=0);const Ye=Vt.convert(B.format),ce=Vt.convert(B.type);let kt;B.isData3DTexture?(R.setTexture3D(B,0),kt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),kt=L.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),kt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const On=L.getParameter(L.UNPACK_ROW_LENGTH),he=L.getParameter(L.UNPACK_IMAGE_HEIGHT),gn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ki=L.getParameter(L.UNPACK_SKIP_ROWS),en=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ge.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bt),L.pixelStorei(L.UNPACK_SKIP_ROWS,$t),L.pixelStorei(L.UNPACK_SKIP_IMAGES,qt);const Zs=T.isDataArrayTexture||T.isData3DTexture,ve=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const bn=Et.get(T),Ks=Et.get(B),hn=Et.get(bn.__renderTarget),ti=Et.get(Ks.__renderTarget);lt.bindFramebuffer(L.READ_FRAMEBUFFER,hn.__webglFramebuffer),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<Ot;ei++)Zs&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(T).__webglTexture,k,qt+ei),T.isDepthTexture?(ve&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(B).__webglTexture,k,me+ei),L.blitFramebuffer(Bt,$t,ft,At,zt,ae,ft,At,L.DEPTH_BUFFER_BIT,L.NEAREST)):ve?L.copyTexSubImage3D(kt,k,zt,ae,me+ei,Bt,$t,ft,At):L.copyTexSubImage2D(kt,k,zt,ae,me+ei,Bt,$t,ft,At);lt.bindFramebuffer(L.READ_FRAMEBUFFER,null),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ve?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(kt,k,zt,ae,me,ft,At,Ot,Ye,ce,ge.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(kt,k,zt,ae,me,ft,At,Ot,Ye,ge.data):L.texSubImage3D(kt,k,zt,ae,me,ft,At,Ot,Ye,ce,ge):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,k,zt,ae,ft,At,Ye,ce,ge.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,k,zt,ae,ge.width,ge.height,Ye,ge.data):L.texSubImage2D(L.TEXTURE_2D,k,zt,ae,ft,At,Ye,ce,ge);L.pixelStorei(L.UNPACK_ROW_LENGTH,On),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,he),L.pixelStorei(L.UNPACK_SKIP_PIXELS,gn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ki),L.pixelStorei(L.UNPACK_SKIP_IMAGES,en),k===0&&B.generateMipmaps&&L.generateMipmap(kt),lt.unbindTexture()},this.copyTextureToTexture3D=function(T,B,q=null,Y=null,k=0){return T.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],B=arguments[3],k=arguments[4]||0),cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,q,Y,k)},this.initRenderTarget=function(T){Et.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){E=0,A=0,D=null,lt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class nc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new nc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gv extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class vv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bl,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new I;class Ia{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ia(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ic extends mi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let us;const er=new I,ds=new I,fs=new I,ps=new ot,nr=new ot,Vu=new Qt,Kr=new I,ir=new I,jr=new I,xh=new ot,bo=new ot,_h=new ot;class Wu extends be{constructor(t=new ic){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vv(e,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new Ia(n,3,0,!1)),us.setAttribute("uv",new Ia(n,2,3,!1))}this.geometry=us,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Vu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Jr(Kr.set(-.5,-.5,0),fs,a,ds,i,r),Jr(ir.set(.5,-.5,0),fs,a,ds,i,r),Jr(jr.set(.5,.5,0),fs,a,ds,i,r),xh.set(0,0),bo.set(1,0),_h.set(1,1);let o=t.ray.intersectTriangle(Kr,ir,jr,!1,er);if(o===null&&(Jr(ir.set(-.5,.5,0),fs,a,ds,i,r),bo.set(0,1),o=t.ray.intersectTriangle(Kr,jr,ir,!1,er),o===null))return;const l=t.ray.origin.distanceTo(er);l<t.near||l>t.far||e.push({distance:l,point:er.clone(),uv:fn.getInterpolation(er,Kr,ir,jr,xh,bo,_h,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Jr(s,t,e,n,i,r){ps.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(nr.x=r*ps.x-i*ps.y,nr.y=i*ps.x+r*ps.y):nr.copy(ps),s.copy(t),s.x+=nr.x,s.y+=nr.y,s.applyMatrix4(Vu)}class Os extends Ve{constructor(t=null,e=1,n=1,i,r,a,o,l,c=ln,h=ln,f,d){super(null,a,o,l,c,h,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Al extends de{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ms=new Qt,yh=new Qt,Qr=[],Mh=new Vi,xv=new Qt,sr=new jt,rr=new Wi;class Kn extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Al(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Mh.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(Mh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),rr.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),t.ray.intersectsSphere(rr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ms),yh.multiplyMatrices(n,ms),sr.matrixWorld=yh,sr.raycast(t,Qr);for(let a=0,o=Qr.length;a<o;a++){const l=Qr[a];l.instanceId=r,l.object=this,e.push(l)}Qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Al(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Os(new Float32Array(i*this.count),i,this.count,Yl,Pn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Xu extends mi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ua=new I,Na=new I,Sh=new Qt,ar=new Jl,ta=new Wi,To=new I,wh=new I;class _v extends be{constructor(t=new fe,e=new Xu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ua.fromBufferAttribute(e,i-1),Na.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ua.distanceTo(Na);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(i),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Sh.copy(i).invert(),ar.copy(t.ray).applyMatrix4(Sh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=u,g=m-1;v<g;v+=c){const p=h.getX(v),S=h.getX(v+1),M=ea(this,t,ar,l,p,S);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(u),p=ea(this,t,ar,l,v,g);p&&e.push(p)}}else{const u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=u,g=m-1;v<g;v+=c){const p=ea(this,t,ar,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=ea(this,t,ar,l,m-1,u);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ea(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(Ua.fromBufferAttribute(a,i),Na.fromBufferAttribute(a,r),e.distanceSqToSegment(Ua,Na,To,wh)>n)return;To.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(To);if(!(l<t.near||l>t.far))return{distance:l,point:wh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const bh=new I,Th=new I;class yv extends _v{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)bh.fromBufferAttribute(e,i),Th.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bh.distanceTo(Th);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $u extends mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Eh=new Qt,Cl=new Jl,na=new Wi,ia=new I;class sc extends be{constructor(t=new fe,e=new $u){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;Eh.copy(i).invert(),Cl.copy(t.ray).applyMatrix4(Eh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=d,v=u;m<v;m++){const g=c.getX(m);ia.fromBufferAttribute(f,g),Ah(ia,g,l,i,t,e,this)}}else{const d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=d,v=u;m<v;m++)ia.fromBufferAttribute(f,m),Ah(ia,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ah(s,t,e,n,i,r,a){const o=Cl.distanceSqToPoint(s);if(o<e){const l=new I;Cl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Mv extends Ve{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,u=(a-h)/d;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ot:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],r=[],a=[],o=new I,l=new Qt;for(let u=0;u<=t;u++){const m=u/t;i[u]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ie(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Ie(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],u*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class rc extends Nn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sv extends rc{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ac(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,i(a,o,d,u)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const sa=new I,Eo=new ac,Ao=new ac,Co=new ac;class wv extends Nn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(sa.subVectors(i[0],i[1]).add(i[0]),c=sa);const f=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(sa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=sa),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Eo.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,v,g),Ao.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,v,g),Co.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Eo.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Ao.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Co.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Eo.calc(l),Ao.calc(l),Co.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ch(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function bv(s,t){const e=1-s;return e*e*t}function Tv(s,t){return 2*(1-s)*s*t}function Ev(s,t){return s*s*t}function ur(s,t,e,n){return bv(s,t)+Tv(s,e)+Ev(s,n)}function Av(s,t){const e=1-s;return e*e*e*t}function Cv(s,t){const e=1-s;return 3*e*e*s*t}function Rv(s,t){return 3*(1-s)*s*s*t}function Pv(s,t){return s*s*s*t}function dr(s,t,e,n,i){return Av(s,t)+Cv(s,e)+Rv(s,n)+Pv(s,i)}class qu extends Nn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,i.x,r.x,a.x,o.x),dr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lv extends Nn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,i.x,r.x,a.x,o.x),dr(t,i.y,r.y,a.y,o.y),dr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yu extends Nn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dv extends Nn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zu extends Nn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ur(t,i.x,r.x,a.x),ur(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Iv extends Nn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ur(t,i.x,r.x,a.x),ur(t,i.y,r.y,a.y),ur(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ku extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(Ch(o,l.x,c.x,h.x,f.x),Ch(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ot().fromArray(i))}return this}}var Rl=Object.freeze({__proto__:null,ArcCurve:Sv,CatmullRomCurve3:wv,CubicBezierCurve:qu,CubicBezierCurve3:Lv,EllipseCurve:rc,LineCurve:Yu,LineCurve3:Dv,QuadraticBezierCurve:Zu,QuadraticBezierCurve3:Iv,SplineCurve:Ku});class Uv extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Rl[i.type]().fromJSON(i))}return this}}class Rh extends Uv{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yu(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Zu(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new qu(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ku(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new rc(t,e,n,i,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ga extends fe{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ie(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,f=new I,d=new ot,u=new I,m=new I,v=new I;let g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,u.x=p*1,u.y=-g,u.z=p*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(m)}for(let S=0;S<=e;S++){const M=n+S*h*i,x=Math.sin(M),P=Math.cos(M);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*x,f.y=t[E].y,f.z=t[E].x*P,a.push(f.x,f.y,f.z),d.x=S/e,d.y=E/(t.length-1),o.push(d.x,d.y);const A=l[3*E+0]*x,D=l[3*E+1],b=l[3*E+0]*P;c.push(A,D,b)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const x=M+S*t.length,P=x,E=x+t.length,A=x+t.length+1,D=x+1;r.push(P,E,D),r.push(A,D,E)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ga(t.points,t.segments,t.phiStart,t.phiLength)}}class Dn extends fe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],d=[],u=[];let m=0;const v=[],g=n/2;let p=0;S(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(u,2));function S(){const x=new I,P=new I;let E=0;const A=(e-t)/n;for(let D=0;D<=r;D++){const b=[],_=D/r,C=_*(e-t)+t;for(let U=0;U<=i;U++){const N=U/i,G=N*l+o,X=Math.sin(G),F=Math.cos(G);P.x=C*X,P.y=-_*n+g,P.z=C*F,f.push(P.x,P.y,P.z),x.set(X,A,F).normalize(),d.push(x.x,x.y,x.z),u.push(N,1-_),b.push(m++)}v.push(b)}for(let D=0;D<i;D++)for(let b=0;b<r;b++){const _=v[b][D],C=v[b+1][D],U=v[b+1][D+1],N=v[b][D+1];(t>0||b!==0)&&(h.push(_,C,N),E+=3),(e>0||b!==r-1)&&(h.push(C,U,N),E+=3)}c.addGroup(p,E,0),p+=E}function M(x){const P=m,E=new ot,A=new I;let D=0;const b=x===!0?t:e,_=x===!0?1:-1;for(let U=1;U<=i;U++)f.push(0,g*_,0),d.push(0,_,0),u.push(.5,.5),m++;const C=m;for(let U=0;U<=i;U++){const G=U/i*l+o,X=Math.cos(G),F=Math.sin(G);A.x=b*F,A.y=g*_,A.z=b*X,f.push(A.x,A.y,A.z),d.push(0,_,0),E.x=X*.5+.5,E.y=F*.5*_+.5,u.push(E.x,E.y),m++}for(let U=0;U<i;U++){const N=P+U,G=C+U;x===!0?h.push(G,G+1,N):h.push(G+1,G,N),D+=3}c.addGroup(p,D,x===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ar extends Dn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ar(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oc extends fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const M=new I,x=new I,P=new I;for(let E=0;E<e.length;E+=3)u(e[E+0],M),u(e[E+1],x),u(e[E+2],P),l(M,x,P,S)}function l(S,M,x,P){const E=P+1,A=[];for(let D=0;D<=E;D++){A[D]=[];const b=S.clone().lerp(x,D/E),_=M.clone().lerp(x,D/E),C=E-D;for(let U=0;U<=C;U++)U===0&&D===E?A[D][U]=b:A[D][U]=b.clone().lerp(_,U/C)}for(let D=0;D<E;D++)for(let b=0;b<2*(E-D)-1;b++){const _=Math.floor(b/2);b%2===0?(d(A[D][_+1]),d(A[D+1][_]),d(A[D][_])):(d(A[D][_+1]),d(A[D+1][_+1]),d(A[D+1][_]))}}function c(S){const M=new I;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(S),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){const S=new I;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];const x=g(S)/2/Math.PI+.5,P=p(S)/Math.PI+.5;a.push(x,1-P)}m(),f()}function f(){for(let S=0;S<a.length;S+=6){const M=a[S+0],x=a[S+2],P=a[S+4],E=Math.max(M,x,P),A=Math.min(M,x,P);E>.9&&A<.1&&(M<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),P<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function u(S,M){const x=S*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function m(){const S=new I,M=new I,x=new I,P=new I,E=new ot,A=new ot,D=new ot;for(let b=0,_=0;b<r.length;b+=9,_+=6){S.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),E.set(a[_+0],a[_+1]),A.set(a[_+2],a[_+3]),D.set(a[_+4],a[_+5]),P.copy(S).add(M).add(x).divideScalar(3);const C=g(P);v(E,_+0,S,C),v(A,_+2,M,C),v(D,_+4,x,C)}}function v(S,M,x,P){P<0&&S.x===1&&(a[M]=S.x-1),x.x===0&&x.z===0&&(a[M]=P/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.vertices,t.indices,t.radius,t.details)}}class ju extends Rh{constructor(t){super(t),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Rh().fromJSON(i))}return this}}const Nv={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Ju(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,d,u;if(n&&(r=kv(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let m=e;m<i;m+=e)f=s[m],d=s[m+1],f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);u=Math.max(c-o,h-l),u=u!==0?32767/u:0}return Sr(r,a,e,o,l,u,0),a}};function Ju(s,t,e,n,i){let r,a;if(i===jv(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Ph(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Ph(r,s[r],s[r+1],a);return a&&Ha(a,a.next)&&(br(a),a=a.next),a}function ki(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ha(e,e.next)||Me(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Xv(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Ov(s,n,i,r):Fv(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),br(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Bv(ki(s),t,e),Sr(s,t,e,n,i,r,2)):a===2&&zv(s,t,e,n,i,r):Sr(ki(s),t,e,n,i,r,1);break}}}function Fv(s){const t=s.prev,e=s,n=s.next;if(Me(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,d=i>r?i>a?i:a:r>a?r:a,u=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&Ms(i,o,r,l,a,c,m.x,m.y)&&Me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ov(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Me(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,f=r.y,d=a.y,u=o<l?o<c?o:c:l<c?l:c,m=h<f?h<d?h:d:f<d?f:d,v=o>l?o>c?o:c:l>c?l:c,g=h>f?h>d?h:d:f>d?f:d,p=Pl(u,m,t,e,n),S=Pl(v,g,t,e,n);let M=s.prevZ,x=s.nextZ;for(;M&&M.z>=p&&x&&x.z<=S;){if(M.x>=u&&M.x<=v&&M.y>=m&&M.y<=g&&M!==i&&M!==a&&Ms(o,h,l,f,c,d,M.x,M.y)&&Me(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Ms(o,h,l,f,c,d,x.x,x.y)&&Me(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=v&&M.y>=m&&M.y<=g&&M!==i&&M!==a&&Ms(o,h,l,f,c,d,M.x,M.y)&&Me(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=S;){if(x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Ms(o,h,l,f,c,d,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Bv(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Ha(i,r)&&Qu(i,n,n.next,r)&&wr(i,r)&&wr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),br(n),br(n.next),n=s=r),n=n.next}while(n!==s);return ki(n)}function zv(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yv(a,o)){let l=td(a,o);a=ki(a,a.next),l=ki(l,l.next),Sr(a,t,e,n,i,r,0),Sr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function kv(s,t,e,n){const i=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Ju(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(qv(c));for(i.sort(Gv),r=0;r<i.length;r++)e=Hv(i[r],e);return e}function Gv(s,t){return s.x-t.x}function Hv(s,t){const e=Vv(s,t);if(!e)return t;const n=td(e,s);return ki(n,n.next),ki(e,e.next)}function Vv(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,f;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Ms(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),wr(e,s)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&Wv(i,e)))&&(i=e,h=f)),e=e.next;while(e!==o);return i}function Wv(s,t){return Me(s.prev,s,t.prev)<0&&Me(t.next,s,s.next)<0}function Xv(s,t,e,n){let i=s;do i.z===0&&(i.z=Pl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,$v(i)}function $v(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Pl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function qv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ms(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Yv(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Zv(s,t)&&(wr(s,t)&&wr(t,s)&&Kv(s,t)&&(Me(s.prev,s,t.prev)||Me(s,t.prev,t))||Ha(s,t)&&Me(s.prev,s,s.next)>0&&Me(t.prev,t,t.next)>0)}function Me(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ha(s,t){return s.x===t.x&&s.y===t.y}function Qu(s,t,e,n){const i=aa(Me(s,t,e)),r=aa(Me(s,t,n)),a=aa(Me(e,n,s)),o=aa(Me(e,n,t));return!!(i!==r&&a!==o||i===0&&ra(s,e,t)||r===0&&ra(s,n,t)||a===0&&ra(e,s,n)||o===0&&ra(e,t,n))}function ra(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function aa(s){return s>0?1:s<0?-1:0}function Zv(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Qu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function wr(s,t){return Me(s.prev,s,s.next)<0?Me(s,t,s.next)>=0&&Me(s,s.prev,t)>=0:Me(s,t,s.prev)<0||Me(s,s.next,t)<0}function Kv(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function td(s,t){const e=new Ll(s.i,s.x,s.y),n=new Ll(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ph(s,t,e,n){const i=new Ll(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function br(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ll(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jv(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class fr{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return fr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Lh(t),Dh(n,t);let a=t.length;e.forEach(Lh);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Dh(n,e[l]);const o=Nv.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Lh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Dh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class lc extends fe{constructor(t=new ju([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Jt(i,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Jv;let M,x=!1,P,E,A,D;p&&(M=p.getSpacedPoints(h),x=!0,d=!1,P=p.computeFrenetFrames(h,!1),E=new I,A=new I,D=new I),d||(g=0,u=0,m=0,v=0);const b=o.extractPoints(c);let _=b.shape;const C=b.holes;if(!fr.isClockWise(_)){_=_.reverse();for(let J=0,at=C.length;J<at;J++){const L=C[J];fr.isClockWise(L)&&(C[J]=L.reverse())}}const N=fr.triangulateShape(_,C),G=_;for(let J=0,at=C.length;J<at;J++){const L=C[J];_=_.concat(L)}function X(J,at,L){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(at,L)}const F=_.length,K=N.length;function z(J,at,L){let pt,et,yt;const lt=J.x-at.x,It=J.y-at.y,Et=L.x-J.x,R=L.y-J.y,w=lt*lt+It*It,W=lt*R-It*Et;if(Math.abs(W)>Number.EPSILON){const Q=Math.sqrt(w),rt=Math.sqrt(Et*Et+R*R),tt=at.x-It/Q,Dt=at.y+lt/Q,Mt=L.x-R/rt,Ct=L.y+Et/rt,Zt=((Mt-tt)*R-(Ct-Dt)*Et)/(lt*R-It*Et);pt=tt+lt*Zt-J.x,et=Dt+It*Zt-J.y;const ut=pt*pt+et*et;if(ut<=2)return new ot(pt,et);yt=Math.sqrt(ut/2)}else{let Q=!1;lt>Number.EPSILON?Et>Number.EPSILON&&(Q=!0):lt<-Number.EPSILON?Et<-Number.EPSILON&&(Q=!0):Math.sign(It)===Math.sign(R)&&(Q=!0),Q?(pt=-It,et=lt,yt=Math.sqrt(w)):(pt=lt,et=It,yt=Math.sqrt(w/2))}return new ot(pt/yt,et/yt)}const st=[];for(let J=0,at=G.length,L=at-1,pt=J+1;J<at;J++,L++,pt++)L===at&&(L=0),pt===at&&(pt=0),st[J]=z(G[J],G[L],G[pt]);const dt=[];let vt,H=st.concat();for(let J=0,at=C.length;J<at;J++){const L=C[J];vt=[];for(let pt=0,et=L.length,yt=et-1,lt=pt+1;pt<et;pt++,yt++,lt++)yt===et&&(yt=0),lt===et&&(lt=0),vt[pt]=z(L[pt],L[yt],L[lt]);dt.push(vt),H=H.concat(vt)}for(let J=0;J<g;J++){const at=J/g,L=u*Math.cos(at*Math.PI/2),pt=m*Math.sin(at*Math.PI/2)+v;for(let et=0,yt=G.length;et<yt;et++){const lt=X(G[et],st[et],pt);Z(lt.x,lt.y,-L)}for(let et=0,yt=C.length;et<yt;et++){const lt=C[et];vt=dt[et];for(let It=0,Et=lt.length;It<Et;It++){const R=X(lt[It],vt[It],pt);Z(R.x,R.y,-L)}}}const mt=m+v;for(let J=0;J<F;J++){const at=d?X(_[J],H[J],mt):_[J];x?(A.copy(P.normals[0]).multiplyScalar(at.x),E.copy(P.binormals[0]).multiplyScalar(at.y),D.copy(M[0]).add(A).add(E),Z(D.x,D.y,D.z)):Z(at.x,at.y,0)}for(let J=1;J<=h;J++)for(let at=0;at<F;at++){const L=d?X(_[at],H[at],mt):_[at];x?(A.copy(P.normals[J]).multiplyScalar(L.x),E.copy(P.binormals[J]).multiplyScalar(L.y),D.copy(M[J]).add(A).add(E),Z(D.x,D.y,D.z)):Z(L.x,L.y,f/h*J)}for(let J=g-1;J>=0;J--){const at=J/g,L=u*Math.cos(at*Math.PI/2),pt=m*Math.sin(at*Math.PI/2)+v;for(let et=0,yt=G.length;et<yt;et++){const lt=X(G[et],st[et],pt);Z(lt.x,lt.y,f+L)}for(let et=0,yt=C.length;et<yt;et++){const lt=C[et];vt=dt[et];for(let It=0,Et=lt.length;It<Et;It++){const R=X(lt[It],vt[It],pt);x?Z(R.x,R.y+M[h-1].y,M[h-1].x+L):Z(R.x,R.y,f+L)}}}V(),$();function V(){const J=i.length/3;if(d){let at=0,L=F*at;for(let pt=0;pt<K;pt++){const et=N[pt];ht(et[2]+L,et[1]+L,et[0]+L)}at=h+g*2,L=F*at;for(let pt=0;pt<K;pt++){const et=N[pt];ht(et[0]+L,et[1]+L,et[2]+L)}}else{for(let at=0;at<K;at++){const L=N[at];ht(L[2],L[1],L[0])}for(let at=0;at<K;at++){const L=N[at];ht(L[0]+F*h,L[1]+F*h,L[2]+F*h)}}n.addGroup(J,i.length/3-J,0)}function $(){const J=i.length/3;let at=0;ct(G,at),at+=G.length;for(let L=0,pt=C.length;L<pt;L++){const et=C[L];ct(et,at),at+=et.length}n.addGroup(J,i.length/3-J,1)}function ct(J,at){let L=J.length;for(;--L>=0;){const pt=L;let et=L-1;et<0&&(et=J.length-1);for(let yt=0,lt=h+g*2;yt<lt;yt++){const It=F*yt,Et=F*(yt+1),R=at+pt+It,w=at+et+It,W=at+et+Et,Q=at+pt+Et;xt(R,w,W,Q)}}}function Z(J,at,L){l.push(J),l.push(at),l.push(L)}function ht(J,at,L){_t(J),_t(at),_t(L);const pt=i.length/3,et=S.generateTopUV(n,i,pt-3,pt-2,pt-1);St(et[0]),St(et[1]),St(et[2])}function xt(J,at,L,pt){_t(J),_t(at),_t(pt),_t(at),_t(L),_t(pt);const et=i.length/3,yt=S.generateSideWallUV(n,i,et-6,et-3,et-2,et-1);St(yt[0]),St(yt[1]),St(yt[3]),St(yt[1]),St(yt[2]),St(yt[3])}function _t(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function St(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qv(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Rl[i.type]().fromJSON(i)),new lc(n,t.options)}}const Jv={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[i*3],u=t[i*3+1],m=t[i*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-f),new ot(d,1-m),new ot(v,1-p)]:[new ot(o,1-l),new ot(h,1-f),new ot(u,1-m),new ot(g,1-p)]}};function Qv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class cc extends oc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cc(t.radius,t.detail)}}class Bs extends fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new I,d=new I,u=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const S=[],M=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const E=P/e;f.x=-t*Math.cos(i+E*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(i+E*r)*Math.sin(a+M*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),g.push(E+x,1-M),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const M=h[p][S+1],x=h[p][S],P=h[p+1][S],E=h[p+1][S+1];(p!==0||a>0)&&u.push(M,x,E),(p!==n-1||l<Math.PI)&&u.push(x,P,E)}this.setIndex(u),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class tx extends Ae{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Xt extends mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ih extends Xt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class hc extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ex extends hc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ro=new Qt,Uh=new I,Nh=new I;class ed{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ql,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uh),Nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nh),e.updateMatrixWorld(),Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class nx extends ed{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=La*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ix extends hc{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class sx extends ed{constructor(){super(new tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rx extends hc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new sx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ax{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Fh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Fh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hl);const nd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class $s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ox=new tc(-1,1,1,-1,0,1);class lx extends fe{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}}const cx=new lx;class uc{constructor(t){this._mesh=new jt(cx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ox)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class hx extends $s{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Mr.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new uc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Oh extends $s{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class ux extends $s{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class dx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ot);this._width=n.width,this._height=n.height,e=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hx(nd),this.copyPass.material.blending=qn,this.clock=new ax}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Oh!==void 0&&(a instanceof Oh?n=!0:a instanceof ux&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const fx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class px extends $s{constructor(){super();const t=fx;this.uniforms=Mr.clone(t.uniforms),this.material=new tx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new uc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ou?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===lu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===uu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class mx extends $s{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Nt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const gx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class zs extends $s{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new Nt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,a,{type:wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new pn(r,a,{type:wn});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new pn(r,a,{type:wn});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=gx;this.highPassUniforms=Mr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ot(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=nd;this.copyUniforms=Mr.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Rs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Nt,this.oldClearAlpha=1,this.basic=new pi,this.fsQuad=new uc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=zs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=zs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}zs.BlurDirectionX=new ot(1,0);zs.BlurDirectionY=new ot(0,1);const Lt=Math.PI/180,ie=.514444,Un=.3048,dc=.00508,Ii=9.80665,Bh=1.225,gt=(s,t,e)=>s<t?t:s>e?e:s,_e=(s,t,e)=>s+(t-s)*e,vx=s=>s*s;function xe(s,t,e){const n=gt((e-s)/(t-s),0,1);return n*n*(3-2*n)}const Dl=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n));function Fa(s){for(;s>Math.PI;)s-=2*Math.PI;for(;s<-Math.PI;)s+=2*Math.PI;return s}function gs(s,t){if(s<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(s<=t[e][0]){const[n,i]=t[e-1],[r,a]=t[e];return i+(a-i)*(s-n)/(r-n)}return t[t.length-1][1]}function Je(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function xx(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function oa(s,t,e){let n=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function Va(s,t,e=0){const n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*r*(r*(r*6-15)+10),l=a*a*a*(a*(a*6-15)+10),c=oa(n,i,e),h=oa(n+1,i,e),f=oa(n,i+1,e),d=oa(n+1,i+1,e);return(c+(h-c)*o+(f-c)*l+(c-h-f+d)*o*l)*2-1}function Gi(s,t,e,n=0){let i=.5,r=0,a=0;for(let o=0;o<e;o++)r+=i*Va(s,t,n+o*17),a+=i,s=s*2.03+11.7,t=t*2.03-5.3,i*=.5;return r/a}const ze=(s,t=0)=>Va(s,t*.37+.5,t);function Cr(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new fe;let c=0;for(let h=0;h<s.length;++h){const f=s[h];let d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in f.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0;const f=[];for(let d=0;d<s.length;++d){const u=s[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(f)}for(const h in r){const f=zh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let v=0;v<a[h].length;++v)u.push(a[h][v][d]);const m=zh(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function zh(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new de(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<e;m++){const v=h.getComponent(d,m);o.setComponent(d+f,m,v)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function Oi(s,t={}){const e=t.closed!==!1,n=s.length,i=s[0].length,r=e?i+1:i,a=new Float32Array(n*r*3),o=new Float32Array(n*r*2);for(let d=0;d<n;d++)for(let u=0;u<r;u++){const m=s[d][u%i],v=d*r+u;a[v*3]=m.x,a[v*3+1]=m.y,a[v*3+2]=m.z;const g=t.uv?t.uv(d,u,m):[d/(n-1),u/(r-1)];o[v*2]=g[0],o[v*2+1]=g[1]}const l=[];for(let d=0;d<n-1;d++)for(let u=0;u<r-1;u++){const m=d*r+u,v=m+1,g=m+r,p=g+1;l.push(m,g,v,v,g,p)}let c=new fe;if(c.setAttribute("position",new de(a,3)),c.setAttribute("uv",new de(o,2)),c.setIndex(l),c.computeVertexNormals(),e){const d=c.getAttribute("normal");for(let u=0;u<n;u++){const m=u*r,v=m+r-1,g=d.getX(m)+d.getX(v),p=d.getY(m)+d.getY(v),S=d.getZ(m)+d.getZ(v),M=Math.hypot(g,p,S)||1;d.setXYZ(m,g/M,p/M,S/M),d.setXYZ(v,g/M,p/M,S/M)}}const h=[c.toNonIndexed()],f=(d,u)=>{const m=new I;d.forEach(S=>m.add(S)),m.multiplyScalar(1/i);const v=[],g=[];for(let S=0;S<i;S++){const M=d[S],x=d[(S+1)%i];v.push(m.x,m.y,m.z,M.x,M.y,M.z,x.x,x.y,x.z);for(const P of[m,M,x]){const E=t.uv?t.uv(u,0,P):[0,0];g.push(E[0],E[1])}}const p=new fe;p.setAttribute("position",new Jt(v,3)),p.setAttribute("uv",new Jt(g,2)),p.computeVertexNormals(),h.push(p)};return t.capStart&&f(s[0],0),t.capEnd&&f(s[n-1],n-1),h.length>1?c=Cr(h):c=h[0],c}function Ut(s=0,t=0,e=0,n=0,i=0,r=0,a=1,o=1,l=1){return new Qt().compose(new I(s,t,e),new Ke().setFromEuler(new je(n,i,r)),new I(a,o,l))}class mn{constructor(){y(this,"map",new Map)}add(t,e,n){let i=t.index?t.toNonIndexed():t.clone();n&&i.applyMatrix4(n);for(const r of Object.keys(i.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&i.deleteAttribute(r);return i.getAttribute("uv")||i.setAttribute("uv",new de(new Float32Array(i.getAttribute("position").count*2),2)),i.getAttribute("normal")||i.computeVertexNormals(),this.map.has(e)||this.map.set(e,[]),this.map.get(e).push(i),this}build(t,e={}){const n=[];for(const[i,r]of this.map){const a=new jt(Cr(r),i);r.forEach(o=>o.dispose()),a.castShadow=!!e.cast,a.receiveShadow=!!e.receive,e.name&&(a.name=e.name),t.add(a),n.push(a)}return this.map.clear(),n}}function Wt(s,t,e){return new Xi(s,t,e)}function ye(s,t,e,n=16){return new Dn(s,t,e,n)}function li(s,t=40){const e=new Ga(s.map(([n,i])=>new ot(n,i)),t);return e.rotateX(Math.PI/2),e}function Fn(s,t,e,n=!0){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const r=new Mv(i);return n&&(r.colorSpace=ke),r.anisotropy=8,r}const Mn=37.6,fc="#0a1c38",Wa="#f26a1b",pc="#f3f4f5";function _x(s,t,e,n){const i=d=>d/Mn*t,r=d=>(1-d)*e,a=e/(Math.PI*1.98);s.fillStyle=n?"#808080":pc,s.fillRect(0,0,t,e);const o=d=>.37+.2*Math.pow(Math.max(0,(d-22)/15.6),1.6);if(!n){s.fillStyle=fc,s.beginPath(),s.moveTo(0,e);for(let u=0;u<=Mn;u+=.4)s.lineTo(i(u),r(o(u)*Math.min(1,.25+u/4)));s.lineTo(t,e),s.fill(),s.strokeStyle=Wa,s.lineWidth=e*.012,s.beginPath();for(let u=0;u<=Mn;u+=.4){const m=r(o(u)*Math.min(1,.25+u/4))-e*.016;u===0?s.moveTo(i(u),m):s.lineTo(i(u),m)}s.stroke();const d=s.createLinearGradient(0,r(.3),0,e);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,0.28)"),s.fillStyle=d,s.fillRect(0,r(.3),t,e)}s.strokeStyle=n?"#5a5a5a":"rgba(40,50,70,0.13)",s.lineWidth=n?2:1.5;for(let d=1.2;d<Mn-.5;d+=1.28)s.beginPath(),s.moveTo(i(d),0),s.lineTo(i(d),e),s.stroke();for(const d of[.2,.47,.66,.9])s.beginPath(),s.moveTo(i(2.5),r(d)),s.lineTo(i(35),r(d)),s.stroke();if(n){s.fillStyle="#8c8c8c";for(let d=1.2;d<Mn-.5;d+=1.28)for(let u=4;u<e;u+=9)s.fillRect(i(d)+4,u,2,2)}const l=(d,u,m,v,g)=>{s.beginPath(),s.moveTo(d+g,u),s.arcTo(d+m,u,d+m,u+v,g),s.arcTo(d+m,u+v,d,u+v,g),s.arcTo(d,u+v,d,u,g),s.arcTo(d,u,d+m,u,g),s.closePath()},c=[3.9,32.3],h=[15.4,16.35];s.lineWidth=n?3:2.5,s.strokeStyle=n?"#4a4a4a":"rgba(60,70,90,0.55)";for(const d of c)l(i(d)-i(.43),r(.53)-a*.95,i(.86),a*1.9,8),s.stroke();for(const d of h)l(i(d)-i(.26),r(.56)-a*.55,i(.52),a*1.05,6),s.stroke();for(let d=5.3;d<31.2;d+=.535){if(c.some(v=>Math.abs(v-d)<.75))continue;const u=i(.25),m=a*.34;l(i(d)-u/2,r(.565)-m/2,u,m,u*.45),s.fillStyle=n?"#3c3c3c":"#0e141c",s.fill(),n||(s.strokeStyle="rgba(150,158,170,0.9)",s.lineWidth=1.5,s.stroke())}for(const d of c)l(i(d)-i(.1),r(.585)-a*.13,i(.2),a*.26,4),s.fillStyle=n?"#3c3c3c":"#0e141c",s.fill();const f=d=>{s.beginPath(),d.forEach(([u,m],v)=>v?s.lineTo(i(u),r(m)):s.moveTo(i(u),r(m))),s.closePath(),s.fillStyle=n?"#3c3c3c":"#0b1017",s.fill(),n||(s.strokeStyle="#8f96a2",s.lineWidth=2,s.stroke())};f([[1.55,.86],[2.45,.9],[2.5,.985],[1.75,.985]]),f([[2.05,.73],[2.95,.74],[2.95,.88],[1.75,.84]]),f([[3.05,.74],[3.65,.75],[3.6,.86],[3.05,.88]])}function yx(){const e=n=>Fn(2048,1024,i=>{const r=document.createElement("canvas");if(r.width=2048,r.height=512,_x(r.getContext("2d"),2048,512,n),i.drawImage(r,0,512),i.save(),i.translate(0,512),i.scale(1,-1),i.drawImage(r,0,0),i.restore(),!n){const a=o=>{i.save();const l=7.4/Mn*2048,c=.755;o?(i.translate(l+198,c*512),i.rotate(Math.PI)):i.translate(l,512+(1-c)*512),i.scale(.66,1),i.font='italic 800 74px "Helvetica Neue", Arial, sans-serif',i.fillStyle=fc,i.textBaseline="middle",i.fillText("FLARE",0,0),i.fillStyle=Wa,i.fillRect(0,44,300,7),i.restore()};a(!1),a(!0)}},!n);return{map:e(!1),bump:e(!0)}}function Mx(){return Fn(512,512,(s,t,e)=>{s.fillStyle=Wa,s.fillRect(0,0,t,e);const n=s.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,170,90,0.25)"),n.addColorStop(1,"rgba(120,30,0,0.2)"),s.fillStyle=n,s.fillRect(0,0,t,e),s.fillStyle=pc,s.beginPath(),s.moveTo(t*.02,e*.98),s.lineTo(t*.24,e*.98),s.lineTo(t*.86,e*.02),s.lineTo(t*.64,e*.02),s.fill()})}function Sx(){return Fn(128,128,(s,t,e)=>{s.fillStyle="#1b1d21",s.fillRect(0,0,t,e),s.strokeStyle="#e8e8e8",s.lineWidth=14,s.beginPath(),s.moveTo(0,e),s.lineTo(t,0),s.stroke()})}function wx(){return Fn(64,64,(s,t)=>{const e=s.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.75)"),e.addColorStop(.5,"rgba(255,255,255,0.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=e,s.fillRect(0,0,t,t)})}new Nt(fc),new Nt(Wa),new Nt(pc);function bx(s,t){return 5*t*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s*s*s-.1036*s*s*s*s)}function Il(s,t){return s<.4?t/(.4*.4)*(2*.4*s-s*s):t/((1-.4)*(1-.4))*(1-2*.4+2*.4*s-s*s)}function Ln(s,t,e){return new I(s.le.x,s.le.y,s.le.z+t*s.chord).addScaledVector(s.thick,e*s.chord)}function Bi(s,t,e){return Il(t,s.camber)+(e?1:-1)*bx(t,s.tc)}function pr(s,t,e=1){const n=[];for(let i=0;i<=t;i++){const r=e*.5*(1+Math.cos(Math.PI*i/t));n.push(Ln(s,r,Bi(s,r,!0)))}for(let i=1;i<=t;i++){const r=e*.5*(1-Math.cos(Math.PI*i/t));n.push(Ln(s,r,Bi(s,r,!1)))}return n}function Tx(s,t,e){const n=t.clone().sub(s).normalize(),i=e.clone().addScaledVector(n,-e.dot(n)).normalize(),r=new I().crossVectors(n,i);return new Qt().makeBasis(n,i,r).setPosition(s)}function mr(s,t,e,n,i){const r=d=>{const u=[];for(let v=0;v<=5;v++){const g=e+(1-e)*v/5;u.push(Ln(d,g,Bi(d,g,!0)))}for(let v=4;v>=0;v--){const g=e+(1-e)*v/5;u.push(Ln(d,g,Bi(d,g,!1)))}return u.push(Ln(d,e-.022,Il(e,d.camber))),u},a=[r(s),r(t)],o=Oi(a,{capStart:!0,capEnd:!0,uv:i?(d,u,m)=>i(m):void 0}),l=d=>Ln(d,e+.02,Il(e,d.camber)),c=Tx(l(s),l(t),s.thick);o.applyMatrix4(c.clone().invert());const h=new Se;h.applyMatrix4(c);const f=new jt(o,n);return f.castShadow=!0,f.receiveShadow=!0,h.add(f),{pivot:h,surface:f}}function Ex(s,t,e,n,i){const a=Ln(s,e,Bi(s,e,!0)+.012/s.chord),o=Ln(t,e,Bi(t,e,!0)+.012/t.chord),l=Ln(s,n,Bi(s,n,!0)+.012/s.chord),c=o.clone().sub(a),h=c.length();c.normalize();const f=l.clone().sub(a),d=f.length(),u=f.addScaledVector(c,-f.dot(c)).normalize(),m=new I().crossVectors(u,c),v=Wt(h,.03,d);v.translate(h/2,.015,d/2);const g=new Se;g.applyMatrix4(new Qt().makeBasis(c,m,u).setPosition(a));const p=new jt(v,i);return p.castShadow=!0,g.add(p),{pivot:g,surface:p}}const Ul={id:"fl220",name:"FL-220",mass:62e3,wingArea:122.6,span:35.8,cl0:1.1,clAlpha:5.5,alphaStall:16.5*Lt,cd0:.085,kInduced:.042,cySide:.9,maxThrust:24e4,idleThrust:.06,spoolTime:1.3,rollOmega:2.3,rollZeta:.95,pitchOmega:1.9,pitchZeta:1,yawTau:.55,trimPitch:3*Lt,maxPitchUp:12*Lt,maxPitchDown:-10*Lt,vApp:135*ie,vRef:131*ie,brakeMu:.42,turbulenceGain:1,main:{x:3.8,y:-3.73,z:1.6,k:127e4,c:15e4,travel:.45,wheelR:.57},nose:{x:0,y:-3.73,z:-11.6,k:32e4,c:5e4,travel:.4,wheelR:.38},strikes:[["wing",17.6,.9,5.2],["wing",-17.6,.9,5.2],["engine",5.75,-2.95,-4.2],["engine",-5.75,-2.95,-4.2],["tail",0,-.35,15.6],["belly",0,-2.15,0],["nose",0,-2.1,-14.5]]},Ax={fl220:Ul},id={beginner:{label:"Beginner",maxBank:25*Lt,autoThrottle:!0,stallProtection:!0,decrab:1,windScale:.75,turbScale:.4,shear:0,guidance:!0,sensitivity:.9},advanced:{label:"Advanced",maxBank:32*Lt,autoThrottle:!0,stallProtection:!1,decrab:.8,windScale:1,turbScale:.85,shear:0,guidance:!0,sensitivity:1},expert:{label:"Expert",maxBank:40*Lt,autoThrottle:!0,stallProtection:!1,decrab:.6,windScale:1.3,turbScale:1.25,shear:1,guidance:!1,sensitivity:1.1}},ne={name:"LAKESHORE CITY",ident:"27",headingDeg:270,length:2800,width:45,aimDistance:300,glideDeg:3},bi={deadZoneDeg:1.5,rollRangeDeg:16,pitchRangeDeg:13,smoothingTau:.055,spikeDeg:24},Wn={smoothness:[[0,35],[60,35],[100,33.5],[180,31],[250,27],[350,20],[500,10],[700,3],[1e3,0]],centreline:[[0,25],[.5,25],[1,24],[2,22],[4,18],[7,12],[12,5],[18,0]],zone:[[0,0],[60,4],[150,11],[230,15],[450,15],[560,12],[720,7],[900,3],[1100,0]],heading:[[0,10],[1,10],[2,9],[4,6],[7,2],[10,0]],speed:[[0,10],[3,9],[8,5],[15,1],[20,0]],speedWindowKt:8,bank:[[0,3],[1,3],[3,2],[6,.5],[8,0]],crashFpm:1e3,ratings:[[98,"LEGENDARY"],[95,"BUTTER LANDING"],[90,"EXCELLENT LANDING"],[80,"SMOOTH LANDING"],[70,"SAFE LANDING"],[50,"FIRM LANDING"],[0,"ROUGH LANDING"]]},Cx={low:{maxPixelRatio:1,shadowSize:1024,trees:5e3,terrainGrid:769,clouds:14,bloom:!1,reflections:128},medium:{maxPixelRatio:1.5,shadowSize:1024,trees:1e4,terrainGrid:769,clouds:22,bloom:!1,reflections:256},high:{maxPixelRatio:2,shadowSize:2048,trees:18e3,terrainGrid:1153,clouds:30,bloom:!0,reflections:256},ultra:{maxPixelRatio:2.5,shadowSize:2048,trees:28e3,terrainGrid:1153,clouds:38,bloom:!0,reflections:512}},Rx=1/120;function Px(s,t,e){const n=new Se,i=[[.55,-.5],[.86,-.52],[.97,-.34],[1,0],[.97,.34],[.86,.52],[.55,.5]].map(([l,c])=>new ot(l*s,c*t)),r=new Ga(i,28);r.rotateZ(Math.PI/2);const a=new jt(r,e.tire);a.castShadow=!0;const o=new mn;o.add(ye(s*.56,s*.56,t*.86,20),e.hub,Ut(0,0,0,0,0,Math.PI/2)),o.add(ye(s*.2,s*.24,t*1.08,12),e.hub,Ut(0,0,0,0,0,Math.PI/2));for(let l=0;l<6;l++){const c=l/6*Math.PI*2;o.add(ye(s*.07,s*.07,t*.9,6),e.dark,Ut(0,Math.cos(c)*s*.38,Math.sin(c)*s*.38,0,0,Math.PI/2))}return n.add(a),o.build(n),n}function Po(s,t,e){const n=s==="main"?Ul.main:Ul.nose,i=s==="main",r=new Se,a=i?-1.12:-1.82;r.position.set(i?t*n.x:0,a,n.z);const o=n.y+n.wheelR-a,l=i?.15:.1,c=i?.088:.06,h=i?1.25:.95,f=new mn;f.add(ye(l,l,h,16),e.strut,Ut(0,-h/2,0)),f.add(ye(l*1.18,l*1.18,.09,16),e.hub,Ut(0,-h,0)),f.add(ye(.018,.018,h*.9,6),e.dark,Ut(l*.9,-h/2,l*.6)),i?(f.add(ye(.05,.05,1.25,8),e.strut,Ut(-t*.5,-.45,.05,0,0,-t*1)),f.add(ye(.04,.04,.9,8),e.strut,Ut(0,-.5,.36,.75,0,0)),f.add(Wt(.04,1.35,.95),e.white,Ut(t*.27,-.72,0))):(f.add(Wt(.03,.62,1.7),e.white,Ut(.36,-.28,.25,0,0,.16)),f.add(Wt(.03,.62,1.7),e.white,Ut(-.36,-.28,.25,0,0,-.16)),f.add(ye(.035,.035,.9,8),e.strut,Ut(0,-.4,.33,.8,0,0)),f.add(Wt(.2,.12,.1),e.dark,Ut(0,-.85,-.14))),f.build(r,{cast:!0});const d=new Se;r.add(d);const u=new mn,m=-h+.55;u.add(ye(c,c,m-o,14),e.chrome,Ut(0,(m+o)/2,0));const v=i?.47:.25;u.add(ye(c*.85,c*.85,v*2,12),e.hub,Ut(0,o,0,0,0,Math.PI/2)),u.add(Wt(c*2.6,c*2.4,c*2.6),e.hub,Ut(0,o+c*.4,0)),u.build(d,{cast:!0});const g=[];for(const P of[-1,1]){const E=Px(n.wheelR,i?.42:.22,e);E.position.set(P*v,o,0),d.add(E),g.push(E)}const p=Wt(i?.09:.06,1,i?.05:.04),S=new jt(p,e.strut),M=new jt(p,e.strut);r.add(S,M);const x={group:r,lower:d,wheels:g,linkUpper:S,linkLower:M,axleY:o};return sd(x,0,s),x}const la=new I,ca=new I,Lo=new I;function kh(s,t,e){s.position.copy(t).add(e).multiplyScalar(.5);const n=e.y-t.y,i=e.z-t.z;s.scale.y=Math.hypot(n,i),s.rotation.x=Math.atan2(i,n)}function sd(s,t,e){s.lower.position.y=t;const n=e==="main",i=n?.52:.4,r=-(n?.17:.12);la.set(0,-(n?1.25:.95)+.05,r),ca.set(0,s.axleY+.2+t,r);const a=Math.min(la.y-ca.y,2*i-.01),o=Math.sqrt(Math.max(4e-4,i*i-a*a/4));Lo.set(0,(la.y+ca.y)/2,r-o),kh(s.linkUpper,la,Lo),kh(s.linkLower,Lo,ca)}const Nl=-16.6,ha=1.98;let ua=null,Gh=null;function Lx(){if(ua)return ua;const s=yx(),t=(e,n={})=>new Ih({color:e,roughness:.34,metalness:.05,clearcoat:1,clearcoatRoughness:.07,side:Ee,...n});return ua={fuselage:t(16777215,{map:s.map,bumpMap:s.bump,bumpScale:.6}),white:t(15856372),navy:t(662584),orange:t(15886875),tail:t(16777215,{map:Mx()}),wing:new Ih({color:13225684,roughness:.36,metalness:.55,clearcoat:.5,clearcoatRoughness:.2,side:Ee}),chrome:new Xt({color:15330802,roughness:.13,metalness:1,side:Ee}),dark:new Xt({color:1316378,roughness:.7,metalness:.4,side:Ee}),tire:new Xt({color:1513498,roughness:.93,metalness:0}),hub:new Xt({color:12172740,roughness:.38,metalness:.9}),strut:new Xt({color:14146270,roughness:.45,metalness:.5}),fan:new Xt({color:5659750,roughness:.32,metalness:.95,side:Ee}),exhaust:new Xt({color:7168600,roughness:.42,metalness:.9,side:Ee}),spinner:new Xt({map:Sx(),roughness:.4,metalness:.5}),nacelle:t(15330286,{roughness:.4})},ua}function Dx(){const s=[],e=Mn-13.2;for(let r=0;r<=18;r++){const a=Math.pow(r/18,1.6),o=ha*Math.pow(1-Math.pow(1-a,2.1),.6);s.push([a*5.4,Math.max(o,.02),-.5*Math.pow(1-a,2)])}for(let r=1;r<=14;r++)s.push([5.4+(e-5.4)*r/14,ha,0]);for(let r=1;r<=20;r++){const a=r/20,o=ha*(1-.87*Math.pow(a,1.55));s.push([e+(Mn-e)*a,o,(ha-o)*.8])}const n=44,i=s.map(([r,a,o])=>{const l=[];for(let c=0;c<n;c++){const h=c/n*Math.PI*2;l.push(new I(-a*Math.sin(h),o-a*Math.cos(h)*1.03,Nl+r))}return l});return Oi(i,{capStart:!0,capEnd:!0,uv:(r,a)=>[s[r][0]/Mn,a/n]})}function an(s){const t=-1.2+(s-1.2)*.091;let e,n;return s<=6.2?(e=-4.9+(s-1.2)/5*3.35,n=2.45-e):(e=-1.55+(s-6.2)*.5095,n=4+(s-6.2)/10.8*(1.6-4)),{le:new I(s,t,e),chord:n,tc:.15-(s-1.2)/15.8*.045,thick:new I(0,1,0),camber:.02}}const rn=.72;function Hh(s,t){const e=new Se;e.scale.x=s;const n=new mn,i=[[1.2,1],[2.099,1],[2.1,rn],[3.4,rn],[4.8,rn],[6.2,rn],[8,rn],[10,rn],[12.5,rn],[14.2,rn],[15.8,rn],[15.801,1],[17,1]];n.add(Oi(i.map(([u,m])=>pr(an(u),14,m)),{capStart:!0}),t.wing);const r=an(17),a=[r],o=.9;for(let u=1;u<=6;u++){const m=Math.min(u,4)*(19.5*Math.PI)/180,v=u>4?(u-4)*.85:0,g=17+o*Math.sin(m)+Math.cos(m)*v,p=r.le.y+o*(1-Math.cos(m))+Math.sin(m)*v,S=o*m+v;a.push({le:new I(g,p,r.le.z+S*.62),chord:1.6-S*.36,tc:.09,thick:new I(-Math.sin(m),Math.cos(m),0),camber:0})}n.add(Oi(a.map(u=>pr(u,14,1)),{capEnd:!0}),t.orange);const l=[];for(const u of[2.6,4.4,6.2,9,12,15,16.8]){const m=an(u),v=pr(m,14,1),g=Ln(m,.04,0);l.push(v.slice(11,18).map(p=>p.clone().sub(g).multiplyScalar(1.035).add(g)))}n.add(Oi(l,{closed:!1}),t.chrome);for(const u of[3.7,7.6,10.7]){const m=an(u),v=new Bs(1,12,8);n.add(v,t.wing,Ut(u,m.le.y-.07*m.chord-.1,m.le.z+.78*m.chord,0,0,0,.2,.3,m.chord*.3))}n.build(e,{cast:!0,receive:!0});const c=mr(an(2.1),an(6.2),rn,t.wing),h=mr(an(6.2),an(12.5),rn,t.wing),f=mr(an(12.5),an(15.8),rn,t.wing);e.add(c.pivot,h.pivot,f.pivot);const d=[];for(let u=0;u<5;u++){const m=Ex(an(6.7+u*1.12),an(6.7+u*1.12+1.06),.57,rn-.005,t.wing);e.add(m.pivot),d.push(m.surface)}return{group:e,flaps:[c.surface,h.surface],aileron:f.surface,spoilers:d}}function Ix(s,t,e,n){const i=new I(n,-1.95,-6.5),r=(d=0)=>Ut(i.x,i.y,i.z+d);t.add(li([[.96,1],[.95,.5],[.955,.16],[.985,.03],[1.03,0],[1.08,.04],[1.12,.2],[1.15,.7],[1.16,1.4],[1.15,2.1]]),s.nacelle,r()),t.add(li([[.953,.17],[.984,.028],[1.032,-.004],[1.084,.04],[1.124,.2]],40),s.chrome,r()),t.add(li([[1.06,1.9],[1.06,2.9]],32),s.dark,r()),t.add(li([[0,1.22],[.97,1.22]],32),s.dark,r()),t.add(li([[.62,2.3],[.6,3.7],[.5,4.4],[.42,4.75]],28),s.exhaust,r()),t.add(li([[.3,4.6],[.16,5],[0,5.35]],20),s.exhaust,r()),t.add(li([[0,4.55],[.41,4.6]],20),s.dark,r());const a=new ju;[[.7,1],[3.3,1.12],[6.6,1.02],[6.8,.78],[4.7,.6],[4.2,.25],[2,.85]].forEach(([d,u],m)=>m?a.lineTo(d,u):a.moveTo(d,u));const o=new lc(a,{depth:.34,bevelEnabled:!1});o.translate(0,0,-.17),o.rotateY(-Math.PI/2),t.add(o,s.nacelle,r());const l=new Se;l.position.set(i.x,i.y,i.z+1);const c=new mn;for(let d=0;d<22;d++){const u=Wt(.035,.64,.27);u.translate(0,.635,0),u.rotateY(.6),u.rotateZ(d/22*Math.PI*2),c.add(u,s.fan)}const h=new Ar(.33,.62,24);h.rotateX(-Math.PI/2),c.add(h,s.spinner,Ut(0,0,-.26)),c.build(l),e.add(l);const f=new jt(li([[1.15,2.1],[1.11,2.8],[1,3.5],[.9,3.95],[.86,3.95],[.9,3],[.96,2.1]],40),s.nacelle);return f.position.copy(i),f.castShadow=!0,e.add(f),{fan:l,sleeve:f}}function rd(){const s=Lx();Gh??(Gh=wx());const t=new Se,e=new mn;e.add(Dx(),s.fuselage),e.add(new Bs(1,24,14),s.navy,Ut(0,-1.38,-.9,0,0,0,2.15,.95,6.6)),e.add(ye(.2,.24,.5,14),s.dark,Ut(0,1.38,Nl+Mn-.15,Math.PI/2)),e.add(Wt(.04,.42,.5),s.white,Ut(0,2.22,-7)),e.add(Wt(.04,.36,.42),s.white,Ut(0,2.2,3.5)),e.add(Wt(.04,.3,.4),s.navy,Ut(0,-2.2,-9));const n=p=>({le:new I(p,.95+(p-.5)*.1,15.9+(p-.5)*.6),chord:3.7-(p-.5)/5.9*2.25,tc:.1,thick:new I(0,1,0),camber:0}),i=[];for(const p of[1,-1]){const S=new Se;S.scale.x=p;const M=new mn;M.add(Oi([[.5,1],[.899,1],[.9,.68],[3.5,.68],[6.1,.68],[6.101,1],[6.4,1]].map(([P,E])=>pr(n(P),10,E)),{capStart:!0,capEnd:!0}),s.white),M.build(S,{cast:!0,receive:!0});const x=mr(n(.9),n(6.1),.68,s.white);S.add(x.pivot),i.push(x.surface),t.add(S)}const r=p=>({le:new I(0,p,12.4+(p-1.5)*.93),chord:6.4-(p-1.5)/6.4*3.95,tc:.1,thick:new I(1,0,0),camber:0}),a=p=>[(p.z-12.4)/8.6,(p.y-1.5)/6.4],o=[[1.5,1],[2.199,1],[2.2,.68],[5,.68],[7.6,.68],[7.601,1],[7.9,1]].map(([p,S])=>pr(r(p),10,S));e.add(Oi(o,{capEnd:!0,uv:(p,S)=>a(o[p][S%o[p].length])}),s.tail);const l=mr(r(2.2),r(7.6),.68,s.tail,a);t.add(l.pivot);const c=[],h=[];for(const p of[-5.75,5.75]){const S=Ix(s,e,t,p);c.push(S.fan),h.push(S.sleeve)}e.build(t,{cast:!0,receive:!0});const f=Hh(1,s),d=Hh(-1,s);t.add(f.group,d.group);const u=[Po("main",-1,s),Po("main",1,s),Po("nose",1,s)];u.forEach(p=>t.add(p.group));const m=[],v=(p,S,M,x,P,E)=>{const A=new Wu(new ic({map:Gh,color:S,blending:Rs,depthWrite:!1,transparent:!0,fog:!1}));A.position.set(x,P,E),A.scale.setScalar(M),t.add(A),m.push({sprite:A,kind:p,size:M})},g=an(17).le.y+1.9;return v("nav",16722458,.55,-18.3,g,6.4),v("nav",2293589,.55,18.3,g,6.4),v("nav",16777215,.5,0,1.4,Nl+Mn+.2),v("strobe",16777215,1.5,-18.2,g-.3,6.9),v("strobe",16777215,1.5,18.2,g-.3,6.9),v("beacon",16720920,1.1,0,2.25,-2),v("beacon",16720920,1.1,0,-2.5,1.5),v("landing",16774365,1.5,-2.6,-1.35,-4.6),v("landing",16774365,1.5,2.6,-1.35,-4.6),v("landing",16774365,1.1,0,-2.75,-11.85),{root:t,wingL:d.group,wingR:f.group,aileronL:d.aileron,aileronR:f.aileron,elevatorL:i[1],elevatorR:i[0],rudder:l.surface,flaps:[...f.flaps,...d.flaps],spoilersL:d.spoilers,spoilersR:f.spoilers,fans:c,reversers:h,gear:u,lights:m}}function Ux(s){const t=new Se,e=new mn;return s.root.updateMatrixWorld(!0),s.root.traverse(n=>{const i=n;if(!i.isMesh)return;const r=i.geometry.clone();if(i.matrixWorld.determinant()<0){const a=r.index?r.toNonIndexed():r,o=a.getAttribute("position").array;for(let l=0;l<o.length;l+=9)for(let c=0;c<3;c++){const h=o[l+3+c];o[l+3+c]=o[l+6+c],o[l+6+c]=h}a.deleteAttribute("normal"),e.add(a,i.material,i.matrixWorld)}else e.add(r,i.material,i.matrixWorld)}),e.build(t,{cast:!1,receive:!0}),t}class Nx{constructor(){y(this,"parts");y(this,"root");y(this,"flex",0);y(this,"prevVs",0);y(this,"nSmooth",1);y(this,"time",0);y(this,"lightBoost",0);y(this,"gearUp",!1);y(this,"gearK",0);this.parts=rd(),this.root=this.parts.root,this.root.rotation.order="YXZ"}snapGear(){this.gearK=this.gearUp?1:0}apply(t,e){e=Math.max(0,e);const n=this.parts;this.time+=e,this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(t.pitch,-t.heading,-t.roll),n.aileronR.rotation.x=-t.aileron*22*Lt,n.aileronL.rotation.x=t.aileron*22*Lt,n.elevatorL.rotation.x=n.elevatorR.rotation.x=-t.elevator*24*Lt,n.rudder.rotation.x=t.rudder*18*Lt;for(const u of n.flaps)u.rotation.x=t.flaps*33*Lt,u.position.set(0,-.14*t.flaps,.5*t.flaps);const i=t.onGround?0:gt(Math.abs(t.aileron)-.45,0,1)*.35,r=Math.max(t.spoilers,t.aileron>0?i:0),a=Math.max(t.spoilers,t.aileron<0?i:0);n.spoilersR.forEach(u=>u.rotation.x=-r*46*Lt),n.spoilersL.forEach(u=>u.rotation.x=-a*46*Lt),n.reversers.forEach(u=>u.position.z=-6.5+t.reverser*.62);const o=9+62*t.n1;n.fans.forEach(u=>u.rotation.z-=o*e),this.gearK=gt(this.gearK+(this.gearUp?e/2.2:-e*4),0,1);for(let u=0;u<3;u++){const m=n.gear[u];sd(m,t.gear[u],u===2?"nose":"main"),m.group.visible=this.gearK<.97,m.group.scale.setScalar(Math.max(.02,1-this.gearK));for(const v of m.wheels)v.rotation.x-=t.wheelSpin[u]*e}if(e>0){const u=1+(t.vs-this.prevVs)/e/Ii;this.prevVs=t.vs,this.nSmooth=Dl(this.nSmooth,gt(u,0,2.5),6,e)}const l=t.onGround?-.9*Lt*(.4+.6*t.spoilers):(this.nSmooth-1)*2.2*Lt+.3*Lt;this.flex=Dl(this.flex,gt(l,-1.2*Lt,1.8*Lt),5,e),n.wingR.rotation.z=this.flex,n.wingL.rotation.z=-this.flex;const c=this.time,h=c%1.3<.06||c%1.3>.16&&c%1.3<.22?1:0,f=(c+.5)%1.05<.12?1:0,d=1+this.lightBoost*1.4;for(const u of n.lights){const m=u.kind==="strobe"?h:u.kind==="beacon"?f:1;u.sprite.visible=m>0,u.sprite.scale.setScalar(u.size*(u.kind==="landing"?1+this.lightBoost*2.2:d))}}wheelWorld(t,e){const n=this.parts.gear[t];return e.set(0,n.axleY-.5,0),n.lower.localToWorld(e)}}const da=[[500,"Five hundred"],[400,"Four hundred"],[300,"Three hundred"],[200,"Two hundred"],[100,"One hundred"],[50,"Fifty"],[40,"Forty"],[30,"Thirty"],[20,"Twenty"],[10,"Ten"],[5,"Five"]];class Fx{constructor(){y(this,"armed",da.map(()=>!0));y(this,"prevFt",1/0)}reset(t){this.prevFt=t/Un,this.armed=da.map(([e])=>this.prevFt>e)}update(t){const e=t/Un;let n=null;for(let i=0;i<da.length;i++){const[r,a]=da[i];this.armed[i]&&this.prevFt>r&&e<=r?(this.armed[i]=!1,n=a):!this.armed[i]&&e>r+60&&(this.armed[i]=!0)}return this.prevFt=e,n}}class Ox{constructor(){y(this,"ctx",null);y(this,"failed",!1);y(this,"master");y(this,"bus",{});y(this,"noise");y(this,"eng");y(this,"wind");y(this,"roll");y(this,"rain");y(this,"stall");y(this,"volumes",{master:.9,engines:.7,environment:.7,callouts:1,music:.5,ui:.7});y(this,"muted",!1);y(this,"voice",null);y(this,"voices",[]);y(this,"speechUnlocked",!1)}init(){if(!this.speechUnlocked&&"speechSynthesis"in window)try{const t=new SpeechSynthesisUtterance(" ");t.volume=0,speechSynthesis.speak(t),this.speechUnlocked=!0}catch{}if(this.ctx||this.failed){this.resume();return}try{const t=window.AudioContext||window.webkitAudioContext,e=this.ctx=new t;this.master=e.createGain();const n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination);for(const _ of["engines","environment","callouts","music","ui"])this.bus[_]=e.createGain(),this.bus[_].connect(this.master);this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const i=this.noise.getChannelData(0);let r=0;for(let _=0;_<i.length;_++){const C=Math.random()*2-1;r=(r+.02*C)/1.02,i[_]=C*.5+r*6}const a=_=>{const C=e.createBufferSource();return C.buffer=this.noise,C.loop=!0,C.playbackRate.value=.9+Math.random()*.2,C.connect(_),C.start(),C},o=(_,C,U=.7)=>{const N=e.createBiquadFilter();return N.type=_,N.frequency.value=C,N.Q.value=U,N},l=(_,C)=>{const U=e.createGain();return U.gain.value=_,U.connect(C),U},c=l(0,this.bus.engines),h=o("lowpass",180);a(h),h.connect(c);const f=l(0,this.bus.engines),d=e.createOscillator(),u=e.createOscillator();d.type="sawtooth",u.type="triangle";const m=o("bandpass",1800,2.5);d.connect(m),u.connect(m),m.connect(f),d.start(),u.start();const v=l(0,this.bus.engines),g=o("bandpass",2400,.5);a(g),g.connect(v),this.eng={rumble:c,rumbleLp:h,whine:d,whine2:u,whineGain:f,hiss:v,hissBp:g};const p=l(0,this.bus.environment),S=o("bandpass",600,.4);a(S),S.connect(p),this.wind={gain:p,bp:S};const M=l(0,this.bus.environment),x=o("lowpass",140);a(x),x.connect(M),this.roll={gain:M,lp:x},this.rain=l(0,this.bus.environment);const P=o("highpass",3500);a(P),P.connect(this.rain),this.stall=l(0,this.bus.ui);const E=e.createOscillator();E.type="square",E.frequency.value=520;const A=e.createOscillator();A.type="square",A.frequency.value=5;const D=e.createGain();D.gain.value=.5;const b=e.createGain();if(b.gain.value=.5,A.connect(D).connect(b.gain),E.connect(b).connect(o("lowpass",1800)).connect(this.stall),E.start(),A.start(),this.applyVolumes(),"speechSynthesis"in window){const _=()=>{const C=speechSynthesis.getVoices();this.voices=C.filter(U=>/^en/i.test(U.lang)).slice(0,6),this.voice=C.find(U=>/en[-_]US/i.test(U.lang)&&/Samantha|Google US|Aria|Alex|Daniel/i.test(U.name))??C.find(U=>/^en/i.test(U.lang))??null};_(),speechSynthesis.addEventListener?.("voiceschanged",_)}}catch{this.failed=!0,this.ctx=null}}setVolumes(t,e){this.volumes=t,this.muted=e,this.applyVolumes()}applyVolumes(){if(this.ctx){this.master.gain.value=this.muted?0:this.volumes.master;for(const t of Object.keys(this.bus))this.bus[t].gain.value=this.volumes[t]}}resume(){this.ctx?.resume().catch(()=>{})}suspend(){this.ctx?.suspend().catch(()=>{});try{speechSynthesis?.cancel()}catch{}}update(t,e){const n=this.ctx;if(!n)return;const i=n.currentTime,r=.08,a=e.active?1:0,o=gt(t.n1,0,1),l=t.reverser,c=(d,u)=>d.setTargetAtTime(u,i,r);c(this.eng.rumble.gain,a*(.1+.5*o+.25*l*o)),c(this.eng.rumbleLp.frequency,120+420*o+300*l),c(this.eng.whine.frequency,380+1500*o),c(this.eng.whine2.frequency,(380+1500*o)*1.503),c(this.eng.whineGain.gain,a*(.012+.035*o)),c(this.eng.hiss.gain,a*(.03+.2*o+.3*l*o)),c(this.eng.hissBp.frequency,1600+1600*o-700*l);const h=gt(t.ias/80,0,1.3);c(this.wind.gain.gain,a*.34*h*h*(t.onGround?.7:1)*(1+.5*t.spoilers)),c(this.wind.bp.frequency,300+500*h);const f=t.onGround?gt(t.gs/70,0,1):0;c(this.roll.gain.gain,a*(.75*f+gt(t.slip/30,0,.3))),c(this.roll.lp.frequency,70+150*f),c(this.rain.gain,a*.1*e.rain),c(this.stall.gain,a&&e.stall?.12:0)}burst(t,e,n,i,r,a,o=1){const l=this.ctx;if(!l)return;const c=l.createBufferSource();c.buffer=this.noise;const h=l.createBiquadFilter();h.type=e,h.Q.value=o,h.frequency.setValueAtTime(n,l.currentTime),h.frequency.exponentialRampToValueAtTime(Math.max(20,i),l.currentTime+r);const f=l.createGain();f.gain.setValueAtTime(a,l.currentTime),f.gain.exponentialRampToValueAtTime(8e-4,l.currentTime+r),c.connect(h).connect(f).connect(this.bus[t]),c.start(0,Math.random()),c.stop(l.currentTime+r+.05)}tone(t,e,n,i,r,a="sine"){const o=this.ctx;if(!o)return;const l=o.createOscillator();l.type=a,l.frequency.setValueAtTime(e,o.currentTime),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),o.currentTime+i);const c=o.createGain();c.gain.setValueAtTime(r,o.currentTime),c.gain.exponentialRampToValueAtTime(8e-4,o.currentTime+i),l.connect(c).connect(this.bus[t]),l.start(),l.stop(o.currentTime+i+.05)}touchdown(t){const e=gt(Math.abs(t)/700,.08,1.2);this.burst("environment","bandpass",2600,1500,.16+.12*e,.25+.5*e,4),this.tone("environment",95,38,.25+.25*e,.35+.9*e),this.burst("environment","lowpass",380,60,.3+.3*e,.3+.9*e)}noseTouch(){this.tone("environment",80,40,.2,.3),this.burst("environment","bandpass",2200,1400,.1,.15,4)}spoilers(){this.burst("environment","bandpass",900,500,.5,.16,1.5),this.tone("environment",220,160,.35,.05,"sawtooth")}reverse(){this.burst("engines","lowpass",300,900,1.6,.5)}crash(){this.burst("environment","lowpass",900,50,1.4,1.6),this.tone("environment",70,25,.9,1.2)}alarm(){for(let t=0;t<4;t++)setTimeout(()=>this.tone("ui",1250,950,.16,.3,"square"),t*230)}seatbelt(t){this.tone("ui",988,988,.9,.22),t&&setTimeout(()=>this.tone("ui",784,784,1.1,.22),420)}click(){this.tone("ui",880,660,.07,.12,"triangle")}success(){[660,880,1320].forEach((t,e)=>setTimeout(()=>this.tone("ui",t,t,.35,.1,"triangle"),e*110))}radio(t,e="tower"){this.burst("callouts","bandpass",1800,1800,.1,.22,2);const n=this.muted?0:this.volumes.master*this.volumes.callouts;if(!(n<=0))try{if("speechSynthesis"in window){const i=new SpeechSynthesisUtterance(t.replace(/\b(\d)(\d)(\d)\b/g,"$1 $2 $3")),r=this.voices,a=e==="tower"?0:e==="you"?1:2+e.length%2;if(r.length&&(i.voice=r[a%r.length]),i.rate=e==="tower"?1.15:1.22,i.pitch=e==="tower"?1:e==="you"?1.25:e==="kestrel"?.7:.85,i.volume=gt(n*(e==="tower"||e==="you"?1:.75),0,1),speechSynthesis.pending&&e!=="tower")return;speechSynthesis.speak(i)}}catch{}}callout(t){const e=this.muted?0:this.volumes.master*this.volumes.callouts;if(!(e<=0)){try{if("speechSynthesis"in window){const n=new SpeechSynthesisUtterance(t);n.rate=1.25,n.pitch=.8,n.volume=gt(e,0,1),this.voice&&(n.voice=this.voice),speechSynthesis.cancel(),speechSynthesis.speak(n);return}}catch{}this.tone("callouts",1e3,1e3,.12,.2,"square")}}}const Vh={cockpit:{dist:1,height:14,lookAhead:150,lookUp:-21,fov:40},chase:{dist:1,height:14,lookAhead:150,lookUp:-21,fov:40},low:{dist:.85,height:7,lookAhead:170,lookUp:-3,fov:44},high:{dist:1.4,height:30,lookAhead:140,lookUp:-26,fov:40}};class Bx{constructor(){y(this,"mode","chase");y(this,"yaw",0);y(this,"pos",new I);y(this,"look",new I);y(this,"roll",0);y(this,"cfg",{...Vh.chase});y(this,"shake",0);y(this,"init",!1);y(this,"orbit",0);y(this,"eul",new je(0,0,0,"YXZ"));y(this,"q",new Ke)}nextMode(){const t=["chase","cockpit","low","high"];return this.mode=t[(t.indexOf(this.mode)+1)%t.length],this.mode}reset(){this.init=!1,this.shake=0}addShake(t){this.shake=Math.max(this.shake,t)}cockpit(t,e,n,i,r){const a=t.aspect<1?78:58;(Math.abs(t.fov-a)>.01||t.near!==.5)&&(t.fov=a,t.near=.5,t.updateProjectionMatrix()),this.eul.set(e.pitch-.05,-e.heading,-e.roll),this.q.setFromEuler(this.eul),this.init?t.quaternion.slerp(this.q,1-Math.exp(-n*14)):t.quaternion.copy(this.q);const o=Math.sin(e.heading)*Math.cos(e.pitch),l=Math.sin(e.pitch),c=-Math.cos(e.heading)*Math.cos(e.pitch);this.shake=Math.max(0,this.shake-n*1.8);const h=this.shake*.12+(e.onGround?gt(e.gs/70,0,1)*.02:0)+r*.02;t.position.set(e.x+o*14.6+h*ze(i*17,1),e.y+l*14.6+1+h*ze(i*21,2),e.z+c*14.6),this.pos.copy(t.position),this.yaw=e.heading,this.init=!0}update(t,e,n,i,r,a){if(this.mode==="cockpit"){this.cockpit(t,e,n,i,r);return}const o=Vh[this.mode],l=this.init?1-Math.exp(-n*3):1;for(const U of["dist","height","lookAhead","lookUp","fov"])this.cfg[U]+=(o[U]-this.cfg[U])*l;const c=t.aspect<1,h=c?62:this.cfg.fov,f=Math.tan(h*Math.PI/360)*t.aspect,u=gt(18/(f*(c?.8:.58))*this.cfg.dist,30,95);(Math.abs(t.fov-h)>.01||t.near!==2)&&(t.near=2,t.fov=h,t.updateProjectionMatrix());const m=e.heading+this.orbit;this.init||(this.yaw=m,this.roll=0),this.yaw+=Fa(m-this.yaw)*(1-Math.exp(-n*2.4)),this.roll=Dl(this.roll,e.roll*.07,2.5,n);const v=Math.sin(this.yaw),g=-Math.cos(this.yaw),p=c?2.4*this.cfg.height*(u/80):this.cfg.height*(u/46),S=e.x-v*u,M=e.y+p,x=e.z-g*u;this.init||this.pos.set(S,M,x);const P=1-Math.exp(-n*7);this.pos.x+=(S-this.pos.x)*P,this.pos.z+=(x-this.pos.z)*P,this.pos.y+=(M-this.pos.y)*(1-Math.exp(-n*3.2));const E=a(this.pos.x,this.pos.z)+2.2;this.pos.y<E&&(this.pos.y=E);const A=e.x+v*this.cfg.lookAhead,D=e.y+this.cfg.lookUp+(c?3:0),b=e.z+g*this.cfg.lookAhead;this.init||this.look.set(A,D,b),this.look.lerp(new I(A,D,b),1-Math.exp(-n*5)),this.init=!0,this.shake=Math.max(0,this.shake-n*1.8);const _=e.onGround?gt(e.gs/70,0,1)*.05:0,C=this.shake*.5+_+r*.05;t.position.set(this.pos.x+C*ze(i*17,1),this.pos.y+C*ze(i*21,2)+r*.25*ze(i*.9,3),this.pos.z+C*.5*ze(i*19,4)),t.up.set(Math.sin(this.roll)*Math.cos(this.yaw),Math.cos(this.roll),Math.sin(this.roll)*Math.sin(this.yaw)),t.lookAt(this.look)}}const zx=["Chase","Runway side","Tower","Runway front","Landing gear","Wing","Overhead","Tracking"],kx=new I;class Gx{constructor(){y(this,"view","Runway side");y(this,"pos",new I);y(this,"look",new I);y(this,"init",!1);y(this,"spotZ",-420)}reset(){this.init=!1}update(t,e,n,i){const r=Math.sin(e.heading),a=-Math.cos(e.heading),o=Math.cos(e.heading),l=Math.sin(e.heading),c=this.pos,h=this.look,f=Math.min(1,t.aspect);let d=38,u=!1,m=1;const v=kx.set(e.x,e.y,e.z);switch(this.view){case"Chase":c.set(e.x-r*52,e.y+11,e.z-a*52),h.set(e.x+r*140,e.y+5,e.z+a*140);break;case"Runway side":{c.set(-70,2.1,this.spotZ),h.copy(v),h.y-=1;const g=c.distanceTo(v);d=gt(2*Math.atan(21/g/f)*180/Math.PI,3,70),u=!0;break}case"Tower":{c.set(-340,40.5,-640),h.copy(v),d=gt(2*Math.atan(26/c.distanceTo(v)/f)*180/Math.PI,2.5,40),u=!0;break}case"Runway front":{c.set(.6,1.6,Math.min(-650,e.z-420)),h.copy(v),d=gt(2*Math.atan(30/c.distanceTo(v)/f)*180/Math.PI,4,40),u=!0;break}case"Landing gear":c.set(e.x+o*8.5-r*3.5,e.y-2.3,e.z+l*8.5-a*3.5),h.set(e.x+o*1.5-r*1.5,e.y-3.2,e.z+l*1.5-a*1.5),d=44,m=.3,u=!0;break;case"Wing":c.set(e.x+o*2.6+r*3.5,e.y+1.1-e.roll*2.6,e.z+l*2.6+a*3.5),h.set(e.x+o*16-r*30,e.y-4-e.roll*16,e.z+l*16-a*30),d=62,m=.3,u=!0;break;case"Overhead":c.set(e.x-r*8,e.y+85,e.z-a*8),h.set(e.x+r*10,e.y,e.z+a*10),d=36;break;case"Tracking":{const g=i*.12+.6;c.set(e.x+Math.cos(g)*58,Math.max(e.y+6+5*Math.sin(i*.2),3),e.z+Math.sin(g)*58),h.copy(v),d=34;break}}u||!this.init?(t.position.copy(c),this.init=!0):t.position.lerp(c,1-Math.exp(-n*6)),t.position.y<1.2&&(t.position.y=1.2),(Math.abs(t.fov-d)>.01||t.near!==m)&&(t.fov=d,t.near=m,t.updateProjectionMatrix()),t.up.set(0,1,0),t.lookAt(h)}}const Do=54;class Hx{constructor(){y(this,"group",new Se);y(this,"wings",[]);y(this,"off",[]);y(this,"m",new Qt);y(this,"q",new Ke);y(this,"e",new je(0,0,0,"YXZ"));y(this,"p",new I);y(this,"s",new I(1,1,1));const t=new pi({color:16052712,side:Ee});for(const n of[-1,1]){const i=new fe;i.setAttribute("position",new de(new Float32Array([0,0,.45,n*2.1,0,.05,0,0,-.5,0,0,-.5,n*2.1,0,.05,n*1.2,0,-.35]),3));const r=new Kn(i,t,Do);r.frustumCulled=!1,this.wings.push(r),this.group.add(r)}const e=Je(4471);for(let n=0;n<Do;n++){const i=e()*Math.PI*2,r=Math.sqrt(e())*26;this.off.push(Math.cos(i)*r,(e()-.5)*16,Math.sin(i)*r,e()*6.28,.8+e()*.5)}this.group.visible=!1}update(t,e){if(this.group.visible=!!t,!!t){for(let n=0;n<Do;n++){const i=n*5,r=this.off[i+3],a=this.off[i+4],o=r+e*.25*a;this.p.set(t.x+this.off[i]+Math.sin(e*.5*a+r)*4,t.y+this.off[i+1]+Math.sin(e*.8+r)*1.5,t.z+this.off[i+2]+Math.cos(e*.45*a+r)*4);const l=Math.sin(e*7*a+r)*.6;for(let c=0;c<2;c++)this.e.set(0,o,(c===0?1:-1)*l),this.q.setFromEuler(this.e),this.m.compose(this.p,this.q,this.s),this.wings[c].setMatrixAt(n,this.m)}for(const n of this.wings)n.instanceMatrix.needsUpdate=!0}}}const En=220,gr=-8600,vr=-10200,Be=79,Ss=81,ad=["park","homes","shops","industry","towers","plaza"],Hi=0,Tr=1,In=2,Ni=3,ks=4,Gs=5,$i=[];$i[Hi]=[Hi,Tr,In,ks,Gs];$i[Tr]=[Tr,Hi,In];$i[In]=[In,Tr,Hi,Ni,ks,Gs];$i[Ni]=[Ni,In];$i[ks]=[ks,In,Gs,Hi];$i[Gs]=[Gs,ks,In,Hi];const Vx=$i.map(s=>s.reduce((t,e)=>t|1<<e,0)),Wx=63,Xx=s=>{let t=0;for(let e=s;e;e&=e-1)t++;return t};let $x=null;function od(s,t){return Math.min(hi(s,t),hi(s-100,t-100),hi(s+100,t-100),hi(s-100,t+100),hi(s+100,t+100))}const Fl=(s,t)=>Math.abs(s)<950?0:Math.max(1-xe(450,1500,Math.hypot(s-Oa.x,t-Oa.z)),.42*(1-xe(300,800,Math.hypot(s-1900,t+1500))));function qx(s=20261225){const t=Be*Ss,e=new Int8Array(t).fill(-1),n=new Uint8Array(t),i=Je(s),r=new Float32Array(6);for(let h=0;h<Ss;h++)for(let f=0;f<Be;f++){const d=gr+f*En,u=vr+h*En,m=h*Be+f;if(od(d,u)<.05)continue;let v=Wx;Fl(d,u)<.06&&(v&=-49),n[m]=v}const a=[],o=[[1,0],[-1,0],[0,1],[0,-1]],l=h=>{for(a.push(h);a.length;){const f=a.pop(),d=f%Be,u=(f-d)/Be;let m=0;for(let v=0;v<6;v++)n[f]&1<<v&&(m|=Vx[v]);for(const[v,g]of o){const p=d+v,S=u+g;if(p<0||S<0||p>=Be||S>=Ss)continue;const M=S*Be+p;if(!n[M]||e[M]>=0)continue;const x=n[M]&m;x!==n[M]&&(n[M]=x||1<<In,a.push(M))}}};let c=0;for(const[h,f]of[[4300,-5200],[5300,1300],[-5700,900],[3e3,-7700],[-4900,-7e3],[-6200,-3300]]){const d=Math.round((h-gr)/En),u=Math.round((f-vr)/En),m=u*Be+d;!n[m]||!(n[m]&1<<Ni)||(e[m]=Ni,n[m]=1<<Ni,l(m),c++)}for(;;){let h=-1,f=99,d=0;for(let P=0;P<t;P++){if(!n[P]||e[P]>=0)continue;const E=Xx(n[P]);E<f?(f=E,h=P,d=1):E===f&&i()<1/++d&&(h=P)}if(h<0)break;const u=h%Be,m=(h-u)/Be,v=gr+u*En,g=vr+m*En,p=Fl(v,g),S=Math.hypot(v,g+1400)>4300;r[Hi]=.5,r[Tr]=1.9*(1-p),r[In]=.55+1.4*p,r[Ni]=p>.05?0:S?.3:.05,r[ks]=7*p*p,r[Gs]=3.5*p;for(const[P,E]of o){const A=u+P,D=m+E;if(A<0||D<0||A>=Be||D>=Ss)continue;const b=e[D*Be+A];b>=0&&(r[b]*=[2.1,1.6,1.7,2.3,2.4,1.8][b])}let M=0;for(let P=0;P<6;P++)n[h]&1<<P||(r[P]=0),M+=r[P];let x=In;if(M>0){let P=i()*M;for(let E=0;E<6;E++)if(P-=r[E],r[E]>0&&P<=0){x=E;break}}else for(let P=0;P<6;P++)if(n[h]&1<<P){x=P;break}e[h]=x,n[h]=1<<x,l(h),c++}return{zone:e,steps:c}}function ld(){return $x??($x=qx())}function Yx(s,t){const e=Math.round((s-gr)/En),n=Math.round((t-vr)/En);if(e<0||n<0||e>=Be||n>=Ss)return null;const i=ld().zone[n*Be+e];return i<0?null:ad[i]}const Ze=-1.6,Hs=4107;function mc(s,t){const e=1-xe(820,1350,Math.abs(s-90)),n=xe(-4100,-3600,t)*(1-xe(40,120,t));return e*n}function Ol(s){return 600+46*Gi(s/340,3.3,3,Hs+5)+26*Va(s/90,9.1,Hs+6)}function Fi(s,t){const e=Gi(t/900,s/900,3,Hs+9),n=1-xe(2150+420*e,3150+420*e,Math.abs(s)),i=xe(Ol(s),Ol(s)+85,t),r=1-xe(6300,7100,t+500*e);return i*n*r}const Xa=330,gc=24,cd=-430,Xn=0,Oa={x:-2300,z:-3300},hd=(s,t)=>s>-520&&s<820&&t>-3450&&t<170;function hi(s,t){return hd(s,t)||Math.abs(t-Xa)<gc+26||Math.abs(s)<150&&t>0&&t<700||t>Ol(s)-60&&Fi(s,t+60)>0||Fi(s,t)>0?0:1-xe(5600,8600,Math.hypot(s,t+1400))}function Bl(s,t){return Yx(s,t)==="park"}function Sn(s,t){const e=mc(s,t),n=Fi(s,t);if(e>=.9999&&n<=0)return 0;const i=Math.hypot(s,t+1400);let r=Xn+xe(9500,17e3,i)*(30+150*(.5+.5*Gi(s/3200,t/3200,3,Hs+3)));return r=_e(r,0,e),n>0&&(r=_e(r,-26-10*Gi(s/500,t/500,2,Hs+10),n)),r}function ud(s,t,e,n){if(e<Ze+1.6||e>1180||n>.5||Math.abs(s-90)<760&&t>-3550&&t<60||Math.abs(s)<95&&t>=60&&t<400||Math.abs(t-Xa)<gc+30)return 0;if(hi(s,t)>.04)return Bl(s,t)?.7:0;if(Math.hypot(s,t+1400)<5600)return Math.abs(s)<500&&t>0?0:.06;const i=Gi(s/520,t/520,3,Hs+20);let r=xe(-.42,-.02,i);r*=1-xe(880,1180,e),r*=1-xe(.3,.5,n);const a=1-xe(1200,3200,Math.hypot(s,t+1200));return gt(r*(.8+.2*a)+.25*a*xe(-.6,0,i),0,1)}const Io=ne.width/2;function Zx(s,t){if(t<=0&&t>=-2800&&Math.abs(s)<=Io)return{h:0,surface:"runway"};if(t<=60&&t>=-2860&&Math.abs(s)<=Io+7.5)return{h:0,surface:"paved"};if(s>Io&&s<180&&(Math.abs(t+62)<20||Math.abs(t+950)<20||Math.abs(t+1400)<20||Math.abs(t+1850)<20||Math.abs(t+2738)<20))return{h:0,surface:"paved"};const e=Sn(s,t);return e<Ze?{h:Ze,surface:"water"}:mc(s,t)>.98?Math.abs(s-180)<11.5&&t<-40&&t>-2760?{h:0,surface:"paved"}:s>230&&s<430&&t<-520&&t>-1280?{h:0,surface:"paved"}:{h:e,surface:"grass"}:{h:e,surface:e>40?"terrain":"grass"}}function Cn(s,t,e,n,i,r,a,o,l){const c=new Xi(s,t,e).toNonIndexed();c.translate(n,i,r);const h=c.getAttribute("position").count,f=new Float32Array(h*3);for(let d=0;d<h;d++)f[d*3]=a,f[d*3+1]=o,f[d*3+2]=l;return c.setAttribute("color",new de(f,3)),c}function Kx(){const s=[[-.85,-1.35],[.85,-1.35],[-.85,1.35],[.85,1.35]].map(([t,e])=>Cn(.28,.66,.66,t,.33,e,.04,.04,.04));return Cr([Cn(1.85,.62,4.5,0,.62,0,1,1,1),Cn(1.66,.55,2.3,0,1.2,.25,.16,.2,.26),Cn(1.5,.14,.06,0,.72,-2.26,3,3,2.6),Cn(1.5,.12,.06,0,.78,2.26,3,.15,.1),...s])}function jx(){const s=[[-1.1,-4.6],[1.1,-4.6],[-1.1,2.2],[1.1,2.2],[-1.1,3.6],[1.1,3.6]].map(([t,e])=>Cn(.35,1,1,t,.5,e,.04,.04,.04));return Cr([Cn(2.5,2.9,10,0,2.4,1.2,1,1,1),Cn(2.4,2.3,2.2,0,1.75,-5.2,.5,.52,.56),Cn(2,.18,.06,0,.95,-6.32,3,3,2.6),Cn(2.2,.16,.06,0,1.1,6.22,3,.15,.1),...s])}const Uo=7600,No=3300,fa=[15921906,14277340,1842464,2829875,9080210,11735579,2047882,10263708,15196884,3104068,15790320,4474960];class Jx{constructor(t=300,e=46,n=26){y(this,"group",new Se);y(this,"meshes");y(this,"cars",[]);y(this,"m",new Qt);y(this,"q",[new Ke,new Ke,new Ke,new Ke]);y(this,"p",new I);y(this,"one",new I(1.3,1.3,1.3));const i=new Xt({vertexColors:!0,roughness:.45,metalness:.35}),r=new Kn(Kx(),i,t+n),a=new Kn(jx(),i,e);this.meshes=[r,a];const o=new I(0,1,0);[-Math.PI/2,Math.PI/2,0,Math.PI].forEach((f,d)=>this.q[d].setFromAxisAngle(o,f));const l=Je(5150),c=new Nt;let h=0;for(let f=0;f<t+e;f++){const d=f>=t,u=l()<.5?1:-1,m=d?2+Math.floor(l()*2):Math.floor(l()*4),v=d?24+l()*3:33-m*2.2+l()*3;this.cars.push({mesh:d?1:0,idx:d?f-t:h++,road:0,lane:m,dir:u,s0:l()*Uo,v}),c.setHex(d?[16053492,15328472,2903962,11871007,16237873][Math.floor(l()*5)]:fa[Math.floor(l()*fa.length)]),(d?a:r).setColorAt(d?f-t:h-1,c)}for(let f=0;f<n;f++){const d=l()<.5?1:-1;this.cars.push({mesh:0,idx:h++,road:1,lane:Math.floor(l()*2),dir:d,s0:l()*No,v:15+l()*5}),c.setHex(fa[Math.floor(l()*fa.length)]),r.setColorAt(h-1,c)}for(const f of this.meshes)f.frustumCulled=!1,f.castShadow=!0,this.group.add(f);this.update(0)}update(t){for(const e of this.cars){let n;if(e.road===0){const i=(e.s0+e.v*t)%Uo-Uo/2;this.p.set(e.dir*i,Xn+.14,Xa+e.dir*(3+e.lane*6)),n=e.dir>0?0:1}else{const i=(e.s0+e.v*t)%No-No/2;this.p.set(cd+e.dir*(1.9+e.lane*3.75),.12,-1550-e.dir*i),n=e.dir>0?2:3}this.m.compose(this.p,this.q[n],this.one),this.meshes[e.mesh].setMatrixAt(e.idx,this.m)}for(const e of this.meshes)e.instanceMatrix.needsUpdate=!0}}function Qx(s){const t=new Xt({vertexColors:!0,roughness:.85,metalness:0,envMapIntensity:.9});return t.onBeforeCompile=e=>{e.uniforms.uNight=s.uNight,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 info;
varying vec3 vWPos; varying vec3 vWN; varying vec2 vInfo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = position; vWN = normal; vInfo = info;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uNight; varying vec3 vWPos; varying vec3 vWN; varying vec2 vInfo;
        float win; vec3 roomGlow;
        float h13(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }`).replace("#include <color_fragment>",`
        vec3 wallCol = vColor;
        vec3 N = normalize(vWN);
        bool xFace = abs(N.x) > 0.5;
        float along = xFace ? vWPos.z : vWPos.x;
        vec3 room = vec3(3.6, 3.3, 3.6);
        vec2 g = vec2(along, vWPos.y) / room.xy;
        vec2 f = fract(g);
        float glass = vInfo.x;
        // window opening inside each 3.6 x 3.3 m bay; curtain-wall towers are nearly all glass
        vec2 lo = mix(vec2(0.2, 0.27), vec2(0.04, 0.1), glass), hi = mix(vec2(0.8, 0.8), vec2(0.96, 0.93), glass);
        vec2 aa = fwidth(g) * 1.2 + 0.002;
        win = smoothstep(lo.x - aa.x, lo.x + aa.x, f.x) * smoothstep(hi.x + aa.x, hi.x - aa.x, f.x) * smoothstep(lo.y - aa.y, lo.y + aa.y, f.y) * smoothstep(hi.y + aa.y, hi.y - aa.y, f.y);
        float blur = smoothstep(0.25, 0.8, max(aa.x, aa.y));
        win = mix(win, (hi.x - lo.x) * (hi.y - lo.y), blur);
        // --- cast the view ray into the room behind this window ---
        vec3 V = normalize(vWPos - cameraPosition);
        vec3 p = vWPos - N * 0.03;
        vec3 q = p / room;
        vec3 t3 = ((floor(q) + step(0.0, V)) * room - p) / V;
        if (xFace) t3.x = 1e9; else t3.z = 1e9;
        float tBack = 4.6 / max(0.02, dot(V, -N));
        float t = min(min(t3.x, t3.z), min(t3.y, tBack));
        vec3 id = vec3(floor(g), floor(vInfo.y * 97.0) + (xFace ? 0.0 : 31.0));
        float r1 = h13(id), r2 = h13(id + 7.3), r3 = h13(id + 19.1);
        vec3 paint = mix(vec3(0.82, 0.78, 0.7), vec3(0.55, 0.66, 0.74), r2) * (0.75 + 0.25 * r3);
        vec3 hit = p + V * t;
        vec3 rc;
        if (t == tBack) {
          // back wall, with a darker band of furniture along the bottom
          float hy = fract(hit.y / room.y);
          rc = paint * (hy < 0.34 ? 0.45 + 0.2 * r3 : 1.0);
          float hx = fract((xFace ? hit.z : hit.x) / room.x + r1);
          if (r3 > 0.55 && hy > 0.45 && hy < 0.75 && hx > 0.3 && hx < 0.6) rc = vec3(0.2, 0.26, 0.34); // a picture or a screen
        } else if (t == t3.y) rc = V.y > 0.0 ? vec3(0.9) : mix(vec3(0.36, 0.27, 0.19), vec3(0.4, 0.4, 0.42), r2);
        else rc = paint * 0.72;
        rc *= 1.0 - 0.5 * clamp(t / 7.5, 0.0, 1.0);
        // blinds on some windows
        if (r1 > 0.78) rc = vec3(0.78, 0.76, 0.7) * (0.82 + 0.18 * step(0.5, fract(f.y * 9.0)));
        float lit = step(r2, 0.12 + 0.32 * uNight) * step(0.12, r3);
        vec3 lamp = mix(vec3(1.0, 0.78, 0.5), vec3(0.75, 0.86, 1.0), step(0.8, r1));
        vec3 far = vec3(0.3, 0.36, 0.44);
        rc = mix(rc, far, blur);
        // daytime rooms are dimmer than the street; lit rooms glow at dusk and night
        roomGlow = rc * lamp * lit * uNight * 1.15 * win;
        vec3 inside = rc * mix(0.42, 0.16, uNight);
        // wall: paint with a little streaking, and a floor line every storey
        float streak = 0.92 + 0.08 * h13(vec3(floor(along * 1.5), floor(vInfo.y * 53.0), 1.0));
        wallCol *= streak * (1.0 - 0.12 * (1.0 - blur) * smoothstep(0.06, 0.0, f.y));
        diffuseColor.rgb *= mix(wallCol, inside, win);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.07, win);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += roomGlow;`)},t}class t_{constructor(){y(this,"group",new Se);y(this,"uniforms",{uNight:{value:0}});y(this,"zones",{});y(this,"count",0);const t=Je(8812),e=[],n=[],i=[],r=[],a=[],o=[],l=[],c=[],h=[],f=[],d=[],u=(N,G,X,F,K,z,st,dt,vt,H,mt)=>{const V=N.length/3;N.push(F,dt,K,z,dt,K,z,dt,st,F,dt,st);for(let $=0;$<4;$++)G.push(vt,H,mt);X.push(V,V+2,V+1,V,V+3,V+2)},m=(N,G,X,F,K,z,st=0)=>{const dt=Xn-.5,vt=Xn+K,H=N-X/2,mt=N+X/2,V=G-F/2,$=G+F/2,ct=[[H,$,mt,$,0,1,X],[mt,$,mt,V,1,0,F],[mt,V,H,V,0,-1,X],[H,V,H,$,-1,0,F]],Z=t();for(const[xt,_t,St,J,at,L,pt]of ct){const et=e.length/3;e.push(xt,dt,_t,St,dt,J,St,vt,J,xt,vt,_t),i.push(st,Z,st,Z,st,Z,st,Z);for(let yt=0;yt<4;yt++)n.push(at,0,L),r.push(z[0],z[1],z[2]);a.push(et,et+1,et+2,et,et+2,et+3)}const ht=.3+.16*Z;u(o,l,c,H,V,mt,$,vt,ht,ht,ht*1.04),this.count++},v=ld();for(let N=0;N<Be;N++)for(let G=0;G<Ss;G++){const X=v.zone[G*Be+N];if(X<0)continue;const F=ad[X];if(this.zones[F]=(this.zones[F]??0)+1,F==="park")continue;const K=gr+N*En,z=vr+G*En,st=od(K,z),dt=Fl(K,z),vt=Math.abs(K)<950,H=Math.hypot(K,z+1400)>4200,mt=F==="homes"?[.24+t()*.05,.33+t()*.06,.18]:F==="plaza"?[.46,.44,.4]:F==="industry"?[.27,.27,.28]:[.31,.31,.32];if(u(h,f,d,K-99,z-99,K+99,z+99,Xn+.06,mt[0],mt[1],mt[2]),F==="plaza"){const ct=.6+t()*.3;m(K+(t()-.5)*60,z+(t()-.5)*60,34,34,70+dt*200*t(),[ct*.7,ct*.85,ct],1);continue}const V=F==="industry"?1:F==="homes"&&!H?3:H&&F!=="towers"?1:2,$=198/V;for(let ct=0;ct<V;ct++)for(let Z=0;Z<V;Z++){if(F!=="towers"&&t()>.4+st*.6)continue;const ht=K-99+$*(ct+.5),xt=z-99+$*(Z+.5);let _t,St,J,at=0,L;if(F==="towers"){_t=45+dt*(40+Math.pow(t(),1.6)*250),St=$*(.38+t()*.22),J=$*(.38+t()*.22);const pt=.55+t()*.35;at=t()<.6?1:.35,L=at>.5?[pt*.72,pt*.86,pt]:[pt,pt*.97,pt*.92]}else if(F==="shops"){_t=vt?12+t()*10:16+t()*38,St=$*(.42+t()*.25),J=$*(.42+t()*.25);const pt=.6+t()*.3;L=[pt,pt*.95,pt*.88],at=t()<.3?.7:.1}else if(F==="industry"){_t=9+t()*7,St=$*(.6+t()*.25),J=$*(.5+t()*.3);const pt=.66+t()*.25;L=[pt*.95,pt,pt*1.03]}else _t=6.6+Math.floor(t()*3)*3.3,St=$*(.42+t()*.25),J=$*(.42+t()*.25),L=[.66+t()*.28,.54+t()*.25,.42+t()*.22];m(ht+(t()-.5)*$*.12,xt+(t()-.5)*$*.12,St,J,_t,L,at)}}const g=(N,G,X,F,K)=>{const z=new fe;return z.setAttribute("position",new Jt(N,3)),z.setAttribute("color",new Jt(G,3)),F?z.setAttribute("normal",new Jt(F,3)):z.setAttribute("normal",new Jt(new Float32Array(N.length).map((st,dt)=>dt%3===1?1:0),3)),K&&z.setAttribute("info",new Jt(K,2)),z.setIndex(X),z},p=Qx(this.uniforms),S=new Xt({vertexColors:!0,roughness:.95}),M=new jt(g(h,f,d),new Xt({vertexColors:!0,roughness:.95,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));M.receiveShadow=!0,this.group.add(new jt(g(e,r,a,n,i),p),new jt(g(o,l,c),S),M);const x=new Xt({color:13223613,roughness:.8}),P=Oa.x-380,E=Oa.z+520,A=new jt(new Dn(6,13,330,12),x);A.position.set(P,Xn+165,E);const D=new jt(new Dn(24,15,22,20),new Xt({color:9410723,roughness:.4,metalness:.5}));D.position.set(P,Xn+300,E);const b=new jt(new Dn(.8,3.5,120,6),x);b.position.set(P,Xn+390,E),this.group.add(A,D,b);const _=(N,G)=>{const X=Fn(256,64,F=>{F.fillStyle="#34363a",F.fillRect(0,0,256,64);const K=G*2;for(let z=1;z<K;z++){const st=z/K*256;z===G?(F.fillStyle="#b9b9b0",F.fillRect(st-5,0,10,64)):(F.fillStyle="#e8e8e2",F.fillRect(st-1.5,0,3,30))}F.fillStyle="#e8e8e2",F.fillRect(3,0,3,64),F.fillRect(250,0,3,64)});return X.wrapT=Is,X.repeat.set(1,N/24),X.anisotropy=8,new Xt({map:X,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})},C=new jt(new on(gc*2,9e3),_(9e3,4));C.rotation.set(-Math.PI/2,0,Math.PI/2),C.position.set(0,Xn+.12,Xa);const U=new jt(new on(15,3500),_(3500,2));U.rotation.x=-Math.PI/2,U.position.set(cd,.1,-1550),C.receiveShadow=U.receiveShadow=!0,this.group.add(C,U)}setNight(t){this.uniforms.uNight.value=t}}const or=26e3,e_=[["NORDIC 52",-18e3,9e3,1.9,210,9400],["POLAR 908",14e3,-2e4,-2.6,190,7300],["LAKEAIR 12",6e3,16e3,.3,120,2400],["KESTREL 77",-9e3,-15e3,1.1,150,4300],["SUMMIT 340",2e4,4e3,-1.3,170,5800],["CARGO 6",-3e3,22e3,-.4,130,3100]],Wh=s=>((s+or)%(2*or)+2*or)%(2*or)-or;function n_(s,t=[]){t.length=0;for(const[e,n,i,r,a,o]of e_)t.push({id:e,x:Wh(n+Math.sin(r)*a*s),z:Wh(i-Math.cos(r)*a*s),alt:o,heading:r});return t}function Fo(s,t){const e=t.x-s.x,n=t.z-s.z,i=Math.sin(s.heading),r=Math.cos(s.heading);return{x:e*r+n*i,y:e*i-n*r}}const pa=118;class i_{constructor(t){y(this,"root");y(this,"g");y(this,"last",-1);this.root=document.createElement("canvas"),this.root.id="radar";const e=Math.min(3,window.devicePixelRatio||1);this.root.width=this.root.height=pa*e,this.g=this.root.getContext("2d"),this.g.scale(e,e),t.appendChild(this.root)}show(t){this.root.classList.toggle("on",t)}draw(t,e,n,i){if(t-this.last<.1&&t>=this.last)return;this.last=t;const r=this.g,a=pa/2,o=a-3,l=o/i;r.clearRect(0,0,pa,pa),r.save(),r.beginPath(),r.arc(a,a,o,0,7),r.fillStyle="rgba(6,18,34,0.42)",r.fill(),r.strokeStyle="rgba(255,255,255,0.45)",r.lineWidth=1,r.stroke(),r.clip(),r.beginPath(),r.arc(a,a,o/2,0,7),r.strokeStyle="rgba(255,255,255,0.2)",r.stroke();const c=t*1.6;r.beginPath(),r.moveTo(a,a),r.lineTo(a+Math.sin(c)*o,a-Math.cos(c)*o),r.strokeStyle="rgba(120,255,170,0.28)",r.stroke();const h=Fo(e,{x:0,z:0}),f=Fo(e,{x:0,z:-2800});r.beginPath(),r.moveTo(a+h.x*l,a-h.y*l),r.lineTo(a+f.x*l,a-f.y*l),r.strokeStyle="#fff",r.lineWidth=2.5,r.stroke(),r.font="600 8px system-ui, sans-serif",r.textAlign="center";for(const d of n){const u=Fo(e,d);let m=u.x*l,v=-u.y*l;const g=Math.hypot(m,v);if(g>o-5){if(!d.near)continue;m*=(o-5)/g,v*=(o-5)/g}const p=d.near||Math.hypot(u.x,u.y)<2500&&Math.abs(d.alt-e.y)<400;r.fillStyle=p?"#ff9a3d":"#8dffb5",r.beginPath(),r.moveTo(a+m,a+v-4),r.lineTo(a+m+4,a+v),r.lineTo(a+m,a+v+4),r.lineTo(a+m-4,a+v),r.closePath(),r.fill();const S=Math.round(Math.max(0,d.alt)/Un/100);r.fillText(`${d.id.split(" ")[0].slice(0,3)}${d.id.split(" ")[1]??""} ${String(S).padStart(2,"0")}`,a+m,a+v+(v>o-22?-7:13))}r.restore(),r.fillStyle="#fff",r.beginPath(),r.moveTo(a,a-6),r.lineTo(a+4.5,a+5),r.lineTo(a,a+2.5),r.lineTo(a-4.5,a+5),r.closePath(),r.fill()}}const vc="flare.flight.v1";function s_(s=Date.now()){try{const t=JSON.parse(localStorage.getItem(vc)??"null");return!t||typeof t.landAt!="number"?null:s-t.landAt>24*36e5?(zl(),null):t}catch{return null}}function Xh(s){try{localStorage.setItem(vc,JSON.stringify(s))}catch{}return s}function zl(){try{localStorage.removeItem(vc)}catch{}}const Ea=5600,xr=120,$h=2300,r_=0,a_=-1400,o_=Math.atan(xr*xr/(Ea*Ii));function Aa(s){const t=xr/Ea*s;return{t:s,x:r_-Ea*Math.cos(t),y:$h+6*Math.sin(s*.21),z:a_-Ea*Math.sin(t),heading:Math.atan2(Math.sin(t),Math.cos(t)),pitch:2.5*Lt+.4*Lt*Math.sin(s*.33),roll:o_+1.2*Lt*Math.sin(s*.27),aileron:0,elevator:0,rudder:0,flaps:0,spoilers:0,reverser:0,gear:[0,0,0],wheelSpin:[0,0,0],slip:0,n1:.62,ias:xr,gs:xr,vs:0,agl:$h,onGround:!1,windX:0,windZ:0}}function l_(s){const t=Math.max(0,Math.ceil(s/1e3)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=t%60;return e>0?`${e}:${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`:`${n}:${String(i).padStart(2,"0")}`}const qh=36,c_=13,h_=26,Yh=9,Zh=[{id:"KESTREL 414",text:"Flare 220, traffic, twelve o clock, opposite direction, just above you. Maintain your altitude.",turn:Math.PI,v:140,side:-40,up:100,ahead:0},{id:"SUMMIT 185",text:"Flare 220, faster traffic passing on your right, same direction. Maintain speed and heading.",turn:.02,v:165,side:46,up:36,ahead:0},{id:"LAKEAIR 731",text:"Flare 220, traffic crossing left to right, just below you. Maintain your altitude.",turn:.5,v:130,side:0,up:-60,ahead:220}];function Kh(s,t={id:"",text:"",t0:0,x:0,y:0,z:0,heading:0,visible:!1}){const e=Math.floor((s-Yh)/qh),n=Yh+e*qh;if(t.visible=e>=0&&s-n<h_,e<0)return t;const i=Zh[e%Zh.length],r=n+c_,a=Aa(r),o=a.heading+i.turn,l=Math.sin(a.heading),c=-Math.cos(a.heading),h=Math.cos(a.heading),f=Math.sin(a.heading);return t.id=i.id,t.text=i.text,t.t0=n,t.heading=o,t.x=a.x+h*i.side+l*i.ahead+Math.sin(o)*i.v*(s-r),t.z=a.z+f*i.side+c*i.ahead-Math.cos(o)*i.v*(s-r),t.y=a.y+i.up,t}function cn(s){const t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstElementChild}const ee=(s,t)=>s.querySelector(t),dd='<svg viewBox="0 0 76 52" fill="none"><path d="M4 40 L50 8 L72 6 L40 30 Z" fill="#ff6b1a"/><path d="M4 40 L40 30 L58 42 Z" fill="#f5f7fa"/><path d="M8 48 Q38 50 70 34" stroke="#f5f7fa" stroke-width="3" stroke-linecap="round"/></svg>',Ne={stats:'<svg viewBox="0 0 24 24"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>',sound:'<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',mute:'<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4zM17 9l5 6M22 9l-5 6"/></svg>',settings:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',help:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17h.01"/></svg>',camera:'<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',recal:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/></svg>',wind:'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"><path d="M12 20V5M6 11l6-6 6 6"/></svg>'};function Ti(s,t,e=2200){const n=cn(`<div class="toast">${t}</div>`);s.appendChild(n),requestAnimationFrame(()=>n.classList.add("on")),setTimeout(()=>{n.classList.remove("on"),setTimeout(()=>n.remove(),400)},e)}const u_='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="9" r="5"/><path d="M14 44 V26 a10 10 0 0 1 20 0 V44"/><path d="M15 22 L34 38"/><rect x="20" y="29" width="9" height="7" rx="1.5" fill="currentColor" stroke="none"/></svg>';class d_{constructor(t,e){y(this,"root");y(this,"flight",null);y(this,"ready",!1);y(this,"shownAt",0);y(this,"beltOn",!0);y(this,"autoOff",!1);y(this,"towerUntil",0);this.h=e,this.root=cn(`<div id="cruise" class="screen">
      <div class="c-top">
        <div class="c-tag" data-f="tag">AUTOPILOT</div>
        <div class="c-clock" data-f="clock">2:00</div>
        <div class="c-label" data-f="label"></div>
      </div>
      <button class="c-belt" data-a="belt" aria-label="Seatbelt sign">${u_}</button>
      <div class="c-score" data-f="score"></div>
      <div class="c-bottom">
        <button class="btn primary big" data-a="descend">START DESCENT</button>
        <button class="btn primary big" data-a="retry">TRY AGAIN</button>
        <button class="btn ghost" data-a="menu">MENU</button>
        <div class="c-links"><button class="link" data-a="skip">Skip wait</button><button class="link" data-a="end">End flight</button></div>
      </div>
    </div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const i=n.target.closest("[data-a]");i&&(i.dataset.a==="belt"?this.setBelt(!this.beltOn):e[i.dataset.a]())})}f(t){return ee(this.root,`[data-f="${t}"]`)}setBelt(t,e=!0){this.beltOn=t,this.root.classList.toggle("belt",t),e&&this.h.belt(t)}show(t){this.flight=t,this.ready=!1,this.shownAt=performance.now(),this.autoOff=!1,this.root.classList.remove("failed","ready"),this.setBelt(!0,!1);const e=t.score,n=e.items.filter(i=>i.points<i.max).sort((i,r)=>i.points/i.max-r.points/r.max)[0];this.f("score").textContent=`TAKE-OFF ${e.total} · ${n?n.note:e.rating}`,this.f("score").classList.remove("gone"),this.update(Date.now()),this.root.classList.add("on")}showFailed(t){this.flight=null,this.root.classList.remove("ready","belt"),this.root.classList.add("failed","on"),this.f("tag").textContent="TAKE-OFF FAILED",this.f("clock").textContent=t,this.f("label").textContent='Stay on the centreline, wait for "rotate", then tilt back.',this.f("score").textContent=""}tower(t){this.f("label").textContent=t,this.root.classList.add("talk"),this.towerUntil=performance.now()+8e3}hide(){this.root.classList.remove("on")}update(t){const e=this.flight;if(!e)return!1;const n=e.landAt-t,i=n<=0;this.f("tag").textContent=i?"TIME TO LAND":"AUTOPILOT · LANDS IN",this.f("clock").textContent=i?"NOW":l_(n),performance.now()>this.towerUntil&&(this.f("label").textContent="",this.root.classList.remove("talk")),this.root.classList.toggle("ready",i);const r=performance.now()-this.shownAt;!i&&!this.autoOff&&r>5e3&&(this.autoOff=!0,this.beltOn&&this.setBelt(!1)),r>9e3&&this.f("score").classList.add("gone");const a=i&&!this.ready;return a&&!this.beltOn&&this.setBelt(!0),this.ready=i,a}}class f_{constructor(t){y(this,"calibrated",!1);y(this,"needsRecalibration",!1);this.motion=t;const e=()=>{this.calibrated&&(this.needsRecalibration=!0)};window.addEventListener("orientationchange",e),screen.orientation?.addEventListener?.("change",e)}async calibrate(){const t=await this.motion.requestPermission();return t==="active"&&(this.motion.calibrate(),this.calibrated=!0,this.needsRecalibration=!1),t}recalibrate(){return this.motion.status!=="active"?!1:(this.motion.calibrate(),this.calibrated=!0,this.needsRecalibration=!1,!0)}}class p_{constructor(){y(this,"roll",0);y(this,"pitch",0);y(this,"active",!1);y(this,"keys",new Set);y(this,"onAction",()=>{});window.addEventListener("keydown",t=>{if(t.target?.tagName==="INPUT")return;const e=t.key.length===1?t.key.toLowerCase():t.key;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e)&&t.preventDefault(),!t.repeat&&(this.keys.add(e),e==="r"?this.onAction("restart"):e==="p"||e==="Escape"?this.onAction("pause"):e==="c"?this.onAction("camera"):e==="`"&&this.onAction("dev"),["a","d","w","s","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&(this.active=!0))}),window.addEventListener("keyup",t=>this.keys.delete(t.key.length===1?t.key.toLowerCase():t.key)),window.addEventListener("blur",()=>this.keys.clear())}update(t){const e=(...a)=>a.some(o=>this.keys.has(o)),n=(e("d","ArrowRight")?1:0)-(e("a","ArrowLeft")?1:0),i=(e("s","ArrowUp")?1:0)-(e("w","ArrowDown")?1:0),r=(a,o)=>{const l=o===0?3.2:1.7;return gt(a+gt(o-a,-l*t,l*t),-1,1)};this.roll=r(this.roll,n),this.pitch=r(this.pitch,i*.8)}}function kl(s,t){return[s[3]*t[0]+s[0]*t[3]+s[1]*t[2]-s[2]*t[1],s[3]*t[1]-s[0]*t[2]+s[1]*t[3]+s[2]*t[0],s[3]*t[2]+s[0]*t[1]-s[1]*t[0]+s[2]*t[3],s[3]*t[3]-s[0]*t[0]-s[1]*t[1]-s[2]*t[2]]}function m_(s,t,e,n){const i=t*Lt,r=s*Lt,a=-e*Lt,o=Math.cos(i/2),l=Math.cos(r/2),c=Math.cos(a/2),h=Math.sin(i/2),f=Math.sin(r/2),d=Math.sin(a/2);let u=[h*l*c+o*f*d,o*f*c-h*l*d,o*l*d-h*f*c,o*l*c+h*f*d];u=kl(u,[-Math.SQRT1_2,0,0,Math.SQRT1_2]);const m=-n*Lt/2;return kl(u,[0,0,Math.sin(m),Math.cos(m)])}function g_(s){const t=-s[0],e=-s[1],n=-s[2],i=s[3];return[2*(t*e-i*n),1-2*(t*t+n*n),2*(e*n+i*t)]}function v_(s){return{roll:-Math.asin(Math.max(-1,Math.min(1,s[0]))),pitch:-Math.atan2(s[2],s[1])}}function x_(s,t){return kl([-s[0],-s[1],-s[2],s[3]],t)}function jh(s,t,e,n){const i=Math.abs(s);if(i<=t)return 0;const r=Math.min(1,(i-t)/(e-t)*n);return Math.sign(s)*(.6*r+.4*r*r*r)}function __(){const s=screen.orientation;if(s&&typeof s.angle=="number")return s.angle;const t=window.orientation;return typeof t=="number"?(t+360)%360:0}class y_{constructor(){y(this,"status","unknown");y(this,"sensitivity",1);y(this,"invertPitch",!1);y(this,"rollDeg",0);y(this,"pitchDeg",0);y(this,"samples",0);y(this,"q",[0,0,0,1]);y(this,"neutralQ",[0,0,0,1]);y(this,"rawRoll",0);y(this,"rawPitch",0);y(this,"fRoll",0);y(this,"fPitch",0);y(this,"nRoll",0);y(this,"nPitch",0);y(this,"lastT",0);y(this,"rejected",0);y(this,"listening",!1);y(this,"simulated",!1);y(this,"onEvent",t=>{this.simulated||t.beta===null||t.gamma===null||this.ingest(t.alpha??0,t.beta,t.gamma,__(),performance.now()/1e3)})}get supported(){return typeof window<"u"&&"DeviceOrientationEvent"in window}async requestPermission(){if(!this.supported)return this.status="unsupported";const t=DeviceOrientationEvent;try{if(typeof t.requestPermission=="function"&&await t.requestPermission()!=="granted")return this.status="denied"}catch{return this.status="denied"}this.listening||(window.addEventListener("deviceorientation",this.onEvent,!0),this.listening=!0),this.status!=="active"&&(this.status="waiting");const e=this.samples;return await new Promise(n=>setTimeout(n,900)),this.samples===e&&!this.simulated?this.status="unsupported":this.status="active"}ingest(t,e,n,i,r){this.q=m_(t,e,n,i);const a=v_(g_(this.q)),o=a.roll/Lt,l=a.pitch/Lt;if(this.samples>0&&this.rejected<3&&(Math.abs(o-this.rawRoll)>bi.spikeDeg||Math.abs(l-this.rawPitch)>bi.spikeDeg)){this.rejected++;return}this.rejected=0,this.rawRoll=o,this.rawPitch=l;const c=this.samples?Math.min(.1,Math.max(.001,r-this.lastT)):1;this.lastT=r;const h=this.samples?1-Math.exp(-c/bi.smoothingTau):1;this.fRoll+=(o-this.fRoll)*h,this.fPitch+=(l-this.fPitch)*h,this.samples++,this.status==="waiting"&&(this.status="active"),this.rollDeg=this.fRoll-this.nRoll,this.pitchDeg=M_(this.fPitch-this.nPitch)}calibrate(){this.neutralQ=[...this.q],this.fRoll=this.rawRoll,this.fPitch=this.rawPitch,this.nRoll=this.fRoll,this.nPitch=this.fPitch,this.rollDeg=this.pitchDeg=0}relative(){return x_(this.neutralQ,this.q)}read(){const t=jh(this.pitchDeg,bi.deadZoneDeg,bi.pitchRangeDeg,this.sensitivity);return{roll:jh(this.rollDeg,bi.deadZoneDeg,bi.rollRangeDeg,this.sensitivity),pitch:this.invertPitch?-t:t}}simulate(t){this.simulated=t,t&&(this.status="active")}dispose(){this.listening&&window.removeEventListener("deviceorientation",this.onEvent,!0),this.listening=!1}}function M_(s){return((s+180)%360+360)%360-180}class S_{constructor(t){y(this,"roll",0);y(this,"pitch",0);y(this,"invertPitch",!1);y(this,"el");y(this,"knob");y(this,"id",null);y(this,"ox",0);y(this,"oy",0);y(this,"radius",70);y(this,"enabled",!1);y(this,"down",t=>{!this.enabled||this.id!==null||t.target.closest("button, .panel, input, select")||(this.id=t.pointerId,this.ox=t.clientX,this.oy=t.clientY,this.el.style.left=this.ox+"px",this.el.style.top=this.oy+"px",this.el.style.display="block",this.el.classList.remove("idle"),t.preventDefault())});y(this,"move",t=>{if(t.pointerId!==this.id)return;let e=t.clientX-this.ox,n=t.clientY-this.oy;const i=Math.hypot(e,n);i>this.radius&&(e*=this.radius/i,n*=this.radius/i),this.knob.style.transform=`translate(calc(-50% + ${e}px), calc(-50% + ${n}px))`;const r=o=>Math.sign(o)*Math.pow(Math.abs(o),1.4);this.roll=gt(r(e/this.radius),-1,1);const a=gt(r(n/this.radius),-1,1);this.pitch=this.invertPitch?-a:a});y(this,"up",t=>{t.pointerId===this.id&&this.release()});this.host=t,this.el=document.createElement("div"),this.el.className="joystick",this.knob=document.createElement("div"),this.knob.className="joystick-knob",this.el.appendChild(this.knob),t.appendChild(this.el),t.addEventListener("pointerdown",this.down),window.addEventListener("pointermove",this.move),window.addEventListener("pointerup",this.up),window.addEventListener("pointercancel",this.up)}setEnabled(t){this.enabled=t,t||this.release(),this.el.classList.toggle("idle",t),t&&this.id===null&&this.park()}park(){this.el.style.left=`calc(100% - ${this.radius+46}px - env(safe-area-inset-right))`,this.el.style.top=`calc(100% - ${this.radius+40}px - env(safe-area-inset-bottom))`,this.el.style.display=this.enabled?"block":"none",this.knob.style.transform="translate(-50%, -50%)"}release(){this.id=null,this.roll=this.pitch=0,this.el.classList.add("idle"),this.park()}dispose(){this.host.removeEventListener("pointerdown",this.down),window.removeEventListener("pointermove",this.move),window.removeEventListener("pointerup",this.up),window.removeEventListener("pointercancel",this.up),this.el.remove()}}class w_{constructor(t){y(this,"motion",new y_);y(this,"keyboard",new p_);y(this,"touch");y(this,"calibration");y(this,"mode","touch");this.touch=new S_(t),this.calibration=new f_(this.motion)}setMode(t){this.mode=t}setFlying(t){this.touch.setEnabled(t&&this.mode!=="motion")}setOptions(t){this.motion.sensitivity=t.sensitivity,this.motion.invertPitch=t.invertPitch,this.touch.invertPitch=t.invertPitch}read(t){this.keyboard.update(t);let e=this.keyboard.pitch,n=this.keyboard.roll;if(this.mode==="motion"&&this.motion.status==="active"){const i=this.motion.read();e+=i.pitch,n+=i.roll}else e+=this.touch.pitch,n+=this.touch.roll;return{pitch:Math.max(-1,Math.min(1,e)),roll:Math.max(-1,Math.min(1,n)),throttle:null}}}function ui(s,t,e){let n=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Er(s,t,e,n){const i=Math.floor(s),r=Math.floor(t),a=s-i,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=v=>(v%e+e)%e,f=ui(h(i),h(r),n),d=ui(h(i+1),h(r),n),u=ui(h(i),h(r+1),n),m=ui(h(i+1),h(r+1),n);return f+(d-f)*l+(u-f)*c+(f-d-u+m)*l*c}function jn(s,t,e,n,i){let r=0,a=.5,o=0;for(let l=0;l<n;l++)r+=a*Er(s,t,e,i+l),o+=a,a*=.5,s*=2,t*=2,e*=2;return r/o}function $a(s,t,e){const n=new Uint8Array(s*s*4);for(let r=0;r<s;r++)for(let a=0;a<s;a++)t(a,r,n,(r*s+a)*4);const i=new Os(n,s,s,Ge);return i.wrapS=i.wrapT=Is,i.magFilter=qe,i.minFilter=Rn,i.generateMipmaps=!0,i.anisotropy=8,e&&(i.colorSpace=ke),i.needsUpdate=!0,i}function b_(){return $a(256,(t,e,n,i)=>{const r=jn(t/256*16,e/256*16,16,4,11),a=ui(t,e,5)*.25;n[i]=Math.min(255,(r*.85+a)*255),n[i+1]=jn(t/256*4,e/256*4,4,4,23)*255,n[i+2]=jn(t/256*32,e/256*32,32,2,31)*255,n[i+3]=255},!1)}function T_(){const t=new Float32Array(65536);for(let e=0;e<256;e++)for(let n=0;n<256;n++){const i=n/256,r=e/256;let a=jn(i*8,r*8,8,5,41);a+=.45*(1-Math.abs(2*Er(i*16+a*1.5,r*16,16,7)-1)),a+=.2*(1-Math.abs(2*Er(i*32,r*32+a,32,9)-1)),t[e*256+n]=a}return $a(256,(e,n,i,r)=>{const a=t[n*256+(e+1)%256]-t[n*256+(e+256-1)%256],o=t[(n+1)%256*256+e]-t[(n+256-1)%256*256+e],l=-a*9,c=-o*9,h=Math.hypot(l,c,1);i[r]=l/h*127+128,i[r+1]=c/h*127+128,i[r+2]=1/h*127+128,i[r+3]=255},!1)}function _r(s,t,e){return $a(512,(i,r,a,o)=>{const l=jn(i/512*4,r/512*4,4,4,e),c=ui(i,r,e+3),h=ui(i>>1,r>>1,e+9)>.93?26:0,f=i%128<2?-10:0,d=s+(l-.5)*t*2.2+(c-.5)*t+h+f;a[o]=d*.98,a[o+1]=d,a[o+2]=d*1.03,a[o+3]=255},!0)}function E_(){return Fn(256,1024,(s,t,e)=>{s.clearRect(0,0,t,e);const n=Je(77);for(let i=0;i<520;i++){const r=n()<.5?-1:1,a=t/2+r*(t*.11+(n()-.5)*t*.09)+(n()-.5)*t*.22*n(),o=Math.pow(n(),1.6)*e*.85,l=40+n()*240,c=s.createLinearGradient(0,e-o,0,e-o-l),h=.05+n()*.12;c.addColorStop(0,"rgba(8,8,9,0)"),c.addColorStop(.15,`rgba(8,8,9,${h})`),c.addColorStop(1,"rgba(8,8,9,0)"),s.fillStyle=c,s.fillRect(a-1.6,e-o-l,2.2+n()*2.4,l)}})}function A_(){const t=new Uint8Array(65536);for(let n=0;n<128;n++)for(let i=0;i<128;i++){const r=i/128-.5,a=n/128-.5,o=Math.hypot(r,a)*2,l=jn(i/128*4,n/128*4,4,4,53);let c=1-o-(.5-l)*1.1;c=Math.max(0,Math.min(1,c*3.2));const h=(n*128+i)*4;t[h]=t[h+1]=t[h+2]=255,t[h+3]=c*c*(3-2*c)*255}const e=new Os(t,128,128,Ge);return e.magFilter=qe,e.minFilter=Rn,e.generateMipmaps=!0,e.needsUpdate=!0,e}function fd(){return Fn(64,64,(s,t)=>{const e=s.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=e,s.fillRect(0,0,t,t)},!1)}function C_(){return Fn(256,128,(s,t,e)=>{s.fillStyle="#31506b",s.fillRect(0,0,t,e);const n=Je(5);for(let i=0;i<16;i++)for(let r=0;r<4;r++){const a=30+n()*26;s.fillStyle=`hsl(${205+n()*12},${32+n()*14}%,${a}%)`,s.fillRect(i*16+1,r*32+2,14,28)}s.fillStyle="#c9ced4";for(let i=0;i<=4;i++)s.fillRect(0,i*32-1,t,2.5)})}function Oo(s,t,e){return Fn(128,64,(n,i,r)=>{n.fillStyle=e,n.fillRect(0,0,i,r),n.fillStyle=t,n.font="bold 46px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,i/2,r/2+3)})}function R_(s){return Fn(512,512,(t,e,n)=>{t.clearRect(0,0,e,n),t.fillStyle="#eceae4",t.font='900 440px "Arial Narrow", "Helvetica Neue", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.save(),t.translate(e/2,n/2+20),t.scale(.86,1.12),t.fillText(s,0,0),t.restore();const i=Je(s.length*31+7);t.globalCompositeOperation="destination-out";for(let r=0;r<900;r++)t.fillStyle=`rgba(0,0,0,${i()*.35})`,t.fillRect(i()*e,i()*n,2+i()*7,1+i()*3)})}function ma(s){const e=[[118,118,120],[74,104,52],[196,180,140],[122,98,70]][s];return $a(256,(n,i,r,a)=>{const o=jn(n/256*8,i/256*8,8,4,40+s*9),l=ui(n,i,60+s);let c=.72+.5*(o-.5)+.16*(l-.5),h=e[0],f=e[1],d=e[2];if(s===0)(n%64<2||i%64<2)&&(c*=.8),jn(n/256*4,i/256*4,4,3,77)>.62&&l>.5&&(c*=.82);else if(s===1){c+=.14*(Er(n/256*64,i/256*8,64,81)-.5);const u=jn(n/256*4,i/256*4,4,2,83);h+=26*(u-.5),f+=14*(u-.5)}else s===2?c+=.1*(Er(n/256*4,i/256*32,32,85)-.5):(l>.93&&(c*=.7),h+=14*(o-.5));r[a]=Math.max(0,Math.min(255,h*c)),r[a+1]=Math.max(0,Math.min(255,f*c)),r[a+2]=Math.max(0,Math.min(255,d*c)),r[a+3]=255},!0)}const Ei=160;class P_{constructor(){y(this,"points");y(this,"pos",new Float32Array(Ei*3));y(this,"vel",new Float32Array(Ei*3));y(this,"data",new Float32Array(Ei*3));y(this,"life",new Float32Array(Ei));y(this,"maxLife",new Float32Array(Ei));y(this,"next",0);y(this,"uniforms",{uMap:{value:fd()},uScale:{value:600},uColor:{value:new Nt(14211286)}});const t=new fe;t.setAttribute("position",new de(this.pos,3)),t.setAttribute("aData",new de(this.data,3)),this.points=new sc(t,new Ae({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aData; uniform float uScale; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = min(aData.x * uScale / max(-mv.z, 1.0), 420.0); vA = aData.y; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uMap; uniform vec3 uColor; varying float vA;
        void main(){ float a = texture2D(uMap, gl_PointCoord).a * vA; if (a < 0.004) discard; gl_FragColor = vec4(uColor * 1.6, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.points.frustumCulled=!1,this.points.renderOrder=6}burst(t,e,n,i,r=!1){const a=Math.round(5+16*i);for(let o=0;o<a;o++){const l=this.next;this.next=(this.next+1)%Ei,this.pos.set([t.x+(Math.random()-.5)*.8,t.y+Math.random()*.3,t.z+(Math.random()-.5)*1.2],l*3),this.vel.set([e*.25+(Math.random()-.5)*2.5,.6+Math.random()*(r?3.5:1.6),n*.25+(Math.random()-.5)*2.5],l*3),this.maxLife[l]=this.life[l]=(r?.7:1.6)+Math.random()*(.8+i),this.data[l*3]=(r?.7:1.1)+i*1.6}}update(t,e,n){this.uniforms.uScale.value=e,this.uniforms.uColor.value.set(n?13161176:14342356);for(let i=0;i<Ei;i++){if(this.life[i]<=0){this.data[i*3+1]=0;continue}this.life[i]-=t;const r=1-this.life[i]/this.maxLife[i],a=Math.exp(-t*2.2);this.vel[i*3]*=a,this.vel[i*3+2]*=a,this.vel[i*3+1]*=Math.exp(-t*.8);for(let o=0;o<3;o++)this.pos[i*3+o]+=this.vel[i*3+o]*t;this.data[i*3]+=t*2.6,this.data[i*3+1]=.42*Math.min(1,r*9)*(1-r)*(1-r)}this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("aData").needsUpdate=!0}}const ga=1400;class L_{constructor(){y(this,"lines");y(this,"seeds",new Float32Array(ga*3));y(this,"arr",new Float32Array(ga*6));for(let e=0;e<ga*3;e++)this.seeds[e]=Math.random();const t=new fe;t.setAttribute("position",new de(this.arr,3)),this.lines=new yv(t,new Xu({color:13622246,transparent:!0,opacity:.26,depthWrite:!1})),this.lines.frustumCulled=!1,this.lines.visible=!1,this.lines.renderOrder=7}update(t,e,n,i,r,a){if(this.lines.visible=a>0,!this.lines.visible)return;const o=46,l=-n*.6,c=-9-i,h=-r*.6,f=1/Math.hypot(l,c,h),d=.7+Math.hypot(l,h)*.014;for(let u=0;u<ga;u++){const m=this.seeds,v=M=>(M%o+o)%o-o/2,g=v(m[u*3]*o+l*t-e.x)+e.x,p=v(m[u*3+1]*o+c*t-e.y)+e.y,S=v(m[u*3+2]*o+h*t-e.z)+e.z;this.arr.set([g,p,S,g-l*f*d,p-c*f*d,S-h*f*d],u*6)}this.lines.geometry.getAttribute("position").needsUpdate=!0}}function D_(s){for(const[t,e]of Wn.ratings)if(s>=t)return e;return"ROUGH LANDING"}function I_(s,t,e){if(t.failure||!s)return{total:0,rating:t.failure??"NO LANDING",failed:!0,categories:[],penalties:[],feedback:[t.failureDetail??"The aircraft did not land on the runway."],touchdown:s,flags:t};const n=Math.abs(s.vsFpm),i=Math.abs(s.offsetM),r=e.vRef/ie,a=Math.max(r-s.speedKt,s.speedKt-(r+Wn.speedWindowKt),0),o=s.pitchDeg>=1.5&&s.pitchDeg<=7.5?2:Math.max(0,2-.6*Math.min(Math.abs(s.pitchDeg-1.5),Math.abs(s.pitchDeg-7.5))),l=[{key:"smooth",label:"Landing smoothness",points:gs(n,Wn.smoothness),max:35},{key:"centre",label:"Centreline accuracy",points:gs(i,Wn.centreline),max:25},{key:"zone",label:"Touchdown zone",points:gs(s.distanceM,Wn.zone),max:15},{key:"heading",label:"Heading alignment",points:gs(Math.abs(s.headingErrDeg),Wn.heading),max:10},{key:"speed",label:"Landing speed",points:gs(a,Wn.speed),max:10},{key:"attitude",label:"Wings level and pitch",points:gs(Math.abs(s.bankDeg),Wn.bank)+o,max:5}],c=[];t.bounces>0&&c.push({label:t.bounces>1?"Multiple bounces":"Bounced landing",points:Math.min(16,8*t.bounces)}),n>400&&c.push({label:"Hard touchdown",points:Math.min(15,(n-400)/15)}),t.noseFirst&&c.push({label:"Nose wheel touched first",points:15}),t.tailStrike&&c.push({label:"Tail strike",points:25}),t.excursion&&c.push({label:"Left the runway",points:20}),t.heldUpTraffic&&c.push({label:"Flight behind had to go around",points:10}),s.distanceM>900&&c.push({label:"Long landing",points:Math.min(15,5+(s.distanceM-900)/50)}),Math.abs(s.bankDeg)>6&&c.push({label:"Excessive bank",points:Math.min(10,(Math.abs(s.bankDeg)-6)*2)}),s.pitchDeg>9&&c.push({label:"Excessive pitch",points:Math.min(8,(s.pitchDeg-9)*3)});let h=l.reduce((f,d)=>f+d.points,0)-c.reduce((f,d)=>f+d.points,0);return h=Math.max(0,Math.min(100,Math.round(h))),{total:h,rating:D_(h),failed:!1,categories:l,penalties:c,feedback:U_(s,t,l,a,r),touchdown:s,flags:t}}function U_(s,t,e,n,i){const r=[],a=Math.abs(s.vsFpm),o=s.offsetM>0?"right":"left",l=c=>{const h=e.find(f=>f.key===c);return h.max-h.points};return t.bounces&&r.push("The aircraft bounced. Hold a steady nose-up attitude instead of pulling harder after touchdown."),t.noseFirst&&r.push("The nose wheel touched first. Raise the nose a little more in the flare so the main wheels land first."),t.tailStrike&&r.push("The tail touched the runway. Flare more gently."),t.heldUpTraffic&&r.push("You landed long with Summit 185 close behind, so it had to go around. Touch down near the white blocks or go around yourself."),t.excursion&&r.push("The aircraft left the runway during rollout. Keep steering along the centreline."),a<=180&&l("smooth")<5?r.push(a<=100?"Your main wheels touched down beautifully.":"Excellent flare."):a>500?r.push("That was a hard touchdown. Start tilting back at about 30 feet to slow the descent."):a>250&&r.push("Firm touchdown. Flare a little earlier and hold it."),s.distanceM>560?r.push(s.speedKt>i+10?"You carried too much speed and floated past the target.":"You raised the nose too early and floated past the target."):s.distanceM<150&&r.push(`You touched down only ${Math.round(s.distanceM)} m past the threshold. Aim for the large white blocks.`),Math.abs(s.offsetM)>2&&r.push(`Your approach was stable, but you touched down ${Math.abs(s.offsetM).toFixed(1)} m ${o} of the centreline.`),Math.abs(s.headingErrDeg)>3&&r.push("The nose was not lined up with the runway. Correct the crosswind slightly earlier."),Math.abs(s.bankDeg)>3&&r.push("Try to keep the wings level through touchdown."),n>5&&r.push(s.speedKt<i?"You were slow at touchdown. Avoid holding the nose up for too long.":"You were fast at touchdown. Avoid diving at the runway."),r.length===0&&r.push("A clean, well-judged landing."),r.slice(0,3)}function pd(s){const t=ne.glideDeg;return s>t+.5?4:s>t+.17?3:s>t-.17?2:s>t-.5?1:0}const dn=ne.length,yn=ne.width/2;function De(s,t,e,n,i,r=1){const a=new fe,o=Math.min(s,e),l=Math.max(s,e),c=Math.min(t,n),h=Math.max(t,n);return a.setAttribute("position",new Jt([o,i,h,l,i,h,o,i,c,l,i,h,l,i,c,o,i,c],3)),a.setAttribute("uv",new Jt([o/r,h/r,l/r,h/r,o/r,c/r,l/r,h/r,l/r,c/r,o/r,c/r],2)),a.setAttribute("normal",new Jt([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),a}class N_{constructor(t){y(this,"group",new Se);y(this,"asphalt");y(this,"papi",[]);y(this,"papiState",-1);y(this,"lights");this.lights=t;const e=x=>({polygonOffset:!0,polygonOffsetFactor:x,polygonOffsetUnits:x*2});this.asphalt=new Xt({map:_r(52,20,3),roughness:.88,metalness:0,envMapIntensity:.6,...e(-1)});const n=new Xt({map:_r(74,16,8),roughness:.92,...e(-.5)}),i=new Xt({color:15131868,map:_r(215,26,12),roughness:.78,...e(-2)}),r=new mn;r.add(De(-yn-7.5,60,yn+7.5,-dn-60,0,24),n),r.add(De(-yn,0,yn,-dn,0,22),this.asphalt);const a=(x,P,E,A)=>r.add(De(x,P,E,A,0,6),i);for(const x of[0,1]){const P=A=>x===0?-A:-dn+A;for(let A=0;A<6;A++)for(const D of[-1,1])a(D*(2.2+A*3.4),P(6),D*(2.2+A*3.4+1.8),P(36));for(const A of[-1,1])a(A*9,P(ne.aimDistance),A*17,P(ne.aimDistance+45));const E=[[150,3],[450,2],[600,2],[750,1],[900,1]];for(const[A,D]of E)for(let b=0;b<D;b++)for(const _ of[-1,1])a(_*(9+b*3),P(A),_*(9+b*3+1.8),P(A+22.5))}for(let x=-95;x>-dn+95;x-=50)a(-.45,x,.45,x-30);for(const x of[-1,1])a(x*(yn-1.4),0,x*(yn-.5),-dn);r.build(this.group,{receive:!0});const o=x=>new Xt({map:R_(x),transparent:!0,alphaTest:.35,roughness:.8,...e(-3)}),l=new jt(new on(21,21),o(ne.ident));l.rotation.x=-Math.PI/2,l.position.set(0,0,-58);const c=new jt(new on(21,21),o("09"));c.rotation.set(-Math.PI/2,0,Math.PI),c.position.set(0,0,-dn+58);const h=new pi({map:E_(),transparent:!0,depthWrite:!1,...e(-4)}),f=new jt(new on(34,760),h);f.rotation.x=-Math.PI/2,f.position.set(0,0,-470);const d=new jt(new on(34,760),h);d.rotation.set(-Math.PI/2,0,Math.PI),d.position.set(0,0,-dn+470);for(const x of[l,c,f,d])x.receiveShadow=!0,this.group.add(x);const u=16774880,m=3211114,v=16724e3,g=16756768;for(let x=0;x<=dn;x+=60)for(const P of[-1,1])t.add(P*(yn+1.5),.4,-x,x>dn-600?g:u,1.25);for(let x=15;x<dn;x+=30)t.add(0,.12,-x,x>dn-300?v:u,.75);for(let x=-yn;x<=yn;x+=3)t.add(x,.3,1.5,m,1.3),t.add(x,.3,-dn-1.5,v,1.3);const p=new Xt({color:14263572,roughness:.6,metalness:.3}),S=new mn;for(let x=60;x<=720;x+=60){const P=2.6+x*.004,E=x===300,A=E?15:3.2;for(let _=-A;_<=A+.01;_+=E?2.5:1.6)t.add(_,P+.25,x,u,1.5);x>300&&t.add(0,P+.6,x,16777215,2.4,.08+(720-x)/60*.11);const D=x<100?0:Ze-3,b=P-D;for(const _ of[-.55,.55])for(const C of[-.55,.55])S.add(Wt(.1,b,.1),p,Ut(_,D+b/2,x+C));for(let _=D+3.2;_<P;_+=1.6)S.add(Wt(1.2,.07,.07),p,Ut(0,_,x-.55)),S.add(Wt(1.2,.07,.07),p,Ut(0,_,x+.55)),S.add(Wt(.07,.07,1.2),p,Ut(-.55,_,x)),S.add(Wt(.07,.07,1.2),p,Ut(.55,_,x)),S.add(Wt(1.55,.05,.05),p,Ut(0,_-.8,x-.55,0,0,.8));if(S.add(Wt(A*2+.8,.12,.14),p,Ut(0,P,x)),S.add(Wt(A*1.2+.6,.1,.12),p,Ut(0,P-1.5,x)),E)for(const _ of[-13,13])S.add(Wt(.16,b,.16),p,Ut(_,D+b/2,x))}const M=new Xt({color:14729754,roughness:.7});for(let x=0;x<4;x++){const P=-(yn+15+x*9);S.add(Wt(1.1,.5,1.3),M,Ut(P,.55,-300)),S.add(Wt(.12,.5,.12),M,Ut(P,.25,-300)),this.papi.push(t.add(P,.75,-300+.8,16777215,3.2))}S.build(this.group,{cast:!1,receive:!0})}updatePapi(t,e,n){const i=Math.hypot(n+ne.aimDistance,t+yn+28),r=pd(Math.atan2(e-.75,Math.max(1,i))/Lt);if(r!==this.papiState){this.papiState=r;for(let a=0;a<4;a++)this.lights.setColor(this.papi[a],a>=4-r?16777215:16718352)}}setWet(t){this.asphalt.roughness=.88-.68*t,this.asphalt.color.setScalar(1-.35*t),this.asphalt.envMapIntensity=.6+1.2*t}}const lr=ne.width/2;class F_{constructor(t){y(this,"group",new Se);y(this,"blocks",[]);y(this,"shadowMesh");y(this,"sock",new Se);y(this,"movers",[]);y(this,"glass");y(this,"template");const e=H=>({polygonOffset:!0,polygonOffsetFactor:H,polygonOffsetUnits:H*2}),n={taxi:new Xt({map:_r(88,16,21),roughness:.9,...e(-.6)}),apron:new Xt({map:_r(128,14,33),roughness:.9,...e(-.6)}),yellow:new Xt({color:14726165,roughness:.8,...e(-2)}),road:new Xt({color:5000786,roughness:.95,...e(-.6)}),concrete:new Xt({color:13223613,roughness:.85}),white:new Xt({color:15527664,roughness:.6}),grey:new Xt({color:9409948,roughness:.7,metalness:.2}),dark:new Xt({color:2895926,roughness:.7}),glass:new Xt({map:C_(),roughness:.12,metalness:.75,envMapIntensity:1.4,emissive:16762496,emissiveIntensity:0}),cab:new Xt({color:1913922,roughness:.08,metalness:.9,envMapIntensity:1.5}),hangar:new Xt({color:11975874,roughness:.55,metalness:.45}),orange:new Xt({color:15886875,roughness:.6}),red:new Xt({color:13121068,roughness:.6}),blue:new Xt({color:2776476,roughness:.6}),tyre:new Xt({color:1513498,roughness:.95})};n.glass.map.wrapS=n.glass.map.wrapT=Is,this.glass=n.glass;const i=new mn,r=(H,mt,V,$,ct,Z,ht=0)=>{i.add(Wt($,Z,ct),H,Ut(mt,ht+Z/2,V)),ht===0&&this.blocks.push({x:mt,z:V,w:$,d:ct,h:Z})},a=180;i.add(De(a-11.5,-40,a+11.5,-2760,0,20),n.taxi);for(const H of[-62,-950,-1400,-1850,-2738])i.add(De(lr+7.5,H-14,a-11.5,H+14,0,20),n.taxi),i.add(De(lr+7.5,H-.15,a,H+.15,0),n.yellow);i.add(De(a-.15,-40,a+.15,-2760,0),n.yellow),i.add(De(230,-520,470,-1280,0,26),n.apron);for(const H of[-700,-1100])i.add(De(a+11.5,H-14,230,H+14,0,20),n.taxi),i.add(De(a,H-.15,300,H+.15,0),n.yellow);for(const H of[-835,-975])i.add(De(300,H-.15,440,H+.15,0),n.yellow);i.add(De(299.85,-700,300.15,-1100,0),n.yellow),i.add(De(-470,-840,-230,-1090,0,26),n.apron),i.add(De(-230,-946,-lr-7.5,-974,0,20),n.taxi),i.add(De(-230,-960.15,-lr-7.5,-959.85,0),n.yellow),i.add(De(585,-300,597,-1500,0),n.road),i.add(De(597,-1488,880,-1500,0),n.road),i.add(De(-250,-560,-238,-840,0),n.road),n.glass.map.repeat.set(4,1),r(n.glass,515,-900,90,280,16),i.add(Wt(104,1.4,296),n.white,Ut(513,17.1,-900,0,0,.045)),i.add(Wt(8,3,296),n.white,Ut(563,19.2,-900)),r(n.concrete,575,-900,30,200,9),r(n.concrete,520,-1075,70,50,11);for(const H of[-800,-870,-940,-1010])i.add(Wt(40,2.9,3.2),n.white,Ut(450,5.2,H)),i.add(ye(2.6,2.6,3.3,12),n.white,Ut(430,5.2,H)),i.add(Wt(9,2.7,3),n.white,Ut(424,5,H+5,0,.9,0)),i.add(Wt(.6,3.8,.6),n.grey,Ut(430,1.9,H)),i.add(Wt(.6,3.8,.6),n.grey,Ut(452,1.9,H));for(const H of[-560,-720,-900,-1080,-1240])i.add(ye(.28,.4,26,8),n.grey,Ut(474,13,H)),i.add(Wt(1.2,1.6,5),n.dark,Ut(473.4,26.4,H)),t.add(473,26,H,16773590,5);const l=-340,c=-640;i.add(ye(3.6,5.2,34,10),n.concrete,Ut(l,17,c)),i.add(ye(7.4,4.2,3.4,12),n.concrete,Ut(l,35.6,c)),i.add(ye(7.2,6.6,4.2,12),n.cab,Ut(l,39.4,c)),i.add(ye(8.2,8.2,.7,12),n.white,Ut(l,41.8,c)),i.add(ye(.12,.12,9,6),n.grey,Ut(l,46.5,c)),i.add(ye(.08,.08,5,6),n.grey,Ut(l+2.5,44.5,c+1)),i.add(Wt(3.4,.5,.9),n.white,Ut(l-2,43.2,c-2)),this.blocks.push({x:l,z:c,w:9,d:9,h:41}),t.add(l,51.2,c,16722458,2.2),r(n.concrete,-330,-715,62,34,9),r(n.white,-292,-770,36,24,6),r(n.concrete,-390,-770,44,22,7);for(const H of[-900,-1020]){r(n.hangar,-435,H,62,78,13);const mt=new Dn(130,130,62,16,1,!0,Math.PI/2-.305,.61);mt.rotateZ(Math.PI/2),i.add(mt,n.hangar,Ut(-435,-111,H)),i.add(Wt(.4,11,60),n.dark,Ut(-403.8,5.5,H))}const h=(H,mt,V,$,ct)=>{const Z=(xt,_t,St)=>new Qt().makeRotationY($).setPosition(mt,0,V).multiply(Ut(xt,_t,St)),ht=(xt,_t)=>{for(const St of[-1,1])for(const J of[-1,1])H.add(ye(.45,.45,.35,10),n.tyre,Z(St*_t/2,.45,J*xt/2.6).multiply(Ut(0,0,0,0,0,Math.PI/2)))};if(ct==="fuel"){H.add(Wt(2.5,2.4,2.4),n.white,Z(0,1.9,-3.6));const xt=ye(1.25,1.25,6.4,12);xt.rotateX(Math.PI/2),H.add(xt,n.orange,Z(0,2.1,1)),H.add(Wt(2.4,.4,9.4),n.dark,Z(0,.75,-.2)),ht(9,2.5)}else ct==="tug"?(H.add(Wt(2.2,1,4.2),n.white,Z(0,.95,0)),H.add(Wt(1.6,.9,1.4),n.dark,Z(0,1.8,.8)),ht(3.6,2.2)):ct==="van"?(H.add(Wt(2,1.9,4.8),n.white,Z(0,1.35,0)),H.add(Wt(1.9,.7,1.4),n.dark,Z(0,1.85,-1.4)),H.add(Wt(1.2,.25,.5),n.orange,Z(0,2.4,0)),ht(4,2)):ct==="cart"?(H.add(Wt(1.6,.25,2.8),n.grey,Z(0,.6,0)),H.add(Wt(1.5,1.1,2.6),n.blue,Z(0,1.3,0)),ht(2.4,1.6)):(H.add(Wt(2.2,1.2,5.6),n.white,Z(0,1,0)),H.add(Wt(1.8,.3,6.6),n.grey,Z(0,3.1,-.6).multiply(Ut(0,0,0,.5,0,0))),ht(5,2.2))};h(i,392,-812,.3,"fuel"),h(i,388,-998,-.2,"fuel"),h(i,372,-835,Math.PI/2,"tug"),h(i,418,-858,1.2,"stairs"),h(i,404,-952,.6,"van");for(let H=0;H<4;H++)h(i,398+H*3.4,-988+H%2*.4,Math.PI/2,H===0?"tug":"cart");for(let H=0;H<5;H++)h(i,455,-620-H*6,Math.PI/2,H%2?"van":"cart");h(i,-300,-880,.4,"van");const f=new Map,d=(H,mt,V,$,ct="#111",Z="#f2c21a")=>{const ht=H+Z;f.has(ht)||f.set(ht,new Xt({map:Oo(H,ct,Z),roughness:.6,emissive:16777215,emissiveMap:Oo(H,ct,Z),emissiveIntensity:.25})),i.add(Wt($,$*.5,.25),f.get(ht),Ut(mt,$*.25+.35,V)),i.add(Wt(.1,.4,.1),n.dark,Ut(mt-$*.3,.2,V)),i.add(Wt(.1,.4,.1),n.dark,Ut(mt+$*.3,.2,V))};["A1","A2","A3","A4"].forEach((H,mt)=>d(H,lr+16,[-62,-950,-1850,-2738][mt]+20,2.4)),d("27-09",a-22,-40,3.2,"#fff","#c22");for(let H=1;H<=8;H++)d(String(9-H),-36.5,-H*300,1.7,"#fff","#111");const u=-560,m=720,v=28,g=-3480,p=new pi({color:10133670,transparent:!0,opacity:.3,side:Ee,depthWrite:!1}),S=[],M=(H,mt,V,$)=>{const ct=Math.hypot(V-H,$-mt),Z=new on(ct,2.4),ht=new jt(Z,p);ht.position.set((H+V)/2,1.2,(mt+$)/2),ht.rotation.y=Math.atan2(mt-$,V-H),this.group.add(ht);for(let xt=0;xt<=ct;xt+=30)S.push(H+(V-H)*xt/ct,mt+($-mt)*xt/ct)};M(u,v,-90,v),M(90,v,m,v),M(m,v,m,g),M(m,g,u,g),M(u,g,u,v);const x=new Kn(Wt(.12,2.6,.12),n.grey,S.length/2),P=new Qt;for(let H=0;H<S.length/2;H++)x.setMatrixAt(H,P.makeTranslation(S[H*2],1.3,S[H*2+1]));this.group.add(x),i.build(this.group,{cast:!1,receive:!0});const E=new jt(ye(.09,.12,6.5,8),n.white);E.position.set(-78,3.25,-255),this.group.add(E);const A=new Dn(.2,.5,3.4,12,4,!0);A.rotateX(Math.PI/2),A.translate(0,0,1.75);const D=Oo("","#fff","#f26a1b"),_=D.image.getContext("2d");_.fillStyle="#fff";for(let H=0;H<3;H++)_.fillRect(0,8+H*22,128,10);const C=new jt(A,new Xt({map:D,side:Ee,roughness:.8}));this.sock.add(C),this.sock.position.set(-78,6.3,-255),this.group.add(this.sock);const U=Ux(rd());this.template=U,U.position.set(408,3.53,-835),U.rotation.y=-Math.PI/2;const N=U.clone();N.position.set(408,3.53,-975);const G=U.clone();G.rotation.y=Math.PI,this.group.add(U,N,G),this.movers.push({obj:G,update:H=>G.position.set(a,3.53,-2600+H*7%2300)});for(const[H,mt]of[[0,9],[140,6]]){const V=new Se,$=new mn;h($,0,0,0,H?"tug":"van"),$.build(V),this.group.add(V),this.movers.push({obj:V,update:ct=>{const Z=(ct*mt+H)%1400,ht=Z<700;V.position.set(ht?250:262,0,ht?-560-Z:-1260+(Z-700)),V.rotation.y=ht?0:Math.PI}})}const X=Je(606),F=[];for(const[H,mt,V,$]of[])for(let ct=0;ct<V;ct++){const Z=H+(X()-.5)*2*$,ht=mt+(X()-.5)*2*$;F.push(Z,Sn(Z,ht),ht,X()),X()<.6&&t.add(Z,Sn(Z,ht)+5,ht,16760944,1.6)}const K=Wt(1,1,1);K.translate(0,.5,0);const z=new Kn(K,new Xt({roughness:.8}),F.length/4),st=new Ar(.75,.55,4);st.rotateY(Math.PI/4),st.translate(0,1.27,0);const dt=new Kn(st,new Xt({color:6962736,roughness:.85}),F.length/4),vt=new Nt;for(let H=0;H<F.length/4;H++){const mt=F[H*4+3];P.compose(new I(F[H*4],F[H*4+1]-.3,F[H*4+2]),new Ke().setFromAxisAngle(new I(0,1,0),mt*3),new I(9+mt*6,5+mt*2.5,8+mt*4)),z.setMatrixAt(H,P),dt.setMatrixAt(H,P),z.setColorAt(H,vt.setHSL(.09,.2,.72+.2*mt))}this.group.add(z,dt),this.shadowMesh=new jt(new fe,new pi({color:659488,transparent:!0,opacity:.42,depthWrite:!1,...e(-5)})),this.group.add(this.shadowMesh);for(let H=-1030;H<=-770;H+=20)t.add(469.5,6+H*7%5,H,16767392,1.5)}makeTraffic(){const t=this.template.clone();return t.rotation.order="YXZ",t}setSun(t,e){const n=[];if(t.y>.05){const i=Math.min(9,1/Math.tan(Math.asin(t.y))),r=-t.x/Math.hypot(t.x,t.z)*i,a=-t.z/Math.hypot(t.x,t.z)*i;for(const o of this.blocks){const l=[];for(const h of[-1,1])for(const f of[-1,1]){const d=o.x+h*o.w/2,u=o.z+f*o.d/2;l.push([d,u],[d+r*o.h,u+a*o.h])}const c=O_(l);for(let h=1;h<c.length-1;h++)n.push(c[0][0],0,c[0][1],c[h+1][0],0,c[h+1][1],c[h][0],0,c[h][1])}}this.shadowMesh.geometry.dispose(),this.shadowMesh.geometry=new fe,this.shadowMesh.geometry.setAttribute("position",new Jt(n,3)),this.shadowMesh.visible=n.length>0&&e<.5,this.glass.emissiveIntensity=e?.9:t.y<.2?.35:0}update(t,e,n){for(const r of this.movers)r.update(t);const i=Math.hypot(e,n);this.sock.rotation.set(0,Math.atan2(e,n)+.08*Math.sin(t*2.3),0),this.sock.children[0].rotation.x=Math.max(.06,1.25-i*.2)+.04*Math.sin(t*5.1)}}function O_(s){s=s.slice().sort((i,r)=>i[0]-r[0]||i[1]-r[1]);const t=(i,r,a)=>(r[0]-i[0])*(a[1]-i[1])-(r[1]-i[1])*(a[0]-i[0]),e=[],n=[];for(const i of s){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],i)<=0;)e.pop();e.push(i)}for(const i of s.slice().reverse()){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],i)<=0;)n.pop();n.push(i)}return e.slice(0,-1).concat(n.slice(0,-1))}class B_{constructor(){y(this,"points");y(this,"pos",[]);y(this,"col",[]);y(this,"size",[]);y(this,"uniforms",{uIntensity:{value:1},uScale:{value:600},uFog:{value:0},uTime:{value:0}});y(this,"colorAttr",null);this.points=new sc(new fe)}add(t,e,n,i,r=1,a=0){const o=new Nt(i);return this.pos.push(t,e,n),this.col.push(o.r,o.g,o.b),this.size.push(r,a),this.pos.length/3-1}build(){const t=this.points.geometry;t.setAttribute("position",new Jt(this.pos,3)),this.colorAttr=new Jt(this.col,3),t.setAttribute("color",this.colorAttr),t.setAttribute("aSize",new Jt(this.size,2)),t.computeBoundingSphere(),this.points.material=new Ae({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:Rs,vertexShader:`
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
        }`}),this.points.frustumCulled=!1,this.points.renderOrder=5}setColor(t,e){const n=new Nt(e);this.colorAttr.setXYZ(t,n.r,n.g,n.b),this.colorAttr.needsUpdate=!0}update(t,e,n,i){this.uniforms.uIntensity.value=t,this.uniforms.uFog.value=e,this.uniforms.uScale.value=n,this.uniforms.uTime.value=i}}class z_{constructor(t,e){y(this,"sun",new rx(16777215,3));y(this,"hemi",new ex(16777215,4473924,1));y(this,"landing",new ix(16773848,0,900,.32,.6,1.2));y(this,"dir",new I(0,1,0));y(this,"envTarget",null);this.scene=t;const n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(e,e),n.camera.near=10,n.camera.far=900;const i=46;n.camera.left=-i,n.camera.right=i,n.camera.top=i,n.camera.bottom=-i,n.bias=-4e-4,n.normalBias=.06,t.add(this.sun,this.sun.target,this.hemi,this.landing,this.landing.target)}apply(t,e){this.dir.copy(e),this.sun.color.set(t.sunColor),this.sun.intensity=t.sunIntensity,this.hemi.color.set(t.hemiSky),this.hemi.groundColor.set(t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.scene.environmentIntensity=t.envIntensity,this.landing.intensity=t.night?26e3:t.rain||t.fogDensity>3e-4?5e3:0}follow(t,e,n){this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(this.dir,420),this.sun.shadow.radius=gt(1+n*.09,1,9);const i=Math.sin(e),r=-Math.cos(e);this.landing.position.set(t.x+i*4,t.y-1.5,t.z+r*4),this.landing.target.position.set(t.x+i*260,t.y-34,t.z+r*260)}captureEnvironment(t,e,n,i){const r=new Fu(n,{type:wn,generateMipmaps:!1}),a=new Uu(5,6e4,r);a.position.copy(e);const o=i.map(f=>f.visible);i.forEach(f=>f.visible=!1);const l=this.scene.environment;this.scene.environment=null,a.update(t,this.scene),i.forEach((f,d)=>f.visible=o[d]);const c=new Tl(t),h=c.fromCubemap(r.texture);c.dispose(),r.dispose(),l?.dispose(),this.envTarget?.dispose(),this.envTarget=h,this.scene.environment=h.texture}}class k_{constructor(t){y(this,"group",new Se);y(this,"sunDir",new I);y(this,"sky");y(this,"skyUniforms",{uZenith:{value:new Nt},uHorizon:{value:new Nt},uSun:{value:new I(0,1,0)},uSunColor:{value:new Nt},uGain:{value:2}});y(this,"veil");y(this,"sun");y(this,"stars");y(this,"clouds");y(this,"cloudUniforms",{uMap:{value:null},uLit:{value:new Nt},uDark:{value:new Nt},uFog:{value:new Nt},uOpacity:{value:1},uSun:{value:new I},uGain:{value:2}});this.sky=new jt(new Bs(5e4,32,16),new Ae({uniforms:this.skyUniforms,side:He,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunColor; uniform float uGain; varying vec3 vDir;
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
        }`})),this.group.add(this.sky),this.veil=new jt(new Bs(49e3,24,12),new pi({side:He,transparent:!0,depthWrite:!1,fog:!1})),this.veil.renderOrder=1,this.group.add(this.veil),this.sun=new Wu(new ic({map:fd(),color:16773840,blending:Rs,depthWrite:!1,fog:!1,transparent:!0})),this.sun.renderOrder=2,this.group.add(this.sun);const e=Je(99),n=new Float32Array(700*3);for(let r=0;r<700;r++){const a=e()*Math.PI*2,o=Math.asin(.06+e()*.94);n.set([Math.cos(a)*Math.cos(o)*46e3,Math.sin(o)*46e3,Math.sin(a)*Math.cos(o)*46e3],r*3)}const i=new fe;i.setAttribute("position",new de(n,3)),this.stars=new sc(i,new $u({color:14674175,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1})),this.stars.renderOrder=2,this.group.add(this.stars),this.clouds=this.buildClouds(t),this.group.add(this.clouds)}buildClouds(t){const e=Je(2027),n=[];for(let h=0;h<t;h++){const f=(e()*1.5-.75)*Math.PI+(e()<.2?Math.PI:0),d=8e3+e()*13e3,u=Math.sin(f)*d,m=-Math.cos(f)*d+500,v=1900+e()*900,g=1100+e()*1900,p=420+e()*520,S=26+Math.floor(e()*22);for(let M=0;M<S;M++){const x=e()*2-1,P=e()*2-1,E=Math.pow(e(),1.5)*(1-.6*(x*x+P*P)/2);n.push({p:new I(u+x*g,v+E*p,m+P*g*.6),s:(360+e()*420)*(1-.35*E),shade:E})}}const i=new I(0,150,2500);n.sort((h,f)=>f.p.distanceToSquared(i)-h.p.distanceToSquared(i));const r=new on(1,1),a=new Float32Array(n.length);this.cloudUniforms.uMap.value=A_();const o=new Ae({uniforms:this.cloudUniforms,transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}),l=new Kn(r,o,n.length),c=new Qt;return n.forEach((h,f)=>{c.makeScale(h.s,h.s,h.s).setPosition(h.p),l.setMatrixAt(f,c),a[f]=h.shade}),r.setAttribute("aShade",new Al(a,1)),l.frustumCulled=!1,l.renderOrder=3,l}apply(t){const e=t.sunElev*Lt,n=t.sunAzim*Lt;this.sunDir.set(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)).normalize();const i=this.skyUniforms;i.uZenith.value.set(t.skyZenith),i.uHorizon.value.set(t.skyHorizon),i.uSun.value.copy(this.sunDir),i.uSunColor.value.set(t.sunColor).multiplyScalar(t.night?.05:1),i.uGain.value=1/t.exposure;const r=this.veil.material;r.color.set(t.veilColor).multiplyScalar(.9/t.exposure),r.opacity=t.overcast,this.veil.visible=t.overcast>.01,this.sun.visible=t.overcast<.5,this.sun.position.copy(this.sunDir).multiplyScalar(44e3),this.sun.scale.setScalar(t.sunElev<12?9e3:6500),this.sun.material.color.set(t.sunColor).multiplyScalar(1.6),this.stars.visible=t.night>.5,this.cloudUniforms.uLit.value.set(t.cloudLit),this.cloudUniforms.uDark.value.set(t.cloudDark),this.cloudUniforms.uFog.value.set(t.fogColor),this.cloudUniforms.uOpacity.value=t.cloudOpacity,this.cloudUniforms.uSun.value.copy(this.sunDir),this.cloudUniforms.uGain.value=1.15/t.exposure,this.clouds.visible=t.cloudOpacity>.01}update(t,e){this.sky.position.set(e.position.x,0,e.position.z),this.veil.position.copy(this.sky.position),this.stars.position.copy(this.sky.position),this.sun.position.copy(this.sunDir).multiplyScalar(44e3).add(this.sky.position),this.clouds.position.x+=2.2*t,this.clouds.position.x>3e3&&(this.clouds.position.x=-3e3)}}const md=24e3,ws=.2,G_=s=>md*(ws*s+(1-ws)*s*s*s);function Jh(s){const t=s/md;let e=Math.max(-1,Math.min(1,t));for(let n=0;n<5;n++)e-=(ws*e+(1-ws)*e*e*e-t)/(ws+3*(1-ws)*e*e);return e}const Qh=()=>new Promise(s=>setTimeout(s,0));class H_{constructor(){y(this,"mesh");y(this,"n",0);y(this,"h");y(this,"step",3)}sample(t,e){const n=this.n,i=Math.max(0,Math.min(n-1.001,(Jh(t)+1)/2*(n-1))),r=Math.max(0,Math.min(n-1.001,(Jh(e)+1)/2*(n-1))),a=i|0,o=r|0,l=i-a,c=r-o,h=this.h,f=o*n+a;return(h[f]*(1-l)+h[f+1]*l)*(1-c)+(h[f+n]*(1-l)+h[f+n+1]*l)*c}async build(t,e){this.n=t;const n=this.h=new Float32Array(t*t),i=new Float32Array(t);for(let _=0;_<t;_++)i[_]=G_(_/(t-1)*2-1);let r=performance.now();for(let _=0;_<t;_++){const C=i[_];for(let U=0;U<t;U++)n[_*t+U]=Sn(i[U],C);performance.now()-r>40&&(e(_/t*.55),await Qh(),r=performance.now())}const a=new Uint8Array(t*t*4),o=new Uint8Array(t*t*4);for(let _=0;_<t;_++){const C=i[_],U=Math.max(0,_-1),N=Math.min(t-1,_+1);for(let G=0;G<t;G++){const X=i[G],F=Math.max(0,G-1),K=Math.min(t-1,G+1),z=n[_*t+G],st=(n[_*t+K]-n[_*t+F])/(i[K]-i[F]),dt=(n[N*t+G]-n[U*t+G])/(i[N]-i[U]),vt=1/Math.hypot(st,1,dt),H=-st*vt,mt=vt,V=-dt*vt,$=(_*t+G)*4;o[$]=H*127+128,o[$+1]=mt*127+128,o[$+2]=V*127+128,o[$+3]=255;const ct=1-mt,Z=.5+.5*Gi(X/95,C/95,3,61),ht=.5+.5*Va(X/21,C/21,62);let xt=86+30*Z,_t=118+22*Z,St=56+14*Z;mc(X,C)>.5&&(xt=104+22*Z,_t=132+16*Z,St=66+10*Z);const at=hi(X,C);if(at>.04&&!Bl(X,C)){const lt=Math.min(1,at*1.6),It=96+20*Z;xt+=(It-xt)*lt,_t+=(It*.99-_t)*lt,St+=(It*.97-St)*lt}const L=ud(X,C,z,ct);if(L>0){const lt=Math.min(1,L*1.1);xt+=(26-xt)*lt,_t+=(48-_t)*lt,St+=(30-St)*lt}const pt=Math.min(1,xe(.2,.4,ct)+.9*xe(900,1250,z));if(pt>0){const lt=84+46*Z;xt+=(lt*1.04-xt)*pt,_t+=(lt-_t)*pt,St+=(lt*.95-St)*pt}const et=xe(1e3,1420,z+320*(Z-.5))*(1-.8*xe(.36,.62,ct));if(et>0&&(xt+=(240-xt)*et,_t+=(244-_t)*et,St+=(250-St)*et),z<Ze+2.4){const lt=1-xe(Ze+.4,Ze+2.4,z);if(xt+=(150-xt)*lt,_t+=(140-_t)*lt,St+=(118-St)*lt,z<Ze){const It=xe(0,6,Ze-z);xt+=(20-xt)*It,_t+=(78-_t)*It,St+=(84-St)*It}}const yt=.88+.16*ht;a[$]=Math.min(255,xt*yt),a[$+1]=Math.min(255,_t*yt),a[$+2]=Math.min(255,St*yt),a[$+3]=255}performance.now()-r>40&&(e(.55+_/t*.4),await Qh(),r=performance.now())}const l=(_,C)=>{const U=new Os(_,t,t,Ge);return U.magFilter=qe,U.minFilter=Rn,U.generateMipmaps=!0,U.anisotropy=8,C&&(U.colorSpace=ke),U.needsUpdate=!0,U},c=this.step,h=(t-1)/c+1,f=new Float32Array(h*h*3),d=new Float32Array(h*h*2),u=new Float32Array(h*h*3);for(let _=0;_<h;_++)for(let C=0;C<h;C++){const U=_*h+C,N=_*c*t+C*c;f[U*3]=i[C*c],f[U*3+1]=n[N],f[U*3+2]=i[_*c],d[U*2]=(C*c+.5)/t,d[U*2+1]=(_*c+.5)/t,u[U*3]=(o[N*4]-128)/127,u[U*3+1]=(o[N*4+1]-128)/127,u[U*3+2]=(o[N*4+2]-128)/127}const m=new Uint32Array((h-1)*(h-1)*6);let v=0;for(let _=0;_<h-1;_++)for(let C=0;C<h-1;C++){const U=_*h+C,N=U+1,G=U+h,X=G+1;m[v++]=U,m[v++]=G,m[v++]=N,m[v++]=N,m[v++]=G,m[v++]=X}const g=new fe;g.setAttribute("position",new de(f,3)),g.setAttribute("uv",new de(d,2)),g.setAttribute("normal",new de(u,3)),g.setAttribute("color",new de(new Float32Array(h*h*3).fill(1),3)),g.setIndex(new de(m,1)),g.computeBoundingSphere();const p=new Xt({map:l(a,!0),normalMap:l(o,!1),normalMapType:wu,vertexColors:!0,roughness:.94,metalness:0,envMapIntensity:.55,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),S=b_(),M=512,x=-9e3,P=-10600,E=18e3,A=new Uint8Array(M*M*4);for(let _=0;_<M;_++)for(let C=0;C<M;C++){const U=x+(C+.5)/M*E,N=P+(_+.5)/M*E,G=(_*M+C)*4,X=Fi(U,N);if(X>.45||hd(U,N))continue;if(X>0||Fi(U,N+70)>0||Fi(U+70,N)>0||Fi(U-70,N)>0){A[G+2]=255;continue}if(hi(U,N)>.04){Bl(U,N)?A[G+1]=255:A[G]=255;continue}const F=Math.max(0,Math.min(1,.62+.9*Gi(U/420,N/420,3,77)));A[G+1]=F*255,A[G+3]=(1-F)*255}const D=new Os(A,M,M,Ge);D.magFilter=D.minFilter=qe,D.needsUpdate=!0;const b=[ma(0),ma(1),ma(2),ma(3)];p.onBeforeCompile=_=>{_.uniforms.detailMap={value:S},_.uniforms.splatMap={value:D},b.forEach((C,U)=>_.uniforms["tile"+U]={value:C}),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = position;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D detailMap; uniform sampler2D splatMap; uniform sampler2D tile0; uniform sampler2D tile1; uniform sampler2D tile2; uniform sampler2D tile3;
varying vec3 vWPos;`).replace("#include <map_fragment>",`#include <map_fragment>
          vec3 dA = texture2D(detailMap, vWPos.xz * 0.043).rgb;
          vec3 dB = texture2D(detailMap, vWPos.xz * 0.0037).rgb;
          float dC = texture2D(detailMap, vWPos.xz * 0.31).b;
          diffuseColor.rgb *= (0.5 + 0.75 * dA.r) * (0.74 + 0.52 * dB.g) * (0.78 + 0.44 * dC);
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
            }
          }`)},this.mesh=new jt(g,p),this.mesh.receiveShadow=!0,this.mesh.name="terrain",e(1)}applySun(t){const e=this.mesh.geometry,n=e.getAttribute("position"),i=e.getAttribute("color"),r=i.array,a=n.array;if(t.y<=.02){r.fill(1),i.needsUpdate=!0;return}for(let o=0;o<n.count;o++){const l=a[o*3],c=a[o*3+1],h=a[o*3+2];let f=1;for(let u=45;u<11e3;u*=1.27){const m=c+t.y*u;if(m>3300)break;const v=(m-this.sample(l+t.x*u,h+t.z*u))/u;if(v<f&&(f=v,v<-.04))break}const d=xe(-.025,.035,f);r[o*3]=.4+.6*d,r[o*3+1]=.43+.57*d,r[o*3+2]=.5+.5*d}i.needsUpdate=!0}}function V_(){const s=[],t=(n,i,r,a)=>{const o=new Ar(n,i,6,1,!0).toNonIndexed();o.translate(0,r+i/2,0);const l=o.getAttribute("position").count,c=new Float32Array(l*3),h=o.getAttribute("position");for(let f=0;f<l;f++){const d=(h.getY(f)-r)/i,u=a*(.55+.45*d);c.set([u,u,u],f*3)}o.setAttribute("color",new de(c,3)),s.push(o)};t(.34,.62,.12,.85),t(.25,.52,.42,1),t(.15,.36,.7,1.1);const e=new Dn(.035,.05,.2,5,1,!0).toNonIndexed();return e.translate(0,.1,0),e.setAttribute("color",new de(new Float32Array(e.getAttribute("position").count*3).fill(.5),3)),s.push(e),Cr(s)}function W_(s){const t=new Se;t.name="vegetation";const e=Je(8123),n=1500,i=new Map;let r=0;for(let S=0;S<s*14&&r<s;S++){const M=e()<.72,x=(e()*2-1)*(M?2600:5200),P=M?900-e()*5200:7500-e()*15500,E=Sn(x,P);if(E<Ze+1.6)continue;const A=Math.hypot(Sn(x+8,P)-E,Sn(x,P+8)-E)/8,D=1-1/Math.sqrt(1+A*A);if(e()>ud(x,P,E,D))continue;const b=Math.floor(x/n)+","+Math.floor(P/n);i.has(b)||i.set(b,[]),i.get(b).push(x,E-.4,P,15+e()*13,e()),r++}const a=V_(),o=new Xt({vertexColors:!0,roughness:.95,metalness:0,side:Ee,envMapIntensity:.4}),l=new Qt,c=new Ke,h=new I,f=new I,d=new Nt,u=new I(0,1,0);for(const S of i.values()){const M=S.length/5,x=new Kn(a,o,M);for(let P=0;P<M;P++){const E=S[P*5+3],A=S[P*5+4];f.set(S[P*5],S[P*5+1],S[P*5+2]),c.setFromAxisAngle(u,A*6.28),h.set(E*(.85+.4*A),E,E*(.85+.4*A)),x.setMatrixAt(P,l.compose(f,c,h)),x.setColorAt(P,d.setHSL(.3+.05*A,.36+.12*A,.085+.05*(A*7%1)))}x.computeBoundingSphere(),x.receiveShadow=!1,t.add(x)}const m=new cc(1,1),v=m.getAttribute("position");for(let S=0;S<v.count;S++){const M=.78+.44*(Math.abs(Math.sin(v.getX(S)*12.9+v.getY(S)*78.2+v.getZ(S)*37.7)*43758.5)%1);v.setXYZ(S,v.getX(S)*M,v.getY(S)*M*.7,v.getZ(S)*M)}m.computeVertexNormals();const g=[];for(let S=0;S<26e3&&g.length<1100*5;S++){const M=(e()*2-1)*2300,x=560+e()*200;if(Math.abs(M)<70&&x<140)continue;const P=Sn(M,x);P<Ze-.9||P>Ze+3.2||g.push(M,P,x,1.2+e()*e()*5.5,e())}const p=new Kn(m,new Xt({color:10721932,roughness:.92,flatShading:!0}),g.length/5);for(let S=0;S<g.length/5;S++){const M=g[S*5+4],x=g[S*5+3];f.set(g[S*5],g[S*5+1]-x*.15,g[S*5+2]),c.setFromEuler(new je(M*.6,M*6.28,M*.4)),h.set(x*(.8+M*.7),x*(.5+M*.5),x),p.setMatrixAt(S,l.compose(f,c,h)),p.setColorAt(S,d.setHSL(.09,.08+.08*M,.42+.2*M))}return p.receiveShadow=!0,t.add(p),t}class X_{constructor(){y(this,"mesh");y(this,"uniforms",{uTime:{value:0},uShallow:{value:new Nt(3122074)},uDeep:{value:new Nt(741219)},uNormalMap:{value:null},uDepthMap:{value:null},uRipple:{value:1}});y(this,"material");const a=new Uint8Array(262144);for(let f=0;f<256;f++)for(let d=0;d<256;d++){const u=-4200+(d+.5)/256*8400,m=-200+(f+.5)/256*8400,v=Ze-Sn(u,m),g=(f*256+d)*4;a[g]=Math.max(0,Math.min(255,v/14*255)),a[g+3]=255}const o=new Os(a,256,256,Ge);o.magFilter=o.minFilter=qe,o.needsUpdate=!0,this.uniforms.uDepthMap.value=o,this.uniforms.uNormalMap.value=T_();const l=new on(8400,8400,1,1);l.rotateX(-Math.PI/2),l.translate(0/2,Ze,8e3/2);const c=this.material=new Xt({color:16777215,roughness:.09,metalness:0,envMapIntensity:1.25}),h=this.uniforms;c.onBeforeCompile=f=>{Object.assign(f.uniforms,h),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uTime; uniform float uRipple; uniform vec3 uShallow; uniform vec3 uDeep;
          uniform sampler2D uNormalMap; uniform sampler2D uDepthMap; varying vec3 vWPos;`).replace("#include <color_fragment>",`#include <color_fragment>
          vec2 dUv = vec2((vWPos.x + 4200.0) / 8400.0, (vWPos.z + 200.0) / 8400.0);
          float depth = texture2D(uDepthMap, dUv).r;
          if (depth < 0.006) discard; // land: the lake surface must not show through flat ground
          vec2 wuv = vWPos.xz;
          vec3 n1 = texture2D(uNormalMap, wuv * 0.021 + vec2(0.011, 0.017) * uTime).xyz * 2.0 - 1.0;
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
          normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness + 0.1 * smoothstep(300.0, 6000.0, length(cameraPosition - vWPos));")},this.mesh=new jt(l,c),this.mesh.receiveShadow=!0,this.mesh.name="water"}setColors(t,e,n){this.uniforms.uShallow.value.set(t),this.uniforms.uDeep.value.set(e),this.uniforms.uRipple.value=n}update(t){this.uniforms.uTime.value=t}}const Ai={sunElev:36,sunAzim:42,skyZenith:2056132,skyHorizon:11719662,exposure:.43,sunIntensity:9.5,sunColor:16773596,hemiSky:11127039,hemiGround:5661503,hemiIntensity:1.25,envIntensity:1,fogColor:10929898,fogDensity:46e-6,overcast:0,veilColor:10134702,cloudLit:16777215,cloudDark:10465478,cloudOpacity:.95,lights:.55,rain:0,wet:0,night:0,waterShallow:3126182,waterDeep:745332,ripple:1},tu={clear:Ai,sunset:{...Ai,sunElev:6.5,sunAzim:24,skyZenith:3758236,skyHorizon:16234112,exposure:.6,sunIntensity:7.5,sunColor:16756848,hemiSky:13213864,hemiGround:4866104,hemiIntensity:1.1,fogColor:14725260,fogDensity:5e-5,cloudLit:16765600,cloudDark:9074832,lights:1,waterShallow:4886410,waterDeep:1326933},sunrise:{...Ai,sunElev:8,sunAzim:-128,skyZenith:4876968,skyHorizon:15975596,exposure:.6,sunIntensity:7,sunColor:16762010,hemiSky:12628176,hemiGround:4472892,hemiIntensity:1.2,fogColor:14205120,fogDensity:7e-5,cloudLit:16767168,cloudDark:8423592,lights:1},overcast:{...Ai,sunElev:42,sunIntensity:2.2,sunColor:15265525,hemiSky:13620958,hemiGround:5659730,hemiIntensity:3,envIntensity:.6,exposure:.55,fogColor:11121339,fogDensity:9e-5,overcast:.93,veilColor:10792374,cloudLit:12896977,cloudDark:8226190,lights:.9,waterShallow:5146246,waterDeep:1853524,ripple:1.1},rain:{...Ai,sunElev:40,sunIntensity:1.2,sunColor:14673646,hemiSky:11186876,hemiGround:4738632,hemiIntensity:2.6,envIntensity:.55,exposure:.5,fogColor:9081756,fogDensity:22e-5,overcast:1,veilColor:8358033,cloudLit:10133929,cloudDark:6054763,lights:1.5,rain:1,wet:1,waterShallow:3959404,waterDeep:1587780,ripple:1.5},fog:{...Ai,sunElev:30,sunIntensity:2,sunColor:15790318,hemiSky:13949148,hemiGround:6317148,hemiIntensity:2.8,envIntensity:.5,exposure:.55,fogColor:12830924,fogDensity:75e-5,overcast:1,veilColor:12830924,cloudOpacity:0,lights:1.8,wet:.3,waterShallow:6064778,waterDeep:2774368,ripple:.6},night:{...Ai,sunElev:24,sunAzim:-60,skyZenith:264470,skyHorizon:726832,sunIntensity:.9,sunColor:10336511,hemiSky:2900596,hemiGround:791068,hemiIntensity:1.7,envIntensity:.4,exposure:1.05,fogColor:660002,fogDensity:5e-5,overcast:.97,veilColor:462108,cloudLit:2766160,cloudDark:791072,cloudOpacity:.7,lights:4.2,night:1,waterShallow:797242,waterDeep:266010,ripple:.9}},va=3.53,$_=6,xc=104,Cs=[-950,-1400,-1850],eu=27,q_=39,Y_=40,vs=66,nu=13,iu=27;function Z_(s,t,e){const i=-300-(t+45);if(s<i){e.x=0,e.z=-300-s,e.heading=0;return}const r=Math.PI/2*45,a=s-i;if(a<r){const o=a/45;e.x=45-45*Math.cos(o),e.z=t+45-45*Math.sin(o),e.heading=o;return}e.x=Math.min(150,45+(a-r)),e.z=t,e.heading=Math.PI/2}class K_{constructor(t,e=0){y(this,"followerAbortAt",1/0);y(this,"tmp",{x:0,y:0,z:0,heading:0,pitch:0,visible:!1,onRunway:!1});this.kind=t,this.approachNo=e}get secondApproach(){return this.approachNo>0}lander(t,e){if(this.kind==="disabled"){this.landing(t,eu,!1,!0,e);const n=t-eu;if(n>0){const i=vs/4.6,r=n<i?vs*n-2.3*n*n:vs*i-2.3*i*i;e.x=Math.min(9,n*.9)*(n<i?Math.sin(n*1.7)*.4+.6:1),e.z=-300-r,e.heading=Math.min(.2,n*.02),e.pitch=0,e.onRunway=!0}return e}return this.landing(t,$_,this.kind==="slowVacate",!this.secondApproach,e)}follower(t,e){if(this.landing(Math.min(t,this.followerAbortAt),xc,!1,!this.secondApproach,e),t>this.followerAbortAt){const n=t-this.followerAbortAt;e.z-=72*n,e.y+=Math.min(n*n*1.5,8*n),e.pitch=Math.min(10,n*4)*Lt,e.onRunway=!1}return e}landing(t,e,n,i,r){if(r.visible=i,r.pitch=0,r.y=va,r.onRunway=!1,!r.visible)return r;if(t<e){const f=-300+69*(e-t);return r.x=0,r.z=f,r.heading=0,r.y=va+(f+300)*Math.tan(3*Lt)*Math.min(1,(e-t)/1.5+.3),r.pitch=4.5*Lt,r}const a=n?1.9:3.4,o=n?-1850:-950,l=t-e,c=(vs-nu)/a,h=l<c?vs*l-.5*a*l*l:vs*c-.5*a*c*c+nu*(l-c);return Z_(h,o,r),r.pitch=l<2.5?4.5*Lt*(1-l/2.5):0,r.onRunway=Math.abs(r.x)<42,r}holder(t,e){e.visible=!0,e.y=va,e.pitch=0,e.x=100,e.z=-62,e.heading=-Math.PI/2,e.onRunway=!1;const n=this.kind==="departure";if(!(this.kind==="lineUp"||n||this.kind==="incursion"))return e;const r=n?4:this.kind==="incursion"?Y_:20,a=this.kind==="incursion"?10:8,o=30,l=Math.max(0,t-r)*a,c=100-o;if(l<c)e.x=100-l;else{const h=Math.min(Math.PI/2,(l-c)/o);e.x=o-o*Math.sin(h),e.z=-62-o+o*Math.cos(h),e.heading=-Math.PI/2+h;const f=l-c-Math.PI/2*o;f>0&&(e.z=-92-Math.min(18,f))}if(e.onRunway=e.x<42,n&&t>iu){const h=t-iu,f=3,d=70/f,u=h<d?.5*f*h*h:.5*f*d*d+72*(h-d);e.x=0,e.heading=0,e.z=-110-u;const m=Math.max(0,h-d);e.pitch=Math.min(12,Math.max(0,h-d+2.5)*4)*Lt,e.y=va+m*m*1.2+Math.max(0,m-3)*9,e.onRunway=m<.6}return e}shouldCall(t,e){return this.kind==="incursion"?this.holder(t,this.tmp).onRunway:this.kind==="disabled"?t>=q_:this.occupiedAt(e)||this.occupiedAt(e+8)}get sudden(){return this.kind==="incursion"||this.kind==="disabled"}occupiedAt(t){return this.lander(t,this.tmp).onRunway||this.holder(t,this.tmp).onRunway}}const Ca={flareHeight:9.5,flareSink:.35,lateralTarget:0,holdBank:0,pitchBias:0,goAroundBelow:0};class j_{constructor(t,e,n={...Ca}){y(this,"integ",0);y(this,"going",!1);y(this,"exit",null);this.spec=t,this.maxBank=e,this.opt=n}update(t,e){const n=this.opt,i=t.onGround[0]||t.onGround[1],r=t.x-n.lateralTarget;let a;if(i&&t.vacate){(this.exit===null||t.z-this.exit>260)&&(this.exit=Cs.find(p=>t.z-p>(t.gs*t.gs-100)/(2*3.2)+25)??Cs[Cs.length-1]);const d=this.exit,u=t.z-d,m=u<60?10:Math.sqrt(100+2*2.9*(u-60)),v=u<52||t.x>12,g=gt(v?2.2*(Math.PI/2-t.heading)-(t.heading>.8?.04*u:0):-(.06*t.x+.3*t.vx)-1.5*t.heading,-1,1);return{pitch:t.gs>m?1:0,roll:g,throttle:null}}if(i)a=gt(-(.06*r+.3*t.vx)-1.5*t.heading,-1,1);else{const d=t.agl<25?1.6:1;let u=gt(-(.0032*d*r+.05*d*t.vx),-18*Lt,18*Lt);n.holdBank&&t.agl<12&&(u=n.holdBank),a=gt(u/this.maxBank,-1,1)}if(i)return{pitch:0,roll:a,throttle:null};if(n.goAroundBelow&&(t.agl<n.goAroundBelow||this.going))return this.going=!0,{pitch:.55,roll:a,throttle:null};const o=Math.tan(ne.glideDeg*Lt),l=(t.z+ne.aimDistance)*o;let c=-t.gs*o+gt(.22*(l-t.agl),-2.5,2.5),h=0;n.flareHeight>0&&t.agl<n.flareHeight&&(c=Math.max(c,-(n.flareSink+(3.3-n.flareSink)*(t.agl/n.flareHeight))),h=n.pitchBias);const f=c-t.vy;return this.integ=gt(this.integ+.1*f*e,-.6,.6),{pitch:gt(.28*f+this.integ+h,-1,1),roll:a,throttle:null}}}const J_={clear:"Clear skies",sunrise:"Sunrise",sunset:"Golden sunset",overcast:"Overcast",rain:"Rain",fog:"Fog",night:"Night"};function _s(s=new Date){return s.toISOString().slice(0,10)}function Q_(s=new Date){return Date.UTC(s.getUTCFullYear(),s.getUTCMonth(),s.getUTCDate()+1)-s.getTime()}function xa(s=_s()){const t=xx("flare-daily-"+s),e=Je(t),n=h=>{let f=e()*h.reduce((d,u)=>d+u[1],0);for(const[d,u]of h)if((f-=u)<=0)return d;return h[0][0]},i=n([["beginner",3],["advanced",3],["expert",1.5]]),r=n([["clear",5],["sunset",2],["sunrise",1],["overcast",1.5],["rain",1.2],["fog",.8],["night",1.2]]),a=i==="beginner"?0:i==="advanced"?1:2,o=e()<.5?-1:1,l=(25+e()*60)*o,c=4+e()*6+a*(2+e()*5)+(r==="rain"?3:0);return{id:"daily-"+s,ranked:!0,airport:"alpine-bay",aircraft:"fl220",runway:ne.ident,weather:r,difficulty:i,startAlt:(640+e()*60)*Un,startDist:3600,startOffset:(18+e()*22)*(e()<.5?-1:1),startHeading:0,airspeed:135*ie,wind:{dirDeg:(ne.headingDeg+l+360)%360,speed:c*ie,gust:(1+e()*2+a*1.5)*ie,turbulence:.25+.2*a+(r==="rain"?.2:0),shear:0,seed:t},surprise:n(i==="beginner"?[["none",1.5],["gust",2],["departure",1.5],["pressure",1.5],["slowVacate",1],["lineUp",1],["incursion",1],["disabled",1]]:[["none",1],["gust",1.5],["shear",1.5],["departure",1.5],["pressure",1.5],["slowVacate",1],["lineUp",1],["incursion",2],["disabled",1.5]]),seed:t}}function _a(s={}){const t={id:"practice",ranked:!1,airport:"alpine-bay",aircraft:"fl220",runway:ne.ident,weather:"clear",difficulty:"beginner",startAlt:668*Un,startDist:3600,startOffset:24,startHeading:0,airspeed:135*ie,wind:{dirDeg:200,speed:8*ie,gust:2*ie,turbulence:.25,shear:0,seed:20261},surprise:"none",seed:20261},e={...t,...s,wind:{...t.wind,...s.wind??{}}};return s.windKt!==void 0&&(e.wind.speed=s.windKt*ie),s.windDir!==void 0&&(e.wind.dirDeg=s.windDir),e}const xs={cl:0,cd:0,cy:0,stalled:!1,groundEffect:0};function t1(s,t,e,n,i){const r=vx(gt(1-n/s.span,0,1)),a=s.cl0+s.clAlpha*s.alphaStall,o=t>s.alphaStall;let l=o?Math.max(.7,a-3.2*(t-s.alphaStall)):s.cl0+s.clAlpha*t;l=Math.max(l,-.5),l*=(1+.09*r)*(1-.6*i);let c=s.cd0+s.kInduced*(1-.4*r)*l*l+.07*i+.6*e*e;return o&&(c+=1.4*(t-s.alphaStall)),xs.cl=l,xs.cd=c,xs.cy=-s.cySide*e,xs.stalled=o,xs.groundEffect=r,xs}function e1(s){const t=s.cl0+s.clAlpha*s.alphaStall;return Math.sqrt(2*s.mass*9.80665/(1.225*s.wingArea*t))}const n1={runway:{roll:.018,brake:1,side:.7},paved:{roll:.02,brake:1,side:.7},grass:{roll:.09,brake:.45,side:.3},water:{roll:.6,brake:0,side:.2},terrain:{roll:.3,brake:.4,side:.4}};function i1(s,t,e,n,i){if(t<=0)return 0;const r=Math.min(t,s.travel),a=n>0?(r-e)/n:0;let o=s.k*r+s.c*(a<0?.3:1)*a;return t>s.travel&&(o+=s.k*12*(t-s.travel)+s.c*4*Math.max(0,-i)),Math.max(0,o)}class Bo{constructor(){y(this,"t",0);y(this,"x",0);y(this,"y",0);y(this,"z",0);y(this,"vx",0);y(this,"vy",0);y(this,"vz",0);y(this,"heading",0);y(this,"pitch",0);y(this,"roll",0);y(this,"p",0);y(this,"q",0);y(this,"r",0);y(this,"throttle",0);y(this,"n1",0);y(this,"flaps",1);y(this,"spoilers",0);y(this,"reverser",0);y(this,"brake",0);y(this,"aileron",0);y(this,"elevator",0);y(this,"rudder",0);y(this,"gearComp",[0,0,0]);y(this,"gearLoad",[0,0,0]);y(this,"onGround",[!1,!1,!1]);y(this,"gearSurface",["runway","runway","runway"]);y(this,"wheelSpin",[0,0,0]);y(this,"wheelSlip",[0,0,0]);y(this,"ias",0);y(this,"gs",0);y(this,"alpha",0);y(this,"beta",0);y(this,"agl",0);y(this,"loadFactor",1);y(this,"stalled",!1);y(this,"stallWarn",!1);y(this,"groundEffect",0);y(this,"crashed",!1);y(this,"goAround",!1);y(this,"vacate",!1);y(this,"takeoff",!1);y(this,"holdBrake",!1);y(this,"engineLoss",0)}}const Ci=[0,0,0];class s1{constructor(t,e,n){y(this,"s",new Bo);y(this,"events",[]);y(this,"atInt",0);y(this,"trimThr",.2);y(this,"prevV",0);y(this,"wowTime",0);y(this,"airTime",0);y(this,"noseTime",0);y(this,"vStall");this.spec=t,this.assist=e,this.env=n,this.vStall=e1(t)}reset(t){const e=this.s=new Bo,n=this.spec;e.x=t.x,e.z=t.z,e.y=t.alt-n.main.y,e.heading=t.headingOffset,e.pitch=n.trimPitch,this.env.windAt(e.x,e.y,e.z,0,Ci);const i=t.glideDeg*Lt;e.vx=Math.sin(e.heading)*Math.cos(i)*t.airspeed+Ci[0],e.vy=-Math.sin(i)*t.airspeed,e.vz=-Math.cos(e.heading)*Math.cos(i)*t.airspeed+Ci[2];const r=.5*Bh*t.airspeed*t.airspeed*n.wingArea,a=n.mass*Ii/r,l=(r*(n.cd0+n.kInduced*a*a)-n.mass*Ii*Math.sin(i))/n.maxThrust;e.n1=e.throttle=gt((l-n.idleThrust)/(1-n.idleThrust),0,1),this.trimThr=e.throttle,this.atInt=0,this.prevV=t.airspeed,this.wowTime=this.airTime=this.noseTime=0,this.events.length=0,this.step(0,{pitch:0,roll:0,throttle:null})}resetOnRunway(t){const e=this.s=new Bo;e.x=0,e.z=t,e.y=-this.spec.main.y-.12,e.takeoff=!0,e.holdBrake=!0,e.flaps=.45,this.trimThr=0,this.atInt=0,this.prevV=0,this.wowTime=this.airTime=this.noseTime=0,this.events.length=0;for(let n=0;n<240;n++)this.step(1/120,{pitch:0,roll:0,throttle:null});e.t=0,this.events.length=0}step(t,e){const n=this.s,i=this.spec,r=this.env,a=this.assist,o=gt(e.pitch,-1,1),l=gt(e.roll,-1,1);this.events.length=0;const c=Math.cos(n.heading),h=Math.sin(n.heading),f=Math.cos(n.pitch),d=Math.sin(n.pitch),u=Math.cos(n.roll),m=Math.sin(n.roll),v=h*f,g=d,p=-c*f,S=c,M=h,x=-h*d,P=f,E=c*d,A=S*u-x*m,D=-P*m,b=M*u-E*m,_=x*u+S*m,C=P*u,U=E*u+M*m;r.windAt(n.x,n.y,n.z,n.t,Ci);const N=n.vx-Ci[0],G=n.vy-Ci[1],X=n.vz-Ci[2],F=Math.max(1,Math.hypot(N,G,X)),K=N/F,z=G/F,st=X/F,dt=K*v+z*g+st*p,vt=K*_+z*C+st*U,H=K*A+z*D+st*b,mt=Math.atan2(-vt,dt),V=Math.asin(gt(H,-1,1)),$=n.onGround[0]||n.onGround[1],ct=n.onGround[0]&&n.onGround[1],Z=$||n.onGround[2];$?this.wowTime+=t:this.wowTime=0,Z?this.airTime=0:this.airTime+=t,n.onGround[2]&&$?this.noseTime+=t:this.noseTime=0;const ht=Math.hypot(n.vx,n.vz),xt=!n.takeoff&&(this.wowTime>.55||n.spoilers>0&&this.airTime<.35)?1:0;n.spoilers=gt(n.spoilers+(xt?2.4:-3)*t,0,1);const _t=this.noseTime>.3&&ht>25&&!n.crashed&&!n.takeoff;if(n.reverser=gt(n.reverser+(_t?.8:-.8)*t,0,1),n.takeoff&&!n.crashed)n.brake=n.holdBrake?1:0;else if(n.vacate&&!n.crashed){const it=this.noseTime>.5?o>.15?.62+.38*o:ht>26?.62:0:0;n.brake=gt(n.brake+gt(it-n.brake,-2.5*t,1.6*t),0,1)}else n.brake=gt(n.brake+(this.noseTime>.8||$&&n.crashed?.7:-2)*t,0,.62);let St=n.throttle;if(n.crashed)St=0;else if(n.takeoff)St=n.holdBrake?0:Math.min(.92,St+.4*t);else if($)St=n.reverser>.85&&ht>31?.72:n.vacate&&n.reverser<.1&&o<.15&&ht<24?gt((24-ht)*.05,0,.3):0;else if(e.throttle!==null)St=gt(e.throttle,0,1);else if(n.goAround)St=Math.min(.92,St+.7*t);else if(a.autoThrottle)if(n.agl<8&&n.t>1)St=Math.max(0,St-.55*t);else{const it=i.vApp-F,Ft=t>0?(F-this.prevV)/t:0;this.atInt=gt(this.atInt+.006*it*t,-.25,.25);const le=gt(this.trimThr+.03*it-.05*Ft+this.atInt,0,1);St+=gt(le-St,-.5*t,.5*t)}this.prevV=F,n.throttle=St,t>0&&(n.n1+=(St-n.n1)*(1-Math.exp(-t/i.spoolTime)));let J=i.maxThrust*(i.idleThrust+(1-i.idleThrust)*n.n1)*(1-n.engineLoss);n.reverser>.85?J=-.45*i.maxThrust*n.n1:n.reverser>.05&&(J=i.maxThrust*i.idleThrust*.3);const at=t1(i,mt,V,n.agl+2.6,n.spoilers),L=.5*Bh*F*F*i.wingArea;let pt=L*at.cl,et=L*at.cd;const yt=L*at.cy;n.crashed&&(pt*=.2,et*=3,J=0);let lt=D*st-b*z,It=b*K-A*st,Et=A*z-D*K;const R=Math.hypot(lt,It,Et)||1;lt/=R,It/=R,Et/=R;const w=i.mass;let W=pt*lt-et*K+yt*A+J*v,Q=pt*It-et*z+yt*D+J*g-w*Ii,rt=pt*Et-et*st+yt*b+J*p;const tt=h,Dt=-c,Mt=c,Ct=h,Zt=n.vx*tt+n.vz*Dt,ut=n.vx*Mt+n.vz*Ct;let Pt=1e9;for(let it=0;it<3;it++){const Ft=it===2?i.nose:i.main,le=it===0?-Ft.x:it===1?Ft.x:0,Pe=n.x+A*le+_*Ft.y-v*Ft.z,oe=n.y+D*le+C*Ft.y-g*Ft.z,Qe=n.z+b*le+U*Ft.y-p*Ft.z,Ue=r.groundAt(Pe,Qe),Qn=oe-Ue.h;it<2&&Qn<Pt&&(Pt=Qn);const qs=n.onGround[it],tn=i1(Ft,-Qn,n.gearComp[it],t,n.vy);n.gearComp[it]=gt(-Qn,0,Ft.travel),n.gearLoad[it]=tn,n.onGround[it]=Qn<0,n.gearSurface[it]=Ue.surface,n.onGround[it]&&!qs&&this.events.push({type:"gearTouch",gear:it,vs:n.vy,surface:Ue.surface,load:tn}),!n.onGround[it]&&qs&&this.events.push({type:"gearLift",gear:it,vs:n.vy,surface:Ue.surface,load:0});const qi=Zt/Ft.wheelR;if(n.onGround[it]){Q+=tn;const gi=n1[Ue.surface],Yi=Ue.surface==="runway"||Ue.surface==="paved"?r.friction:1,Zi=it<2?n.brake*i.brakeMu*gi.brake*Yi:0,Ys=-gt(Zt/.4,-1,1)*tn*(gi.roll+Zi),vi=-tn*gt(ut*.6,-gi.side*Yi,gi.side*Yi);W+=Ys*tt+vi*Mt,rt+=Ys*Dt+vi*Ct,n.wheelSlip[it]=Math.abs(qi-n.wheelSpin[it])*Ft.wheelR,n.wheelSpin[it]+=(qi-n.wheelSpin[it])*Math.min(1,t*13)}else n.wheelSlip[it]=0,n.wheelSpin[it]*=Math.exp(-t*.12)}if(n.crashed){const it=Math.exp(-t*(n.gearSurface[0]==="water"?2.2:.9));n.vx*=it,n.vz*=it}const Gt=gt(F/i.vRef,.25,1.15);let Ht=l*a.maxBank,Rt=i.rollOmega*Gt;ct?(Ht=0,Rt=5):$&&(Ht*=.3,Rt=3.5);const te=Rt*Rt*(Ht-n.roll)-2*i.rollZeta*Rt*n.p+(Z?0:r.turbRoll(n.t)*i.turbulenceGain);let Vt=o>=0?i.trimPitch+o*(i.maxPitchUp-i.trimPitch):i.trimPitch+o*(i.trimPitch-i.maxPitchDown),re=i.pitchOmega*Gt;const O=Math.asin(gt(z,-1,1));a.stallProtection?Vt=Math.min(Vt,O+i.alphaStall-2.5*Lt):at.stalled&&(Vt-=3*Lt+2*(mt-i.alphaStall)),$&&(Vt=n.vacate?0:Math.max(0,o)*4.5*Lt*gt((F-40)/25,0,1),re=1.15,n.takeoff&&(Vt=Math.max(0,o)*18*Lt*gt((F-i.vRef*.84)/8,0,1),re=1.5)),n.crashed&&(Vt=0,re=1.5);const bt=re*re*(Vt-n.pitch)-2*i.pitchZeta*re*n.q+(Z?0:r.turbPitch(n.t)*i.turbulenceGain);let j;if($){const it=Math.atan2(ut,Math.max(5,Zt)),Ft=(ht<18?15:9-6*gt(ht/60,0,1))*Lt,le=n.gearSurface[0]==="grass"||n.gearSurface[1]==="grass";j=l*Ft+(ht>8?1.4*it:0)+(le?.05*Math.sin(n.t*7.3)*gt(ht/30,0,1):0)}else{const it=a.decrab*xe(18,5,n.agl)*(n.t>1?1:0);j=Ii/F*Math.tan(n.roll)*f+(1-it)*1.6*V+it*1.2*Fa(-n.heading)+n.engineLoss*.035}const nt=(j-n.r)/i.yawTau;n.vx+=W/w*t,n.vy+=Q/w*t,n.vz+=rt/w*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.p+=te*t,n.q+=bt*t,n.r+=nt*t,n.roll=gt(n.roll+n.p*t,-1.2,1.2),n.pitch=gt(n.pitch+n.q*t,-.5,.5),n.heading=Fa(n.heading+n.r*t),n.t+=t,n.ias=F,n.gs=Math.hypot(n.vx,n.vz),n.alpha=mt,n.beta=V,n.agl=Pt,n.loadFactor=pt/(w*Ii),n.stalled=at.stalled&&!Z,n.stallWarn=!Z&&(mt>i.alphaStall-3*Lt||F<this.vStall*1.07),n.groundEffect=at.groundEffect;const Tt=1-Math.exp(-t*14);n.aileron+=(gt((Ht-n.roll)*2.6-n.p*.7,-1,1)-n.aileron)*Tt,n.elevator+=(gt((Vt-n.pitch)*7-n.q*1.2+.12,-1,1)-n.elevator)*Tt,n.rudder+=(gt((j-n.r)*2.5,-1,1)-n.rudder)*Tt}}class r1{constructor(t){this.cfg=t}components(){const t=(this.cfg.dirDeg-ne.headingDeg)*Lt;return{head:this.cfg.speed*Math.cos(t),cross:this.cfg.speed*Math.sin(t)}}windAt(t,e,n,i,r){const a=this.cfg,o=a.seed,l=.65*ze(i*.23,o+1)+.35*ze(i*.71,o+2),c=Math.max(0,a.speed+a.gust*l),h=9*ze(i*.17,o+3)*gt(a.gust/4+.3,0,1.5)*Lt,f=(a.dirDeg-ne.headingDeg)*Lt+h,d=.78+.22*gt(e/110,0,1.3),u=c*d;if(r[0]=-u*Math.sin(f),r[2]=u*Math.cos(f),r[1]=a.turbulence*1.3*ze(i*.9,o+4),a.shear>0&&(r[2]-=a.shear*5.5*xe(130,35,e)*(.6+.4*ze(i*.3,o+5))),a.pulse&&i>a.pulse.t0&&i<a.pulse.t0+a.pulse.dur){const v=Math.sin(Math.PI*(i-a.pulse.t0)/a.pulse.dur);r[0]-=a.pulse.cross*v*v,r[2]+=a.pulse.head*v*v}const m=a.turbulence;r[0]+=m*1.1*ze(i*1.4,o+6),r[2]+=m*.9*ze(i*1.1,o+7)}turbRoll(t){const e=this.cfg.pulse;let n=0;if(e&&e.cross&&t>e.t0&&t<e.t0+e.dur){const i=Math.sin(Math.PI*(t-e.t0)/e.dur);n=-Math.sign(e.cross)*.4*i*i*Math.min(1,Math.abs(e.cross)/7)}return n+this.cfg.turbulence*.3*(ze(t*1.6,this.cfg.seed+8)+.5*ze(t*3.7,this.cfg.seed+9))}turbPitch(t){return this.cfg.turbulence*.08*ze(t*1.9,this.cfg.seed+10)}}function a1(s,t={}){const e={...id[s]};return t.guidance===!1&&(e.guidance=!1),e}function gd(s,t,e){const n=Math.cos(s.heading),i=Math.sin(s.heading),r=Math.cos(s.pitch),a=Math.sin(s.pitch),o=Math.cos(s.roll),l=Math.sin(s.roll),c=i*r,h=a,f=-n*r,d=-i*a,u=r,m=n*a,v=n*o-d*l,g=-u*l,p=i*o-m*l,S=d*o+n*l,M=u*o,x=m*o+i*l;for(const[P,E,A,D]of t.strikes){const b=s.y+g*E+M*A-h*D,_=s.x+v*E+S*A-c*D,C=s.z+p*E+x*A-f*D,U=e.groundAt(_,C);if(b<U.h)return{part:P,surface:U.surface}}return null}class o1{constructor(t){y(this,"phase","approach");y(this,"touchdown",null);y(this,"touchdownTime",-1);y(this,"failTime",-1);y(this,"flags",{bounces:0,noseFirst:!1,tailStrike:!1,excursion:!1,failure:null,failureDetail:null});y(this,"events",[]);y(this,"maxImpactFpm",0);y(this,"towerCalled",!1);y(this,"mustVacate",!1);y(this,"vacated",!1);y(this,"goAround",!1);y(this,"goAroundDone",!1);y(this,"airborneAfterTd",!1);y(this,"spoilersSeen",!1);y(this,"reverseSeen",!1);y(this,"minAglSeen",1e9);y(this,"maxIasNearRunway",0);y(this,"phys",null);y(this,"resultAt",-1);this.spec=t}get complete(){return this.resultAt>=0&&(this.phys?this.phys.s.t>=this.resultAt:!0)}update(t,e,n={occupied:!1,occupiedOnArrival:!1}){const i=t.s;if(this.phys=t,this.events.length=0,this.phase==="failed"){this.resultAt<0&&i.t>this.failTime+2.4&&(this.resultAt=i.t);return}const r=i.onGround[0]||i.onGround[1];this.minAglSeen=Math.min(this.minAglSeen,i.agl),i.z<300&&(this.maxIasNearRunway=Math.max(this.maxIasNearRunway,i.ias));for(const o of e){if(o.type!=="gearTouch")continue;const l=o.vs/dc;if(this.maxImpactFpm=Math.max(this.maxImpactFpm,-l),o.surface==="water")return this.fail(i.t,"LANDED IN THE LAKE","You touched down in the water short of the runway. Keep the two white and two red lights beside the runway.");if(o.gear===2){if(!this.touchdown&&!l1(e,o)&&(this.flags.noseFirst=!0,-l>420))return this.fail(i.t,"NOSE GEAR COLLAPSE","The nose wheel hit the runway first and hard. Tilt back to raise the nose before touchdown.");this.events.push({type:"noseTouch",t:i.t,gear:2,vsFpm:l,surface:o.surface});continue}if(!this.touchdown&&(n.occupied||this.towerCalled))return this.fail(i.t,"RUNWAY OCCUPIED","The tower told you to go around because another aircraft was on the runway. Pull back and climb away, then you get a fresh approach.");if(-l>Wn.crashFpm)return this.fail(i.t,"CRASH LANDING",`The aircraft hit the ground at ${Math.round(-l)} ft/min. Reduce the descent before touchdown.`);if(o.surface!=="runway"){if(i.z>0)return this.fail(i.t,"LANDED SHORT","You touched down before the runway. Hold the glide path a little longer.");if(!this.touchdown)return this.fail(i.t,"MISSED THE RUNWAY","You touched down beside the runway. Line up with the centreline earlier.")}this.touchdown?this.airborneAfterTd&&(this.airborneAfterTd=!1):(this.touchdown={vsFpm:l,offsetM:i.x,distanceM:-(i.z+this.spec.main.z),speedKt:i.ias/ie,bankDeg:i.roll/Lt,pitchDeg:i.pitch/Lt,headingErrDeg:i.heading/Lt},this.touchdownTime=i.t,this.phase="rollout",n.vacateBy!==void 0&&(this.mustVacate=!0,i.vacate=!0)),this.events.push({type:"mainTouch",t:i.t,gear:o.gear,vsFpm:l,surface:o.surface})}const a=gd(i,this.spec,t.env);if(a){if(a.surface==="water")return this.fail(i.t,"DITCHED IN THE LAKE","The aircraft hit the water. Reduce your descent rate earlier.");if(a.part==="wing")return this.fail(i.t,"WING STRIKE","A wingtip hit the ground. Level the wings before touchdown.");if(a.part==="engine")return this.fail(i.t,"ENGINE STRIKE","An engine pod hit the ground. Keep the bank angle small near the runway.");if(a.part==="tail"){if(!this.flags.tailStrike&&(this.flags.tailStrike=!0,i.vy<-1.8||i.pitch>11.5*Lt))return this.fail(i.t,"TAIL STRIKE","The tail hit the runway hard. Flare gently, only a few degrees.")}else return this.fail(i.t,"CRASH",a.surface==="terrain"?"The aircraft hit terrain.":"The fuselage hit the ground.")}if(this.touchdown)!r&&i.agl>.3&&!this.airborneAfterTd&&(this.airborneAfterTd=!0,this.flags.bounces++,this.events.push({type:"bounce",t:i.t})),r&&(i.gearSurface[0]==="grass"||i.gearSurface[1]==="grass")&&!this.flags.excursion&&(this.flags.excursion=!0),i.spoilers>.05&&!this.spoilersSeen&&(this.spoilersSeen=!0,this.events.push({type:"spoilers",t:i.t})),i.reverser>.85&&!this.reverseSeen&&(this.reverseSeen=!0,this.events.push({type:"reverse",t:i.t})),this.mustVacate&&this.resultAt<0?!this.vacated&&Math.abs(i.x)>50&&i.gearSurface[0]!=="runway"&&i.gearSurface[1]!=="runway"?(this.vacated=!0,this.resultAt=i.t+2.2,this.events.push({type:"radio",t:i.t,who:"tower",detail:"Flare 220, runway vacated, thank you. Summit 185, cleared to land."})):n.vacateBy!==void 0&&i.t>n.vacateBy&&(this.flags.heldUpTraffic=!0,this.resultAt=i.t+3.5,this.events.push({type:"tower",t:i.t,detail:"Summit 185, go around. Runway still occupied."})):(this.resultAt<0&&i.t>this.touchdownTime+5&&r&&(this.resultAt=i.t),this.resultAt<0&&i.t>this.touchdownTime+14&&(this.resultAt=i.t)),this.resultAt>=0&&i.t>=this.resultAt&&(i.vacate=!1),i.gs<.5&&this.phase!=="stopped"&&(this.phase="stopped",this.events.push({type:"stopped",t:i.t})),i.z<-2855&&r&&(this.flags.excursion=!0);else{if(this.phase=i.agl<15?"flare":"approach",!this.towerCalled&&n.occupiedOnArrival&&(i.agl<95||n.sudden)&&i.agl>10&&(this.towerCalled=!0,this.events.push({type:"tower",t:i.t,banner:!!n.sudden,detail:n.sudden?"Flare 220, go around! I say again, go around! Aircraft on the runway!":"Flare 220, go around. Traffic on the runway."})),!this.goAround&&this.minAglSeen<115&&i.agl>8&&(i.vy>1.5&&i.agl>this.minAglSeen+22||i.vy>.6&&i.pitch>6.5*Lt&&i.agl>this.minAglSeen+5)&&(this.goAround=!0,i.goAround=!0,this.events.push({type:"goAround",t:i.t})),this.goAround&&!this.goAroundDone&&i.agl>125&&i.vy>0&&(this.goAroundDone=!0,this.events.push({type:"goAroundDone",t:i.t})),this.goAround)return;if(i.z<-2800*.62){const o=this.maxIasNearRunway>this.spec.vApp+8*ie;return this.fail(i.t,"OVERSHOOT",o?"You approached too fast and floated past the landing zone.":this.minAglSeen<12?"You flared too early and floated past the landing zone.":"You stayed too high and flew past the landing zone.")}if(i.t>150||i.y>900||Math.abs(i.x)>4e3)return this.fail(i.t,"APPROACH ABANDONED","The aircraft left the approach area.")}}pilotGoAround(t){this.goAround||this.touchdown||this.phase==="failed"||(this.goAround=!0,t.s.goAround=!0,this.minAglSeen=Math.min(this.minAglSeen,110),this.events.push({type:"goAround",t:t.s.t}))}fail(t,e,n){this.phase="failed",this.phys&&(this.phys.s.crashed=!0),this.failTime=t,this.flags.failure=e,this.flags.failureDetail=n,this.events.push({type:"fail",t,detail:e})}}function l1(s,t){for(const e of s){if(e===t)return!1;if(e.type==="gearTouch"&&e.gear<2)return!0}return!1}function c1(s,t=0,e=0){return{t:s.t,x:s.x,y:s.y,z:s.z,heading:s.heading,pitch:s.pitch,roll:s.roll,aileron:s.aileron,elevator:s.elevator,rudder:s.rudder,flaps:s.flaps,spoilers:s.spoilers,reverser:s.reverser,gear:[s.gearComp[0],s.gearComp[1],s.gearComp[2]],wheelSpin:[s.wheelSpin[0],s.wheelSpin[1],s.wheelSpin[2]],slip:Math.max(s.wheelSlip[0],s.wheelSlip[1]),n1:s.n1,ias:s.ias,gs:s.gs,vs:s.vy,agl:s.agl,onGround:s.onGround[0]||s.onGround[1],windX:t,windZ:e}}function Ra(s,t,e,n){const i=n??{};i.gear??(i.gear=[0,0,0]),i.wheelSpin??(i.wheelSpin=[0,0,0]),i.t=_e(s.t,t.t,e),i.x=_e(s.x,t.x,e),i.y=_e(s.y,t.y,e),i.z=_e(s.z,t.z,e),i.heading=s.heading+Fa(t.heading-s.heading)*e,i.pitch=_e(s.pitch,t.pitch,e),i.roll=_e(s.roll,t.roll,e),i.aileron=_e(s.aileron,t.aileron,e),i.elevator=_e(s.elevator,t.elevator,e),i.rudder=_e(s.rudder,t.rudder,e),i.flaps=_e(s.flaps,t.flaps,e),i.spoilers=_e(s.spoilers,t.spoilers,e),i.reverser=_e(s.reverser,t.reverser,e);for(let r=0;r<3;r++)i.gear[r]=_e(s.gear[r],t.gear[r],e),i.wheelSpin[r]=_e(s.wheelSpin[r],t.wheelSpin[r],e);return i.slip=_e(s.slip,t.slip,e),i.n1=_e(s.n1,t.n1,e),i.ias=_e(s.ias,t.ias,e),i.gs=_e(s.gs,t.gs,e),i.vs=_e(s.vs,t.vs,e),i.agl=_e(s.agl,t.agl,e),i.onGround=e<.5?s.onGround:t.onGround,i.windX=_e(s.windX,t.windX,e),i.windZ=_e(s.windZ,t.windZ,e),i}class h1{constructor(t=30){y(this,"frames",[]);y(this,"events",[]);y(this,"nextT",0);this.rate=t}record(t){t.t+1e-9<this.nextT||(this.frames.push({...t,gear:[...t.gear],wheelSpin:[...t.wheelSpin]}),this.nextT=t.t+1/this.rate)}addEvents(t){for(const e of t)this.events.push({...e})}get duration(){return this.frames.length?this.frames[this.frames.length-1].t:0}sample(t,e){const n=this.frames;if(t<=n[0].t)return Ra(n[0],n[0],0,e);const i=n.length-1;if(t>=n[i].t)return Ra(n[i],n[i],0,e);let r=0,a=i;for(;a-r>1;){const o=r+a>>1;n[o].t<=t?r=o:a=o}return Ra(n[r],n[a],(t-n[r].t)/(n[a].t-n[r].t),e)}}const u1={tower:"TOWER",you:"YOU",kestrel:"KESTREL 414",lakeair:"LAKEAIR 731",summit:"SUMMIT 185"};function d1(s,t,e){const i=`wind ${String(Math.round(s.wind.dirDeg/10)*10||360).padStart(3,"0")} at ${Math.round(s.wind.speed/ie)}`;if(e>0){const l=[{t:2,who:"tower",text:`Flare 220, the runway is clear. ${i}. Cleared to land.`,banner:!0},{t:7,who:"you",text:"Cleared to land, Flare 220."}];return t==="incursion"&&l.push({t:41.5,who:"kestrel",text:"Kestrel 414, taxiing onto the runway."}),l}const r=[{t:1.2,who:"you",text:"Lakeshore Tower, Flare 220, on final, runway 27."},{t:5,who:"tower",text:t==="disabled"?"Flare 220, Lakeshore Tower. Number two behind Lakeair on short final. Continue approach.":"Flare 220, Lakeshore Tower. Number two. Traffic ahead is touching down. Continue approach."}],a=t,o=l=>{r.push({t:18.5,who:"summit",text:"Lakeshore Tower, Summit 185, on final behind the Flare."}),r.push(l?{t:23,who:"tower",text:"Summit 185, cleared to land, number two behind the Flare. Flare 220, keep coming and land short, or turn around. Your decision.",banner:!0,decide:!0}:{t:22.5,who:"tower",text:"Summit 185, number two behind the Flare. Continue approach.",look:!0})};return a==="departure"?(r.push({t:10,who:"tower",text:"Kestrel 414, behind the landing traffic, line up and wait."}),r.push({t:14,who:"kestrel",text:"Line up and wait, Kestrel 414."}),o(!1),r.push({t:26,who:"tower",text:`Kestrel 414, ${i}. Cleared for take-off. Traffic on short final.`}),r.push({t:29.5,who:"kestrel",text:"Rolling, Kestrel 414."}),r.push({t:33,who:"tower",text:"Flare 220, traffic is departing ahead of you. Continue. Expect late landing clearance.",banner:!0}),r.push({t:47,who:"tower",text:"Flare 220, departing traffic is airborne. Cleared to land.",banner:!0}),r):(r.push({t:11,who:"kestrel",text:"Tower, Kestrel 414, holding short runway 27, ready for departure."}),a==="lineUp"?(r.push({t:15,who:"tower",text:"Kestrel 414, line up and wait runway 27."}),o(!1),r):(r.push({t:14.5,who:"tower",text:"Kestrel 414, hold short. Traffic on final."}),a==="slowVacate"?(o(!1),r.push({t:26,who:"tower",text:"Lakeair 731, expedite vacating. Traffic on final."}),r.push({t:29.5,who:"lakeair",text:"Lakeair 731, we missed the exit. Taking the next one."}),r):a==="disabled"?(o(!1),r.push({t:30,who:"lakeair",text:"Mayday, Lakeair 731, burst tyre, we are stopping on the runway!"}),r.push({t:34,who:"tower",text:"Lakeair 731, roger, emergency vehicles are rolling."}),r):(o(a==="pressure"),a==="pressure"?(r.push({t:38,who:"tower",text:`Flare 220, ${i}. Cleared to land.`}),r):(r.push({t:29,who:"tower",text:`Flare 220, ${i}. Runway 27, cleared to land.`,banner:!0}),r.push({t:34,who:"you",text:"Cleared to land, Flare 220."}),a==="incursion"&&r.push({t:41.5,who:"kestrel",text:"Kestrel 414, taxiing onto the runway."}),r))))}const f1=-110,p1=122*ie,zo=136*ie,m1=1e3*Un,su=1e3,g1=34;class v1{constructor(t,e){y(this,"phase","hold");y(this,"events",[]);y(this,"failure",null);y(this,"maxOff",0);y(this,"liftoffIas",0);y(this,"liftoffT",-1);y(this,"tailStrike",!1);y(this,"birdHit",!1);y(this,"flock",null);y(this,"gearUp",!1);y(this,"resultAt",-1);y(this,"said",new Set);y(this,"stallTime",0);y(this,"sinkTime",0);y(this,"minDist",1e9);y(this,"endOff",0);y(this,"t",0);this.spec=t,this.opts=e}get complete(){return this.resultAt>=0&&this.t>=this.resultAt}once(t,e){this.said.has(t)||(this.said.add(t),this.events.push({...e,t:this.t}))}fail(t,e,n){this.phase="failed",this.failure=e,n&&(t.s.crashed=!0),t.s.holdBrake=!0,this.resultAt=this.t+3,this.events.push({type:"fail",t:this.t,detail:e})}update(t,e){const n=t.s;if(this.t=n.t,this.events.length=0,this.phase==="failed"||this.phase==="done")return;const i=n.onGround[0]||n.onGround[1]||n.onGround[2];if(this.phase==="hold"){n.t>.6&&this.once("clr",{type:"radio",who:"tower",banner:!0,detail:`Flare 220, wind ${this.opts.windText}, runway ${ne.ident}, cleared for take-off.`}),n.t>4.4&&this.once("rb",{type:"radio",who:"you",detail:"Cleared for take-off, Flare 220."}),n.t>6&&(this.phase="roll",n.holdBrake=!1);return}let r=gd(n,this.spec,t.env);if(!r&&(n.onGround[0]||n.onGround[1])&&n.pitch>9.5*Lt&&(r={part:"tail",surface:"runway"}),r)if(r.part==="tail"&&i&&!n.crashed)this.tailStrike||(this.tailStrike=!0,this.events.push({type:"radio",t:n.t,who:"tower",banner:!0,detail:"Tail strike! You pulled the nose up too far."}));else{this.fail(t,r.surface==="water"?"Hit the water":`${r.part[0].toUpperCase()}${r.part.slice(1)} hit the ground`,!0);return}if(this.phase==="roll"){if(this.maxOff=Math.max(this.maxOff,Math.abs(n.x)),n.ias>80*ie&&this.once("80",{type:"callout",detail:"Eighty knots"}),n.ias>p1&&this.once("v1",{type:"callout",detail:"V one"}),n.ias>zo&&this.once("vr",{type:"callout",detail:"Rotate"}),i&&n.gearSurface.some((h,f)=>n.onGround[f]&&h!=="runway"&&h!=="paved")&&n.gs>8){this.fail(t,"Left the runway",!1);return}if(i&&n.z<-2760){this.fail(t,"Ran out of runway",!1);return}!i&&n.agl>1.2&&(this.phase="climb",this.liftoffIas=n.ias,this.liftoffT=n.t);return}if(n.t>this.liftoffT+1.5&&e.some(h=>h.type==="gearTouch")){this.fail(t,"Came back down after take-off",Math.abs(n.x)>ne.width/2||n.z<-2800);return}n.agl>12&&n.vy>1&&(this.gearUp||(this.gearUp=!0,this.events.push({type:"gearUp",t:n.t})),this.once("pos",{type:"callout",detail:"Positive rate. Gear up."})),n.stallWarn&&(this.stallTime+=1/120),n.vy<-.5&&(this.sinkTime+=1/120);const a=Math.max(30,n.gs),o=n.vx/a,l=n.vz/a;this.opts.birds&&!this.flock&&n.y>150*Un&&(this.flock={x:n.x+o*su,y:n.y,z:n.z+l*su,t0:n.t,passed:!1},this.events.push({type:"birds",t:n.t}));const c=this.flock;if(c&&!c.passed){const h=c.x-n.x,f=c.z-n.z,d=h*o+f*l,u=Math.hypot(h,f);this.minDist=Math.min(this.minDist,u),c.y=n.y+n.vy*gt(d/a,0,20),u<g1&&!this.birdHit?(this.birdHit=!0,c.passed=!0,n.engineLoss=.5,this.events.push({type:"birdStrike",t:n.t})):d<-20&&(c.passed=!0,this.events.push({type:"radio",t:n.t,who:"tower",detail:"Flare 220, you are clear of the birds. Nicely done."}))}n.y+this.spec.main.y>=m1&&(!c||c.passed)&&(this.phase="done",this.endOff=Math.abs(n.x),this.resultAt=n.t+3.2,this.events.push({type:"depDone",t:n.t}))}hint(t){const e=t.s;return this.phase==="hold"?{text:"Hold steady. Power comes up by itself.",urgent:!1}:this.phase==="roll"?e.ias>=zo?{text:"ROTATE: TILT BACK",urgent:!0}:Math.abs(e.x)>5?{text:e.x>0?"Steer left":"Steer right",urgent:Math.abs(e.x)>12}:{text:"Stay on the centreline",urgent:!1}:this.phase==="climb"?this.flock&&!this.flock.passed?{text:"BIRDS: BANK AWAY",urgent:!0}:e.stallWarn?{text:"Nose too high",urgent:!0}:e.vy<2?{text:"Tilt back to climb",urgent:!0}:this.birdHit?{text:"Engine damaged. Keep climbing.",urgent:!1}:{text:"Hold the nose up",urgent:!1}:null}score(){const t=[],e=Math.round(30*gt(1-(this.maxOff-2)/16,0,1));t.push({label:"Centreline",points:e,max:30,note:`${this.maxOff.toFixed(1)} m off at worst`});const n=(this.liftoffIas-zo)/ie,i=this.tailStrike?0:Math.round(30*gt(1-(n-14)/16,0,1)*gt(1+(n+1)/9,0,1));t.push({label:"Rotation",points:i,max:30,note:this.tailStrike?"Tail strike":n<-1?`Too early: lifted off at ${Math.round(this.liftoffIas/ie)} kt, before rotate speed`:n>14?`Late: lifted off at ${Math.round(this.liftoffIas/ie)} kt`:`Lifted off at ${Math.round(this.liftoffIas/ie)} kt`});const r=Math.round(20*gt(1-this.stallTime/3-this.sinkTime/3,0,1));t.push({label:"Climb",points:r,max:20,note:this.stallTime>.3?"Nose too high":this.sinkTime>.3?"Lost height":"Steady"}),this.opts.birds?t.push({label:"Birds",points:this.birdHit?0:20,max:20,note:this.birdHit?"Bird strike, engine damaged":`Avoided by ${Math.round(this.minDist)} m`}):t.push({label:"Track",points:Math.round(20*gt(1-(this.endOff-60)/240,0,1)),max:20,note:`${Math.round(this.endOff)} m off the runway line`});const a=t.reduce((l,c)=>l+c.points,0),o=a>=92?"TEXTBOOK":a>=78?"SMOOTH":a>=60?"SAFE":"ROUGH";return{total:a,rating:o,items:t}}}const x1={clear:1,sunrise:1,sunset:1,overcast:1,rain:.62,fog:.9,night:1};class _1{constructor(t,e={}){y(this,"spec");y(this,"tuning");y(this,"wind");y(this,"physics");y(this,"landing");y(this,"recorder",new h1);y(this,"events",[]);y(this,"distanceFlown",0);y(this,"traffic");y(this,"pulseAnnounced",!1);y(this,"radio");y(this,"radioIdx",0);y(this,"welcomed",!1);y(this,"second",!1);y(this,"kind","none");y(this,"approachNo",0);y(this,"w",[0,0,0]);y(this,"dep",null);this.challenge=t,this.spec=Ax[t.aircraft],this.tuning=a1(t.difficulty,e);const n=this.tuning,i=e.departure?2:e.approachNo??(e.secondApproach?2:0);this.approachNo=i;const r=Je(t.seed+991)();this.kind=e.departure?"none":i===0?t.surprise:i===1?r<.5?"none":r<.75?"gust":"incursion":"none",this.traffic=new K_(this.kind,i),this.radio=e.departure?[]:d1(t,this.kind,i),this.second=i>0;const a=Je(t.seed+77)()<.5?-1:1,o=t.difficulty==="beginner"?.65:1,l=(t.startDist-1250)/t.airspeed,c=this.kind==="gust"?{t0:l,dur:5.5,cross:a*15*ie*o,head:0}:this.kind==="shear"?{t0:l+7,dur:6.5,cross:0,head:-14*ie*o}:void 0;this.wind=new r1({pulse:c,...t.wind,speed:t.wind.speed*(t.ranked?1:n.windScale),turbulence:t.wind.turbulence*n.turbScale,shear:Math.max(t.wind.shear,n.shear)});const h={groundAt:Zx,windAt:(f,d,u,m,v)=>this.wind.windAt(f,d,u,m,v),turbRoll:f=>this.wind.turbRoll(f),turbPitch:f=>this.wind.turbPitch(f),friction:x1[t.weather]};if(this.physics=new s1(this.spec,n,h),this.landing=new o1(this.spec),e.departure){const f=String(Math.round(t.wind.dirDeg/10)*10||360).padStart(3,"0");this.dep=new v1(this.spec,{birds:e.departure.birds,windText:`${f} at ${Math.round(t.wind.speed/ie)}`}),this.physics.resetOnRunway(f1),this.recorder.record(this.frame());return}this.physics.reset({x:t.startOffset,z:t.startDist,alt:t.startAlt,headingOffset:t.startHeading,airspeed:t.airspeed,glideDeg:3}),this.recorder.record(this.frame())}get state(){return this.physics.s}step(t,e){const n=this.physics.s,i=this.dep;if(i){const l=i.phase==="failed"||i.phase==="hold";this.physics.step(t,l?{pitch:0,roll:0,throttle:null}:i.phase==="done"?{pitch:.55,roll:0,throttle:null}:e),i.update(this.physics,this.physics.events),i.phase==="failed"&&this.landing.failTime<0&&(this.landing.phase="failed",this.landing.failTime=n.t),this.events=i.events,this.distanceFlown+=n.gs*t,this.recorder.record(this.frame());return}this.physics.step(t,this.landing.phase==="failed"?{pitch:0,roll:0,throttle:0}:e);const r=n.t+Math.max(0,n.z)/Math.max(30,n.gs);this.landing.update(this.physics,this.physics.events,{occupied:this.traffic.occupiedAt(n.t),occupiedOnArrival:this.traffic.shouldCall(n.t,r),pressure:this.kind==="pressure",sudden:this.traffic.sudden,vacateBy:this.approachNo===0?xc-9:void 0}),this.landing.flags.heldUpTraffic&&this.traffic.followerAbortAt===1/0&&(this.traffic.followerAbortAt=n.t),this.events=this.landing.events;const a=this.wind.cfg.pulse;a&&!this.pulseAnnounced&&n.t>=a.t0&&!this.landing.touchdown&&(this.pulseAnnounced=!0,this.events.push({type:"tower",t:n.t,detail:a.head?"Caution, wind shear on final.":`Wind gust from the ${a.cross>0?"right":"left"}.`}));const o=this.landing;for(;this.radioIdx<this.radio.length&&this.radio[this.radioIdx].t<=n.t;){const l=this.radio[this.radioIdx++];o.towerCalled||o.goAround||o.touchdown||o.phase==="failed"||this.events.push({type:"radio",t:n.t,who:l.who,detail:l.text,banner:l.banner,decide:l.decide,look:l.look})}o.touchdown&&!this.welcomed&&n.t>o.touchdownTime+2.6&&o.phase!=="failed"&&(this.welcomed=!0,this.events.push(o.mustVacate?{type:"radio",t:n.t,who:"tower",banner:!0,detail:"Flare 220, vacate right at the first exit. Summit 185 is on final behind you."}:{type:"radio",t:n.t,who:"tower",detail:"Flare 220, welcome to Lakeshore City. Vacate right when able."})),this.events.length&&this.recorder.addEvents(this.events),this.distanceFlown+=n.gs*t,this.recorder.record(this.frame())}frame(){const t=this.physics.s;return this.wind.windAt(t.x,t.y,t.z,t.t,this.w),c1(t,this.w[0],this.w[2])}score(){return I_(this.landing.touchdown,this.landing.flags,this.spec)}}function y1(s,t,e,n=!1){if(s.onGround[0]||s.onGround[1]){if(!s.vacate)return null;const l=Cs.find(f=>s.z>f+25)??Cs[Cs.length-1],c=s.z-l;return s.x>6||s.heading>.3?{text:"Keep turning · clear the runway",urgent:!1}:c<75?s.gs>15?{text:"BRAKE · TILT BACK",urgent:!0}:{text:"EXIT NOW · TILT RIGHT",urgent:!0}:(s.gs*s.gs-144)/(2*3.2)>c-90&&s.gs>14?{text:"BRAKE · TILT BACK",urgent:!1}:{text:`Exit right in ${Math.round(c/10)*10} m`,urgent:!1}}if(s.goAround)return{text:"Climb away",urgent:!1};if(n)return{text:"TURN AROUND · PULL BACK",urgent:!0};const i=s.agl/.3048;if(s.stallWarn)return{text:"Lower the nose",urgent:!0};if(i<34&&i>6&&s.vy<-1.7)return{text:"FLARE NOW",urgent:!0};if(i<34)return s.vy>-.5&&i>12?{text:"Hold steady",urgent:!1}:null;if(Math.abs(s.roll)>14*Lt&&i<200)return{text:"Level your wings",urgent:!0};const r=s.z+ne.aimDistance;if(r>150){const l=Math.atan2(s.agl,r)/Lt;if(l>ne.glideDeg+.75)return{text:s.pitch>t.trimPitch+1*Lt?"Lower the nose":"Too high",urgent:!1};if(l<ne.glideDeg-.75)return{text:"Reduce descent",urgent:l<ne.glideDeg-1.3}}const a=s.x+s.vx*4,o=Math.max(6,Math.min(30,s.z*.012+6));return a>o?{text:"Steer slightly left",urgent:!1}:a<-o?{text:"Steer slightly right",urgent:!1}:Math.abs(s.ias-t.vApp)>9*ie?{text:"Watch your speed",urgent:!1}:s.t<5&&Math.abs(e)>2.5*ie?{text:e>0?"Crosswind from the right":"Crosswind from the left",urgent:!1}:null}const vd=[{id:"first",name:"FIRST TOUCHDOWN",text:"Complete your first successful landing."},{id:"butter",name:"BUTTER PILOT",text:"Achieve a score of 95 or higher."},{id:"centre",name:"DEAD CENTRE",text:"Land within 0.5 metres of the centreline."},{id:"crosswind",name:"CROSSWIND MASTER",text:"Land safely with a crosswind of 12 knots or more."},{id:"night",name:"NIGHT OWL",text:"Complete a night landing."},{id:"week",name:"PERFECT WEEK",text:"Complete seven consecutive daily challenges."},{id:"captain",name:"CAPTAIN",text:"Complete 100 successful landings."},{id:"legend",name:"LEGEND",text:"Achieve a perfect score of 100."}];function M1(s,t,e,n,i){const r=s.stats;r.flights++,r.distance+=i;let a=!1;const o=!t.failed&&t.touchdown;if(o){const h=t.touchdown;r.landings++,r.totalScore+=t.total,a=t.total>r.best&&r.best>0,r.best=Math.max(r.best,t.total),r.smoothestFpm=r.smoothestFpm===null?Math.abs(h.vsFpm):Math.min(r.smoothestFpm,Math.abs(h.vsFpm)),r.closestCentre=r.closestCentre===null?Math.abs(h.offsetM):Math.min(r.closestCentre,Math.abs(h.offsetM)),e.weather==="night"&&r.nightLandings++,Math.abs(n)>=12*ie&&r.crosswindLandings++}else r.failures++;const l=[],c=(h,f)=>{f&&!s.achievements[h]&&(s.achievements[h]=new Date().toISOString(),l.push(vd.find(d=>d.id===h).name))};if(o){const h=t.touchdown;c("first",!0),c("butter",t.total>=95),c("centre",Math.abs(h.offsetM)<=.5),c("crosswind",Math.abs(n)>=12*ie&&t.total>=70),c("night",e.weather==="night"),c("captain",r.landings>=100),c("legend",t.total>=100)}return c("week",s.streak.current>=7),{unlocked:l,personalBest:a}}class S1{constructor(){y(this,"available",!1)}async submit(){return null}async top(){return null}}class w1{constructor(){y(this,"hapticsEnabled",!0)}haptic(t){if(this.hapticsEnabled)try{navigator.vibrate?.(t)}catch{}}get hapticsSupported(){return typeof navigator<"u"&&"vibrate"in navigator}async share(t,e,n){try{if(n&&navigator.canShare){const i=new File([n],"flare-landing.png",{type:"image/png"});if(navigator.canShare({files:[i]}))return await navigator.share({title:t,text:e,files:[i]}),"shared"}if(navigator.share)return await navigator.share({title:t,text:e}),"shared"}catch(i){if(i.name==="AbortError")return"failed"}if(n){const i=document.createElement("a");return i.href=URL.createObjectURL(n),i.download="flare-landing.png",i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),2e3),"downloaded"}try{return await navigator.clipboard.writeText(e),"copied"}catch{return"failed"}}onPause(t){document.addEventListener("visibilitychange",()=>{document.hidden&&t()}),window.addEventListener("pagehide",t),window.addEventListener("blur",t)}onResume(t){document.addEventListener("visibilitychange",()=>{document.hidden||t()})}async tryPortrait(){try{await screen.orientation?.lock?.("portrait")}catch{}}get isTouch(){return matchMedia("(pointer: coarse)").matches}}const ru="flare.save.v1",b1=()=>({settings:{control:"auto",sensitivity:1,invertPitch:!1,guidance:!0,quality:"auto",practiceDifficulty:"beginner",practiceWeather:"clear",haptics:!0,volume:{master:.9,engines:.7,environment:.7,callouts:1,music:.5,ui:.7},muted:!1},stats:{flights:0,landings:0,failures:0,best:0,totalScore:0,smoothestFpm:null,closestCentre:null,distance:0,nightLandings:0,crosswindLandings:0},daily:{},achievements:{},streak:{current:0,longest:0,lastDate:null}}),T1=3;class E1{constructor(){y(this,"data");const t=b1();try{const e=localStorage.getItem(ru);if(e){const n=JSON.parse(e);t.settings={...t.settings,...n.settings,volume:{...t.settings.volume,...n.settings?.volume??{}}},t.stats={...t.stats,...n.stats},t.daily=n.daily??{},t.achievements=n.achievements??{},t.streak={...t.streak,...n.streak}}}catch{}this.data=t}save(){try{localStorage.setItem(ru,JSON.stringify(this.data))}catch{}}attemptsLeft(t){return Math.max(0,T1-(this.data.daily[t]?.attempts.length??0))}beginDaily(t){var n;const e=(n=this.data.daily)[t]??(n[t]={attempts:[],best:0});return e.attempts.push(0),this.save(),e.attempts.length-1}finishDaily(t,e,n){var o;const i=(o=this.data.daily)[t]??(o[t]={attempts:[0],best:0});i.attempts[e]=n;const r=n>i.best;i.best=Math.max(i.best,n);const a=this.data.streak;if(a.lastDate!==t){const l=new Date(t+"T00:00:00Z");l.setUTCDate(l.getUTCDate()-1),a.current=a.lastDate===l.toISOString().slice(0,10)?a.current+1:1,a.longest=Math.max(a.longest,a.current),a.lastDate=t}return this.save(),r}}class A1{constructor(t,e,n){y(this,"root");y(this,"raf",0);y(this,"done",()=>{});y(this,"cancelCb",()=>{});this.input=e,this.onGesture=n,this.root=cn(`<div id="calibrate" class="screen modal"><div class="panel">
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
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",i=>{const r=i.target.closest("[data-a]")?.dataset.a;r&&(this.onGesture(),r==="cal"?this.calibrate():r==="fly"?this.finish("motion"):r==="touch"?this.finish("touch"):r==="back"&&(this.hide(),this.cancelCb()))})}show(t,e){this.done=t,this.cancelCb=e,this.set("Hold your phone comfortably","Your current position will become your neutral flight position.","",!1),this.stage(!1);const n=ee(this.root,'[data-a="cal"]');n.textContent="CALIBRATE",n.className="btn primary",this.root.classList.add("on")}hide(){this.root.classList.remove("on"),cancelAnimationFrame(this.raf)}set(t,e,n,i){ee(this.root,'[data-f="l1"]').textContent=t,ee(this.root,'[data-f="l2"]').textContent=e;const r=ee(this.root,'[data-f="status"]');r.textContent=n,r.classList.toggle("warn",i)}stage(t){ee(this.root,'[data-f="phone"]').style.display=t?"none":"",ee(this.root,'[data-f="pad"]').style.display=t?"":"none",ee(this.root,'[data-a="fly"]').style.display=t?"":"none"}async calibrate(){this.set("Calibrating…","Keep the phone still for a moment.","",!1);const t=await this.input.calibration.calibrate();if(t==="active"){this.input.setMode("motion"),this.set("Sensors responding","Tilt left and right, forward and back. The aircraft behind follows your phone.","Neutral position set",!1);const e=ee(this.root,'[data-a="cal"]');e.textContent="RECALIBRATE",e.className="btn ghost",this.stage(!0);const n=ee(this.root,'[data-f="pad"] i'),i=()=>{const r=this.input.motion.read(),a=n.parentElement.offsetWidth*.4;n.style.transform=`translate(${r.roll*a}px, ${r.pitch*a}px)`,this.raf=requestAnimationFrame(i)};cancelAnimationFrame(this.raf),i()}else t==="denied"?this.set("Motion access was denied","You can fly with the on-screen stick instead. To use tilt controls, allow Motion & Orientation access for this site and try again.","Touch controls available",!0):this.set("No motion sensors found","This device is not reporting its orientation. You can fly with the on-screen stick, the mouse or the keyboard.","Touch and keyboard controls available",!0)}finish(t){t==="motion"&&this.input.calibration.recalibrate(),this.input.setMode(t),this.hide(),this.done(t)}}class C1{constructor(t,e){y(this,"root");y(this,"out");const n=(r,a,o,l,c,h=1)=>`<label>${a}<input type="range" data-k="${r}" min="${o}" max="${l}" step="${h}" value="${c}"><span data-o="${r}">${c}</span></label>`;this.root=cn(`<div id="dev">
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
    </div>`),t.appendChild(this.root),this.out=this.root.querySelector('[data-f="out"]');const i=r=>this.root.querySelector(`[data-k="${r}"]`);this.root.addEventListener("input",r=>{const a=r.target,o=this.root.querySelector(`[data-o="${a.dataset.k}"]`);o&&(o.textContent=a.value),["sim","beta","gamma"].includes(a.dataset.k)&&e.simulate(i("sim").checked,+i("beta").value,+i("gamma").value)}),this.root.addEventListener("click",r=>{const a=r.target;a.dataset.a==="restart"&&e.restart({windKt:+i("windKt").value,windDir:+i("windDir").value,altFt:+i("altFt").value,speedKt:+i("speedKt").value,dist:+i("dist").value,weather:i("weather").value,difficulty:i("difficulty").value}),a.dataset.s&&e.scenario(a.dataset.s)})}toggle(){this.root.classList.toggle("on")}get open(){return this.root.classList.contains("on")}update(t,e,n,i,r,a){let o=`fps ${t.toFixed(0)}  dpr ${e.toFixed(2)}
draw calls ${n}  tris ${(i/1e3).toFixed(0)}k
input p ${a.pitch.toFixed(2)} r ${a.roll.toFixed(2)}`;r&&(o+=`
ias ${(r.ias/ie).toFixed(1)} kt  gs ${(r.gs/ie).toFixed(1)}
vs ${(r.vy/dc).toFixed(0)} fpm  agl ${(r.agl/Un).toFixed(0)} ft
pitch ${(r.pitch*57.3).toFixed(1)} roll ${(r.roll*57.3).toFixed(1)} hdg ${(r.heading*57.3).toFixed(1)}
aoa ${(r.alpha*57.3).toFixed(1)} beta ${(r.beta*57.3).toFixed(1)} n ${r.loadFactor.toFixed(2)}
thr ${r.throttle.toFixed(2)} n1 ${r.n1.toFixed(2)} ge ${r.groundEffect.toFixed(2)}
x ${r.x.toFixed(1)} z ${r.z.toFixed(0)}
gear ${r.gearComp.map(l=>l.toFixed(2)).join(" ")} spl ${r.spoilers.toFixed(1)} rev ${r.reverser.toFixed(1)}`),this.out.textContent=o}}class R1{constructor(t,e){y(this,"root");y(this,"f",{});y(this,"hintShown",0);y(this,"hintText","");y(this,"lastText",0);y(this,"radioUntil",0);y(this,"decideUntil",0);y(this,"decideDur",7);y(this,"towerUntil",0);this.root=cn(`<div id="hud" class="screen">
      <div class="hud-top">
        <div class="t1">${ne.name} · RWY ${ne.ident}</div>
        <div class="t2"><span data-f="dist"></span><span><span data-f="windArrow" style="display:inline-block">${Ne.wind}</span> <span data-f="wind"></span></span><span data-f="hdg"></span></div>
        <div class="papi-mini" data-f="papi"><i></i><i></i><i></i><i></i></div>
      </div>
      <div class="hud-btns">
        <button class="icon-btn" data-a="camera" aria-label="Change view">${Ne.camera}</button>
        <button class="icon-btn" data-a="recalibrate" aria-label="Recalibrate">${Ne.recal}</button>
        <button class="icon-btn" data-a="sound" aria-label="Sound">${Ne.sound}</button>
        <button class="icon-btn" data-a="pause" aria-label="Pause">${Ne.pause}</button>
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
    </div>`),t.appendChild(this.root),this.root.querySelectorAll("[data-f]").forEach(n=>this.f[n.dataset.f]=n),this.root.addEventListener("click",n=>{const i=n.target.closest("[data-a]");if(!i)return;const r=i.dataset.a;if(r==="sound"){const a=e.sound();i.innerHTML=a?Ne.mute:Ne.sound,i.classList.toggle("off",a)}else e[r]()})}setMuted(t){const e=ee(this.root,'[data-a="sound"]');e.innerHTML=t?Ne.mute:Ne.sound,e.classList.toggle("off",t)}radio(t,e,n){this.f.radioWho.textContent=t+":",this.f.radioText.textContent=e,this.f.radio.classList.add("on"),this.radioUntil=n+Math.min(7,2.5+e.length*.05)}decide(t,e=0,n=7){this.f.decide.classList.toggle("on",t),this.decideDur=n,this.decideUntil=t?e+n:0}setDeparture(t){this.root.classList.toggle("dep",t)}setView(t){this.f.cockpit.classList.toggle("on",t)}tower(t,e,n=!1){this.f.towerText.textContent=t,this.f.tower.classList.add("on"),this.f.tower.classList.toggle("urgent",n),this.root.classList.toggle("alarm",n),this.towerUntil=e+5.5}show(t){this.f.yoke.style.display=t?"":"none",this.f.tower.classList.remove("on"),this.root.classList.remove("alarm"),this.f.radio.classList.remove("on"),this.decide(!1),ee(this.root,'[data-a="recalibrate"]').style.display=t?"":"none",this.root.classList.add("on"),this.f.hint.classList.remove("on"),this.hintText="",this.hintShown=-10}hide(){this.root.classList.remove("on")}update(t,e,n,i,r={pitch:0,roll:0},a=null,o=null){const l=this.f;l.yoke.style.transform=`translateY(${r.pitch*12}px) rotate(${r.roll*55}deg) scale(${1-r.pitch*.06})`,this.towerUntil&&i>this.towerUntil&&(l.tower.classList.remove("on"),this.root.classList.remove("alarm"),this.towerUntil=0),this.radioUntil&&i>this.radioUntil&&(l.radio.classList.remove("on"),this.radioUntil=0),this.decideUntil&&(l.dbar.style.width=`${Math.max(0,(this.decideUntil-i)/this.decideDur)*100}%`,i>this.decideUntil&&this.decide(!1));const c=t.ias/ie,h=Math.max(0,t.agl/Un),f=t.vs/dc;l.iasTicks.style.transform=`translateY(${c%10*2}px)`,l.altTicks.style.transform=`translateY(${h%20*1}px)`;const d=e.vRef/ie-4,u=e.vApp/ie+8;l.band.style.top=`calc(50% - ${(u-c)*2}px)`,l.band.style.height=`${(u-d)*2}px`;const m=t.z+ne.aimDistance,v=gt(-t.x/Math.max(12,Math.min(60,12+t.z*.02)),-1,1);l.loc.style.transform=`translateX(${v*120}px) rotate(45deg)`;const g=Math.atan2(t.agl,Math.max(30,m))/Lt,p=t.onGround||m<60?0:gt((ne.glideDeg-g)/1,-1,1);if(l.gs.style.transform=`translateY(${p*34}px) rotate(45deg)`,l.vsDot.style.left=`${50+gt(f/1200,-1,1)*50}%`,l.stall.classList.toggle("on",n),i-this.lastText<.08)return;this.lastText=i,l.ias.textContent=String(Math.round(c)),l.alt.textContent=String(h>50?Math.round(h/10)*10:Math.round(h)),l.vs.textContent=(f>0?"+":"")+String(Math.round(f/10)*10),l.dist.style.color=a!==null?"#ff6a5c":"",l.dist.style.fontWeight=a!==null?"700":"",o?l.dist.textContent=o:a!==null?l.dist.textContent=a>0?`SUMMIT 185 LANDS IN ${Math.ceil(a)} s`:"SUMMIT 185 GOING AROUND":l.dist.textContent=t.z>0?`${(t.z/1e3).toFixed(1)} km`:t.onGround?`${Math.round(-t.z)} m`:"OVER RWY";const S=Math.hypot(t.windX,t.windZ),M=(Math.atan2(-t.windX,t.windZ)/Lt+ne.headingDeg+720)%360;l.wind.textContent=`${String(Math.round(M/10)*10||360).padStart(3,"0")}° / ${Math.round(S/ie)} KT`,l.windArrow.style.transform=`rotate(${Math.atan2(t.windX,-t.windZ)/Lt}deg)`,l.hdg.textContent=`HDG ${String(Math.round((t.heading/Lt+ne.headingDeg+360)%360)||360).padStart(3,"0")}°`;const x=pd(Math.atan2(t.y,Math.max(1,m))/Lt);l.papi.querySelectorAll("i").forEach((P,E)=>P.classList.toggle("w",E>=4-x)),l.papi.style.visibility=t.onGround||m<0?"hidden":"visible"}setHint(t,e){const n=this.f.hint;if(!t){e-this.hintShown>1.2&&(n.classList.remove("on"),this.hintText="");return}t.text!==this.hintText&&(e-this.hintShown>1||t.urgent)?(this.hintText=t.text,this.hintShown=e,n.textContent=t.text,n.classList.toggle("urgent",t.urgent),n.classList.add("on")):t.text===this.hintText&&(this.hintShown=Math.max(this.hintShown,e-.6))}}class P1{constructor(t,e){y(this,"root");y(this,"timer",0);this.root=cn(`<div id="menu" class="screen">
      <div class="top">
        <div class="logo">${dd}<span>FLARE</span></div>
        <div class="icons">
          <button class="icon-btn" data-a="stats" aria-label="Statistics">${Ne.stats}</button>
          <button class="icon-btn" data-a="sound" aria-label="Sound">${Ne.sound}</button>
          <button class="icon-btn" data-a="settings" aria-label="Settings">${Ne.settings}</button>
          <button class="icon-btn" data-a="help" aria-label="How to play">${Ne.help}</button>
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
        <button class="btn ghost" data-a="practice">PRACTICE MODE</button>
        <div class="tilt-demo"><div class="phone"></div><span data-f="howto">Tilt your phone to fly</span></div>
      </div>
    </div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const i=n.target.closest("[data-a]");if(!i)return;const r=i.dataset.a;if(r==="sound"){const a=e.sound();i.innerHTML=a?Ne.mute:Ne.sound,i.classList.toggle("off",a)}else e[r]()})}setMuted(t){const e=ee(this.root,'[data-a="sound"]');e.innerHTML=t?Ne.mute:Ne.sound,e.classList.toggle("off",t)}show(t,e,n,i){ee(this.root,'[data-f="wind"]').innerHTML=`Wind <b>${Math.round(t.wind.speed/ie)} KT</b>`,ee(this.root,'[data-f="wx"]').textContent=J_[t.weather],ee(this.root,'[data-f="diff"]').textContent=id[t.difficulty].label,ee(this.root,'[data-f="left"]').textContent=e>0?`${e} ranked attempt${e===1?"":"s"} left`:`Today's best ${n??0}`,ee(this.root,'[data-a="start"]').textContent=e>0?"START LANDING":"FLY AGAIN (UNRANKED)",ee(this.root,'[data-f="howto"]').textContent=i?"Tilt your phone to fly":"Arrow keys or drag to fly";const r=()=>{const a=Q_(),o=Math.floor(a/36e5),l=Math.floor(a%36e5/6e4);ee(this.root,'[data-f="next"]').textContent=`Next in ${o}h ${String(l).padStart(2,"0")}m`};r(),clearInterval(this.timer),this.timer=window.setInterval(r,3e4),this.root.classList.add("on")}hide(){this.root.classList.remove("on"),clearInterval(this.timer)}}class L1{constructor(t){y(this,"root");this.root=cn(`<div id="loading" class="screen on"><div>
      <div class="logo">${dd}<span>FLARE</span></div>
      <div class="bar"><i></i></div><div class="label" data-f="msg">Preparing</div><div data-f="err"></div></div></div>`),t.appendChild(this.root)}progress(t,e){ee(this.root,".bar i").style.width=`${Math.round(t*100)}%`,ee(this.root,'[data-f="msg"]').textContent=`${e} · ${Math.round(t*100)}%`}error(t,e,n){const i=cn(`<div class="error-box"><b>${t}</b><p style="color:var(--dim);font-size:14px;line-height:1.5">${e}</p><div class="actions"></div></div>`);for(const[a,o]of n){const l=cn(`<button class="btn ghost small">${a}</button>`);l.onclick=o,ee(i,".actions").appendChild(l)}const r=ee(this.root,'[data-f="err"]');r.innerHTML="",r.appendChild(i),this.root.classList.add("on")}hide(){this.root.classList.remove("on")}}class D1{constructor(t,e){y(this,"root");this.root=cn(`<div class="screen modal" id="pause"><div class="panel" style="text-align:center;max-width:400px">
      <h2 data-f="title">PAUSED</h2><p data-f="msg">Your flight is frozen exactly where you left it.</p>
      <div class="actions"><button class="btn primary" data-a="resume">RESUME</button></div>
      <div class="actions" style="margin-top:10px"><button class="btn ghost small" data-a="recalibrate">RECALIBRATE</button><button class="btn ghost small" data-a="restart">RESTART</button><button class="btn ghost small" data-a="menu">MAIN MENU</button></div>
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const i=n.target.closest("[data-a]")?.dataset.a;i&&e[i]()})}show(t,e,n){ee(this.root,'[data-f="title"]').textContent=t,ee(this.root,'[data-f="msg"]').textContent=e,ee(this.root,'[data-a="recalibrate"]').style.display=n?"":"none",this.root.classList.add("on")}hide(){this.root.classList.remove("on")}get open(){return this.root.classList.contains("on")}}class I1{constructor(t,e){y(this,"root");y(this,"slider");y(this,"dragging",!1);this.root=cn(`<div id="replay" class="screen">
      <div class="tag chip">REPLAY · YOUR ACTUAL FLIGHT</div>
      <div class="bar">
        <button class="btn ghost small" data-a="toggle">PAUSE</button>
        <input type="range" min="0" max="1" step="0.001" value="0">
        <div class="seg" data-f="speeds">${[.25,.5,1,2].map(r=>`<button data-s="${r}" class="${r===1?"on":""}">${r}x</button>`).join("")}</div>
        <select data-f="view">${zx.map(r=>`<option>${r}</option>`).join("")}</select>
        <button class="btn ghost small on" data-a="slowmo">SLOW-MO TOUCHDOWN: ON</button>
        <button class="btn primary small" data-a="exit">DONE</button>
      </div></div>`),t.appendChild(this.root),this.slider=ee(this.root,'input[type="range"]'),this.slider.addEventListener("input",()=>{this.dragging=!0,e.seek(parseFloat(this.slider.value))}),this.slider.addEventListener("change",()=>this.dragging=!1);const n=ee(this.root,'[data-f="view"]');n.style.cssText="background:rgba(255,255,255,.08);color:#fff;border:1px solid var(--line);border-radius:10px;padding:7px 10px;font:inherit;font-size:13px",n.addEventListener("change",()=>e.view(n.value));let i=!0;this.root.addEventListener("click",r=>{const a=r.target,o=a.closest("[data-s]");if(o){e.speed(parseFloat(o.dataset.s)),this.root.querySelectorAll("[data-s]").forEach(c=>c.classList.toggle("on",c===o));return}const l=a.closest("[data-a]")?.dataset.a;l==="toggle"?a.closest("[data-a]").textContent=e.toggle()?"PAUSE":"PLAY":l==="slowmo"?(i=!i,e.slowmo(i),a.closest("[data-a]").textContent=`SLOW-MO TOUCHDOWN: ${i?"ON":"OFF"}`):l==="exit"&&e.exit()})}show(t){ee(this.root,'[data-f="view"]').value=t,ee(this.root,'[data-a="toggle"]').textContent="PAUSE",this.root.classList.add("on")}setProgress(t){this.dragging||(this.slider.value=String(t))}hide(){this.root.classList.remove("on")}}class U1{constructor(t,e){y(this,"root");y(this,"raf",0);this.root=cn(`<div id="results" class="screen"><div class="panel">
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
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const i=n.target.closest("[data-a]")?.dataset.a;i==="details"?this.root.classList.toggle("open"):i&&e[i]()})}show(t,e){ee(this.root,'[data-f="mode"]').textContent=e.ranked?`Daily challenge · ${e.attemptsLeft} ranked attempt${e.attemptsLeft===1?"":"s"} left`:"Practice flight";const n=ee(this.root,'[data-f="rating"]');n.textContent=t.rating,n.classList.toggle("fail",t.failed),ee(this.root,'[data-f="pb"]').innerHTML=e.personalBest&&!t.failed?'<span class="pb">PERSONAL BEST</span>':"";const i=t.touchdown;let r="";i&&!t.failed&&(r+=`<div class="key"><div><b>${Math.round(i.vsFpm)}</b>ft/min</div><div><b>${Math.round(i.distanceM)} m</b>touchdown</div><div><b>${Math.abs(i.offsetM).toFixed(1)} m</b>off centre</div></div>`);const a=t.penalties.length?t.penalties.map(h=>h.label):t.feedback.slice(0,1).map(h=>h.split(". ")[0].replace(/\.$/,""));r+=a.slice(0,2).map(h=>`<div class="why">${h}</div>`).join(""),r+='<button class="more" data-a="details">Details</button><div class="details">',i&&!t.failed&&(r+=`<div class="measures">
        <div>Vertical speed <b>${Math.round(i.vsFpm)} ft/min</b></div><div>Centreline offset <b>${Math.abs(i.offsetM).toFixed(1)} m ${Math.abs(i.offsetM)<.05?"":i.offsetM>0?"R":"L"}</b></div>
        <div>Touchdown distance <b>${Math.round(i.distanceM)} m</b></div><div>Landing speed <b>${Math.round(i.speedKt)} kt</b></div>
        <div>Bank angle <b>${Math.abs(i.bankDeg).toFixed(1)}°</b></div><div>Heading error <b>${Math.abs(i.headingErrDeg).toFixed(1)}°</b></div></div>`,r+=t.categories.map(h=>`<div class="cat"><div class="h"><span>${h.label}</span><b>${h.points.toFixed(h.points%1?1:0)} / ${h.max}</b></div><div class="track"><i data-w="${h.points/h.max*100}"></i></div></div>`).join(""),r+=t.penalties.map(h=>`<div class="penalty"><span>${h.label}</span><span>−${h.points.toFixed(0)}</span></div>`).join("")),r+=t.feedback.map(h=>`<div class="feedback">${h}</div>`).join(""),e.unlocked.length&&(r+=`<div class="feedback" style="border-color:var(--good)">Achievement unlocked: ${e.unlocked.join(", ")}</div>`),r+='<button class="more" data-a="share">Share result</button></div>',this.root.classList.remove("open"),ee(this.root,'[data-f="body"]').innerHTML=r,this.root.classList.add("on");const o=ee(this.root,'[data-f="score"]'),l=performance.now();cancelAnimationFrame(this.raf);const c=()=>{const h=Math.min(1,(performance.now()-l)/1300);o.textContent=String(Math.round(t.total*(1-Math.pow(1-h,3)))),h<1&&(this.raf=requestAnimationFrame(c))};c(),setTimeout(()=>this.root.querySelectorAll(".track i").forEach(h=>h.style.width=h.dataset.w+"%"),60)}hide(){this.root.classList.remove("on"),cancelAnimationFrame(this.raf)}}function N1(s,t){const i=document.createElement("canvas");i.width=1080,i.height=1350;const r=i.getContext("2d"),a=r.createLinearGradient(0,0,0,1350);a.addColorStop(0,"#12305a"),a.addColorStop(1,"#071426"),r.fillStyle=a,r.fillRect(0,0,1080,1350),r.save(),r.translate(1080/2-150,120),r.scale(4,4),r.fillStyle="#ff6b1a",r.beginPath(),r.moveTo(4,40),r.lineTo(50,8),r.lineTo(72,6),r.lineTo(40,30),r.fill(),r.fillStyle="#f5f7fa",r.beginPath(),r.moveTo(4,40),r.lineTo(40,30),r.lineTo(58,42),r.fill(),r.restore(),r.textAlign="center",r.fillStyle="#f5f7fa";const o=(l,c,h,f="#f5f7fa",d=0)=>{r.font=h,r.fillStyle=f,r.letterSpacing=d+"px",r.fillText(l,1080/2,c)};return o("FLARE",420,"italic 800 110px Helvetica, Arial, sans-serif","#f5f7fa",26),o(t?"DAILY LANDING CHALLENGE":"PRACTICE LANDING",500,"600 34px Helvetica, Arial, sans-serif","rgba(245,247,250,0.7)",8),o(ne.name,600,"800 64px Helvetica, Arial, sans-serif","#f5f7fa",10),o(`${s.total}/100`,810,"800 210px Helvetica, Arial, sans-serif"),o(s.rating,900,"800 58px Helvetica, Arial, sans-serif","#ff8a3d",8),s.touchdown&&!s.failed&&(o(`Vertical speed: ${Math.round(s.touchdown.vsFpm)} ft/min`,1010,"500 38px Helvetica, Arial, sans-serif","rgba(245,247,250,0.85)"),o(`Centreline offset: ${Math.abs(s.touchdown.offsetM).toFixed(1)} m`,1064,"500 38px Helvetica, Arial, sans-serif","rgba(245,247,250,0.85)")),o("“Can you beat my landing?”",1230,"italic 600 44px Helvetica, Arial, sans-serif"),new Promise(l=>i.toBlob(c=>l(c),"image/png"))}class F1{constructor(t,e,n){y(this,"root");this.store=e,this.onChange=n,this.root=cn('<div class="screen modal" id="panels"></div>'),t.appendChild(this.root),this.root.addEventListener("click",i=>{const r=i.target;(r===this.root||r.closest('[data-a="close"]'))&&this.hide();const a=r.closest("[data-set]");a&&(this.apply(a.dataset.set,a.dataset.v),this.settings())}),this.root.addEventListener("input",i=>{const r=i.target;r.dataset.set&&this.apply(r.dataset.set,r.type==="checkbox"?String(r.checked):r.value)})}get open(){return this.root.classList.contains("on")}hide(){this.root.classList.remove("on")}show(t){this.root.innerHTML=`<div class="panel">${t}<div class="actions"><button class="btn primary small" data-a="close">DONE</button></div></div>`,this.root.classList.add("on")}apply(t,e){const n=this.store.data.settings;t.startsWith("vol.")?n.volume[t.slice(4)]=parseFloat(e):t==="sensitivity"?n.sensitivity=parseFloat(e):e==="true"||e==="false"?n[t]=e==="true":n[t]=e,this.store.save(),this.onChange()}settings(){const t=this.store.data.settings,e=(r,a,o)=>`<div class="seg">${o.map(([l,c])=>`<button class="${a===l?"on":""}" data-set="${r}" data-v="${l}">${c}</button>`).join("")}</div>`,n=(r,a,o=0,l=1)=>`<input type="range" min="${o}" max="${l}" step="0.05" value="${a}" data-set="${r}">`,i=(r,a)=>`<input type="checkbox" ${a?"checked":""} data-set="${r}" style="width:20px;height:20px;accent-color:var(--orange)">`;this.show(`<h2>SETTINGS</h2>
      <div class="row"><span>Controls</span>${e("control",t.control,[["auto","Auto"],["motion","Tilt"],["touch","Touch"]])}</div>
      <div class="row"><span>Tilt sensitivity</span>${n("sensitivity",t.sensitivity,.5,1.6)}</div>
      <div class="row"><span>Invert pitch</span>${i("invertPitch",t.invertPitch)}</div>
      <div class="row"><span>Flight guidance hints</span>${i("guidance",t.guidance)}</div>
      <div class="row"><span>Practice difficulty</span>${e("practiceDifficulty",t.practiceDifficulty,[["beginner","Beginner"],["advanced","Advanced"],["expert","Expert"]])}</div>
      <div class="row"><span>Practice weather</span><select data-set="practiceWeather">${["clear","sunset","sunrise","overcast","rain","fog","night"].map(r=>`<option ${t.practiceWeather===r?"selected":""}>${r}</option>`).join("")}</select></div>
      <div class="row"><span>Graphics</span>${e("quality",t.quality,[["auto","Auto"],["low","Low"],["medium","Med"],["high","High"],["ultra","Ultra"]])}</div>
      <div class="row"><span>Haptic feedback</span>${i("haptics",t.haptics)}</div>
      <div class="row"><span>Master volume</span>${n("vol.master",t.volume.master)}</div>
      <div class="row"><span>Engines</span>${n("vol.engines",t.volume.engines)}</div>
      <div class="row"><span>Environment</span>${n("vol.environment",t.volume.environment)}</div>
      <div class="row"><span>Callouts</span>${n("vol.callouts",t.volume.callouts)}</div>
      <div class="row"><span>Music</span>${n("vol.music",t.volume.music)}</div>
      <div class="row"><span>Interface</span>${n("vol.ui",t.volume.ui)}</div>
      <p>Graphics changes apply the next time the game loads. Keyboard: arrows or WASD fly, P pauses, C changes camera, R recalibrates or restarts.</p>`)}stats(){const t=this.store.data,e=t.stats,n=e.flights?Math.round(e.landings/e.flights*100):0,i=(a,o)=>`<div class="row"><span>${a}</span><span class="v">${o}</span></div>`,r=Object.keys(t.daily).sort().slice(-7).reverse();this.show(`<h2>STATISTICS</h2>
      ${i("Flights",String(e.flights))}${i("Successful landings",`${e.landings} (${n}%)`)}${i("Best score",String(e.best))}
      ${i("Average score",e.landings?(e.totalScore/e.landings).toFixed(1):"–")}
      ${i("Smoothest touchdown",e.smoothestFpm===null?"–":`${Math.round(e.smoothestFpm)} ft/min`)}
      ${i("Closest to centreline",e.closestCentre===null?"–":`${e.closestCentre.toFixed(2)} m`)}
      ${i("Daily streak",`${t.streak.current} (longest ${t.streak.longest})`)}
      ${i("Distance flown",`${(e.distance/1e3).toFixed(0)} km`)}
      <h2 style="margin-top:18px">RECENT DAILY RESULTS</h2>
      ${r.length?r.map(a=>i(a,`best ${t.daily[a].best} · ${t.daily[a].attempts.length} attempt${t.daily[a].attempts.length===1?"":"s"}`)).join(""):"<p>No daily challenges flown yet.</p>"}
      <h2 style="margin-top:18px">ACHIEVEMENTS</h2>
      ${vd.map(a=>`<div class="row" style="opacity:${t.achievements[a.id]?1:.45}"><span><b>${a.name}</b><br><span style="color:var(--dim);font-size:12px">${a.text}</span></span><span class="v">${t.achievements[a.id]?"✓":""}</span></div>`).join("")}
      <p>Global leaderboards are not connected in this build, so no rankings are shown.</p>`)}help(){this.show(`<h2>HOW TO PLAY</h2>
      <p><b style="color:#fff">Tilt left or right</b> to bank and steer toward the runway centreline.</p>
      <p><b style="color:#fff">Tilt the top edge away</b> to lower the nose and descend faster. <b style="color:#fff">Tilt it toward you</b> to raise the nose.</p>
      <p>Follow the lights beside the runway: two white and two red means you are on the correct glide path.</p>
      <p>At about 30 feet, <b style="color:#fff">gently tilt back</b> to flare. Touch down softly on the main wheels, on the centreline, near the large white blocks.</p>
      <p>Small, smooth corrections score best. You get three ranked attempts each day and unlimited practice.</p>`)}}class O1{constructor(){y(this,"stages",[])}add(t,e,n){return this.stages.push({name:t,weight:e,run:n}),this}async load(t){const e=this.stages.reduce((i,r)=>i+r.weight,0);let n=0;for(const i of this.stages){t(n/e,i.name),await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));try{await i.run(r=>t((n+i.weight*r)/e,i.name))}catch(r){throw new Error(`${i.name} failed: ${r.message}`)}n+=i.weight}t(1,"Ready"),this.stages=[]}}class B1{constructor(t,e,n){y(this,"acc",0);y(this,"last",0);y(this,"raf",0);y(this,"running",!1);y(this,"maxFps",0);y(this,"lastRender",0);this.step=t,this.fixed=e,this.render=n}start(){if(this.running)return;this.running=!0,this.last=performance.now();const t=e=>{if(!this.running||(this.raf=requestAnimationFrame(t),this.maxFps&&e-this.lastRender<1e3/this.maxFps-1))return;const n=Math.max(0,Math.min(.1,(e-this.last)/1e3));this.last=e,this.lastRender=e,this.acc+=n;let i=0;for(;this.acc>=this.step&&i++<16;)this.fixed(this.step),this.acc-=this.step;this.acc>this.step&&(this.acc=0),this.render(this.acc/this.step,n)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}resync(){this.last=performance.now(),this.acc=0}}class _c{constructor(t){y(this,"fps",60);y(this,"frameMs",16.7);y(this,"pixelRatio",1);y(this,"level");y(this,"preset");y(this,"slow",0);y(this,"fast",0);y(this,"minRatio",.6);y(this,"onResize",()=>{});this.level=t==="auto"?_c.detect():t,this.preset=Cx[this.level],this.pixelRatio=Math.min(window.devicePixelRatio||1,this.preset.maxPixelRatio)}static detect(){const t=matchMedia("(pointer: coarse)").matches,e=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||4;return t?e>=6&&n>=4&&(window.devicePixelRatio||1)>=3?"high":e>=4?"medium":"low":e>=8?"high":"medium"}frame(t){this.frameMs+=(t*1e3-this.frameMs)*.05,this.fps=1e3/this.frameMs,this.frameMs>21?(this.slow+=t,this.fast=0):this.frameMs<14?(this.fast+=t,this.slow=0):this.slow=this.fast=0;const e=Math.min(window.devicePixelRatio||1,this.preset.maxPixelRatio);this.slow>1.5&&this.pixelRatio>this.minRatio?(this.pixelRatio=Math.max(this.minRatio,this.pixelRatio*.85),this.slow=0,this.onResize()):this.fast>6&&this.pixelRatio<e&&(this.pixelRatio=Math.min(e,this.pixelRatio*1.1),this.fast=0,this.onResize())}}const bs=class bs{constructor(t,e,n){y(this,"renderer");y(this,"scene",new gv);y(this,"camera",new $e(40,1,2,7e4));y(this,"camA",new $e);y(this,"camB",new $e);y(this,"composer",null);y(this,"perf");y(this,"store",new E1);y(this,"platform",new w1);y(this,"leaderboard",new S1);y(this,"audio",new Ox);y(this,"input");y(this,"terrain",new H_);y(this,"water");y(this,"sky");y(this,"lighting");y(this,"lights",new B_);y(this,"runway");y(this,"airport");y(this,"smoke",new P_);y(this,"rain",new L_);y(this,"aircraft");y(this,"weather",tu.clear);y(this,"weatherKind",null);y(this,"mode","loading");y(this,"paused",!1);y(this,"session");y(this,"challenge");y(this,"autopilot",null);y(this,"prev");y(this,"cur");y(this,"view",{});y(this,"chase",new Bx);y(this,"replayCam",new Gx);y(this,"cineBlend",0);y(this,"callouts",new Fx);y(this,"time",0);y(this,"lastInput",{pitch:0,roll:0});y(this,"pendingFx",[]);y(this,"score",null);y(this,"dailyIndex",-1);y(this,"dailyKey","");y(this,"replay",{t:0,speed:1,playing:!0,slowmo:!0,evIndex:0});y(this,"sprayAcc",0);y(this,"trafficMesh",[]);y(this,"ts",{x:0,y:0,z:0,heading:0,pitch:0,visible:!1,onRunway:!1});y(this,"goArounds",0);y(this,"depOpts",null);y(this,"pendingDep",null);y(this,"birds",new Hx);y(this,"city");y(this,"cars");y(this,"radar");y(this,"contacts",[]);y(this,"cruise");y(this,"cruiseT",0);y(this,"passing",Kh(0));y(this,"passCalled",-1);y(this,"cruiseSide",1);y(this,"cutKind","behind");y(this,"flight",null);y(this,"lastSurprise",null);y(this,"cutUntil",0);y(this,"real",0);y(this,"inCut",!1);y(this,"loop");y(this,"ui");y(this,"loading");y(this,"menu");y(this,"calib");y(this,"hud");y(this,"results");y(this,"panels");y(this,"pauseUi");y(this,"replayBar");y(this,"dev");y(this,"handsOff",!1);y(this,"pendingChallenge");y(this,"tmp",new I);this.canvas=t,this.params=n,this.ui=e,this.loading=new L1(e);const i=n.get("q");this.perf=new _c(i&&["low","medium","high","ultra"].includes(i)?i:this.store.data.settings.quality),this.input=new w_(e),this.loop=new B1(Rx,r=>this.fixedUpdate(r),(r,a)=>this.render(r,a))}async start(){try{if(this.renderer=new mv({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",stencil:!1}),!this.renderer.capabilities.isWebGL2)throw new Error("WebGL 2 is not available")}catch{this.loading.error("3D graphics are not available","FLARE needs WebGL 2. Try updating your browser, enabling hardware acceleration, or opening the game on a newer device. A simplified 2D fallback is not included in this build.",[["Try again",()=>location.reload()]]);return}const t=this.renderer;t.outputColorSpace=ke,t.toneMapping=Wl,t.shadowMap.enabled=!0,t.shadowMap.type=Vl,this.canvas.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.loop.stop(),this.audio.suspend(),this.loading.error("Graphics were interrupted","The device reclaimed the graphics context. Your statistics are saved.",[["Reload",()=>location.reload()]])}),t.debug.onShaderError=(i,r,a,o)=>{console.error("Shader failed to compile"),this.loading.error("A shader failed to compile","This graphics driver rejected one of the game shaders. Try the Low graphics setting.",[["Use low graphics",()=>{location.search="?q=low"}],["Reload",()=>location.reload()]])};const e=this.perf.preset,n=new O1;n.add("Assembling aircraft",2,()=>{this.aircraft=new Nx,this.scene.add(this.aircraft.root)}).add("Shaping mountains",6,i=>this.terrain.build(e.terrainGrid,i).then(()=>{this.scene.add(this.terrain.mesh)})).add("Planting forests",2,()=>{this.scene.add(W_(e.trees))}).add("Building airport",3,()=>{this.runway=new N_(this.lights),this.airport=new F_(this.lights),this.lights.build(),this.scene.add(this.runway.group,this.airport.group,this.lights.points),this.trafficMesh=[this.airport.makeTraffic(),this.airport.makeTraffic(),this.airport.makeTraffic()],this.scene.add(...this.trafficMesh),this.city=new t_,this.cars=new Jx,this.scene.add(this.city.group,this.cars.group)}).add("Filling the lake",1,()=>{this.water=new X_,this.scene.add(this.water.mesh)}).add("Lighting the scene",2,()=>{this.sky=new k_(e.clouds),this.scene.add(this.sky.group,this.smoke.points,this.rain.lines,this.birds.group),this.lighting=new z_(this.scene,e.shadowSize),this.scene.fog=new nc(16777215,3e-5),this.setupPipeline(),this.buildUi(),this.newAttract(),this.applyWeather(this.challenge.weather),this.resize(),this.renderer.compile(this.scene,this.camera)});try{await n.load((i,r)=>this.loading.progress(i,r))}catch(i){console.error(i),this.loading.error("Loading failed",String(i.message),[["Try again",()=>location.reload()],["Use low graphics",()=>{location.search="?q=low"}]]);return}window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),250)),this.perf.onResize=()=>this.resize(),this.platform.onPause(()=>this.pause("PAUSED","Your flight is frozen exactly where you left it.")),this.applySettings(),this.loading.hide(),this.showMenu(),this.loop.start(),this.params.get("dev")&&this.dev.toggle()}setupPipeline(){if(!this.perf.preset.bloom)return;const t=this.renderer.getDrawingBufferSize(new ot),e=new pn(t.x,t.y,{type:wn,samples:4});this.composer=new dx(this.renderer,e),this.composer.addPass(new mx(this.scene,this.camera)),this.composer.addPass(new zs(new ot(t.x/2,t.y/2),.2,.5,1.15)),this.composer.addPass(new px)}resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(this.perf.pixelRatio),this.renderer.setSize(t,e,!1),this.composer?.setPixelRatio(this.perf.pixelRatio),this.composer?.setSize(t,e);for(const n of[this.camera,this.camA,this.camB])n.aspect=t/e,n.updateProjectionMatrix()}buildUi(){const t=this.ui,e=()=>{this.audio.init(),this.audio.click()};this.menu=new P1(t,{start:()=>{e(),this.beginFlight(!0)},practice:()=>{e(),this.beginFlight(!1)},takeoff:()=>{e(),this.beginFlight(!1,!1,!0)},stats:()=>{e(),this.panels.stats()},settings:()=>{e(),this.panels.settings()},help:()=>{e(),this.panels.help()},sound:()=>this.toggleMute()}),this.calib=new A1(t,this.input,()=>this.audio.init()),this.hud=new R1(t,{pause:()=>this.pause("PAUSED","Your flight is frozen exactly where you left it."),recalibrate:()=>{this.input.calibration.recalibrate()&&Ti(t,"Neutral position reset")},sound:()=>this.toggleMute(),camera:()=>{const n=this.chase.nextMode();Ti(t,`View: ${n==="chase"?"behind":n}`,900)},commit:()=>{this.cutUntil=Math.min(this.cutUntil,this.real+.5),this.hud.decide(!1),this.audio.radio("Committed to land, Flare 220.","you"),this.hud.radio("YOU","Committed to land, Flare 220.",this.time)},goAround:()=>{this.cutUntil=Math.min(this.cutUntil,this.real+.5),this.hud.decide(!1),this.session.landing.pilotGoAround(this.session.physics),this.audio.radio("Going around, Flare 220.","you"),this.hud.tower("Going around. Pull back and climb.",this.time)}}),this.results=new U1(t,{again:()=>{this.audio.click(),this.results.hide(),this.beginFlight(this.challenge.id.startsWith("daily"),!0)},replay:()=>{this.audio.click(),this.startReplay()},share:()=>this.share(),menu:()=>{this.audio.click(),this.results.hide(),this.showMenu()}}),this.radar=new i_(t),this.cruise=new d_(t,{descend:()=>{e(),this.cruise.hide(),zl(),this.flight=null,this.beginFlight(!1,!0)},end:()=>{this.cruise.hide(),zl(),this.flight=null,this.showMenu()},skip:()=>{this.flight&&(this.flight.landAt=Date.now(),Xh(this.flight))},retry:()=>{e(),this.cruise.hide(),this.beginFlight(!1,!0,!0)},menu:()=>{this.audio.click(),this.cruise.hide(),this.showMenu()},belt:n=>{this.audio.init(),this.audio.seatbelt(n)}}),this.panels=new F1(t,this.store,()=>this.applySettings()),this.pauseUi=new D1(t,{resume:()=>this.resume(),recalibrate:()=>{this.input.calibration.recalibrate(),this.resume(),Ti(t,"Neutral position reset")},restart:()=>{this.pauseUi.hide(),this.paused=!1,this.audio.resume(),this.startSession(this.challenge,null,!1,this.depOpts),this.enterFlight()},menu:()=>{this.pauseUi.hide(),this.paused=!1,this.audio.resume(),this.showMenu()}}),this.replayBar=new I1(t,{seek:n=>{this.replay.t=n*this.session.recorder.duration,this.replay.evIndex=this.session.recorder.events.findIndex(i=>i.t>this.replay.t),this.replay.evIndex<0&&(this.replay.evIndex=1e9)},speed:n=>this.replay.speed=n,view:n=>{this.replayCam.view=n,this.replayCam.reset()},toggle:()=>this.replay.playing=!this.replay.playing,slowmo:n=>this.replay.slowmo=n,exit:()=>{this.replayBar.hide(),this.mode="results",this.replayCam.view="Runway side",this.results.show(this.score,{ranked:this.challenge.ranked,personalBest:!1,attemptsLeft:this.store.attemptsLeft(_s()),unlocked:[]})}}),this.dev=new C1(t,{restart:n=>this.devFlight(_a({windKt:n.windKt,windDir:n.windDir,startAlt:n.altFt*Un,airspeed:n.speedKt*ie,startDist:n.dist,weather:n.weather,difficulty:n.difficulty}),null),scenario:n=>{const i={autoland:{},"no flare":{flareHeight:0},"early flare":{flareHeight:30,flareSink:.15},"late flare":{flareHeight:2.2},"offset 60 m":{lateralTarget:60},"bank at touchdown":{holdBank:20*Lt}};this.devFlight(_a({startOffset:20}),n==="hands off"?"off":{...Ca,...i[n]})},simulate:(n,i,r)=>{this.input.motion.simulate(n),n&&(this.input.motion.ingest(0,i,r,0,performance.now()/1e3),this.input.calibration.calibrated||this.input.calibration.recalibrate(),this.input.setMode("motion"))}}),this.input.keyboard.onAction=n=>{n==="dev"?this.dev.toggle():n==="pause"?this.paused?this.resume():this.mode==="flight"&&this.pause("PAUSED","Your flight is frozen exactly where you left it."):n==="camera"&&(this.mode==="flight"||this.mode==="menu")?Ti(t,`Camera: ${this.chase.nextMode()}`,900):n==="restart"&&(this.mode==="results"?(this.results.hide(),this.cruise.hide(),this.beginFlight(!1,!0)):this.mode==="flight"&&(this.input.mode==="motion"&&this.input.calibration.recalibrate()?Ti(t,"Neutral position reset"):(this.startSession(this.challenge,null,!1,this.depOpts),this.enterFlight())))}}applySettings(){const t=this.store.data.settings;this.input.setOptions({sensitivity:t.sensitivity,invertPitch:t.invertPitch}),this.platform.hapticsEnabled=t.haptics,this.audio.setVolumes(t.volume,t.muted),this.menu?.setMuted(t.muted),this.hud?.setMuted(t.muted)}toggleMute(){const t=this.store.data.settings;return t.muted=!t.muted,this.store.save(),this.audio.init(),this.applySettings(),t.muted}applyWeather(t){if(t===this.weatherKind)return;this.weatherKind=t;const e=this.weather=tu[t];this.sky.apply(e),this.lighting.apply(e,this.sky.sunDir);const n=this.scene.fog;n.color.set(e.fogColor),n.density=e.fogDensity,this.renderer.toneMappingExposure=e.exposure,this.terrain.applySun(e.night?new I(0,-1,0):this.sky.sunDir),this.airport.setSun(this.sky.sunDir,e.night),this.city.setNight(e.night?1:e.lights>1?.35:0),this.water.setColors(e.waterShallow,e.waterDeep,e.ripple),this.runway.setWet(e.wet),this.aircraft.lightBoost=e.night?1:e.lights>1?.4:0,this.sky.update(0,this.camera),this.lighting.captureEnvironment(this.renderer,new I(0,30,900),this.perf.preset.reflections,[this.water.mesh,this.aircraft.root,this.lights.points,this.smoke.points,this.rain.lines])}startSession(t,e=null,n=!1,i=null){this.challenge=t,this.depOpts=i,this.session=new _1(t,{guidance:this.store.data.settings.guidance,approachNo:n?this.goArounds:0,departure:i??void 0}),this.autopilot=e&&e!=="off"?new j_(this.session.spec,this.session.tuning.maxBank,e):null,this.handsOff=e==="off",this.prev=this.session.frame(),this.cur=this.session.frame(),this.callouts.reset(this.session.state.agl),this.chase.reset(),this.replayCam.reset(),this.cineBlend=0,this.cutUntil=0,this.score=null,this.pendingFx.length=0,this.applyWeather(t.weather)}newAttract(){const t=xa();this.startSession({...t,ranked:!1,startOffset:0,surprise:"none",wind:{...t.wind,turbulence:.12,gust:.5}},{...Ca}),this.challenge=t}showMenu(){this.mode="menu",this.hud.hide(),this.replayBar.hide(),this.input.setFlying(!1),this.newAttract();const t=_s();if(this.flight=s_(),this.flight){this.enterCruise();return}this.menu.show(xa(),this.store.attemptsLeft(t),this.store.data.daily[t]?.best??null,this.platform.isTouch)}enterCruise(){this.mode="cruise",this.menu.hide(),this.hud.hide(),this.results.hide(),this.input.setFlying(!1),this.cruiseT=0,this.passCalled=-1,this.prev=Aa(0),this.cur=Aa(0),this.chase.reset(),this.cineBlend=0,this.aircraft.gearUp=!0,this.aircraft.snapGear(),this.cruise.show(this.flight)}finishDeparture(){const t=this.session.dep;if(this.hud.hide(),this.input.setFlying(!1),t.phase==="failed"){this.mode="results",this.cruise.showFailed(t.failure??"Take-off failed");return}const e=Number(this.params.get("cruise"))||2;this.flight=Xh({started:Date.now(),landAt:Date.now()+e*6e4,score:t.score()}),this.audio.success(),this.enterCruise()}beginFlight(t,e=!1,n=!1){const i=_s(),r=this.store.data.settings;let a;if(this.pendingDep=null,n){const l=Number(localStorage.getItem("flare.depIndex")??0)||0;try{localStorage.setItem("flare.depIndex",String(l+1))}catch{}this.pendingDep={birds:[!0,!1,!0,!0,!1][l%5]},a=_a({difficulty:r.practiceDifficulty,weather:r.practiceWeather})}else if(t)a=this.store.attemptsLeft(i)>0?xa(i):{...xa(i),ranked:!1,id:"daily-unranked"};else{const l=["incursion","pressure","disabled","departure","gust","slowVacate",r.practiceDifficulty==="beginner"?"none":"shear","lineUp","none"],c=Number(localStorage.getItem("flare.practiceIndex")??0)||0,h=l[c%l.length];try{localStorage.setItem("flare.practiceIndex",String(c+1))}catch{}a=_a({difficulty:r.practiceDifficulty,weather:r.practiceWeather,surprise:h})}this.pendingChallenge=a;const o=r.control==="motion"||r.control==="auto"&&this.platform.isTouch;this.menu.hide(),o&&!(e&&this.input.mode==="motion"&&this.input.motion.status==="active")?(this.mode="calibrate",this.calib.show(()=>this.launch(),()=>this.showMenu())):(o?this.input.calibration.recalibrate():this.input.setMode("touch"),this.launch())}launch(){const t=this.pendingChallenge;this.dailyIndex=-1,this.goArounds=0,t.ranked&&(this.dailyKey=_s(),this.dailyIndex=this.store.beginDaily(this.dailyKey)),this.startSession(t,null,!1,this.pendingDep),this.enterFlight(),this.platform.tryPortrait()}enterFlight(){this.mode="flight",this.results.hide(),this.menu.hide(),this.hud.show(this.input.mode==="motion"),this.hud.setDeparture(!!this.session.dep),this.input.setFlying(!this.autopilot&&!this.handsOff),this.audio.init(),this.loop.resync()}devFlight(t,e){this.menu.hide(),this.results.hide(),this.calib.hide(),this.replayBar.hide(),this.startSession(t,e),this.enterFlight()}pause(t,e){if(this.paused||this.mode!=="flight"){document.hidden&&this.audio.suspend();return}this.paused=!0,this.audio.suspend(),this.pauseUi.show(t,e,this.input.mode==="motion")}resume(){this.paused&&(this.input.mode==="motion"&&this.input.calibration.needsRecalibration&&this.input.calibration.recalibrate(),this.paused=!1,this.pauseUi.hide(),this.audio.resume(),this.loop.resync())}finishFlight(){const t=this.session,e=this.score=t.score();this.mode="results",this.hud.hide(),this.input.setFlying(!1);let n=!1,i=[];if(!this.autopilot&&!this.handsOff){this.dailyIndex>=0&&this.store.finishDaily(this.dailyKey,this.dailyIndex,e.total);const r=M1(this.store.data,e,this.challenge,t.wind.components().cross,t.distanceFlown);n=r.personalBest,i=r.unlocked,this.store.save(),this.challenge.ranked&&this.leaderboard.available&&this.leaderboard.submit({challengeId:this.challenge.id,score:e.total,touchdown:e.touchdown,replay:t.recorder.frames})}!e.failed&&e.total>=90&&this.audio.success(),this.results.show(e,{ranked:this.challenge.ranked,personalBest:n,attemptsLeft:this.store.attemptsLeft(_s()),unlocked:i})}startReplay(){this.results.hide(),this.mode="replay",this.replay.t=0,this.replay.evIndex=0,this.replay.playing=!0,this.replayCam.view="Runway side";const t=this.session.landing.touchdown;this.replayCam.spotZ=t?-t.distanceM-60:-300,this.replayCam.reset(),this.replayBar.show(this.replayCam.view)}async share(){if(!this.score)return;const t=this.score,e=await N1(t,this.challenge.ranked),n=`FLARE · ${this.challenge.ranked?"Daily Landing Challenge":"Practice"} · Lakeshore City · ${t.total}/100 ${t.rating}. Can you beat my landing?`,i=await this.platform.share("FLARE",n,e);i==="downloaded"?Ti(this.ui,"Result card saved"):i==="copied"&&Ti(this.ui,"Result copied")}fixedUpdate(t){if(this.paused||this.mode==="loading"||this.mode==="replay")return;if(this.mode==="cruise"){this.cruiseT+=t,this.prev=this.cur,this.cur=Aa(this.cruiseT);return}const e=this.session;let n=this.input.read(t);if(this.mode==="menu"||this.mode==="calibrate"){const i=this.autopilot.update(e.state,t);this.mode==="calibrate"?n={pitch:gt(i.pitch+n.pitch*.8,-1,1),roll:gt(i.roll*.4+n.roll,-1,1),throttle:null}:n=i,e.step(t,n),(e.state.agl<55||e.landing.phase==="failed"||Math.abs(e.state.x)>300)&&this.newAttract()}else if(this.mode==="flight"){if(this.autopilot?n=this.autopilot.update(e.state,t):this.handsOff&&(n={pitch:0,roll:0,throttle:null}),this.input.mode==="motion"&&this.input.calibration.needsRecalibration&&!this.autopilot){this.pause("SCREEN ROTATED","Hold your phone comfortably, then resume. Your new position becomes neutral.");return}if(e.dep){if(e.step(t,n),this.handleEvents(e.events),e.dep.complete){this.finishDeparture();return}this.lastInput=n,this.prev=this.cur,this.cur=e.frame();return}if(e.step(this.real<this.cutUntil&&this.cutKind!=="abort"?t*.2:t,n),this.handleEvents(e.events),e.landing.goAroundDone){this.reapproach();return}const i=this.callouts.update(e.state.agl);i&&!e.landing.touchdown&&this.audio.callout(i),e.landing.complete&&this.finishFlight()}else this.mode==="results"&&(e.step(t,{pitch:0,roll:0,throttle:null}),this.handleEvents(e.events));this.lastInput=n,this.prev=this.cur,this.cur=e.frame()}reapproach(){this.goArounds++;const t=this.autopilot?{...Ca}:this.handsOff?"off":null;this.startSession(this.challenge,t,!0),this.enterFlight(),this.hud.radio("TOWER","Good go-around, Flare 220. Turning you back onto final.",this.time)}handleEvents(t){for(const e of t){this.pendingFx.push({...e});const n=gt(Math.abs(e.vsFpm??0)/600,0,1.3);if(e.type==="mainTouch")this.audio.touchdown(e.vsFpm??0),this.chase.addShake(.25+n*1.6),this.platform.haptic(n<.3?18:n<.7?45:[90,40,60]);else if(e.type==="noseTouch")this.audio.noseTouch(),this.chase.addShake(.3),this.platform.haptic(12);else if(e.type==="radio"){if(this.mode!=="flight"&&this.mode!=="results")continue;const i=e.who??"tower";this.audio.radio(e.detail??"",i),e.banner&&this.mode==="flight"?(this.hud.tower(e.detail??"",this.time),this.platform.haptic(25)):this.hud.radio(u1[i],e.detail??"",this.time),e.look&&this.mode==="flight"&&!this.autopilot&&(this.cutKind="behind",this.cutUntil=this.real+3.2),e.decide&&this.mode==="flight"&&!this.autopilot&&(this.cutKind="behind",this.cutUntil=this.real+bs.CUT_SECONDS,this.hud.decide(!0,this.time,bs.CUT_SECONDS))}else if(e.type==="tower"&&this.mode==="flight"){const i=e.detail??"";!this.autopilot&&/^Summit 185, go around/.test(i)?(this.cutKind="abort",this.cutUntil=this.real+3.8):!this.autopilot&&/go around/i.test(i)?(this.cutKind="runway",this.cutUntil=this.real+3):this.cutUntil=Math.min(this.cutUntil,this.real),this.hud.decide(!1),this.hud.tower(e.banner?"GO AROUND! DON'T LAND. Aircraft on the runway.":e.detail??"",this.time,!!e.banner),e.banner&&(this.audio.alarm(),this.chase.addShake(.4)),this.audio.radio(e.detail??""),this.platform.haptic(e.banner?[120,60,120,60,200]:[40,60,40])}else e.type==="callout"&&this.mode==="flight"?(this.audio.callout(e.detail??""),this.hud.radio("COCKPIT",e.detail??"",this.time)):e.type==="gearUp"?this.audio.noseTouch():e.type==="birds"&&this.mode==="flight"?(this.hud.tower("BIRDS AHEAD! Bank left or right.",this.time,!0),this.audio.alarm(),this.audio.radio("Flare 220, caution, flock of birds, twelve o clock."),this.platform.haptic([120,60,120,60,200])):e.type==="birdStrike"?(this.audio.touchdown(900),this.audio.alarm(),this.chase.addShake(1.8),this.platform.haptic([200,80,200]),this.hud.tower("BIRD STRIKE. Engine damaged. Keep the nose up.",this.time,!0),this.audio.radio("Bird strike. Engine two damaged.","you")):e.type==="depDone"&&this.mode==="flight"?(this.hud.tower("Autopilot engaged. You can let go.",this.time),this.audio.radio("Flare 220, contact departure. Good day.")):e.type==="goAround"&&this.mode==="flight"?this.hud.tower("Going around. Keep climbing.",this.time):e.type==="spoilers"?this.audio.spoilers():e.type==="reverse"?this.audio.reverse():e.type==="fail"&&(this.audio.crash(),this.chase.addShake(2.2),this.platform.haptic([120,60,120]))}}render(t,e){if(this.mode==="loading")return;const n=this.paused?0:e;this.time+=n,this.real+=n;const i=this.session;let r,a=n;if(this.mode==="replay"){const u=this.replay,m=i.recorder;let v=u.speed;const g=i.landing.touchdownTime;for(u.slowmo&&g>0&&u.t>g-1.2&&u.t<g+1.6&&(v*=.3),a=u.playing?e*v:0,u.t+=a,u.t>=m.duration&&(u.t=0,u.evIndex=0,this.replayCam.reset()),r=m.sample(u.t,this.view);u.evIndex<m.events.length&&m.events[u.evIndex].t<=u.t;)this.pendingFx.push(m.events[u.evIndex++]);this.replayBar.setProgress(u.t/m.duration)}else r=Ra(this.prev,this.cur,this.paused?1:t,this.view);for(let u=0;u<3;u++){const m=u===0?i.traffic.lander(r.t,this.ts):u===1?i.traffic.holder(r.t,this.ts):i.traffic.follower(r.t,this.ts),v=this.trafficMesh[u];v.visible=m.visible&&this.mode!=="cruise",v.position.set(m.x,m.y,m.z),v.rotation.set(m.pitch,-m.heading,0)}if(this.mode==="cruise"){const u=Kh(r.t,this.passing),m=this.trafficMesh[0];m.visible=u.visible,m.position.set(u.x,u.y,u.z),m.rotation.set(.04,-u.heading,0),u.visible&&u.t0!==this.passCalled&&!this.cruise.root.classList.contains("ready")&&(this.passCalled=u.t0,this.cruise.tower(u.text),this.audio.radio(u.text),this.platform.haptic([40,60,40]),setTimeout(()=>{this.mode==="cruise"&&this.audio.radio("Traffic in sight, maintaining, Flare 220.","you")},6500))}this.cars.update(this.time),this.drawRadar(r),this.aircraft.gearUp=this.mode==="cruise"||!!i.dep?.gearUp&&this.mode!=="menu",this.birds.update(i.dep?.flock&&this.mode!=="cruise"?i.dep.flock:null,this.time),this.mode==="cruise"&&this.cruise.update(Date.now())&&(this.platform.haptic([80,60,80,60,160]),setTimeout(()=>this.audio.radio("Flare 220, start your descent. Runway 27 at Lakeshore City."),1800)),this.aircraft.apply(r,a),this.aircraft.root.updateMatrixWorld(!0);const o=this.weather.wet>.5;for(const u of this.pendingFx)if(u.type==="mainTouch"||u.type==="noseTouch"){const m=Math.sin(r.heading)*r.gs,v=-Math.cos(r.heading)*r.gs;this.smoke.burst(this.aircraft.wheelWorld(u.gear??0,this.tmp),m,v,gt(Math.abs(u.vsFpm??100)/500,.15,1),o)}if(this.pendingFx.length=0,r.onGround&&a>0){this.sprayAcc+=a;const u=Math.sin(r.heading)*r.gs,m=-Math.cos(r.heading)*r.gs;if((r.slip>6||o&&r.gs>18)&&this.sprayAcc>.045){this.sprayAcc=0;for(const v of[0,1])this.smoke.burst(this.aircraft.wheelWorld(v,this.tmp),u,m,o?.25:gt(r.slip/60,.05,.6),o)}}this.updateCamera(r,e);const l=this.camera,c=this.renderer.domElement.height/(2*Math.tan(l.fov*Lt/2));this.sky.update(n,l),this.water.update(this.time),this.lighting.follow(this.aircraft.root.position,r.heading,Math.max(0,r.agl)),this.airport.update(this.time,r.windX,r.windZ),this.runway.updatePapi(l.position.x,r.y,r.z),this.lights.update(this.weather.lights,this.weather.fogDensity,c,this.time),this.smoke.update(a,c,o);const h=Math.sin(r.heading)*r.gs,f=-Math.cos(r.heading)*r.gs;if(this.rain.update(this.time,l.position,h,r.vs,f,this.weather.rain),this.mode==="flight"&&i.dep){const u=i.dep,m=u.phase==="hold"?`RUNWAY ${ne.ident} · LINED UP`:u.phase==="roll"?`RUNWAY LEFT ${Math.max(0,Math.round((ne.length+r.z)/10)*10)} m`:u.phase==="done"?"AUTOPILOT ON":"CLIMB TO 1000 FT";this.hud.update(r,i.spec,i.state.stallWarn,this.time,this.lastInput,null,m),this.hud.setHint(this.autopilot?null:u.hint(i.physics),this.time)}else this.mode==="flight"&&(this.hud.update(r,i.spec,i.state.stallWarn,this.time,this.lastInput,i.landing.mustVacate?xc-9-r.t:null),this.hud.setHint((i.tuning.guidance||i.landing.towerCalled||i.state.vacate)&&!this.autopilot?y1(i.state,i.spec,i.wind.components().cross,i.landing.towerCalled):null,this.time));this.audio.update(r,{rain:this.weather.rain,stall:this.mode==="flight"&&i.state.stallWarn,active:!this.paused}),this.perf.frame(e),this.dev.open&&this.dev.update(this.perf.fps,this.perf.pixelRatio,this.renderer.info.render.calls,this.renderer.info.render.triangles,i.state,this.lastInput);const d=this.chase.mode==="cockpit"&&this.cineBlend<=0&&!this.inCut&&(this.mode==="flight"||this.mode==="menu");this.aircraft.root.visible=!d,this.hud.setView(d&&this.mode==="flight"),this.composer?this.composer.render(e):this.renderer.render(this.scene,l),this.aircraft.root.visible=!0}drawRadar(t){const e=(this.mode==="flight"||this.mode==="cruise")&&!this.inCut;if(this.radar.show(e),!e)return;const n=this.mode==="cruise",i=n_(n?this.cruiseT+400:t.t+400,this.contacts);if(n&&this.passing.visible&&i.push({id:this.passing.id,x:this.passing.x,z:this.passing.z,alt:this.passing.y,heading:this.passing.heading,near:!0}),!n){const r=this.session.traffic,a=["LAKEAIR 731","KESTREL 414","SUMMIT 185"];for(let l=0;l<3;l++){const c=l===0?r.lander(t.t,this.ts):l===1?r.holder(t.t,this.ts):r.follower(t.t,this.ts);c.visible&&i.push({id:a[l],x:c.x,z:c.z,alt:c.y,heading:c.heading,near:l===2||c.onRunway})}const o=this.session.dep?.flock;o&&!o.passed&&i.push({id:"BIRDS",x:o.x,z:o.z,alt:o.y,heading:0,near:!0})}this.radar.draw(this.time,t,i,n?9e3:7e3)}updateCamera(t,e){const n=this.camera,i=this.session.landing,r=(this.mode==="flight"?this.session.wind.cfg.turbulence:.1)*(t.onGround?0:1);if(this.mode==="replay"){this.replayCam.update(n,t,e,this.time);return}const a=this.mode==="flight"&&this.real<this.cutUntil;if(a&&this.cutKind!=="behind"){const c=this.session.traffic;let h=c.follower(t.t,this.ts);this.cutKind==="runway"?(h=c.holder(t.t,this.ts),!h.onRunway&&!c.lander(t.t,this.ts).visible&&c.holder(t.t,this.ts),n.position.set(h.x+34,4.5,Math.min(h.z,-40)-105),n.lookAt(h.x*.6+t.x*.4,h.y+6+t.y*.06,h.z+40)):(n.position.set(t.x+55,5,t.z-70),n.lookAt(h.x,h.y+4,h.z)),n.up.set(0,1,0);const f=this.cutKind==="abort"?n.aspect<1?15:8:n.aspect<1?34:20;(n.fov!==f||n.near!==3)&&(n.fov=f,n.near=3,n.updateProjectionMatrix()),this.inCut=!0;return}if(a){const c=this.session.traffic.follower(t.t,this.ts),h=Math.sin(t.heading),f=-Math.cos(t.heading),d=gt(1-(this.cutUntil-this.real)/bs.CUT_SECONDS,0,1);n.position.set(t.x+h*430+Math.cos(t.heading)*(14-10*d),t.y-15+3*d,t.z+f*430+Math.sin(t.heading)*(14-10*d)),n.up.set(0,1,0),n.lookAt(t.x*.75+c.x*.25,t.y+5+(c.y-t.y)*.08,t.z*.75+c.z*.25);const u=n.aspect<1?15-2*d:7.5-d;n.fov=u,n.near=5,n.updateProjectionMatrix(),this.inCut=!0;return}if(this.inCut&&(this.inCut=!1,this.chase.reset()),this.chase.orbit=this.mode==="menu"||this.mode==="calibrate"?.16*Math.sin(this.time*.11)+.1:0,this.mode==="cruise"){this.cruiseSide+=((this.passing.visible?0:1)-this.cruiseSide)*(1-Math.exp(-e*1.3));const c=this.cruiseSide,h=t.heading+(Math.PI+.04)*(1-c)+(.42+.18*Math.sin(this.time*.05))*c,f=n.aspect<1?150+30*c:190;n.position.set(t.x+Math.sin(h)*f,t.y+16+5*Math.sin(this.time*.07),t.z-Math.cos(h)*f),n.up.set(0,1,0),n.lookAt(t.x+Math.sin(t.heading)*90*(1-c),t.y+(n.aspect<1?14:8)+22*(1-c),t.z-Math.cos(t.heading)*90*(1-c)),(n.fov!==58||n.near!==2)&&(n.fov=58,n.near=2,n.updateProjectionMatrix()),this.chase.reset();return}const o=this.mode==="results"&&i.touchdownTime>=0||(this.mode==="flight"||this.mode==="results")&&i.failTime>=0&&t.t>i.failTime+.9;if(o&&this.cineBlend===0&&(this.replayCam.view=i.failTime>=0?"Tracking":"Runway side",this.replayCam.spotZ=t.z-240,this.replayCam.reset()),this.cineBlend=gt(this.cineBlend+(o?e/1.4:-e*4),0,1),this.cineBlend<=0){this.chase.update(n,t,e,this.time,r,Sn);return}this.replayCam.view==="Runway side"&&t.z<this.replayCam.spotZ-420&&(this.replayCam.spotZ=t.z-260),this.chase.update(this.camA,t,e,this.time,r,Sn),this.replayCam.update(this.camB,t,e,this.time);const l=xe(0,1,this.cineBlend);n.position.lerpVectors(this.camA.position,this.camB.position,l),n.quaternion.slerpQuaternions(this.camA.quaternion,this.camB.quaternion,l),n.fov=this.camA.fov+(this.camB.fov-this.camA.fov)*l,n.near=1,n.updateProjectionMatrix()}};y(bs,"CUT_SECONDS",7);let Gl=bs;const z1=document.getElementById("game"),k1=document.getElementById("ui"),xd=new Gl(z1,k1,new URLSearchParams(location.search));window.flare=xd;xd.start();document.addEventListener("gesturestart",s=>s.preventDefault());document.addEventListener("contextmenu",s=>s.preventDefault());

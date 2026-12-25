var wd=Object.defineProperty;var bd=(s,t,e)=>t in s?wd(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var S=(s,t,e)=>bd(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vl="170",Td=0,bc=1,Ed=2,Wl=1,Ad=2,Hn=3,mi=0,Xe=1,Ee=2,$n=0,Es=1,Ps=2,Tc=3,Ec=4,Cd=5,Li=100,Rd=101,Pd=102,Ld=103,Dd=104,Id=200,Ud=201,Nd=202,Fd=203,Go=204,Ho=205,Od=206,Bd=207,zd=208,kd=209,Gd=210,Hd=211,Vd=212,Wd=213,Xd=214,Vo=0,Wo=1,Xo=2,Ls=3,$o=4,qo=5,Yo=6,Zo=7,ou=0,$d=1,qd=2,pi=0,lu=1,cu=2,hu=3,Xl=4,Yd=5,uu=6,du=7,fu=300,Ds=301,Is=302,Ko=303,jo=304,Fa=306,Us=1e3,Ui=1001,Jo=1002,cn=1003,Zd=1004,Ar=1005,We=1006,qa=1007,Pn=1008,Jn=1009,pu=1010,mu=1011,yr=1012,$l=1013,zi=1014,Ln=1015,gn=1016,ql=1017,Yl=1018,Ns=1020,gu=35902,vu=1021,xu=1022,Fe=1023,_u=1024,yu=1025,As=1026,Fs=1027,Zl=1028,Kl=1029,Mu=1030,jl=1031,Jl=1033,xa=33776,_a=33777,ya=33778,Ma=33779,Qo=35840,tl=35841,el=35842,nl=35843,il=36196,sl=37492,rl=37496,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,vl=37819,xl=37820,_l=37821,Sa=36492,yl=36494,Ml=36495,Su=36283,Sl=36284,wl=36285,bl=36286,Kd=3200,jd=3201,wu=0,bu=1,ui="",Ge="srgb",Vs="srgb-linear",Oa="linear",de="srgb",Ji=7680,Ac=519,Jd=512,Qd=513,tf=514,Tu=515,ef=516,nf=517,sf=518,rf=519,Tl=35044,Cc="300 es",Xn=2e3,Ca=2001;class Ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ya=Math.PI/180,Ra=180/Math.PI;function qn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Ie(s,t,e){return Math.max(t,Math.min(e,s))}function af(s,t){return(s%t+t)%t}function Za(s,t,e){return(1-e)*s+e*t}function Cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function fe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,i,r,a,o,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],y=i[1],M=i[4],x=i[7],P=i[2],A=i[5],E=i[8];return r[0]=a*v+o*y+l*P,r[3]=a*g+o*M+l*A,r[6]=a*p+o*x+l*E,r[1]=c*v+h*y+d*P,r[4]=c*g+h*M+d*A,r[7]=c*p+h*x+d*E,r[2]=u*v+f*y+m*P,r[5]=u*g+f*M+m*A,r[8]=u*p+f*x+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ka=new Zt;function Eu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function of(){const s=Pa("canvas");return s.style.display="block",s}const Rc={};function cr(s){s in Rc||(Rc[s]=!0,console.warn(s))}function lf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function cf(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hf(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Oa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Pc=[.64,.33,.3,.6,.15,.06],Lc=[.2126,.7152,.0722],Dc=[.3127,.329],Ic=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Vs]:{primaries:Pc,whitePoint:Dc,transfer:Oa,toXYZ:Ic,fromXYZ:Uc,luminanceCoefficients:Lc,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:Pc,whitePoint:Dc,transfer:de,toXYZ:Ic,fromXYZ:Uc,luminanceCoefficients:Lc,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});let Qi;class uf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qi===void 0&&(Qi=Pa("canvas")),Qi.width=t.width,Qi.height=t.height;const n=Qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let df=0;class Au{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ja(i[a].image)):r.push(ja(i[a]))}else r=ja(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ja(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?uf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ff=0;class $e extends Ws{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Ui,i=Ui,r=We,a=Pn,o=Fe,l=Jn,c=$e.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=qn(),this.name="",this.source=new Au(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=fu;$e.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,i=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(f+1)/2,P=(p+1)/2,A=(h+u)/4,E=(d+v)/4,L=(m+g)/4;return M>x&&M>P?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=A/n,r=E/n):x>P?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=L/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=E/r,i=L/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pf extends Ws{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new $e(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Au(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends pf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cu extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mf extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Je{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==m){let g=1-o;const p=l*u+c*f+h*m+d*v,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const P=Math.sqrt(M),A=Math.atan2(P,p*y);g=Math.sin(g*A)/P,o=Math.sin(o*A)/P}const x=o*y;if(l=l*g+u*x,c=c*g+f*x,h=h*g+m*x,d=d*g+v*x,g===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ja=new D,Nc=new Je;class Wi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Rr.subVectors(this.max,js),ts.subVectors(t.a,js),es.subVectors(t.b,js),ns.subVectors(t.c,js),ni.subVectors(es,ts),ii.subVectors(ns,es),yi.subVectors(ts,ns);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-yi.z,yi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,yi.z,0,-yi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-yi.y,yi.x,0];return!Qa(e,ts,es,ns,Rr)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,ts,es,ns,Rr))?!1:(Pr.crossVectors(ni,ii),e=[Pr.x,Pr.y,Pr.z],Qa(e,ts,es,ns,Rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new D,new D,new D,new D,new D,new D,new D,new D],_n=new D,Cr=new Wi,ts=new D,es=new D,ns=new D,ni=new D,ii=new D,yi=new D,js=new D,Rr=new D,Pr=new D,Mi=new D;function Qa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Mi.fromArray(s,r);const o=i.x*Math.abs(Mi.x)+i.y*Math.abs(Mi.y)+i.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const gf=new Wi,Js=new D,to=new D;class Xi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):gf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);const e=Js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(to.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(to)),this.expandByPoint(Js.copy(t.center).sub(to))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new D,eo=new D,Lr=new D,si=new D,no=new D,Dr=new D,io=new D;class Ql{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){eo.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),si.copy(this.origin).sub(eo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Lr),o=si.dot(this.direction),l=-si.dot(Lr),c=si.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(eo).addScaledVector(Lr,u),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,r){no.subVectors(e,t),Dr.subVectors(n,t),io.crossVectors(no,Dr);let a=this.direction.dot(io),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,t);const l=o*this.direction.dot(Dr.crossVectors(si,Dr));if(l<0)return null;const c=o*this.direction.dot(no.cross(si));if(c<0||l+c>a)return null;const h=-o*si.dot(io);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,m,v,g){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,m,v,g)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){const u=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vf,t,xf)}lookAt(t,e,n){const i=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ri.crossVectors(n,sn),ri.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ri.crossVectors(n,sn)),ri.normalize(),Ir.crossVectors(sn,ri),i[0]=ri.x,i[4]=Ir.x,i[8]=sn.x,i[1]=ri.y,i[5]=Ir.y,i[9]=sn.y,i[2]=ri.z,i[6]=Ir.z,i[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],M=n[7],x=n[11],P=n[15],A=i[0],E=i[4],L=i[8],b=i[12],_=i[1],C=i[5],U=i[9],F=i[13],G=i[2],X=i[6],N=i[10],Y=i[14],B=i[3],st=i[7],dt=i[11],mt=i[15];return r[0]=a*A+o*_+l*G+c*B,r[4]=a*E+o*C+l*X+c*st,r[8]=a*L+o*U+l*N+c*dt,r[12]=a*b+o*F+l*Y+c*mt,r[1]=h*A+d*_+u*G+f*B,r[5]=h*E+d*C+u*X+f*st,r[9]=h*L+d*U+u*N+f*dt,r[13]=h*b+d*F+u*Y+f*mt,r[2]=m*A+v*_+g*G+p*B,r[6]=m*E+v*C+g*X+p*st,r[10]=m*L+v*U+g*N+p*dt,r[14]=m*b+v*F+g*Y+p*mt,r[3]=y*A+M*_+x*G+P*B,r[7]=y*E+M*C+x*X+P*st,r[11]=y*L+M*U+x*N+P*dt,r[15]=y*b+M*F+x*Y+P*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*f-n*l*f)+v*(+e*l*f-e*c*u+r*a*u-i*a*f+i*c*h-r*l*h)+g*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=d*g*c-v*u*c+v*l*f-o*g*f-d*l*p+o*u*p,M=m*u*c-h*g*c-m*l*f+a*g*f+h*l*p-a*u*p,x=h*v*c-m*d*c+m*o*f-a*v*f-h*o*p+a*d*p,P=m*d*l-h*v*l-m*o*u+a*v*u+h*o*g-a*d*g,A=e*y+n*M+i*x+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=y*E,t[1]=(v*u*r-d*g*r-v*i*f+n*g*f+d*i*p-n*u*p)*E,t[2]=(o*g*r-v*l*r+v*i*c-n*g*c-o*i*p+n*l*p)*E,t[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*f-n*l*f)*E,t[4]=M*E,t[5]=(h*g*r-m*u*r+m*i*f-e*g*f-h*i*p+e*u*p)*E,t[6]=(m*l*r-a*g*r-m*i*c+e*g*c+a*i*p-e*l*p)*E,t[7]=(a*u*r-h*l*r+h*i*c-e*u*c-a*i*f+e*l*f)*E,t[8]=x*E,t[9]=(m*d*r-h*v*r-m*n*f+e*v*f+h*n*p-e*d*p)*E,t[10]=(a*v*r-m*o*r+m*n*c-e*v*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*f-e*o*f)*E,t[12]=P*E,t[13]=(h*v*i-m*d*i+m*n*u-e*v*u-h*n*g+e*d*g)*E,t[14]=(m*o*i-a*v*i-m*n*l+e*v*l+a*n*g-e*o*g)*E,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,v=a*h,g=a*d,p=o*d,y=l*c,M=l*h,x=l*d,P=n.x,A=n.y,E=n.z;return i[0]=(1-(v+p))*P,i[1]=(f+x)*P,i[2]=(m-M)*P,i[3]=0,i[4]=(f-x)*A,i[5]=(1-(u+p))*A,i[6]=(g+y)*A,i[7]=0,i[8]=(m+M)*E,i[9]=(g-y)*E,i[10]=(1-(u+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=is.set(i[0],i[1],i[2]).length();const a=is.set(i[4],i[5],i[6]).length(),o=is.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],yn.copy(this);const c=1/r,h=1/a,d=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,e.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Xn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,m;if(o===Xn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ca)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Xn){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-r),u=(e+t)*c,f=(n+i)*h;let m,v;if(o===Xn)m=(a+r)*d,v=-2*d;else if(o===Ca)m=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const is=new D,yn=new Qt,vf=new D(0,0,0),xf=new D(1,1,1),ri=new D,Ir=new D,sn=new D,Fc=new Qt,Oc=new Je;class Qe{constructor(t=0,e=0,n=0,i=Qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qe.DEFAULT_ORDER="XYZ";class Ru{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _f=0;const Bc=new D,ss=new Je,zn=new Qt,Ur=new D,Qs=new D,yf=new D,Mf=new Je,zc=new D(1,0,0),kc=new D(0,1,0),Gc=new D(0,0,1),Hc={type:"added"},Sf={type:"removed"},rs={type:"childadded",child:null},so={type:"childremoved",child:null};class be extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new D,e=new Qe,n=new Je,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Zt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(kc,t)}rotateZ(t){return this.rotateOnAxis(Gc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(kc,t)}translateZ(t){return this.translateOnAxis(Gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Qs,Ur,this.up):zn.lookAt(Ur,Qs,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),ss.setFromRotationMatrix(zn),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),rs.child=t,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sf),so.child=t,this.dispatchEvent(so),so.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,yf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Mf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}be.DEFAULT_UP=new D(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new D,kn=new D,ro=new D,Gn=new D,as=new D,os=new D,Vc=new D,ao=new D,oo=new D,lo=new D,co=new we,ho=new we,uo=new we;class mn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mn.subVectors(t,e),i.cross(Mn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Mn.subVectors(i,e),kn.subVectors(n,e),ro.subVectors(t,e);const a=Mn.dot(Mn),o=Mn.dot(kn),l=Mn.dot(ro),c=kn.dot(kn),h=kn.dot(ro),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return co.setScalar(0),ho.setScalar(0),uo.setScalar(0),co.fromBufferAttribute(t,e),ho.fromBufferAttribute(t,n),uo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(co,r.x),a.addScaledVector(ho,r.y),a.addScaledVector(uo,r.z),a}static isFrontFacing(t,e,n,i){return Mn.subVectors(n,e),kn.subVectors(t,e),Mn.cross(kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),Mn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;as.subVectors(i,n),os.subVectors(r,n),ao.subVectors(t,n);const l=as.dot(ao),c=os.dot(ao);if(l<=0&&c<=0)return e.copy(n);oo.subVectors(t,i);const h=as.dot(oo),d=os.dot(oo);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(as,a);lo.subVectors(t,r);const f=as.dot(lo),m=os.dot(lo);if(m>=0&&f<=m)return e.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(os,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Vc.subVectors(r,i),o=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(Vc,o);const p=1/(g+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function fo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=af(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fo(a,r,t+1/3),this.g=fo(a,r,t),this.b=fo(a,r,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return se.fromWorkingColorSpace(Be.copy(this),t),Math.round(Ie(Be.r*255,0,255))*65536+Math.round(Ie(Be.g*255,0,255))*256+Math.round(Ie(Be.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,i=Be.g,r=Be.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ge){se.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,i=Be.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Nr);const n=Za(ai.h,Nr.h,e),i=Za(ai.s,Nr.s,e),r=Za(ai.l,Nr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Nt;Nt.NAMES=Pu;let wf=0;class vi extends Ws{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=qn(),this.name="",this.blending=Es,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Ho,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class gi extends vi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new D,Fr=new ot;class pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tl&&(t.usage=this.usage),t}}class Lu extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Du extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bf=0;const fn=new Qt,po=new be,ls=new D,rn=new Wi,tr=new Wi,Le=new D;class ue extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eu(t)?Du:Lu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(rn.min,tr.min),rn.expandByPoint(Le),Le.addVectors(rn.max,tr.max),rn.expandByPoint(Le)):(rn.expandByPoint(tr.min),rn.expandByPoint(tr.max))}rn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(t,c),Le.add(ls)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;const c=new D,h=new D,d=new D,u=new ot,f=new ot,m=new ot,v=new D,g=new D;function p(L,b,_){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,L),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,_),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(C),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),o[L].add(v),o[b].add(v),o[_].add(v),l[L].add(g),l[b].add(g),l[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,b=y.length;L<b;++L){const _=y[L],C=_.start,U=_.count;for(let F=C,G=C+U;F<G;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new D,x=new D,P=new D,A=new D;function E(L){P.fromBufferAttribute(i,L),A.copy(P);const b=o[L];M.copy(b),M.sub(P.multiplyScalar(P.dot(b))).normalize(),x.crossVectors(A,b);const C=x.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,C)}for(let L=0,b=y.length;L<b;++L){const _=y[L],C=_.start,U=_.count;for(let F=C,G=C+U;F<G;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new pe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wc=new Qt,Si=new Ql,Or=new Xi,Xc=new D,Br=new D,zr=new D,kr=new D,mo=new D,Gr=new D,$c=new D,Hr=new D;class Jt extends be{constructor(t=new ue,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(mo.fromBufferAttribute(d,t),a?Gr.addScaledVector(mo,h):Gr.addScaledVector(mo.sub(e),h))}e.add(Gr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Or.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Or,Xc)===null||Si.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&(Wc.copy(r).invert(),Si.copy(t.ray).applyMatrix4(Wc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,P=M;x<P;x+=3){const A=o.getX(x),E=o.getX(x+1),L=o.getX(x+2);i=Vr(this,p,t,n,c,h,d,A,E,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=o.getX(g),M=o.getX(g+1),x=o.getX(g+2);i=Vr(this,a,t,n,c,h,d,y,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,P=M;x<P;x+=3){const A=x,E=x+1,L=x+2;i=Vr(this,p,t,n,c,h,d,A,E,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=g,M=g+1,x=g+2;i=Vr(this,a,t,n,c,h,d,y,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Tf(s,t,e,n,i,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===mi,o),l===null)return null;Hr.copy(o),Hr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Hr);return c<e.near||c>e.far?null:{distance:c,point:Hr.clone(),object:s}}function Vr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Br),s.getVertexPosition(l,zr),s.getVertexPosition(c,kr);const h=Tf(s,t,e,n,Br,zr,kr,$c);if(h){const d=new D;mn.getBarycoord($c,Br,zr,kr,d),i&&(h.uv=mn.getInterpolatedAttribute(i,o,l,c,d,new ot)),r&&(h.uv1=mn.getInterpolatedAttribute(r,o,l,c,d,new ot)),a&&(h.normal=mn.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};mn.getNormal(Br,zr,kr,u.normal),h.face=u,h.barycoord=d}return h}class $i extends ue{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function m(v,g,p,y,M,x,P,A,E,L,b){const _=x/E,C=P/L,U=x/2,F=P/2,G=A/2,X=E+1,N=L+1;let Y=0,B=0;const st=new D;for(let dt=0;dt<N;dt++){const mt=dt*C-F;for(let H=0;H<X;H++){const gt=H*_-U;st[v]=gt*y,st[g]=mt*M,st[p]=G,c.push(st.x,st.y,st.z),st[v]=0,st[g]=0,st[p]=A>0?1:-1,h.push(st.x,st.y,st.z),d.push(H/E),d.push(1-dt/L),Y+=1}}for(let dt=0;dt<L;dt++)for(let mt=0;mt<E;mt++){const H=u+mt+X*dt,gt=u+mt+X*(dt+1),V=u+(mt+1)+X*(dt+1),$=u+(mt+1)+X*dt;l.push(H,gt,$),l.push(gt,V,$),B+=6}o.addGroup(f,B,b),f+=B,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Os(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ze(s){const t={};for(let e=0;e<s.length;e++){const n=Os(s[e]);for(const i in n)t[i]=n[i]}return t}function Ef(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Iu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Mr={clone:Os,merge:Ze};var Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends vi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Ef(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Uu extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new D,qc=new ot,Yc=new ot;class He extends Uu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,qc,Yc),e.subVectors(Yc,qc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ya*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const cs=-90,hs=1;class Nu extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new He(cs,hs,t,e);i.layers=this.layers,this.add(i);const r=new He(cs,hs,t,e);r.layers=this.layers,this.add(r);const a=new He(cs,hs,t,e);a.layers=this.layers,this.add(a);const o=new He(cs,hs,t,e);o.layers=this.layers,this.add(o);const l=new He(cs,hs,t,e);l.layers=this.layers,this.add(l);const c=new He(cs,hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Fu extends $e{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ou extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $i(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:$n});r.uniforms.tEquirect.value=e;const a=new Jt(i,r),o=e.minFilter;return e.minFilter===Pn&&(e.minFilter=We),new Nu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const go=new D,Rf=new D,Pf=new Zt;class hi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=go.subVectors(n,e).cross(Rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(go),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pf.getNormalMatrix(t),i=this.coplanarPoint(go).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Xi,Wr=new D;class tc{constructor(t=new hi,e=new hi,n=new hi,i=new hi,r=new hi,a=new hi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],m=i[9],v=i[10],g=i[11],p=i[12],y=i[13],M=i[14],x=i[15];if(n[0].setComponents(l-r,u-c,g-f,x-p).normalize(),n[1].setComponents(l+r,u+c,g+f,x+p).normalize(),n[2].setComponents(l+a,u+h,g+m,x+y).normalize(),n[3].setComponents(l-a,u-h,g-m,x-y).normalize(),n[4].setComponents(l-o,u-d,g-v,x-M).normalize(),e===Xn)n[5].setComponents(l+o,u+d,g+v,x+M).normalize();else if(e===Ca)n[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Wr.x=i.normal.x>0?t.max.x:t.min.x,Wr.y=i.normal.y>0?t.max.y:t.min.y,Wr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Lf(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class ln extends ue{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const y=p*u-a;for(let M=0;M<c;M++){const x=M*d-r;m.push(x,-y,0),v.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const M=y+c*p,x=y+c*(p+1),P=y+1+c*(p+1),A=y+1+c*p;f.push(M,x,A),f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Pp=`struct PhysicalMaterial {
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
}`,Lp=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,Km=`#define MATCAP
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
}`,jm=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,e0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,s0=`#define TOON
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
}`,r0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Df,alphahash_pars_fragment:If,alphamap_fragment:Uf,alphamap_pars_fragment:Nf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:zf,batching_pars_vertex:kf,batching_vertex:Gf,begin_vertex:Hf,beginnormal_vertex:Vf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:$f,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:Kf,color_fragment:jf,color_pars_fragment:Jf,color_pars_vertex:Qf,color_vertex:tp,common:ep,cube_uv_reflection_fragment:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:hp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:bp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:vp,fog_pars_fragment:xp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:wp,lights_toon_fragment:Tp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Ap,lights_phong_pars_fragment:Cp,lights_physical_fragment:Rp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Lp,lights_fragment_maps:Dp,lights_fragment_end:Ip,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Op,map_fragment:Bp,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:$p,morphtarget_pars_vertex:qp,morphtarget_vertex:Yp,normal_fragment_begin:Zp,normal_fragment_maps:Kp,normal_pars_fragment:jp,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:am,premultiplied_alpha_fragment:om,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:vm,skinning_pars_vertex:xm,skinning_vertex:_m,skinnormal_vertex:ym,specularmap_fragment:Mm,specularmap_pars_fragment:Sm,tonemapping_fragment:wm,tonemapping_pars_fragment:bm,transmission_fragment:Tm,transmission_pars_fragment:Em,uv_pars_fragment:Am,uv_pars_vertex:Cm,uv_vertex:Rm,worldpos_vertex:Pm,background_vert:Lm,background_frag:Dm,backgroundCube_vert:Im,backgroundCube_frag:Um,cube_vert:Nm,cube_frag:Fm,depth_vert:Om,depth_frag:Bm,distanceRGBA_vert:zm,distanceRGBA_frag:km,equirect_vert:Gm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:$m,meshlambert_vert:qm,meshlambert_frag:Ym,meshmatcap_vert:Zm,meshmatcap_frag:Km,meshnormal_vert:jm,meshnormal_frag:Jm,meshphong_vert:Qm,meshphong_frag:t0,meshphysical_vert:e0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:a0,shadow_vert:o0,shadow_frag:l0,sprite_vert:c0,sprite_frag:h0},wt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},En={basic:{uniforms:Ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ze([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ze([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ze([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ze([wt.points,wt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ze([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ze([wt.common,wt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ze([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ze([wt.sprite,wt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ze([wt.common,wt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ze([wt.lights,wt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};En.physical={uniforms:Ze([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Xr={r:0,b:0,g:0},bi=new Qe,u0=new Qt;function d0(s,t,e,n,i,r,a){const o=new Nt(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function v(y){let M=!1;const x=m(y);x===null?p(o,l):x&&x.isColor&&(p(x,1),M=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,M){const x=m(M);x&&(x.isCubeTexture||x.mapping===Fa)?(h===void 0&&(h=new Jt(new $i(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Os(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bi.copy(M.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(bi)),h.material.toneMapped=se.getTransfer(x.colorSpace)!==de,(d!==x||u!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Jt(new ln(2,2),new Ae({name:"BackgroundMaterial",uniforms:Os(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=se.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,M){y.getRGB(Xr,Iu(s)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:g}}function f0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(_,C,U,F,G){let X=!1;const N=d(F,U,C);r!==N&&(r=N,c(r.object)),X=f(_,F,U,G),X&&m(_,F,U,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(_,C,U,F),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function d(_,C,U){const F=U.wireframe===!0;let G=n[_.id];G===void 0&&(G={},n[_.id]=G);let X=G[C.id];X===void 0&&(X={},G[C.id]=X);let N=X[F];return N===void 0&&(N=u(l()),X[F]=N),N}function u(_){const C=[],U=[],F=[];for(let G=0;G<e;G++)C[G]=0,U[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:F,object:_,attributes:{},index:null}}function f(_,C,U,F){const G=r.attributes,X=C.attributes;let N=0;const Y=U.getAttributes();for(const B in Y)if(Y[B].location>=0){const dt=G[B];let mt=X[B];if(mt===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(mt=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(mt=_.instanceColor)),dt===void 0||dt.attribute!==mt||mt&&dt.data!==mt.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function m(_,C,U,F){const G={},X=C.attributes;let N=0;const Y=U.getAttributes();for(const B in Y)if(Y[B].location>=0){let dt=X[B];dt===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(dt=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(dt=_.instanceColor));const mt={};mt.attribute=dt,dt&&dt.data&&(mt.data=dt.data),G[B]=mt,N++}r.attributes=G,r.attributesNum=N,r.index=F}function v(){const _=r.newAttributes;for(let C=0,U=_.length;C<U;C++)_[C]=0}function g(_){p(_,0)}function p(_,C){const U=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;U[_]=1,F[_]===0&&(s.enableVertexAttribArray(_),F[_]=1),G[_]!==C&&(s.vertexAttribDivisor(_,C),G[_]=C)}function y(){const _=r.newAttributes,C=r.enabledAttributes;for(let U=0,F=C.length;U<F;U++)C[U]!==_[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function M(_,C,U,F,G,X,N){N===!0?s.vertexAttribIPointer(_,C,U,G,X):s.vertexAttribPointer(_,C,U,F,G,X)}function x(_,C,U,F){v();const G=F.attributes,X=U.getAttributes(),N=C.defaultAttributeValues;for(const Y in X){const B=X[Y];if(B.location>=0){let st=G[Y];if(st===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),st!==void 0){const dt=st.normalized,mt=st.itemSize,H=t.get(st);if(H===void 0)continue;const gt=H.buffer,V=H.type,$=H.bytesPerElement,ct=V===s.INT||V===s.UNSIGNED_INT||st.gpuType===$l;if(st.isInterleavedBufferAttribute){const K=st.data,ht=K.stride,xt=st.offset;if(K.isInstancedInterleavedBuffer){for(let _t=0;_t<B.locationSize;_t++)p(B.location+_t,K.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _t=0;_t<B.locationSize;_t++)g(B.location+_t);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let _t=0;_t<B.locationSize;_t++)M(B.location+_t,mt/B.locationSize,V,dt,ht*$,(xt+mt/B.locationSize*_t)*$,ct)}else{if(st.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)p(B.location+K,st.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let K=0;K<B.locationSize;K++)g(B.location+K);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let K=0;K<B.locationSize;K++)M(B.location+K,mt/B.locationSize,V,dt,mt*$,mt/B.locationSize*K*$,ct)}}else if(N!==void 0){const dt=N[Y];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(B.location,dt);break;case 3:s.vertexAttrib3fv(B.location,dt);break;case 4:s.vertexAttrib4fv(B.location,dt);break;default:s.vertexAttrib1fv(B.location,dt)}}}}y()}function P(){L();for(const _ in n){const C=n[_];for(const U in C){const F=C[U];for(const G in F)h(F[G].object),delete F[G];delete C[U]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const U in C){const F=C[U];for(const G in F)h(F[G].object),delete F[G];delete C[U]}delete n[_.id]}function E(_){for(const C in n){const U=n[C];if(U[_.id]===void 0)continue;const F=U[_.id];for(const G in F)h(F[G].object),delete F[G];delete U[_.id]}}function L(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function p0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*u[v];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function m0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==Fe&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const L=E===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Jn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ln&&!L)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:P,maxSamples:A}}function g0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new hi,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,M=y*4;let x=p.clippingState||null;l.value=x,x=h(m,u,M,f);for(let P=0;P!==M;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,x=f;M!==v;++M,x+=4)a.copy(d[M]).applyMatrix4(y,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function v0(s){let t=new WeakMap;function e(a,o){return o===Ko?a.mapping=Ds:o===jo&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ko||o===jo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ou(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ec extends Uu{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ms=4,Zc=[.125,.215,.35,.446,.526,.582],Di=20,vo=new ec,Kc=new Nt;let xo=null,_o=0,yo=0,Mo=!1;const Pi=(1+Math.sqrt(5))/2,us=1/Pi,jc=[new D(-Pi,us,0),new D(Pi,us,0),new D(-us,0,Pi),new D(us,0,Pi),new D(0,Pi,-us),new D(0,Pi,us),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class El{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){xo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xo,_o,yo),this._renderer.xr.enabled=Mo,t.scissorTest=!1,$r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:gn,format:Fe,colorSpace:Vs,depthBuffer:!1},i=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x0(r)),this._blurMaterial=_0(r,t,e)}return i}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,vo)}_sceneToCubeUV(t,e,n,i){const o=new He(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Kc),h.toneMapping=pi,h.autoClear=!1;const f=new gi({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new Jt(new $i,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Kc),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;$r(i,y*M,p>2?M:0,M,M),h.setRenderTarget(i),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ds||t.mapping===Is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;$r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,vo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jc[(i-r-1)%jc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Jt(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Di-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Di;g>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Di}`);const p=[];let y=0;for(let E=0;E<Di;++E){const L=E/v,b=Math.exp(-L*L/2);p.push(b),E===0?y+=b:E<g&&(y+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-n;const x=this._sizeLods[i],P=3*x*(i>M-Ms?i-M+Ms:0),A=4*(this._cubeSize-x);$r(e,P,A,3*x,2*x),l.setRenderTarget(e),l.render(d,vo)}}function x0(s){const t=[],e=[],n=[];let i=s;const r=s-Ms+1+Zc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ms?l=Zc[a-s+Ms-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*f),M=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let A=0;A<f;A++){const E=A%3*2/3-1,L=A>2?0:-1,b=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];y.set(b,v*m*A),M.set(u,g*m*A);const _=[A,A,A,A,A,A];x.set(_,p*m*A)}const P=new ue;P.setAttribute("position",new pe(y,v)),P.setAttribute("uv",new pe(M,g)),P.setAttribute("faceIndex",new pe(x,p)),t.push(P),i>Ms&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(s,t,e){const n=new hn(s,t,e);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $r(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function _0(s,t,e){const n=new Float32Array(Di),i=new D(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:nc(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Qc(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function th(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function y0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ko||l===jo,h=l===Ds||l===Is;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new El(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new El(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function M0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function S0(s,t,e,n){const i={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}u.removeEventListener("dispose",a),delete i[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const m in u)t.update(u[m],s.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],s.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let M=0,x=y.length;M<x;M+=3){const P=y[M+0],A=y[M+1],E=y[M+2];u.push(P,A,A,E,E,P)}}else if(m!==void 0){const y=m.array;v=m.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const P=M+0,A=M+1,E=M+2;u.push(P,A,A,E,E,P)}}else return;const g=new(Eu(u)?Du:Lu)(u,1);g.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function w0(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,u*a,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function b0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function T0(s,t,e){const n=new WeakMap,i=new we;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let _=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var f=_;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let P=o.attributes.position.count*x,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const E=new Float32Array(P*A*4*d),L=new Cu(E,P,A,d);L.type=Ln,L.needsUpdate=!0;const b=x*4;for(let C=0;C<d;C++){const U=p[C],F=y[C],G=M[C],X=P*A*4*C;for(let N=0;N<U.count;N++){const Y=N*b;m===!0&&(i.fromBufferAttribute(U,N),E[X+Y+0]=i.x,E[X+Y+1]=i.y,E[X+Y+2]=i.z,E[X+Y+3]=0),v===!0&&(i.fromBufferAttribute(F,N),E[X+Y+4]=i.x,E[X+Y+5]=i.y,E[X+Y+6]=i.z,E[X+Y+7]=0),g===!0&&(i.fromBufferAttribute(G,N),E[X+Y+8]=i.x,E[X+Y+9]=i.y,E[X+Y+10]=i.z,E[X+Y+11]=G.itemSize===4?i.w:1)}}u={count:d,texture:L,size:new ot(P,A)},n.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function E0(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class zu extends $e{constructor(t,e,n,i,r,a,o,l,c,h=As){if(h!==As&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===As&&(n=zi),n===void 0&&h===Fs&&(n=Ns),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ku=new $e,eh=new zu(1,1),Gu=new Cu,Hu=new mf,Vu=new Fu,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),ah=new Float32Array(4);function Xs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=nh[i];if(r===void 0&&(r=new Float32Array(i),nh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ba(s,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function A0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function P0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function L0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;ah.set(n),s.uniformMatrix2fv(this.addr,!1,ah),Re(e,n)}}function D0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;rh.set(n),s.uniformMatrix3fv(this.addr,!1,rh),Re(e,n)}}function I0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;sh.set(n),s.uniformMatrix4fv(this.addr,!1,sh),Re(e,n)}}function U0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function O0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function B0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function k0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function G0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function H0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(eh.compareFunction=Tu,r=eh):r=ku,e.setTexture2D(t||r,i)}function V0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Hu,i)}function W0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Vu,i)}function X0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Gu,i)}function $0(s){switch(s){case 5126:return A0;case 35664:return C0;case 35665:return R0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return I0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return F0;case 35669:case 35673:return O0;case 5125:return B0;case 36294:return z0;case 36295:return k0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function q0(s,t){s.uniform1fv(this.addr,t)}function Y0(s,t){const e=Xs(t,this.size,2);s.uniform2fv(this.addr,e)}function Z0(s,t){const e=Xs(t,this.size,3);s.uniform3fv(this.addr,e)}function K0(s,t){const e=Xs(t,this.size,4);s.uniform4fv(this.addr,e)}function j0(s,t){const e=Xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function J0(s,t){const e=Xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Q0(s,t){const e=Xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function tg(s,t){s.uniform1iv(this.addr,t)}function eg(s,t){s.uniform2iv(this.addr,t)}function ng(s,t){s.uniform3iv(this.addr,t)}function ig(s,t){s.uniform4iv(this.addr,t)}function sg(s,t){s.uniform1uiv(this.addr,t)}function rg(s,t){s.uniform2uiv(this.addr,t)}function ag(s,t){s.uniform3uiv(this.addr,t)}function og(s,t){s.uniform4uiv(this.addr,t)}function lg(s,t,e){const n=this.cache,i=t.length,r=Ba(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||ku,r[a])}function cg(s,t,e){const n=this.cache,i=t.length,r=Ba(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Hu,r[a])}function hg(s,t,e){const n=this.cache,i=t.length,r=Ba(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Vu,r[a])}function ug(s,t,e){const n=this.cache,i=t.length,r=Ba(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Gu,r[a])}function dg(s){switch(s){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return K0;case 35674:return j0;case 35675:return J0;case 35676:return Q0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}class fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$0(e.type)}}class pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dg(e.type)}}class mg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const So=/(\w+)(\])?(\[|\.)?/g;function oh(s,t){s.seq.push(t),s.map[t.id]=t}function gg(s,t,e){const n=s.name,i=n.length;for(So.lastIndex=0;;){const r=So.exec(n),a=So.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){oh(e,c===void 0?new fg(o,s,t):new pg(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new mg(o),oh(e,d)),e=d}}}class wa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);gg(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function lh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const vg=37297;let xg=0;function _g(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ch=new Zt;function yg(s){se._getMatrix(ch,se.workingColorSpace,s);const t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(s)){case Oa:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function hh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+_g(s.getShaderSource(t),a)}else return i}function Mg(s,t){const e=yg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sg(s,t){let e;switch(t){case lu:e="Linear";break;case cu:e="Reinhard";break;case hu:e="Cineon";break;case Xl:e="ACESFilmic";break;case uu:e="AgX";break;case du:e="Neutral";break;case Yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qr=new D;function wg(){se.getLuminanceCoefficients(qr);const s=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function Tg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Eg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function hr(s){return s!==""}function uh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(s){return s.replace(Ag,Rg)}const Cg=new Map;function Rg(s,t){let e=jt[t];if(e===void 0){const n=Cg.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Al(e)}const Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(s){return s.replace(Pg,Lg)}function Lg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ph(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Dg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Wl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ad?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ig(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ds:case Is:t="ENVMAP_TYPE_CUBE";break;case Fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ug(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function Ng(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ou:t="ENVMAP_BLENDING_MULTIPLY";break;case $d:t="ENVMAP_BLENDING_MIX";break;case qd:t="ENVMAP_BLENDING_ADD";break}return t}function Fg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Og(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Dg(e),c=Ig(e),h=Ug(e),d=Ng(e),u=Fg(e),f=bg(e),m=Tg(r),v=i.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),p.length>0&&(p+=`
`)):(g=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),p=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?jt.tonemapping_pars_fragment:"",e.toneMapping!==pi?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Mg("linearToOutputTexel",e.outputColorSpace),wg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),a=Al(a),a=uh(a,e),a=dh(a,e),o=Al(o),o=uh(o,e),o=dh(o,e),a=fh(a),o=fh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+g+a,x=y+p+o,P=lh(i,i.VERTEX_SHADER,M),A=lh(i,i.FRAGMENT_SHADER,x);i.attachShader(v,P),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(C){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),F=i.getShaderInfoLog(P).trim(),G=i.getShaderInfoLog(A).trim();let X=!0,N=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,P,A);else{const Y=hh(i,P,"vertex"),B=hh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+Y+`
`+B)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||G==="")&&(N=!1);N&&(C.diagnostics={runnable:X,programLog:U,vertexShader:{log:F,prefix:g},fragmentShader:{log:G,prefix:p}})}i.deleteShader(P),i.deleteShader(A),L=new wa(i,v),b=Eg(i,v)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,vg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}let Bg=0;class zg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new kg(t),e.set(t,n)),n}}class kg{constructor(t){this.id=Bg++,this.code=t,this.usedTimes=0}}function Gg(s,t,e,n,i,r,a){const o=new Ru,l=new zg,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,_,C,U,F){const G=U.fog,X=F.geometry,N=b.isMeshStandardMaterial?U.environment:null,Y=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),B=Y&&Y.mapping===Fa?Y.image.height:null,st=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,mt=dt!==void 0?dt.length:0;let H=0;X.morphAttributes.position!==void 0&&(H=1),X.morphAttributes.normal!==void 0&&(H=2),X.morphAttributes.color!==void 0&&(H=3);let gt,V,$,ct;if(st){const oe=En[st];gt=oe.vertexShader,V=oe.fragmentShader}else gt=b.vertexShader,V=b.fragmentShader,l.update(b),$=l.getVertexShaderID(b),ct=l.getFragmentShaderID(b);const K=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),xt=F.isInstancedMesh===!0,_t=F.isBatchedMesh===!0,St=!!b.map,J=!!b.matcap,at=!!Y,I=!!b.aoMap,pt=!!b.lightMap,et=!!b.bumpMap,yt=!!b.normalMap,lt=!!b.displacementMap,It=!!b.emissiveMap,Et=!!b.metalnessMap,R=!!b.roughnessMap,w=b.anisotropy>0,W=b.clearcoat>0,Q=b.dispersion>0,rt=b.iridescence>0,tt=b.sheen>0,Dt=b.transmission>0,Mt=w&&!!b.anisotropyMap,Ct=W&&!!b.clearcoatMap,Kt=W&&!!b.clearcoatNormalMap,ut=W&&!!b.clearcoatRoughnessMap,Pt=rt&&!!b.iridescenceMap,Gt=rt&&!!b.iridescenceThicknessMap,Ht=tt&&!!b.sheenColorMap,Rt=tt&&!!b.sheenRoughnessMap,te=!!b.specularMap,Vt=!!b.specularColorMap,re=!!b.specularIntensityMap,O=Dt&&!!b.transmissionMap,bt=Dt&&!!b.thicknessMap,j=!!b.gradientMap,nt=!!b.alphaMap,Tt=b.alphaTest>0,it=!!b.alphaHash,Ft=!!b.extensions;let le=pi;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(le=s.toneMapping);const Pe={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:gt,fragmentShader:V,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:ct,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:_t,batchingColor:_t&&F._colorsTexture!==null,instancing:xt,instancingColor:xt&&F.instanceColor!==null,instancingMorph:xt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Vs,alphaToCoverage:!!b.alphaToCoverage,map:St,matcap:J,envMap:at,envMapMode:at&&Y.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:pt,bumpMap:et,normalMap:yt,displacementMap:u&&lt,emissiveMap:It,normalMapObjectSpace:yt&&b.normalMapType===bu,normalMapTangentSpace:yt&&b.normalMapType===wu,metalnessMap:Et,roughnessMap:R,anisotropy:w,anisotropyMap:Mt,clearcoat:W,clearcoatMap:Ct,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ut,dispersion:Q,iridescence:rt,iridescenceMap:Pt,iridescenceThicknessMap:Gt,sheen:tt,sheenColorMap:Ht,sheenRoughnessMap:Rt,specularMap:te,specularColorMap:Vt,specularIntensityMap:re,transmission:Dt,transmissionMap:O,thicknessMap:bt,gradientMap:j,opaque:b.transparent===!1&&b.blending===Es&&b.alphaToCoverage===!1,alphaMap:nt,alphaTest:Tt,alphaHash:it,combine:b.combine,mapUv:St&&v(b.map.channel),aoMapUv:I&&v(b.aoMap.channel),lightMapUv:pt&&v(b.lightMap.channel),bumpMapUv:et&&v(b.bumpMap.channel),normalMapUv:yt&&v(b.normalMap.channel),displacementMapUv:lt&&v(b.displacementMap.channel),emissiveMapUv:It&&v(b.emissiveMap.channel),metalnessMapUv:Et&&v(b.metalnessMap.channel),roughnessMapUv:R&&v(b.roughnessMap.channel),anisotropyMapUv:Mt&&v(b.anisotropyMap.channel),clearcoatMapUv:Ct&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(b.sheenRoughnessMap.channel),specularMapUv:te&&v(b.specularMap.channel),specularColorMapUv:Vt&&v(b.specularColorMap.channel),specularIntensityMapUv:re&&v(b.specularIntensityMap.channel),transmissionMapUv:O&&v(b.transmissionMap.channel),thicknessMapUv:bt&&v(b.thicknessMap.channel),alphaMapUv:nt&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(yt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(St||nt),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ht,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:H,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:St&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:It&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ee,flipSided:b.side===Xe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function p(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)_.push(C),_.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(_,b),M(_,b),_.push(s.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function y(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const _=m[b.type];let C;if(_){const U=En[_];C=Mr.clone(U.uniforms)}else C=b.uniforms;return C}function P(b,_){let C;for(let U=0,F=h.length;U<F;U++){const G=h[U];if(G.cacheKey===_){C=G,++C.usedTimes;break}}return C===void 0&&(C=new Og(s,_,b,r),h.push(C)),C}function A(b){if(--b.usedTimes===0){const _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:L}}function Hg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Vg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function mh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function gh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,f,m,v,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function o(d,u,f,m,v,g){const p=a(d,u,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,u,f,m,v,g){const p=a(d,u,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Vg),n.length>1&&n.sort(u||mh),i.length>1&&i.sort(u||mh)}function h(){for(let d=t,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Wg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new gh,s.set(n,[a])):i>=r.length?(a=new gh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Xg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Nt};break;case"SpotLight":e={position:new D,direction:new D,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function $g(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let qg=0;function Yg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Zg(s){const t=new Xg,e=$g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,r=new Qt,a=new Qt;function o(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,M=0,x=0,P=0,A=0,E=0;c.sort(Yg);for(let b=0,_=c.length;b<_;b++){const C=c[b],U=C.color,F=C.intensity,G=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*F,d+=U.g*F,u+=U.b*F;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],F);E++}else if(C.isDirectionalLight){const N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,B=e.get(C);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=N,f++}else if(C.isSpotLight){const N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(U).multiplyScalar(F),N.distance=G,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[v]=N;const Y=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,Y.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[v]=Y.matrix,C.castShadow){const B=e.get(C);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=X,x++}v++}else if(C.isRectAreaLight){const N=t.get(C);N.color.copy(U).multiplyScalar(F),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=N,g++}else if(C.isPointLight){const N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){const Y=C.shadow,B=e.get(C);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,B.shadowCameraNear=Y.camera.near,B.shadowCameraFar=Y.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=N,m++}else if(C.isHemisphereLight){const N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(F),N.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=N,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==P||L.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,L.directionalLength=f,L.pointLength=m,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=P,L.numLightProbes=E,n.version=qg++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const M=c[p];if(M.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function vh(s){const t=new Zg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Kg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new vh(s),t.set(i,[o])):r>=a.length?(o=new vh(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class jg extends vi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jg extends vi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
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
}`;function ev(s,t,e){let n=new tc;const i=new ot,r=new ot,a=new we,o=new jg({depthPacking:jd}),l=new Jg,c={},h=e.maxTextureSize,d={[mi]:Xe,[Xe]:mi,[Ee]:Ee},u=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Qg,fragmentShader:tv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new ue;m.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Jt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wl;let p=this.type;this.render=function(A,E,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const b=s.getRenderTarget(),_=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending($n),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=p!==Hn&&this.type===Hn,G=p===Hn&&this.type!==Hn;for(let X=0,N=A.length;X<N;X++){const Y=A[X],B=Y.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const st=B.getFrameExtents();if(i.multiply(st),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,B.mapSize.y=r.y)),B.map===null||F===!0||G===!0){const mt=this.type!==Hn?{minFilter:cn,magFilter:cn}:{};B.map!==null&&B.map.dispose(),B.map=new hn(i.x,i.y,mt),B.map.texture.name=Y.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const dt=B.getViewportCount();for(let mt=0;mt<dt;mt++){const H=B.getViewport(mt);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),U.viewport(a),B.updateMatrices(Y,mt),n=B.getFrustum(),x(E,L,B.camera,Y,this.type)}B.isPointLightShadow!==!0&&this.type===Hn&&y(B,L),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,_,C)};function y(A,E){const L=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new hn(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(E,null,L,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(E,null,L,f,v,null)}function M(A,E,L,b){let _=null;const C=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)_=C;else if(_=L.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const U=_.uuid,F=E.uuid;let G=c[U];G===void 0&&(G={},c[U]=G);let X=G[F];X===void 0&&(X=_.clone(),G[F]=X,E.addEventListener("dispose",P)),_=X}if(_.visible=E.visible,_.wireframe=E.wireframe,b===Hn?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:d[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=s.properties.get(_);U.light=L}return _}function x(A,E,L,b,_){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Hn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const F=t.update(A),G=A.material;if(Array.isArray(G)){const X=F.groups;for(let N=0,Y=X.length;N<Y;N++){const B=X[N],st=G[B.materialIndex];if(st&&st.visible){const dt=M(A,st,b,_);A.onBeforeShadow(s,A,E,L,F,dt,B),s.renderBufferDirect(L,null,F,dt,A,B),A.onAfterShadow(s,A,E,L,F,dt,B)}}}else if(G.visible){const X=M(A,G,b,_);A.onBeforeShadow(s,A,E,L,F,X,null),s.renderBufferDirect(L,null,F,X,A,null),A.onAfterShadow(s,A,E,L,F,X,null)}}const U=A.children;for(let F=0,G=U.length;F<G;F++)x(U[F],E,L,b,_)}function P(A){A.target.removeEventListener("dispose",P);for(const L in c){const b=c[L],_=A.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const nv={[Vo]:Wo,[Xo]:Yo,[$o]:Zo,[Ls]:qo,[Wo]:Vo,[Yo]:Xo,[Zo]:$o,[qo]:Ls};function iv(s,t){function e(){let O=!1;const bt=new we;let j=null;const nt=new we(0,0,0,0);return{setMask:function(Tt){j!==Tt&&!O&&(s.colorMask(Tt,Tt,Tt,Tt),j=Tt)},setLocked:function(Tt){O=Tt},setClear:function(Tt,it,Ft,le,Pe){Pe===!0&&(Tt*=le,it*=le,Ft*=le),bt.set(Tt,it,Ft,le),nt.equals(bt)===!1&&(s.clearColor(Tt,it,Ft,le),nt.copy(bt))},reset:function(){O=!1,j=null,nt.set(-1,0,0,0)}}}function n(){let O=!1,bt=!1,j=null,nt=null,Tt=null;return{setReversed:function(it){if(bt!==it){const Ft=t.get("EXT_clip_control");bt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const le=Tt;Tt=null,this.setClear(le)}bt=it},getReversed:function(){return bt},setTest:function(it){it?K(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(it){j!==it&&!O&&(s.depthMask(it),j=it)},setFunc:function(it){if(bt&&(it=nv[it]),nt!==it){switch(it){case Vo:s.depthFunc(s.NEVER);break;case Wo:s.depthFunc(s.ALWAYS);break;case Xo:s.depthFunc(s.LESS);break;case Ls:s.depthFunc(s.LEQUAL);break;case $o:s.depthFunc(s.EQUAL);break;case qo:s.depthFunc(s.GEQUAL);break;case Yo:s.depthFunc(s.GREATER);break;case Zo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=it}},setLocked:function(it){O=it},setClear:function(it){Tt!==it&&(bt&&(it=1-it),s.clearDepth(it),Tt=it)},reset:function(){O=!1,j=null,nt=null,Tt=null,bt=!1}}}function i(){let O=!1,bt=null,j=null,nt=null,Tt=null,it=null,Ft=null,le=null,Pe=null;return{setTest:function(oe){O||(oe?K(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(oe){bt!==oe&&!O&&(s.stencilMask(oe),bt=oe)},setFunc:function(oe,tn,Ue){(j!==oe||nt!==tn||Tt!==Ue)&&(s.stencilFunc(oe,tn,Ue),j=oe,nt=tn,Tt=Ue)},setOp:function(oe,tn,Ue){(it!==oe||Ft!==tn||le!==Ue)&&(s.stencilOp(oe,tn,Ue),it=oe,Ft=tn,le=Ue)},setLocked:function(oe){O=oe},setClear:function(oe){Pe!==oe&&(s.clearStencil(oe),Pe=oe)},reset:function(){O=!1,bt=null,j=null,nt=null,Tt=null,it=null,Ft=null,le=null,Pe=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,M=null,x=null,P=null,A=null,E=new Nt(0,0,0),L=0,b=!1,_=null,C=null,U=null,F=null,G=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,Y=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=Y>=2);let st=null,dt={};const mt=s.getParameter(s.SCISSOR_BOX),H=s.getParameter(s.VIEWPORT),gt=new we().fromArray(mt),V=new we().fromArray(H);function $(O,bt,j,nt){const Tt=new Uint8Array(4),it=s.createTexture();s.bindTexture(O,it),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ft=0;Ft<j;Ft++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(bt,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(bt+Ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return it}const ct={};ct[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),ct[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ct[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(s.DEPTH_TEST),a.setFunc(Ls),et(!1),yt(bc),K(s.CULL_FACE),I($n);function K(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function ht(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function xt(O,bt){return d[O]!==bt?(s.bindFramebuffer(O,bt),d[O]=bt,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=bt),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=bt),!0):!1}function _t(O,bt){let j=f,nt=!1;if(O){j=u.get(bt),j===void 0&&(j=[],u.set(bt,j));const Tt=O.textures;if(j.length!==Tt.length||j[0]!==s.COLOR_ATTACHMENT0){for(let it=0,Ft=Tt.length;it<Ft;it++)j[it]=s.COLOR_ATTACHMENT0+it;j.length=Tt.length,nt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,nt=!0);nt&&s.drawBuffers(j)}function St(O){return m!==O?(s.useProgram(O),m=O,!0):!1}const J={[Li]:s.FUNC_ADD,[Rd]:s.FUNC_SUBTRACT,[Pd]:s.FUNC_REVERSE_SUBTRACT};J[Ld]=s.MIN,J[Dd]=s.MAX;const at={[Id]:s.ZERO,[Ud]:s.ONE,[Nd]:s.SRC_COLOR,[Go]:s.SRC_ALPHA,[Gd]:s.SRC_ALPHA_SATURATE,[zd]:s.DST_COLOR,[Od]:s.DST_ALPHA,[Fd]:s.ONE_MINUS_SRC_COLOR,[Ho]:s.ONE_MINUS_SRC_ALPHA,[kd]:s.ONE_MINUS_DST_COLOR,[Bd]:s.ONE_MINUS_DST_ALPHA,[Hd]:s.CONSTANT_COLOR,[Vd]:s.ONE_MINUS_CONSTANT_COLOR,[Wd]:s.CONSTANT_ALPHA,[Xd]:s.ONE_MINUS_CONSTANT_ALPHA};function I(O,bt,j,nt,Tt,it,Ft,le,Pe,oe){if(O===$n){v===!0&&(ht(s.BLEND),v=!1);return}if(v===!1&&(K(s.BLEND),v=!0),O!==Cd){if(O!==g||oe!==b){if((p!==Li||x!==Li)&&(s.blendEquation(s.FUNC_ADD),p=Li,x=Li),oe)switch(O){case Es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFunc(s.ONE,s.ONE);break;case Tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ec:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ec:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,M=null,P=null,A=null,E.set(0,0,0),L=0,g=O,b=oe}return}Tt=Tt||bt,it=it||j,Ft=Ft||nt,(bt!==p||Tt!==x)&&(s.blendEquationSeparate(J[bt],J[Tt]),p=bt,x=Tt),(j!==y||nt!==M||it!==P||Ft!==A)&&(s.blendFuncSeparate(at[j],at[nt],at[it],at[Ft]),y=j,M=nt,P=it,A=Ft),(le.equals(E)===!1||Pe!==L)&&(s.blendColor(le.r,le.g,le.b,Pe),E.copy(le),L=Pe),g=O,b=!1}function pt(O,bt){O.side===Ee?ht(s.CULL_FACE):K(s.CULL_FACE);let j=O.side===Xe;bt&&(j=!j),et(j),O.blending===Es&&O.transparent===!1?I($n):I(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const nt=O.stencilWrite;o.setTest(nt),nt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),It(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(O){_!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),_=O)}function yt(O){O!==Td?(K(s.CULL_FACE),O!==C&&(O===bc?s.cullFace(s.BACK):O===Ed?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),C=O}function lt(O){O!==U&&(N&&s.lineWidth(O),U=O)}function It(O,bt,j){O?(K(s.POLYGON_OFFSET_FILL),(F!==bt||G!==j)&&(s.polygonOffset(bt,j),F=bt,G=j)):ht(s.POLYGON_OFFSET_FILL)}function Et(O){O?K(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function R(O){O===void 0&&(O=s.TEXTURE0+X-1),st!==O&&(s.activeTexture(O),st=O)}function w(O,bt,j){j===void 0&&(st===null?j=s.TEXTURE0+X-1:j=st);let nt=dt[j];nt===void 0&&(nt={type:void 0,texture:void 0},dt[j]=nt),(nt.type!==O||nt.texture!==bt)&&(st!==j&&(s.activeTexture(j),st=j),s.bindTexture(O,bt||ct[O]),nt.type=O,nt.texture=bt)}function W(){const O=dt[st];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Kt(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(O){gt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),gt.copy(O))}function Rt(O){V.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),V.copy(O))}function te(O,bt){let j=c.get(bt);j===void 0&&(j=new WeakMap,c.set(bt,j));let nt=j.get(O);nt===void 0&&(nt=s.getUniformBlockIndex(bt,O.name),j.set(O,nt))}function Vt(O,bt){const nt=c.get(bt).get(O);l.get(bt)!==nt&&(s.uniformBlockBinding(bt,nt,O.__bindingPointIndex),l.set(bt,nt))}function re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},st=null,dt={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,M=null,x=null,P=null,A=null,E=new Nt(0,0,0),L=0,b=!1,_=null,C=null,U=null,F=null,G=null,gt.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ht,bindFramebuffer:xt,drawBuffers:_t,useProgram:St,setBlending:I,setMaterial:pt,setFlipSided:et,setCullFace:yt,setLineWidth:lt,setPolygonOffset:It,setScissorTest:Et,activeTexture:R,bindTexture:w,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:rt,texImage2D:Pt,texImage3D:Gt,updateUBOMapping:te,uniformBlockBinding:Vt,texStorage2D:Kt,texStorage3D:ut,texSubImage2D:tt,texSubImage3D:Dt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Ct,scissor:Ht,viewport:Rt,reset:re}}function xh(s,t,e,n){const i=sv(n);switch(e){case vu:return s*t;case _u:return s*t;case yu:return s*t*2;case Zl:return s*t/i.components*i.byteLength;case Kl:return s*t/i.components*i.byteLength;case Mu:return s*t*2/i.components*i.byteLength;case jl:return s*t*2/i.components*i.byteLength;case xu:return s*t*3/i.components*i.byteLength;case Fe:return s*t*4/i.components*i.byteLength;case Jl:return s*t*4/i.components*i.byteLength;case xa:case _a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ya:case Ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tl:case nl:return Math.max(s,16)*Math.max(t,8)/4;case Qo:case el:return Math.max(s,8)*Math.max(t,8)/2;case il:case sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case dl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Sa:case yl:case Ml:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Su:case Sl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case wl:case bl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sv(s){switch(s){case Jn:case pu:return{byteLength:1,components:1};case yr:case mu:case gn:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case zi:case $l:case Ln:return{byteLength:4,components:1};case gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function rv(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return f?new OffscreenCanvas(R,w):Pa("canvas")}function v(R,w,W){let Q=1;const rt=Et(R);if((rt.width>W||rt.height>W)&&(Q=W/Math.max(rt.width,rt.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const tt=Math.floor(Q*rt.width),Dt=Math.floor(Q*rt.height);d===void 0&&(d=m(tt,Dt));const Mt=w?m(tt,Dt):d;return Mt.width=tt,Mt.height=Dt,Mt.getContext("2d").drawImage(R,0,0,tt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Dt+")."),Mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,w,W,Q,rt=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=w;if(w===s.RED&&(W===s.FLOAT&&(tt=s.R32F),W===s.HALF_FLOAT&&(tt=s.R16F),W===s.UNSIGNED_BYTE&&(tt=s.R8)),w===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.R8UI),W===s.UNSIGNED_SHORT&&(tt=s.R16UI),W===s.UNSIGNED_INT&&(tt=s.R32UI),W===s.BYTE&&(tt=s.R8I),W===s.SHORT&&(tt=s.R16I),W===s.INT&&(tt=s.R32I)),w===s.RG&&(W===s.FLOAT&&(tt=s.RG32F),W===s.HALF_FLOAT&&(tt=s.RG16F),W===s.UNSIGNED_BYTE&&(tt=s.RG8)),w===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RG8UI),W===s.UNSIGNED_SHORT&&(tt=s.RG16UI),W===s.UNSIGNED_INT&&(tt=s.RG32UI),W===s.BYTE&&(tt=s.RG8I),W===s.SHORT&&(tt=s.RG16I),W===s.INT&&(tt=s.RG32I)),w===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),W===s.UNSIGNED_INT&&(tt=s.RGB32UI),W===s.BYTE&&(tt=s.RGB8I),W===s.SHORT&&(tt=s.RGB16I),W===s.INT&&(tt=s.RGB32I)),w===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),W===s.UNSIGNED_INT&&(tt=s.RGBA32UI),W===s.BYTE&&(tt=s.RGBA8I),W===s.SHORT&&(tt=s.RGBA16I),W===s.INT&&(tt=s.RGBA32I)),w===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),w===s.RGBA){const Dt=rt?Oa:se.getTransfer(Q);W===s.FLOAT&&(tt=s.RGBA32F),W===s.HALF_FLOAT&&(tt=s.RGBA16F),W===s.UNSIGNED_BYTE&&(tt=Dt===de?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,w){let W;return R?w===null||w===zi||w===Ns?W=s.DEPTH24_STENCIL8:w===Ln?W=s.DEPTH32F_STENCIL8:w===yr&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zi||w===Ns?W=s.DEPTH_COMPONENT24:w===Ln?W=s.DEPTH_COMPONENT32F:w===yr&&(W=s.DEPTH_COMPONENT16),W}function P(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==We?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function A(R){const w=R.target;w.removeEventListener("dispose",A),L(w),w.isVideoTexture&&h.delete(w)}function E(R){const w=R.target;w.removeEventListener("dispose",E),_(w)}function L(R){const w=n.get(R);if(w.__webglInit===void 0)return;const W=R.source,Q=u.get(W);if(Q){const rt=Q[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(R),Object.keys(Q).length===0&&u.delete(W)}n.remove(R)}function b(R){const w=n.get(R);s.deleteTexture(w.__webglTexture);const W=R.source,Q=u.get(W);delete Q[w.__cacheKey],a.memory.textures--}function _(R){const w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let rt=0;rt<w.__webglFramebuffer[Q].length;rt++)s.deleteFramebuffer(w.__webglFramebuffer[Q][rt]);else s.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[Q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const W=R.textures;for(let Q=0,rt=W.length;Q<rt;Q++){const tt=n.get(W[Q]);tt.__webglTexture&&(s.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(W[Q])}n.remove(R)}let C=0;function U(){C=0}function F(){const R=C;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),C+=1,R}function G(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function X(R,w){const W=n.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){const Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(W,R,w);return}}e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+w)}function N(R,w){const W=n.get(R);if(R.version>0&&W.__version!==R.version){V(W,R,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+w)}function Y(R,w){const W=n.get(R);if(R.version>0&&W.__version!==R.version){V(W,R,w);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+w)}function B(R,w){const W=n.get(R);if(R.version>0&&W.__version!==R.version){$(W,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+w)}const st={[Us]:s.REPEAT,[Ui]:s.CLAMP_TO_EDGE,[Jo]:s.MIRRORED_REPEAT},dt={[cn]:s.NEAREST,[Zd]:s.NEAREST_MIPMAP_NEAREST,[Ar]:s.NEAREST_MIPMAP_LINEAR,[We]:s.LINEAR,[qa]:s.LINEAR_MIPMAP_NEAREST,[Pn]:s.LINEAR_MIPMAP_LINEAR},mt={[Jd]:s.NEVER,[rf]:s.ALWAYS,[Qd]:s.LESS,[Tu]:s.LEQUAL,[tf]:s.EQUAL,[sf]:s.GEQUAL,[ef]:s.GREATER,[nf]:s.NOTEQUAL};function H(R,w){if(w.type===Ln&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===We||w.magFilter===qa||w.magFilter===Ar||w.magFilter===Pn||w.minFilter===We||w.minFilter===qa||w.minFilter===Ar||w.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,st[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,st[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,st[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,dt[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,dt[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Ar&&w.minFilter!==Pn||w.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function gt(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",A));const Q=w.source;let rt=u.get(Q);rt===void 0&&(rt={},u.set(Q,rt));const tt=G(w);if(tt!==R.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),rt[tt].usedTimes++;const Dt=rt[R.__cacheKey];Dt!==void 0&&(rt[R.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(w)),R.__cacheKey=tt,R.__webglTexture=rt[tt].texture}return W}function V(R,w,W){let Q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=s.TEXTURE_3D);const rt=gt(R,w),tt=w.source;e.bindTexture(Q,R.__webglTexture,s.TEXTURE0+W);const Dt=n.get(tt);if(tt.version!==Dt.__version||rt===!0){e.activeTexture(s.TEXTURE0+W);const Mt=se.getPrimaries(se.workingColorSpace),Ct=w.colorSpace===ui?null:se.getPrimaries(w.colorSpace),Kt=w.colorSpace===ui||Mt===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ut=v(w.image,!1,i.maxTextureSize);ut=It(w,ut);const Pt=r.convert(w.format,w.colorSpace),Gt=r.convert(w.type);let Ht=M(w.internalFormat,Pt,Gt,w.colorSpace,w.isVideoTexture);H(Q,w);let Rt;const te=w.mipmaps,Vt=w.isVideoTexture!==!0,re=Dt.__version===void 0||rt===!0,O=tt.dataReady,bt=P(w,ut);if(w.isDepthTexture)Ht=x(w.format===Fs,w.type),re&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Ht,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,Ht,ut.width,ut.height,0,Pt,Gt,null));else if(w.isDataTexture)if(te.length>0){Vt&&re&&e.texStorage2D(s.TEXTURE_2D,bt,Ht,te[0].width,te[0].height);for(let j=0,nt=te.length;j<nt;j++)Rt=te[j],Vt?O&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Rt.width,Rt.height,Pt,Gt,Rt.data):e.texImage2D(s.TEXTURE_2D,j,Ht,Rt.width,Rt.height,0,Pt,Gt,Rt.data);w.generateMipmaps=!1}else Vt?(re&&e.texStorage2D(s.TEXTURE_2D,bt,Ht,ut.width,ut.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut.width,ut.height,Pt,Gt,ut.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,ut.width,ut.height,0,Pt,Gt,ut.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Vt&&re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,Ht,te[0].width,te[0].height,ut.depth);for(let j=0,nt=te.length;j<nt;j++)if(Rt=te[j],w.format!==Fe)if(Pt!==null)if(Vt){if(O)if(w.layerUpdates.size>0){const Tt=xh(Rt.width,Rt.height,w.format,w.type);for(const it of w.layerUpdates){const Ft=Rt.data.subarray(it*Tt/Rt.data.BYTES_PER_ELEMENT,(it+1)*Tt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,it,Rt.width,Rt.height,1,Pt,Ft)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Rt.width,Rt.height,ut.depth,Pt,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Ht,Rt.width,Rt.height,ut.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Rt.width,Rt.height,ut.depth,Pt,Gt,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,Ht,Rt.width,Rt.height,ut.depth,0,Pt,Gt,Rt.data)}else{Vt&&re&&e.texStorage2D(s.TEXTURE_2D,bt,Ht,te[0].width,te[0].height);for(let j=0,nt=te.length;j<nt;j++)Rt=te[j],w.format!==Fe?Pt!==null?Vt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,Rt.width,Rt.height,Pt,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,j,Ht,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?O&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Rt.width,Rt.height,Pt,Gt,Rt.data):e.texImage2D(s.TEXTURE_2D,j,Ht,Rt.width,Rt.height,0,Pt,Gt,Rt.data)}else if(w.isDataArrayTexture)if(Vt){if(re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,Ht,ut.width,ut.height,ut.depth),O)if(w.layerUpdates.size>0){const j=xh(ut.width,ut.height,w.format,w.type);for(const nt of w.layerUpdates){const Tt=ut.data.subarray(nt*j/ut.data.BYTES_PER_ELEMENT,(nt+1)*j/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,ut.width,ut.height,1,Pt,Gt,Tt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Gt,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,ut.width,ut.height,ut.depth,0,Pt,Gt,ut.data);else if(w.isData3DTexture)Vt?(re&&e.texStorage3D(s.TEXTURE_3D,bt,Ht,ut.width,ut.height,ut.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Gt,ut.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,ut.width,ut.height,ut.depth,0,Pt,Gt,ut.data);else if(w.isFramebufferTexture){if(re)if(Vt)e.texStorage2D(s.TEXTURE_2D,bt,Ht,ut.width,ut.height);else{let j=ut.width,nt=ut.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,Ht,j,nt,0,Pt,Gt,null),j>>=1,nt>>=1}}else if(te.length>0){if(Vt&&re){const j=Et(te[0]);e.texStorage2D(s.TEXTURE_2D,bt,Ht,j.width,j.height)}for(let j=0,nt=te.length;j<nt;j++)Rt=te[j],Vt?O&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Pt,Gt,Rt):e.texImage2D(s.TEXTURE_2D,j,Ht,Pt,Gt,Rt);w.generateMipmaps=!1}else if(Vt){if(re){const j=Et(ut);e.texStorage2D(s.TEXTURE_2D,bt,Ht,j.width,j.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,Gt,ut)}else e.texImage2D(s.TEXTURE_2D,0,Ht,Pt,Gt,ut);g(w)&&p(Q),Dt.__version=tt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function $(R,w,W){if(w.image.length!==6)return;const Q=gt(R,w),rt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);const tt=n.get(rt);if(rt.version!==tt.__version||Q===!0){e.activeTexture(s.TEXTURE0+W);const Dt=se.getPrimaries(se.workingColorSpace),Mt=w.colorSpace===ui?null:se.getPrimaries(w.colorSpace),Ct=w.colorSpace===ui||Dt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Kt=w.isCompressedTexture||w.image[0].isCompressedTexture,ut=w.image[0]&&w.image[0].isDataTexture,Pt=[];for(let nt=0;nt<6;nt++)!Kt&&!ut?Pt[nt]=v(w.image[nt],!0,i.maxCubemapSize):Pt[nt]=ut?w.image[nt].image:w.image[nt],Pt[nt]=It(w,Pt[nt]);const Gt=Pt[0],Ht=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type),te=M(w.internalFormat,Ht,Rt,w.colorSpace),Vt=w.isVideoTexture!==!0,re=tt.__version===void 0||Q===!0,O=rt.dataReady;let bt=P(w,Gt);H(s.TEXTURE_CUBE_MAP,w);let j;if(Kt){Vt&&re&&e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,te,Gt.width,Gt.height);for(let nt=0;nt<6;nt++){j=Pt[nt].mipmaps;for(let Tt=0;Tt<j.length;Tt++){const it=j[Tt];w.format!==Fe?Ht!==null?Vt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,it.width,it.height,Ht,it.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,te,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,it.width,it.height,Ht,Rt,it.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,te,it.width,it.height,0,Ht,Rt,it.data)}}}else{if(j=w.mipmaps,Vt&&re){j.length>0&&bt++;const nt=Et(Pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,te,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ut){Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Pt[nt].width,Pt[nt].height,Ht,Rt,Pt[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Pt[nt].width,Pt[nt].height,0,Ht,Rt,Pt[nt].data);for(let Tt=0;Tt<j.length;Tt++){const Ft=j[Tt].image[nt].image;Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,Ft.width,Ft.height,Ht,Rt,Ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,te,Ft.width,Ft.height,0,Ht,Rt,Ft.data)}}else{Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ht,Rt,Pt[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Ht,Rt,Pt[nt]);for(let Tt=0;Tt<j.length;Tt++){const it=j[Tt];Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,Ht,Rt,it.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,te,Ht,Rt,it.image[nt])}}}g(w)&&p(s.TEXTURE_CUBE_MAP),tt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ct(R,w,W,Q,rt,tt){const Dt=r.convert(W.format,W.colorSpace),Mt=r.convert(W.type),Ct=M(W.internalFormat,Dt,Mt,W.colorSpace),Kt=n.get(w),ut=n.get(W);if(ut.__renderTarget=w,!Kt.__hasExternalTextures){const Pt=Math.max(1,w.width>>tt),Gt=Math.max(1,w.height>>tt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,Ct,Pt,Gt,w.depth,0,Dt,Mt,null):e.texImage2D(rt,tt,Ct,Pt,Gt,0,Dt,Mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,rt,ut.__webglTexture,0,et(w)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,rt,ut.__webglTexture,tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function K(R,w,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){const Q=w.depthTexture,rt=Q&&Q.isDepthTexture?Q.type:null,tt=x(w.stencilBuffer,rt),Dt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=et(w);yt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt,tt,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt,tt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,tt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,R)}else{const Q=w.textures;for(let rt=0;rt<Q.length;rt++){const tt=Q[rt],Dt=r.convert(tt.format,tt.colorSpace),Mt=r.convert(tt.type),Ct=M(tt.internalFormat,Dt,Mt,tt.colorSpace),Kt=et(w);W&&yt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,Ct,w.width,w.height):yt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt,Ct,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);const rt=Q.__webglTexture,tt=et(w);if(w.depthTexture.format===As)yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(w.depthTexture.format===Fs)yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function xt(R){const w=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const Q=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",rt)};Q.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=Q}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ht(w.__webglFramebuffer,R)}else if(W){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=s.createRenderbuffer(),K(w.__webglDepthbuffer[Q],R,!1);else{const rt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),K(w.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(R,w,W){const Q=n.get(R);w!==void 0&&ct(Q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&xt(R)}function St(R){const w=R.texture,W=n.get(R),Q=n.get(w);R.addEventListener("dispose",E);const rt=R.textures,tt=R.isWebGLCubeRenderTarget===!0,Dt=rt.length>1;if(Dt||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=w.version,a.memory.textures++),tt){W.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[Mt]=[];for(let Ct=0;Ct<w.mipmaps.length;Ct++)W.__webglFramebuffer[Mt][Ct]=s.createFramebuffer()}else W.__webglFramebuffer[Mt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)W.__webglFramebuffer[Mt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let Mt=0,Ct=rt.length;Mt<Ct;Mt++){const Kt=n.get(rt[Mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&yt(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Mt=0;Mt<rt.length;Mt++){const Ct=rt[Mt];W.__webglColorRenderbuffer[Mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Mt]);const Kt=r.convert(Ct.format,Ct.colorSpace),ut=r.convert(Ct.type),Pt=M(Ct.internalFormat,Kt,ut,Ct.colorSpace,R.isXRRenderTarget===!0),Gt=et(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,Pt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,W.__webglColorRenderbuffer[Mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),K(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(tt){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),H(s.TEXTURE_CUBE_MAP,w);for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)ct(W.__webglFramebuffer[Mt][Ct],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ct);else ct(W.__webglFramebuffer[Mt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);g(w)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let Mt=0,Ct=rt.length;Mt<Ct;Mt++){const Kt=rt[Mt],ut=n.get(Kt);e.bindTexture(s.TEXTURE_2D,ut.__webglTexture),H(s.TEXTURE_2D,Kt),ct(W.__webglFramebuffer,R,Kt,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,0),g(Kt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let Mt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Mt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Q.__webglTexture),H(Mt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)ct(W.__webglFramebuffer[Ct],R,w,s.COLOR_ATTACHMENT0,Mt,Ct);else ct(W.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,Mt,0);g(w)&&p(Mt),e.unbindTexture()}R.depthBuffer&&xt(R)}function J(R){const w=R.textures;for(let W=0,Q=w.length;W<Q;W++){const rt=w[W];if(g(rt)){const tt=y(R),Dt=n.get(rt).__webglTexture;e.bindTexture(tt,Dt),p(tt),e.unbindTexture()}}}const at=[],I=[];function pt(R){if(R.samples>0){if(yt(R)===!1){const w=R.textures,W=R.width,Q=R.height;let rt=s.COLOR_BUFFER_BIT;const tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(R),Mt=w.length>1;if(Mt)for(let Ct=0;Ct<w.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<w.length;Ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),Mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const Kt=n.get(w[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Kt,0)}s.blitFramebuffer(0,0,W,Q,0,0,W,Q,rt,s.NEAREST),l===!0&&(at.length=0,I.length=0,at.push(s.COLOR_ATTACHMENT0+Ct),R.depthBuffer&&R.resolveDepthBuffer===!1&&(at.push(tt),I.push(tt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Mt)for(let Ct=0;Ct<w.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const Kt=n.get(w[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,Kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function et(R){return Math.min(i.maxSamples,R.samples)}function yt(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(R){const w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function It(R,w){const W=R.colorSpace,Q=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Vs&&W!==ui&&(se.getTransfer(W)===de?(Q!==Fe||rt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Et(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=N,this.setTexture3D=Y,this.setTextureCube=B,this.rebindTextures=_t,this.setupRenderTarget=St,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=yt}function av(s,t){function e(n,i=ui){let r;const a=se.getTransfer(i);if(n===Jn)return s.UNSIGNED_BYTE;if(n===ql)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return s.BYTE;if(n===mu)return s.SHORT;if(n===yr)return s.UNSIGNED_SHORT;if(n===$l)return s.INT;if(n===zi)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===gn)return s.HALF_FLOAT;if(n===vu)return s.ALPHA;if(n===xu)return s.RGB;if(n===Fe)return s.RGBA;if(n===_u)return s.LUMINANCE;if(n===yu)return s.LUMINANCE_ALPHA;if(n===As)return s.DEPTH_COMPONENT;if(n===Fs)return s.DEPTH_STENCIL;if(n===Zl)return s.RED;if(n===Kl)return s.RED_INTEGER;if(n===Mu)return s.RG;if(n===jl)return s.RG_INTEGER;if(n===Jl)return s.RGBA_INTEGER;if(n===xa||n===_a||n===ya||n===Ma)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===il||n===sl)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===xl||n===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===yl||n===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Su||n===Sl||n===wl||n===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class ov extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Se extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lv={type:"move"};class wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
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

}`;class uv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new $e,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:cv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dv extends Ws{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const v=new uv,g=e.getContextAttributes();let p=null,y=null;const M=[],x=[],P=new ot;let A=null;const E=new He;E.viewport=new we;const L=new He;L.viewport=new we;const b=[E,L],_=new ov;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=M[V];return $===void 0&&($=new wo,M[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=M[V];return $===void 0&&($=new wo,M[V]=$),$.getGripSpace()},this.getHand=function(V){let $=M[V];return $===void 0&&($=new wo,M[V]=$),$.getHandSpace()};function F(V){const $=x.indexOf(V.inputSource);if($===-1)return;const ct=M[$];ct!==void 0&&(ct.update(V.inputSource,V.frame,c||a),ct.dispatchEvent({type:V.type,data:V.inputSource}))}function G(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",X);for(let V=0;V<M.length;V++){const $=x[V];$!==null&&(x[V]=null,M[V].disconnect($))}C=null,U=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,y=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",G),i.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){const $={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,$),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hn(f.framebufferWidth,f.framebufferHeight,{format:Fe,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let $=null,ct=null,K=null;g.depth&&(K=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=g.stencil?Fs:As,ct=g.stencil?Ns:zi);const ht={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(ht),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new hn(u.textureWidth,u.textureHeight,{format:Fe,type:Jn,depthTexture:new zu(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),gt.setContext(i),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(V){for(let $=0;$<V.removed.length;$++){const ct=V.removed[$],K=x.indexOf(ct);K>=0&&(x[K]=null,M[K].disconnect(ct))}for(let $=0;$<V.added.length;$++){const ct=V.added[$];let K=x.indexOf(ct);if(K===-1){for(let xt=0;xt<M.length;xt++)if(xt>=x.length){x.push(ct),K=xt;break}else if(x[xt]===null){x[xt]=ct,K=xt;break}if(K===-1)break}const ht=M[K];ht&&ht.connect(ct)}}const N=new D,Y=new D;function B(V,$,ct){N.setFromMatrixPosition($.matrixWorld),Y.setFromMatrixPosition(ct.matrixWorld);const K=N.distanceTo(Y),ht=$.projectionMatrix.elements,xt=ct.projectionMatrix.elements,_t=ht[14]/(ht[10]-1),St=ht[14]/(ht[10]+1),J=(ht[9]+1)/ht[5],at=(ht[9]-1)/ht[5],I=(ht[8]-1)/ht[0],pt=(xt[8]+1)/xt[0],et=_t*I,yt=_t*pt,lt=K/(-I+pt),It=lt*-I;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(It),V.translateZ(lt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ht[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Et=_t+lt,R=St+lt,w=et-It,W=yt+(K-It),Q=J*St/R*Et,rt=at*St/R*Et;V.projectionMatrix.makePerspective(w,W,Q,rt,Et,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function st(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let $=V.near,ct=V.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(ct=v.depthFar)),_.near=L.near=E.near=$,_.far=L.far=E.far=ct,(C!==_.near||U!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,U=_.far),E.layers.mask=V.layers.mask|2,L.layers.mask=V.layers.mask|4,_.layers.mask=E.layers.mask|L.layers.mask;const K=V.parent,ht=_.cameras;st(_,K);for(let xt=0;xt<ht.length;xt++)st(ht[xt],K);ht.length===2?B(_,E,L):_.projectionMatrix.copy(E.projectionMatrix),dt(V,_,K)};function dt(V,$,ct){ct===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(ct.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ra*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let mt=null;function H(V,$){if(h=$.getViewerPose(c||a),m=$,h!==null){const ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let K=!1;ct.length!==_.cameras.length&&(_.cameras.length=0,K=!0);for(let xt=0;xt<ct.length;xt++){const _t=ct[xt];let St=null;if(f!==null)St=f.getViewport(_t);else{const at=d.getViewSubImage(u,_t);St=at.viewport,xt===0&&(t.setRenderTargetTextures(y,at.colorTexture,u.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(y))}let J=b[xt];J===void 0&&(J=new He,J.layers.enable(xt),J.viewport=new we,b[xt]=J),J.matrix.fromArray(_t.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(_t.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(St.x,St.y,St.width,St.height),xt===0&&(_.matrix.copy(J.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),K===!0&&_.cameras.push(J)}const ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")){const xt=d.getDepthInformation(ct[0]);xt&&xt.isValid&&xt.texture&&v.init(t,xt,i.renderState)}}for(let ct=0;ct<M.length;ct++){const K=x[ct],ht=M[ct];K!==null&&ht!==void 0&&ht.update(K,$,c||a)}mt&&mt(V,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}const gt=new Bu;gt.setAnimationLoop(H),this.setAnimationLoop=function(V){mt=V},this.dispose=function(){}}}const Ti=new Qe,fv=new Qt;function pv(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Iu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,x=y.envMapRotation;M&&(g.envMap.value=M,Ti.copy(x),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),g.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(Ti)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mv(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const x=M.program;n.uniformBlockBinding(y,x)}function c(y,M){let x=i[y.id];x===void 0&&(m(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",g));const P=M.program;n.updateUBOMapping(y,P);const A=t.render.frame;r[y.id]!==A&&(u(y),r[y.id]=A)}function h(y){const M=d();y.__bindingPointIndex=M;const x=s.createBuffer(),P=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,P,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,x),x}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const M=i[y.id],x=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let A=0,E=x.length;A<E;A++){const L=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,_=L.length;b<_;b++){const C=L[b];if(f(C,A,b,P)===!0){const U=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let G=0;for(let X=0;X<F.length;X++){const N=F[X],Y=v(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,U+G,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,M,x,P){const A=y.value,E=M+"_"+x;if(P[E]===void 0)return typeof A=="number"||typeof A=="boolean"?P[E]=A:P[E]=A.clone(),!0;{const L=P[E];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return P[E]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(y){const M=y.uniforms;let x=0;const P=16;for(let E=0,L=M.length;E<L;E++){const b=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,C=b.length;_<C;_++){const U=b[_],F=Array.isArray(U.value)?U.value:[U.value];for(let G=0,X=F.length;G<X;G++){const N=F[G],Y=v(N),B=x%P,st=B%Y.boundary,dt=B+st;x+=st,dt!==0&&P-dt<Y.storage&&(x+=P-dt),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=Y.storage}}}const A=x%P;return A>0&&(x+=P-A),y.__size=x,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class gv{constructor(t={}){const{canvas:e=of(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=pi,this.toneMappingExposure=1;const x=this;let P=!1,A=0,E=0,L=null,b=-1,_=null;const C=new we,U=new we;let F=null;const G=new Nt(0);let X=0,N=e.width,Y=e.height,B=1,st=null,dt=null;const mt=new we(0,0,N,Y),H=new we(0,0,N,Y);let gt=!1;const V=new tc;let $=!1,ct=!1;const K=new Qt,ht=new Qt,xt=new D,_t=new we,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function at(){return L===null?B:1}let I=n;function pt(T,z){return e.getContext(T,z)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vl}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",it,!1),I===null){const z="webgl2";if(I=pt(z,T),I===null)throw pt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let et,yt,lt,It,Et,R,w,W,Q,rt,tt,Dt,Mt,Ct,Kt,ut,Pt,Gt,Ht,Rt,te,Vt,re,O;function bt(){et=new M0(I),et.init(),Vt=new av(I,et),yt=new m0(I,et,t,Vt),lt=new iv(I,et),yt.reverseDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),It=new b0(I),Et=new Hg,R=new rv(I,et,lt,Et,yt,Vt,It),w=new v0(x),W=new y0(x),Q=new Lf(I),re=new f0(I,Q),rt=new S0(I,Q,It,re),tt=new E0(I,rt,Q,It),Ht=new T0(I,yt,R),ut=new g0(Et),Dt=new Gg(x,w,W,et,yt,re,ut),Mt=new pv(x,Et),Ct=new Wg,Kt=new Kg(et),Gt=new d0(x,w,W,lt,tt,f,l),Pt=new ev(x,tt,yt),O=new mv(I,It,yt,lt),Rt=new p0(I,et,It),te=new w0(I,et,It),It.programs=Dt.programs,x.capabilities=yt,x.extensions=et,x.properties=Et,x.renderLists=Ct,x.shadowMap=Pt,x.state=lt,x.info=It}bt();const j=new dv(x,I);this.xr=j,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(N,Y,!1))},this.getSize=function(T){return T.set(N,Y)},this.setSize=function(T,z,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=T,Y=z,e.width=Math.floor(T*B),e.height=Math.floor(z*B),q===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(N*B,Y*B).floor()},this.setDrawingBufferSize=function(T,z,q){N=T,Y=z,B=q,e.width=Math.floor(T*q),e.height=Math.floor(z*q),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(mt)},this.setViewport=function(T,z,q,Z){T.isVector4?mt.set(T.x,T.y,T.z,T.w):mt.set(T,z,q,Z),lt.viewport(C.copy(mt).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(H)},this.setScissor=function(T,z,q,Z){T.isVector4?H.set(T.x,T.y,T.z,T.w):H.set(T,z,q,Z),lt.scissor(U.copy(H).multiplyScalar(B).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(T){lt.setScissorTest(gt=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(T=!0,z=!0,q=!0){let Z=0;if(T){let k=!1;if(L!==null){const ft=L.texture.format;k=ft===Jl||ft===jl||ft===Kl}if(k){const ft=L.texture.type,At=ft===Jn||ft===zi||ft===yr||ft===Ns||ft===ql||ft===Yl,Ot=Gt.getClearColor(),Bt=Gt.getClearAlpha(),$t=Ot.r,Yt=Ot.g,zt=Ot.b;At?(m[0]=$t,m[1]=Yt,m[2]=zt,m[3]=Bt,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=$t,v[1]=Yt,v[2]=zt,v[3]=Bt,I.clearBufferiv(I.COLOR,0,v))}else Z|=I.COLOR_BUFFER_BIT}z&&(Z|=I.DEPTH_BUFFER_BIT),q&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Ct.dispose(),Kt.dispose(),Et.dispose(),w.dispose(),W.dispose(),tt.dispose(),re.dispose(),O.dispose(),Dt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Qn),j.removeEventListener("sessionend",qs),en.stop()};function nt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=It.autoReset,z=Pt.enabled,q=Pt.autoUpdate,Z=Pt.needsUpdate,k=Pt.type;bt(),It.autoReset=T,Pt.enabled=z,Pt.autoUpdate=q,Pt.needsUpdate=Z,Pt.type=k}function it(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ft(T){const z=T.target;z.removeEventListener("dispose",Ft),le(z)}function le(T){Pe(T),Et.remove(T)}function Pe(T){const z=Et.get(T).programs;z!==void 0&&(z.forEach(function(q){Dt.releaseProgram(q)}),T.isShaderMaterial&&Dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,q,Z,k,ft){z===null&&(z=St);const At=k.isMesh&&k.matrixWorld.determinant()<0,Ot=yd(T,z,q,Z,k);lt.setMaterial(Z,At);let Bt=q.index,$t=1;if(Z.wireframe===!0){if(Bt=rt.getWireframeAttribute(q),Bt===void 0)return;$t=2}const Yt=q.drawRange,zt=q.attributes.position;let ae=Yt.start*$t,me=(Yt.start+Yt.count)*$t;ft!==null&&(ae=Math.max(ae,ft.start*$t),me=Math.min(me,(ft.start+ft.count)*$t)),Bt!==null?(ae=Math.max(ae,0),me=Math.min(me,Bt.count)):zt!=null&&(ae=Math.max(ae,0),me=Math.min(me,zt.count));const ge=me-ae;if(ge<0||ge===1/0)return;re.setup(k,Z,Ot,q,Bt);let je,ce=Rt;if(Bt!==null&&(je=Q.get(Bt),ce=te,ce.setIndex(je)),k.isMesh)Z.wireframe===!0?(lt.setLineWidth(Z.wireframeLinewidth*at()),ce.setMode(I.LINES)):ce.setMode(I.TRIANGLES);else if(k.isLine){let kt=Z.linewidth;kt===void 0&&(kt=1),lt.setLineWidth(kt*at()),k.isLineSegments?ce.setMode(I.LINES):k.isLineLoop?ce.setMode(I.LINE_LOOP):ce.setMode(I.LINE_STRIP)}else k.isPoints?ce.setMode(I.POINTS):k.isSprite&&ce.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ce.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ce.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const kt=k._multiDrawStarts,Fn=k._multiDrawCounts,he=k._multiDrawCount,xn=Bt?Q.get(Bt).bytesPerElement:1,ji=Et.get(Z).currentProgram.getUniforms();for(let nn=0;nn<he;nn++)ji.setValue(I,"_gl_DrawID",nn),ce.render(kt[nn]/xn,Fn[nn])}else if(k.isInstancedMesh)ce.renderInstances(ae,ge,k.count);else if(q.isInstancedBufferGeometry){const kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Fn=Math.min(q.instanceCount,kt);ce.renderInstances(ae,ge,Fn)}else ce.render(ae,ge)};function oe(T,z,q){T.transparent===!0&&T.side===Ee&&T.forceSinglePass===!1?(T.side=Xe,T.needsUpdate=!0,_i(T,z,q),T.side=mi,T.needsUpdate=!0,_i(T,z,q),T.side=Ee):_i(T,z,q)}this.compile=function(T,z,q=null){q===null&&(q=T),p=Kt.get(q),p.init(z),M.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==q&&T.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Z=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ft=k.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){const Ot=ft[At];oe(Ot,q,k),Z.add(Ot)}else oe(ft,q,k),Z.add(ft)}),M.pop(),p=null,Z},this.compileAsync=function(T,z,q=null){const Z=this.compile(T,z,q);return new Promise(k=>{function ft(){if(Z.forEach(function(At){Et.get(At).currentProgram.isReady()&&Z.delete(At)}),Z.size===0){k(T);return}setTimeout(ft,10)}et.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let tn=null;function Ue(T){tn&&tn(T)}function Qn(){en.stop()}function qs(){en.start()}const en=new Bu;en.setAnimationLoop(Ue),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(T){tn=T,j.setAnimationLoop(T),T===null?en.stop():en.start()},j.addEventListener("sessionstart",Qn),j.addEventListener("sessionend",qs),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,z,L),p=Kt.get(T,M.length),p.init(z),M.push(p),ht.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),V.setFromProjectionMatrix(ht),ct=this.localClippingEnabled,$=ut.init(this.clippingPlanes,ct),g=Ct.get(T,y.length),g.init(),y.push(g),j.enabled===!0&&j.isPresenting===!0){const ft=x.xr.getDepthSensingMesh();ft!==null&&Yi(ft,z,-1/0,x.sortObjects)}Yi(T,z,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(st,dt),J=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,J&&Gt.addToRenderList(g,T),this.info.render.frame++,$===!0&&ut.beginShadows();const q=p.state.shadowsArray;Pt.render(q,T,z),$===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,k=g.transmissive;if(p.setupLights(),z.isArrayCamera){const ft=z.cameras;if(k.length>0)for(let At=0,Ot=ft.length;At<Ot;At++){const Bt=ft[At];Zi(Z,k,T,Bt)}J&&Gt.render(T);for(let At=0,Ot=ft.length;At<Ot;At++){const Bt=ft[At];xi(g,T,Bt,Bt.viewport)}}else k.length>0&&Zi(Z,k,T,z),J&&Gt.render(T),xi(g,T,z);L!==null&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(x,T,z),re.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],$===!0&&ut.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Yi(T,z,q,Z){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||V.intersectsSprite(T)){Z&&_t.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ht);const At=tt.update(T),Ot=T.material;Ot.visible&&g.push(T,At,Ot,q,_t.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||V.intersectsObject(T))){const At=tt.update(T),Ot=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_t.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),_t.copy(At.boundingSphere.center)),_t.applyMatrix4(T.matrixWorld).applyMatrix4(ht)),Array.isArray(Ot)){const Bt=At.groups;for(let $t=0,Yt=Bt.length;$t<Yt;$t++){const zt=Bt[$t],ae=Ot[zt.materialIndex];ae&&ae.visible&&g.push(T,At,ae,q,_t.z,zt)}}else Ot.visible&&g.push(T,At,Ot,q,_t.z,null)}}const ft=T.children;for(let At=0,Ot=ft.length;At<Ot;At++)Yi(ft[At],z,q,Z)}function xi(T,z,q,Z){const k=T.opaque,ft=T.transmissive,At=T.transparent;p.setupLightsView(q),$===!0&&ut.setGlobalState(x.clippingPlanes,q),Z&&lt.viewport(C.copy(Z)),k.length>0&&Ki(k,z,q),ft.length>0&&Ki(ft,z,q),At.length>0&&Ki(At,z,q),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Zi(T,z,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new hn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?gn:Jn,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const ft=p.state.transmissionRenderTarget[Z.id],At=Z.viewport||C;ft.setSize(At.z,At.w);const Ot=x.getRenderTarget();x.setRenderTarget(ft),x.getClearColor(G),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),J&&Gt.render(q);const Bt=x.toneMapping;x.toneMapping=pi;const $t=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),$===!0&&ut.setGlobalState(x.clippingPlanes,Z),Ki(T,q,Z),R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft),et.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let zt=0,ae=z.length;zt<ae;zt++){const me=z[zt],ge=me.object,je=me.geometry,ce=me.material,kt=me.group;if(ce.side===Ee&&ge.layers.test(Z.layers)){const Fn=ce.side;ce.side=Xe,ce.needsUpdate=!0,Ys(ge,q,Z,je,ce,kt),ce.side=Fn,ce.needsUpdate=!0,Yt=!0}}Yt===!0&&(R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft))}x.setRenderTarget(Ot),x.setClearColor(G,X),$t!==void 0&&(Z.viewport=$t),x.toneMapping=Bt}function Ki(T,z,q){const Z=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ft=T.length;k<ft;k++){const At=T[k],Ot=At.object,Bt=At.geometry,$t=Z===null?At.material:Z,Yt=At.group;Ot.layers.test(q.layers)&&Ys(Ot,z,q,Bt,$t,Yt)}}function Ys(T,z,q,Z,k,ft){T.onBeforeRender(x,z,q,Z,k,ft),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(x,z,q,Z,T,ft),k.transparent===!0&&k.side===Ee&&k.forceSinglePass===!1?(k.side=Xe,k.needsUpdate=!0,x.renderBufferDirect(q,z,Z,k,T,ft),k.side=mi,k.needsUpdate=!0,x.renderBufferDirect(q,z,Z,k,T,ft),k.side=Ee):x.renderBufferDirect(q,z,Z,k,T,ft),T.onAfterRender(x,z,q,Z,k,ft)}function _i(T,z,q){z.isScene!==!0&&(z=St);const Z=Et.get(T),k=p.state.lights,ft=p.state.shadowsArray,At=k.state.version,Ot=Dt.getParameters(T,k.state,ft,z,q),Bt=Dt.getProgramCacheKey(Ot);let $t=Z.programs;Z.environment=T.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(T.isMeshStandardMaterial?W:w).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,$t===void 0&&(T.addEventListener("dispose",Ft),$t=new Map,Z.programs=$t);let Yt=$t.get(Bt);if(Yt!==void 0){if(Z.currentProgram===Yt&&Z.lightsStateVersion===At)return Sc(T,Ot),Yt}else Ot.uniforms=Dt.getUniforms(T),T.onBeforeCompile(Ot,x),Yt=Dt.acquireProgram(Ot,Bt),$t.set(Bt,Yt),Z.uniforms=Ot.uniforms;const zt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=ut.uniform),Sc(T,Ot),Z.needsLights=Sd(T),Z.lightsStateVersion=At,Z.needsLights&&(zt.ambientLightColor.value=k.state.ambient,zt.lightProbe.value=k.state.probe,zt.directionalLights.value=k.state.directional,zt.directionalLightShadows.value=k.state.directionalShadow,zt.spotLights.value=k.state.spot,zt.spotLightShadows.value=k.state.spotShadow,zt.rectAreaLights.value=k.state.rectArea,zt.ltc_1.value=k.state.rectAreaLTC1,zt.ltc_2.value=k.state.rectAreaLTC2,zt.pointLights.value=k.state.point,zt.pointLightShadows.value=k.state.pointShadow,zt.hemisphereLights.value=k.state.hemi,zt.directionalShadowMap.value=k.state.directionalShadowMap,zt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,zt.spotShadowMap.value=k.state.spotShadowMap,zt.spotLightMatrix.value=k.state.spotLightMatrix,zt.spotLightMap.value=k.state.spotLightMap,zt.pointShadowMap.value=k.state.pointShadowMap,zt.pointShadowMatrix.value=k.state.pointShadowMatrix),Z.currentProgram=Yt,Z.uniformsList=null,Yt}function Mc(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=wa.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Sc(T,z){const q=Et.get(T);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function yd(T,z,q,Z,k){z.isScene!==!0&&(z=St),R.resetTextureUnits();const ft=z.fog,At=Z.isMeshStandardMaterial?z.environment:null,Ot=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Vs,Bt=(Z.isMeshStandardMaterial?W:w).get(Z.envMap||At),$t=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Yt=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),zt=!!q.morphAttributes.position,ae=!!q.morphAttributes.normal,me=!!q.morphAttributes.color;let ge=pi;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ge=x.toneMapping);const je=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ce=je!==void 0?je.length:0,kt=Et.get(Z),Fn=p.state.lights;if($===!0&&(ct===!0||T!==_)){const dn=T===_&&Z.id===b;ut.setState(Z,T,dn)}let he=!1;Z.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Fn.state.version||kt.outputColorSpace!==Ot||k.isBatchedMesh&&kt.batching===!1||!k.isBatchedMesh&&kt.batching===!0||k.isBatchedMesh&&kt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&kt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&kt.instancing===!1||!k.isInstancedMesh&&kt.instancing===!0||k.isSkinnedMesh&&kt.skinning===!1||!k.isSkinnedMesh&&kt.skinning===!0||k.isInstancedMesh&&kt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&kt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&kt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&kt.instancingMorph===!1&&k.morphTexture!==null||kt.envMap!==Bt||Z.fog===!0&&kt.fog!==ft||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ut.numPlanes||kt.numIntersection!==ut.numIntersection)||kt.vertexAlphas!==$t||kt.vertexTangents!==Yt||kt.morphTargets!==zt||kt.morphNormals!==ae||kt.morphColors!==me||kt.toneMapping!==ge||kt.morphTargetsCount!==ce)&&(he=!0):(he=!0,kt.__version=Z.version);let xn=kt.currentProgram;he===!0&&(xn=_i(Z,z,k));let ji=!1,nn=!1,Zs=!1;const ve=xn.getUniforms(),Tn=kt.uniforms;if(lt.useProgram(xn.program)&&(ji=!0,nn=!0,Zs=!0),Z.id!==b&&(b=Z.id,nn=!0),ji||_!==T){lt.buffers.depth.getReversed()?(K.copy(T.projectionMatrix),cf(K),hf(K),ve.setValue(I,"projectionMatrix",K)):ve.setValue(I,"projectionMatrix",T.projectionMatrix),ve.setValue(I,"viewMatrix",T.matrixWorldInverse);const ti=ve.map.cameraPosition;ti!==void 0&&ti.setValue(I,xt.setFromMatrixPosition(T.matrixWorld)),yt.logarithmicDepthBuffer&&ve.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ve.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,nn=!0,Zs=!0)}if(k.isSkinnedMesh){ve.setOptional(I,k,"bindMatrix"),ve.setOptional(I,k,"bindMatrixInverse");const dn=k.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),ve.setValue(I,"boneTexture",dn.boneTexture,R))}k.isBatchedMesh&&(ve.setOptional(I,k,"batchingTexture"),ve.setValue(I,"batchingTexture",k._matricesTexture,R),ve.setOptional(I,k,"batchingIdTexture"),ve.setValue(I,"batchingIdTexture",k._indirectTexture,R),ve.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&ve.setValue(I,"batchingColorTexture",k._colorsTexture,R));const Ks=q.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&Ht.update(k,q,xn),(nn||kt.receiveShadow!==k.receiveShadow)&&(kt.receiveShadow=k.receiveShadow,ve.setValue(I,"receiveShadow",k.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Tn.envMap.value=Bt,Tn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(Tn.envMapIntensity.value=z.environmentIntensity),nn&&(ve.setValue(I,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&Md(Tn,Zs),ft&&Z.fog===!0&&Mt.refreshFogUniforms(Tn,ft),Mt.refreshMaterialUniforms(Tn,Z,B,Y,p.state.transmissionRenderTarget[T.id]),wa.upload(I,Mc(kt),Tn,R)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(wa.upload(I,Mc(kt),Tn,R),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ve.setValue(I,"center",k.center),ve.setValue(I,"modelViewMatrix",k.modelViewMatrix),ve.setValue(I,"normalMatrix",k.normalMatrix),ve.setValue(I,"modelMatrix",k.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const dn=Z.uniformsGroups;for(let ti=0,ei=dn.length;ti<ei;ti++){const wc=dn[ti];O.update(wc,xn),O.bind(wc,xn)}}return xn}function Md(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Sd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,z,q){Et.get(T.texture).__webglTexture=z,Et.get(T.depthTexture).__webglTexture=q;const Z=Et.get(T);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=q===void 0,Z.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){const q=Et.get(T);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,q=0){L=T,A=z,E=q;let Z=!0,k=null,ft=!1,At=!1;if(T){const Bt=Et.get(T);if(Bt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Bt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Bt.__hasExternalTextures)R.rebindTextures(T,Et.get(T.texture).__webglTexture,Et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const zt=T.depthTexture;if(Bt.__boundDepthTexture!==zt){if(zt!==null&&Et.has(zt)&&(T.width!==zt.image.width||T.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const $t=T.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(At=!0);const Yt=Et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[z])?k=Yt[z][q]:k=Yt[z],ft=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?k=Et.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?k=Yt[q]:k=Yt,C.copy(T.viewport),U.copy(T.scissor),F=T.scissorTest}else C.copy(mt).multiplyScalar(B).floor(),U.copy(H).multiplyScalar(B).floor(),F=gt;if(lt.bindFramebuffer(I.FRAMEBUFFER,k)&&Z&&lt.drawBuffers(T,k),lt.viewport(C),lt.scissor(U),lt.setScissorTest(F),ft){const Bt=Et.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Bt.__webglTexture,q)}else if(At){const Bt=Et.get(T.texture),$t=z||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Bt.__webglTexture,q||0,$t)}b=-1},this.readRenderTargetPixels=function(T,z,q,Z,k,ft,At){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Ot=Ot[At]),Ot){lt.bindFramebuffer(I.FRAMEBUFFER,Ot);try{const Bt=T.texture,$t=Bt.format,Yt=Bt.type;if(!yt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Z&&q>=0&&q<=T.height-k&&I.readPixels(z,q,Z,k,Vt.convert($t),Vt.convert(Yt),ft)}finally{const Bt=L!==null?Et.get(L).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,z,q,Z,k,ft,At){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Ot=Ot[At]),Ot){const Bt=T.texture,$t=Bt.format,Yt=Bt.type;if(!yt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-Z&&q>=0&&q<=T.height-k){lt.bindFramebuffer(I.FRAMEBUFFER,Ot);const zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.bufferData(I.PIXEL_PACK_BUFFER,ft.byteLength,I.STREAM_READ),I.readPixels(z,q,Z,k,Vt.convert($t),Vt.convert(Yt),0);const ae=L!==null?Et.get(L).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,ae);const me=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await lf(I,me,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ft),I.deleteBuffer(zt),I.deleteSync(me),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,q=0){T.isTexture!==!0&&(cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);const Z=Math.pow(2,-q),k=Math.floor(T.image.width*Z),ft=Math.floor(T.image.height*Z),At=z!==null?z.x:0,Ot=z!==null?z.y:0;R.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,At,Ot,k,ft),lt.unbindTexture()},this.copyTextureToTexture=function(T,z,q=null,Z=null,k=0){T.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1],z=arguments[2],k=arguments[3]||0,q=null);let ft,At,Ot,Bt,$t,Yt,zt,ae,me;const ge=T.isCompressedTexture?T.mipmaps[k]:T.image;q!==null?(ft=q.max.x-q.min.x,At=q.max.y-q.min.y,Ot=q.isBox3?q.max.z-q.min.z:1,Bt=q.min.x,$t=q.min.y,Yt=q.isBox3?q.min.z:0):(ft=ge.width,At=ge.height,Ot=ge.depth||1,Bt=0,$t=0,Yt=0),Z!==null?(zt=Z.x,ae=Z.y,me=Z.z):(zt=0,ae=0,me=0);const je=Vt.convert(z.format),ce=Vt.convert(z.type);let kt;z.isData3DTexture?(R.setTexture3D(z,0),kt=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(R.setTexture2DArray(z,0),kt=I.TEXTURE_2D_ARRAY):(R.setTexture2D(z,0),kt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);const Fn=I.getParameter(I.UNPACK_ROW_LENGTH),he=I.getParameter(I.UNPACK_IMAGE_HEIGHT),xn=I.getParameter(I.UNPACK_SKIP_PIXELS),ji=I.getParameter(I.UNPACK_SKIP_ROWS),nn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ge.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ge.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Bt),I.pixelStorei(I.UNPACK_SKIP_ROWS,$t),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Yt);const Zs=T.isDataArrayTexture||T.isData3DTexture,ve=z.isDataArrayTexture||z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Tn=Et.get(T),Ks=Et.get(z),dn=Et.get(Tn.__renderTarget),ti=Et.get(Ks.__renderTarget);lt.bindFramebuffer(I.READ_FRAMEBUFFER,dn.__webglFramebuffer),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<Ot;ei++)Zs&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(T).__webglTexture,k,Yt+ei),T.isDepthTexture?(ve&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(z).__webglTexture,k,me+ei),I.blitFramebuffer(Bt,$t,ft,At,zt,ae,ft,At,I.DEPTH_BUFFER_BIT,I.NEAREST)):ve?I.copyTexSubImage3D(kt,k,zt,ae,me+ei,Bt,$t,ft,At):I.copyTexSubImage2D(kt,k,zt,ae,me+ei,Bt,$t,ft,At);lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ve?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(kt,k,zt,ae,me,ft,At,Ot,je,ce,ge.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(kt,k,zt,ae,me,ft,At,Ot,je,ge.data):I.texSubImage3D(kt,k,zt,ae,me,ft,At,Ot,je,ce,ge):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,zt,ae,ft,At,je,ce,ge.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,zt,ae,ge.width,ge.height,je,ge.data):I.texSubImage2D(I.TEXTURE_2D,k,zt,ae,ft,At,je,ce,ge);I.pixelStorei(I.UNPACK_ROW_LENGTH,Fn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,he),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ji),I.pixelStorei(I.UNPACK_SKIP_IMAGES,nn),k===0&&z.generateMipmaps&&I.generateMipmap(kt),lt.unbindTexture()},this.copyTextureToTexture3D=function(T,z,q=null,Z=null,k=0){return T.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Z=arguments[1]||null,T=arguments[2],z=arguments[3],k=arguments[4]||0),cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,q,Z,k)},this.initRenderTarget=function(T){Et.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){A=0,E=0,L=null,lt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class ic{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new ic(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vv extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class xv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tl,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new D;class La{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new La(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class sc extends vi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ds;const er=new D,fs=new D,ps=new D,ms=new ot,nr=new ot,Wu=new Qt,Yr=new D,ir=new D,Zr=new D,_h=new ot,bo=new ot,yh=new ot;class Xu extends be{constructor(t=new sc){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xv(e,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new La(n,3,0,!1)),ds.setAttribute("uv",new La(n,2,3,!1))}this.geometry=ds,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),Wu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Kr(Yr.set(-.5,-.5,0),ps,a,fs,i,r),Kr(ir.set(.5,-.5,0),ps,a,fs,i,r),Kr(Zr.set(.5,.5,0),ps,a,fs,i,r),_h.set(0,0),bo.set(1,0),yh.set(1,1);let o=t.ray.intersectTriangle(Yr,ir,Zr,!1,er);if(o===null&&(Kr(ir.set(-.5,.5,0),ps,a,fs,i,r),bo.set(0,1),o=t.ray.intersectTriangle(Yr,Zr,ir,!1,er),o===null))return;const l=t.ray.origin.distanceTo(er);l<t.near||l>t.far||e.push({distance:l,point:er.clone(),uv:mn.getInterpolation(er,Yr,ir,Zr,_h,bo,yh,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Kr(s,t,e,n,i,r){ms.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(nr.x=r*ms.x-i*ms.y,nr.y=i*ms.x+r*ms.y):nr.copy(ms),s.copy(t),s.x+=nr.x,s.y+=nr.y,s.applyMatrix4(Wu)}class ki extends $e{constructor(t=null,e=1,n=1,i,r,a,o,l,c=cn,h=cn,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cl extends pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new Qt,Mh=new Qt,jr=[],Sh=new Wi,_v=new Qt,sr=new Jt,rr=new Xi;class Zn extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_v)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Sh.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Sh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),rr.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),t.ray.intersectsSphere(rr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),Mh.multiplyMatrices(n,gs),sr.matrixWorld=Mh,sr.raycast(t,jr);for(let a=0,o=jr.length;a<o;a++){const l=jr[a];l.instanceId=r,l.object=this,e.push(l)}jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(i*this.count),i,this.count,Zl,Ln));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class $u extends vi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Da=new D,Ia=new D,wh=new Qt,ar=new Ql,Jr=new Xi,To=new D,bh=new D;class yv extends be{constructor(t=new ue,e=new $u){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Da.fromBufferAttribute(e,i-1),Ia.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Da.distanceTo(Ia);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(i),Jr.radius+=r,t.ray.intersectsSphere(Jr)===!1)return;wh.copy(i).invert(),ar.copy(t.ray).applyMatrix4(wh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){const p=h.getX(v),y=h.getX(v+1),M=Qr(this,t,ar,l,p,y);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(f),p=Qr(this,t,ar,l,v,g);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){const p=Qr(this,t,ar,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Qr(this,t,ar,l,m-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Qr(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(Da.fromBufferAttribute(a,i),Ia.fromBufferAttribute(a,r),e.distanceSqToSegment(Da,Ia,To,bh)>n)return;To.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(To);if(!(l<t.near||l>t.far))return{distance:l,point:bh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Th=new D,Eh=new D;class Mv extends yv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Th.fromBufferAttribute(e,i),Eh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Th.distanceTo(Eh);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qu extends vi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ah=new Qt,Rl=new Ql,ta=new Xi,ea=new D;class rc extends be{constructor(t=new ue,e=new qu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(i),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Ah.copy(i).invert(),Rl.copy(t.ray).applyMatrix4(Ah);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,v=f;m<v;m++){const g=c.getX(m);ea.fromBufferAttribute(d,g),Ch(ea,g,l,i,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,v=f;m<v;m++)ea.fromBufferAttribute(d,m),Ch(ea,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ch(s,t,e,n,i,r,a){const o=Rl.distanceSqToPoint(s);if(o<e){const l=new D;Rl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Sv extends $e{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ot:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,i=[],r=[],a=[],o=new D,l=new Qt;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ie(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Ie(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ac extends Nn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wv extends ac{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function oc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const na=new D,Eo=new oc,Ao=new oc,Co=new oc;class bv extends Nn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(na.subVectors(i[0],i[1]).add(i[0]),c=na);const d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(na.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Eo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,v,g),Ao.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,v,g),Co.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Eo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ao.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Co.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Eo.calc(l),Ao.calc(l),Co.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Rh(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Tv(s,t){const e=1-s;return e*e*t}function Ev(s,t){return 2*(1-s)*s*t}function Av(s,t){return s*s*t}function ur(s,t,e,n){return Tv(s,t)+Ev(s,e)+Av(s,n)}function Cv(s,t){const e=1-s;return e*e*e*t}function Rv(s,t){const e=1-s;return 3*e*e*s*t}function Pv(s,t){return 3*(1-s)*s*s*t}function Lv(s,t){return s*s*s*t}function dr(s,t,e,n,i){return Cv(s,t)+Rv(s,e)+Pv(s,n)+Lv(s,i)}class Yu extends Nn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,i.x,r.x,a.x,o.x),dr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dv extends Nn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,i.x,r.x,a.x,o.x),dr(t,i.y,r.y,a.y,o.y),dr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zu extends Nn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Iv extends Nn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ku extends Nn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ur(t,i.x,r.x,a.x),ur(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uv extends Nn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ur(t,i.x,r.x,a.x),ur(t,i.y,r.y,a.y),ur(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Rh(o,l.x,c.x,h.x,d.x),Rh(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ot().fromArray(i))}return this}}var Pl=Object.freeze({__proto__:null,ArcCurve:wv,CatmullRomCurve3:bv,CubicBezierCurve:Yu,CubicBezierCurve3:Dv,EllipseCurve:ac,LineCurve:Zu,LineCurve3:Iv,QuadraticBezierCurve:Ku,QuadraticBezierCurve3:Uv,SplineCurve:ju});class Nv extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Pl[i.type]().fromJSON(i))}return this}}class Ph extends Nv{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Zu(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Ku(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Yu(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ju(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new ac(t,e,n,i,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class za extends ue{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ie(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new D,u=new ot,f=new D,m=new D,v=new D;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=e;y++){const M=n+y*h*i,x=Math.sin(M),P=Math.cos(M);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*x,d.y=t[A].y,d.z=t[A].x*P,a.push(d.x,d.y,d.z),u.x=y/e,u.y=A/(t.length-1),o.push(u.x,u.y);const E=l[3*A+0]*x,L=l[3*A+1],b=l[3*A+0]*P;c.push(E,L,b)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const x=M+y*t.length,P=x,A=x+t.length,E=x+t.length+1,L=x+1;r.push(P,A,L),r.push(E,L,A)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new za(t.points,t.segments,t.phiStart,t.phiLength)}}class Kn extends ue{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const v=[],g=n/2;let p=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function y(){const x=new D,P=new D;let A=0;const E=(e-t)/n;for(let L=0;L<=r;L++){const b=[],_=L/r,C=_*(e-t)+t;for(let U=0;U<=i;U++){const F=U/i,G=F*l+o,X=Math.sin(G),N=Math.cos(G);P.x=C*X,P.y=-_*n+g,P.z=C*N,d.push(P.x,P.y,P.z),x.set(X,E,N).normalize(),u.push(x.x,x.y,x.z),f.push(F,1-_),b.push(m++)}v.push(b)}for(let L=0;L<i;L++)for(let b=0;b<r;b++){const _=v[b][L],C=v[b+1][L],U=v[b+1][L+1],F=v[b][L+1];(t>0||b!==0)&&(h.push(_,C,F),A+=3),(e>0||b!==r-1)&&(h.push(C,U,F),A+=3)}c.addGroup(p,A,0),p+=A}function M(x){const P=m,A=new ot,E=new D;let L=0;const b=x===!0?t:e,_=x===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,g*_,0),u.push(0,_,0),f.push(.5,.5),m++;const C=m;for(let U=0;U<=i;U++){const G=U/i*l+o,X=Math.cos(G),N=Math.sin(G);E.x=b*N,E.y=g*_,E.z=b*X,d.push(E.x,E.y,E.z),u.push(0,_,0),A.x=X*.5+.5,A.y=N*.5*_+.5,f.push(A.x,A.y),m++}for(let U=0;U<i;U++){const F=P+U,G=C+U;x===!0?h.push(G,G+1,F):h.push(G+1,G,F),L+=3}c.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ka extends Kn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ka(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lc extends ue{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new D,x=new D,P=new D;for(let A=0;A<e.length;A+=3)f(e[A+0],M),f(e[A+1],x),f(e[A+2],P),l(M,x,P,y)}function l(y,M,x,P){const A=P+1,E=[];for(let L=0;L<=A;L++){E[L]=[];const b=y.clone().lerp(x,L/A),_=M.clone().lerp(x,L/A),C=A-L;for(let U=0;U<=C;U++)U===0&&L===A?E[L][U]=b:E[L][U]=b.clone().lerp(_,U/C)}for(let L=0;L<A;L++)for(let b=0;b<2*(A-L)-1;b++){const _=Math.floor(b/2);b%2===0?(u(E[L][_+1]),u(E[L+1][_]),u(E[L][_])):(u(E[L][_+1]),u(E[L+1][_+1]),u(E[L+1][_]))}}function c(y){const M=new D;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(y),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){const y=new D;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const x=g(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;a.push(x,1-P)}m(),d()}function d(){for(let y=0;y<a.length;y+=6){const M=a[y+0],x=a[y+2],P=a[y+4],A=Math.max(M,x,P),E=Math.min(M,x,P);A>.9&&E<.1&&(M<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,M){const x=y*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function m(){const y=new D,M=new D,x=new D,P=new D,A=new ot,E=new ot,L=new ot;for(let b=0,_=0;b<r.length;b+=9,_+=6){y.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),A.set(a[_+0],a[_+1]),E.set(a[_+2],a[_+3]),L.set(a[_+4],a[_+5]),P.copy(y).add(M).add(x).divideScalar(3);const C=g(P);v(A,_+0,y,C),v(E,_+2,M,C),v(L,_+4,x,C)}}function v(y,M,x,P){P<0&&y.x===1&&(a[M]=y.x-1),x.x===0&&x.z===0&&(a[M]=P/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lc(t.vertices,t.indices,t.radius,t.details)}}class Ju extends Ph{constructor(t){super(t),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ph().fromJSON(i))}return this}}const Fv={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Qu(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,f;if(n&&(r=Gv(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let m=e;m<i;m+=e)d=s[m],u=s[m+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Sr(r,a,e,o,l,f,0),a}};function Qu(s,t,e,n,i){let r,a;if(i===Jv(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Lh(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Lh(r,s[r],s[r+1],a);return a&&Ga(a,a.next)&&(br(a),a=a.next),a}function Gi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ga(e,e.next)||Me(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&$v(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Bv(s,n,i,r):Ov(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),br(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=zv(Gi(s),t,e),Sr(s,t,e,n,i,r,2)):a===2&&kv(s,t,e,n,i,r):Sr(Gi(s),t,e,n,i,r,1);break}}}function Ov(s){const t=s.prev,e=s,n=s.next;if(Me(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Ss(i,o,r,l,a,c,m.x,m.y)&&Me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bv(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Me(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,v=o>l?o>c?o:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,p=Ll(f,m,t,e,n),y=Ll(v,g,t,e,n);let M=s.prevZ,x=s.nextZ;for(;M&&M.z>=p&&x&&x.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==i&&M!==a&&Ss(o,h,l,d,c,u,M.x,M.y)&&Me(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Ss(o,h,l,d,c,u,x.x,x.y)&&Me(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==i&&M!==a&&Ss(o,h,l,d,c,u,M.x,M.y)&&Me(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Ss(o,h,l,d,c,u,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function zv(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Ga(i,r)&&td(i,n,n.next,r)&&wr(i,r)&&wr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),br(n),br(n.next),n=s=r),n=n.next}while(n!==s);return Gi(n)}function kv(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zv(a,o)){let l=ed(a,o);a=Gi(a,a.next),l=Gi(l,l.next),Sr(a,t,e,n,i,r,0),Sr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Gv(s,t,e,n){const i=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Qu(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Yv(c));for(i.sort(Hv),r=0;r<i.length;r++)e=Vv(i[r],e);return e}function Hv(s,t){return s.x-t.x}function Vv(s,t){const e=Wv(s,t);if(!e)return t;const n=ed(e,s);return Gi(n,n.next),Gi(e,e.next)}function Wv(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Ss(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),wr(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&Xv(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function Xv(s,t){return Me(s.prev,s,t.prev)<0&&Me(t.next,s,s.next)<0}function $v(s,t,e,n){let i=s;do i.z===0&&(i.z=Ll(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,qv(i)}function qv(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Ll(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Yv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ss(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Zv(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Kv(s,t)&&(wr(s,t)&&wr(t,s)&&jv(s,t)&&(Me(s.prev,s,t.prev)||Me(s,t.prev,t))||Ga(s,t)&&Me(s.prev,s,s.next)>0&&Me(t.prev,t,t.next)>0)}function Me(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ga(s,t){return s.x===t.x&&s.y===t.y}function td(s,t,e,n){const i=sa(Me(s,t,e)),r=sa(Me(s,t,n)),a=sa(Me(e,n,s)),o=sa(Me(e,n,t));return!!(i!==r&&a!==o||i===0&&ia(s,e,t)||r===0&&ia(s,n,t)||a===0&&ia(e,s,n)||o===0&&ia(e,t,n))}function ia(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function sa(s){return s>0?1:s<0?-1:0}function Kv(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&td(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function wr(s,t){return Me(s.prev,s,s.next)<0?Me(s,t,s.next)>=0&&Me(s,s.prev,t)>=0:Me(s,t,s.prev)<0||Me(s,s.next,t)<0}function jv(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ed(s,t){const e=new Dl(s.i,s.x,s.y),n=new Dl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lh(s,t,e,n){const i=new Dl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function br(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Dl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Jv(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class fr{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return fr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Dh(t),Ih(n,t);let a=t.length;e.forEach(Dh);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Ih(n,e[l]);const o=Fv.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Dh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ih(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class cc extends ue{constructor(t=new Ju([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new qt(i,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Qv;let M,x=!1,P,A,E,L;p&&(M=p.getSpacedPoints(h),x=!0,u=!1,P=p.computeFrenetFrames(h,!1),A=new D,E=new D,L=new D),u||(g=0,f=0,m=0,v=0);const b=o.extractPoints(c);let _=b.shape;const C=b.holes;if(!fr.isClockWise(_)){_=_.reverse();for(let J=0,at=C.length;J<at;J++){const I=C[J];fr.isClockWise(I)&&(C[J]=I.reverse())}}const F=fr.triangulateShape(_,C),G=_;for(let J=0,at=C.length;J<at;J++){const I=C[J];_=_.concat(I)}function X(J,at,I){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(at,I)}const N=_.length,Y=F.length;function B(J,at,I){let pt,et,yt;const lt=J.x-at.x,It=J.y-at.y,Et=I.x-J.x,R=I.y-J.y,w=lt*lt+It*It,W=lt*R-It*Et;if(Math.abs(W)>Number.EPSILON){const Q=Math.sqrt(w),rt=Math.sqrt(Et*Et+R*R),tt=at.x-It/Q,Dt=at.y+lt/Q,Mt=I.x-R/rt,Ct=I.y+Et/rt,Kt=((Mt-tt)*R-(Ct-Dt)*Et)/(lt*R-It*Et);pt=tt+lt*Kt-J.x,et=Dt+It*Kt-J.y;const ut=pt*pt+et*et;if(ut<=2)return new ot(pt,et);yt=Math.sqrt(ut/2)}else{let Q=!1;lt>Number.EPSILON?Et>Number.EPSILON&&(Q=!0):lt<-Number.EPSILON?Et<-Number.EPSILON&&(Q=!0):Math.sign(It)===Math.sign(R)&&(Q=!0),Q?(pt=-It,et=lt,yt=Math.sqrt(w)):(pt=lt,et=It,yt=Math.sqrt(w/2))}return new ot(pt/yt,et/yt)}const st=[];for(let J=0,at=G.length,I=at-1,pt=J+1;J<at;J++,I++,pt++)I===at&&(I=0),pt===at&&(pt=0),st[J]=B(G[J],G[I],G[pt]);const dt=[];let mt,H=st.concat();for(let J=0,at=C.length;J<at;J++){const I=C[J];mt=[];for(let pt=0,et=I.length,yt=et-1,lt=pt+1;pt<et;pt++,yt++,lt++)yt===et&&(yt=0),lt===et&&(lt=0),mt[pt]=B(I[pt],I[yt],I[lt]);dt.push(mt),H=H.concat(mt)}for(let J=0;J<g;J++){const at=J/g,I=f*Math.cos(at*Math.PI/2),pt=m*Math.sin(at*Math.PI/2)+v;for(let et=0,yt=G.length;et<yt;et++){const lt=X(G[et],st[et],pt);K(lt.x,lt.y,-I)}for(let et=0,yt=C.length;et<yt;et++){const lt=C[et];mt=dt[et];for(let It=0,Et=lt.length;It<Et;It++){const R=X(lt[It],mt[It],pt);K(R.x,R.y,-I)}}}const gt=m+v;for(let J=0;J<N;J++){const at=u?X(_[J],H[J],gt):_[J];x?(E.copy(P.normals[0]).multiplyScalar(at.x),A.copy(P.binormals[0]).multiplyScalar(at.y),L.copy(M[0]).add(E).add(A),K(L.x,L.y,L.z)):K(at.x,at.y,0)}for(let J=1;J<=h;J++)for(let at=0;at<N;at++){const I=u?X(_[at],H[at],gt):_[at];x?(E.copy(P.normals[J]).multiplyScalar(I.x),A.copy(P.binormals[J]).multiplyScalar(I.y),L.copy(M[J]).add(E).add(A),K(L.x,L.y,L.z)):K(I.x,I.y,d/h*J)}for(let J=g-1;J>=0;J--){const at=J/g,I=f*Math.cos(at*Math.PI/2),pt=m*Math.sin(at*Math.PI/2)+v;for(let et=0,yt=G.length;et<yt;et++){const lt=X(G[et],st[et],pt);K(lt.x,lt.y,d+I)}for(let et=0,yt=C.length;et<yt;et++){const lt=C[et];mt=dt[et];for(let It=0,Et=lt.length;It<Et;It++){const R=X(lt[It],mt[It],pt);x?K(R.x,R.y+M[h-1].y,M[h-1].x+I):K(R.x,R.y,d+I)}}}V(),$();function V(){const J=i.length/3;if(u){let at=0,I=N*at;for(let pt=0;pt<Y;pt++){const et=F[pt];ht(et[2]+I,et[1]+I,et[0]+I)}at=h+g*2,I=N*at;for(let pt=0;pt<Y;pt++){const et=F[pt];ht(et[0]+I,et[1]+I,et[2]+I)}}else{for(let at=0;at<Y;at++){const I=F[at];ht(I[2],I[1],I[0])}for(let at=0;at<Y;at++){const I=F[at];ht(I[0]+N*h,I[1]+N*h,I[2]+N*h)}}n.addGroup(J,i.length/3-J,0)}function $(){const J=i.length/3;let at=0;ct(G,at),at+=G.length;for(let I=0,pt=C.length;I<pt;I++){const et=C[I];ct(et,at),at+=et.length}n.addGroup(J,i.length/3-J,1)}function ct(J,at){let I=J.length;for(;--I>=0;){const pt=I;let et=I-1;et<0&&(et=J.length-1);for(let yt=0,lt=h+g*2;yt<lt;yt++){const It=N*yt,Et=N*(yt+1),R=at+pt+It,w=at+et+It,W=at+et+Et,Q=at+pt+Et;xt(R,w,W,Q)}}}function K(J,at,I){l.push(J),l.push(at),l.push(I)}function ht(J,at,I){_t(J),_t(at),_t(I);const pt=i.length/3,et=y.generateTopUV(n,i,pt-3,pt-2,pt-1);St(et[0]),St(et[1]),St(et[2])}function xt(J,at,I,pt){_t(J),_t(at),_t(pt),_t(at),_t(I),_t(pt);const et=i.length/3,yt=y.generateSideWallUV(n,i,et-6,et-3,et-2,et-1);St(yt[0]),St(yt[1]),St(yt[3]),St(yt[1]),St(yt[2]),St(yt[3])}function _t(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function St(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tx(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Pl[i.type]().fromJSON(i)),new cc(n,t.options)}}const Qv={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],m=t[i*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-d),new ot(u,1-m),new ot(v,1-p)]:[new ot(o,1-l),new ot(h,1-d),new ot(f,1-m),new ot(g,1-p)]}};function tx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class hc extends lc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hc(t.radius,t.detail)}}class Bs extends ue{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new D,u=new D,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const A=P/e;d.x=-t*Math.cos(i+A*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(i+A*r)*Math.sin(a+M*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(A+x,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=h[p][y+1],x=h[p][y],P=h[p+1][y],A=h[p+1][y+1];(p!==0||a>0)&&f.push(M,x,A),(p!==n-1||l<Math.PI)&&f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ex extends Ae{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Xt extends vi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Uh extends Xt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class uc extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nx extends uc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ro=new Qt,Nh=new D,Fh=new D;class nd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nh),Fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fh),e.updateMatrixWorld(),Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ix extends nd{constructor(){super(new He(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ra*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class sx extends uc{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ix}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class rx extends nd{constructor(){super(new ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ax extends uc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new rx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ox{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Oh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Oh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Oh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vl);const id={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class $s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const lx=new ec(-1,1,1,-1,0,1);class cx extends ue{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}}const hx=new cx;class dc{constructor(t){this._mesh=new Jt(hx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ux extends $s{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Mr.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new dc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Bh extends $s{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class dx extends $s{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class fx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ot);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ux(id),this.copyPass.material.blending=$n,this.clock=new ox}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Bh!==void 0&&(a instanceof Bh?n=!0:a instanceof dx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const px={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class mx extends $s{constructor(){super();const t=px;this.uniforms=Mr.clone(t.uniforms),this.material=new ex({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new dc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===de&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===uu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===du&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class gx extends $s{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Nt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const vx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class zs extends $s{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new Nt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new hn(r,a,{type:gn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new hn(r,a,{type:gn});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=vx;this.highPassUniforms=Mr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ot(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=id;this.copyUniforms=Mr.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ps,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Nt,this.oldClearAlpha=1,this.basic=new gi,this.fsQuad=new dc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=zs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=zs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}zs.BlurDirectionX=new ot(1,0);zs.BlurDirectionY=new ot(0,1);const Lt=Math.PI/180,ie=.514444,Un=.3048,fc=.00508,Ii=9.80665,zh=1.225,vt=(s,t,e)=>s<t?t:s>e?e:s,_e=(s,t,e)=>s+(t-s)*e,xx=s=>s*s;function xe(s,t,e){const n=vt((e-s)/(t-s),0,1);return n*n*(3-2*n)}const Il=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n));function Ua(s){for(;s>Math.PI;)s-=2*Math.PI;for(;s<-Math.PI;)s+=2*Math.PI;return s}function vs(s,t){if(s<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(s<=t[e][0]){const[n,i]=t[e-1],[r,a]=t[e];return i+(a-i)*(s-n)/(r-n)}return t[t.length-1][1]}function qe(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function _x(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function ra(s,t,e){let n=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function Ha(s,t,e=0){const n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*r*(r*(r*6-15)+10),l=a*a*a*(a*(a*6-15)+10),c=ra(n,i,e),h=ra(n+1,i,e),d=ra(n,i+1,e),u=ra(n+1,i+1,e);return(c+(h-c)*o+(d-c)*l+(c-h-d+u)*o*l)*2-1}function Hi(s,t,e,n=0){let i=.5,r=0,a=0;for(let o=0;o<e;o++)r+=i*Ha(s,t,n+o*17),a+=i,s=s*2.03+11.7,t=t*2.03-5.3,i*=.5;return r/a}const ke=(s,t=0)=>Ha(s,t*.37+.5,t);function Va(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ue;let c=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=kh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][u]);const m=kh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function kh(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new pe(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){const v=h.getComponent(u,m);o.setComponent(u+d,m,v)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function Oi(s,t={}){const e=t.closed!==!1,n=s.length,i=s[0].length,r=e?i+1:i,a=new Float32Array(n*r*3),o=new Float32Array(n*r*2);for(let u=0;u<n;u++)for(let f=0;f<r;f++){const m=s[u][f%i],v=u*r+f;a[v*3]=m.x,a[v*3+1]=m.y,a[v*3+2]=m.z;const g=t.uv?t.uv(u,f,m):[u/(n-1),f/(r-1)];o[v*2]=g[0],o[v*2+1]=g[1]}const l=[];for(let u=0;u<n-1;u++)for(let f=0;f<r-1;f++){const m=u*r+f,v=m+1,g=m+r,p=g+1;l.push(m,g,v,v,g,p)}let c=new ue;if(c.setAttribute("position",new pe(a,3)),c.setAttribute("uv",new pe(o,2)),c.setIndex(l),c.computeVertexNormals(),e){const u=c.getAttribute("normal");for(let f=0;f<n;f++){const m=f*r,v=m+r-1,g=u.getX(m)+u.getX(v),p=u.getY(m)+u.getY(v),y=u.getZ(m)+u.getZ(v),M=Math.hypot(g,p,y)||1;u.setXYZ(m,g/M,p/M,y/M),u.setXYZ(v,g/M,p/M,y/M)}}const h=[c.toNonIndexed()],d=(u,f)=>{const m=new D;u.forEach(y=>m.add(y)),m.multiplyScalar(1/i);const v=[],g=[];for(let y=0;y<i;y++){const M=u[y],x=u[(y+1)%i];v.push(m.x,m.y,m.z,M.x,M.y,M.z,x.x,x.y,x.z);for(const P of[m,M,x]){const A=t.uv?t.uv(f,0,P):[0,0];g.push(A[0],A[1])}}const p=new ue;p.setAttribute("position",new qt(v,3)),p.setAttribute("uv",new qt(g,2)),p.computeVertexNormals(),h.push(p)};return t.capStart&&d(s[0],0),t.capEnd&&d(s[n-1],n-1),h.length>1?c=Va(h):c=h[0],c}function Ut(s=0,t=0,e=0,n=0,i=0,r=0,a=1,o=1,l=1){return new Qt().compose(new D(s,t,e),new Je().setFromEuler(new Qe(n,i,r)),new D(a,o,l))}class vn{constructor(){S(this,"map",new Map)}add(t,e,n){let i=t.index?t.toNonIndexed():t.clone();n&&i.applyMatrix4(n);for(const r of Object.keys(i.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&i.deleteAttribute(r);return i.getAttribute("uv")||i.setAttribute("uv",new pe(new Float32Array(i.getAttribute("position").count*2),2)),i.getAttribute("normal")||i.computeVertexNormals(),this.map.has(e)||this.map.set(e,[]),this.map.get(e).push(i),this}build(t,e={}){const n=[];for(const[i,r]of this.map){const a=new Jt(Va(r),i);r.forEach(o=>o.dispose()),a.castShadow=!!e.cast,a.receiveShadow=!!e.receive,e.name&&(a.name=e.name),t.add(a),n.push(a)}return this.map.clear(),n}}function Wt(s,t,e){return new $i(s,t,e)}function ye(s,t,e,n=16){return new Kn(s,t,e,n)}function li(s,t=40){const e=new za(s.map(([n,i])=>new ot(n,i)),t);return e.rotateX(Math.PI/2),e}function bn(s,t,e,n=!0){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const r=new Sv(i);return n&&(r.colorSpace=Ge),r.anisotropy=8,r}const wn=37.6,pc="#0a1c38",Wa="#f26a1b",mc="#f3f4f5";function yx(s,t,e,n){const i=u=>u/wn*t,r=u=>(1-u)*e,a=e/(Math.PI*1.98);s.fillStyle=n?"#808080":mc,s.fillRect(0,0,t,e);const o=u=>.37+.2*Math.pow(Math.max(0,(u-22)/15.6),1.6);if(!n){s.fillStyle=pc,s.beginPath(),s.moveTo(0,e);for(let f=0;f<=wn;f+=.4)s.lineTo(i(f),r(o(f)*Math.min(1,.25+f/4)));s.lineTo(t,e),s.fill(),s.strokeStyle=Wa,s.lineWidth=e*.012,s.beginPath();for(let f=0;f<=wn;f+=.4){const m=r(o(f)*Math.min(1,.25+f/4))-e*.016;f===0?s.moveTo(i(f),m):s.lineTo(i(f),m)}s.stroke();const u=s.createLinearGradient(0,r(.3),0,e);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.28)"),s.fillStyle=u,s.fillRect(0,r(.3),t,e)}s.strokeStyle=n?"#5a5a5a":"rgba(40,50,70,0.13)",s.lineWidth=n?2:1.5;for(let u=1.2;u<wn-.5;u+=1.28)s.beginPath(),s.moveTo(i(u),0),s.lineTo(i(u),e),s.stroke();for(const u of[.2,.47,.66,.9])s.beginPath(),s.moveTo(i(2.5),r(u)),s.lineTo(i(35),r(u)),s.stroke();if(n){s.fillStyle="#8c8c8c";for(let u=1.2;u<wn-.5;u+=1.28)for(let f=4;f<e;f+=9)s.fillRect(i(u)+4,f,2,2)}const l=(u,f,m,v,g)=>{s.beginPath(),s.moveTo(u+g,f),s.arcTo(u+m,f,u+m,f+v,g),s.arcTo(u+m,f+v,u,f+v,g),s.arcTo(u,f+v,u,f,g),s.arcTo(u,f,u+m,f,g),s.closePath()},c=[3.9,32.3],h=[15.4,16.35];s.lineWidth=n?3:2.5,s.strokeStyle=n?"#4a4a4a":"rgba(60,70,90,0.55)";for(const u of c)l(i(u)-i(.43),r(.53)-a*.95,i(.86),a*1.9,8),s.stroke();for(const u of h)l(i(u)-i(.26),r(.56)-a*.55,i(.52),a*1.05,6),s.stroke();for(let u=5.3;u<31.2;u+=.535){if(c.some(v=>Math.abs(v-u)<.75))continue;const f=i(.25),m=a*.34;l(i(u)-f/2,r(.565)-m/2,f,m,f*.45),s.fillStyle=n?"#3c3c3c":"#0e141c",s.fill(),n||(s.strokeStyle="rgba(150,158,170,0.9)",s.lineWidth=1.5,s.stroke())}for(const u of c)l(i(u)-i(.1),r(.585)-a*.13,i(.2),a*.26,4),s.fillStyle=n?"#3c3c3c":"#0e141c",s.fill();const d=u=>{s.beginPath(),u.forEach(([f,m],v)=>v?s.lineTo(i(f),r(m)):s.moveTo(i(f),r(m))),s.closePath(),s.fillStyle=n?"#3c3c3c":"#0b1017",s.fill(),n||(s.strokeStyle="#8f96a2",s.lineWidth=2,s.stroke())};d([[1.55,.86],[2.45,.9],[2.5,.985],[1.75,.985]]),d([[2.05,.73],[2.95,.74],[2.95,.88],[1.75,.84]]),d([[3.05,.74],[3.65,.75],[3.6,.86],[3.05,.88]])}function Mx(){const e=n=>bn(2048,1024,i=>{const r=document.createElement("canvas");if(r.width=2048,r.height=512,yx(r.getContext("2d"),2048,512,n),i.drawImage(r,0,512),i.save(),i.translate(0,512),i.scale(1,-1),i.drawImage(r,0,0),i.restore(),!n){const a=o=>{i.save();const l=7.4/wn*2048,c=.755;o?(i.translate(l+198,c*512),i.rotate(Math.PI)):i.translate(l,512+(1-c)*512),i.scale(.66,1),i.font='italic 800 74px "Helvetica Neue", Arial, sans-serif',i.fillStyle=pc,i.textBaseline="middle",i.fillText("FLARE",0,0),i.fillStyle=Wa,i.fillRect(0,44,300,7),i.restore()};a(!1),a(!0)}},!n);return{map:e(!1),bump:e(!0)}}function Sx(){return bn(512,512,(s,t,e)=>{s.fillStyle=Wa,s.fillRect(0,0,t,e);const n=s.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,170,90,0.25)"),n.addColorStop(1,"rgba(120,30,0,0.2)"),s.fillStyle=n,s.fillRect(0,0,t,e),s.fillStyle=mc,s.beginPath(),s.moveTo(t*.02,e*.98),s.lineTo(t*.24,e*.98),s.lineTo(t*.86,e*.02),s.lineTo(t*.64,e*.02),s.fill()})}function wx(){return bn(128,128,(s,t,e)=>{s.fillStyle="#1b1d21",s.fillRect(0,0,t,e),s.strokeStyle="#e8e8e8",s.lineWidth=14,s.beginPath(),s.moveTo(0,e),s.lineTo(t,0),s.stroke()})}function bx(){return bn(64,64,(s,t)=>{const e=s.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.75)"),e.addColorStop(.5,"rgba(255,255,255,0.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=e,s.fillRect(0,0,t,t)})}new Nt(pc),new Nt(Wa),new Nt(mc);function Tx(s,t){return 5*t*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s*s*s-.1036*s*s*s*s)}function Ul(s,t){return s<.4?t/(.4*.4)*(2*.4*s-s*s):t/((1-.4)*(1-.4))*(1-2*.4+2*.4*s-s*s)}function Dn(s,t,e){return new D(s.le.x,s.le.y,s.le.z+t*s.chord).addScaledVector(s.thick,e*s.chord)}function Bi(s,t,e){return Ul(t,s.camber)+(e?1:-1)*Tx(t,s.tc)}function pr(s,t,e=1){const n=[];for(let i=0;i<=t;i++){const r=e*.5*(1+Math.cos(Math.PI*i/t));n.push(Dn(s,r,Bi(s,r,!0)))}for(let i=1;i<=t;i++){const r=e*.5*(1-Math.cos(Math.PI*i/t));n.push(Dn(s,r,Bi(s,r,!1)))}return n}function Ex(s,t,e){const n=t.clone().sub(s).normalize(),i=e.clone().addScaledVector(n,-e.dot(n)).normalize(),r=new D().crossVectors(n,i);return new Qt().makeBasis(n,i,r).setPosition(s)}function mr(s,t,e,n,i){const r=u=>{const f=[];for(let v=0;v<=5;v++){const g=e+(1-e)*v/5;f.push(Dn(u,g,Bi(u,g,!0)))}for(let v=4;v>=0;v--){const g=e+(1-e)*v/5;f.push(Dn(u,g,Bi(u,g,!1)))}return f.push(Dn(u,e-.022,Ul(e,u.camber))),f},a=[r(s),r(t)],o=Oi(a,{capStart:!0,capEnd:!0,uv:i?(u,f,m)=>i(m):void 0}),l=u=>Dn(u,e+.02,Ul(e,u.camber)),c=Ex(l(s),l(t),s.thick);o.applyMatrix4(c.clone().invert());const h=new Se;h.applyMatrix4(c);const d=new Jt(o,n);return d.castShadow=!0,d.receiveShadow=!0,h.add(d),{pivot:h,surface:d}}function Ax(s,t,e,n,i){const a=Dn(s,e,Bi(s,e,!0)+.012/s.chord),o=Dn(t,e,Bi(t,e,!0)+.012/t.chord),l=Dn(s,n,Bi(s,n,!0)+.012/s.chord),c=o.clone().sub(a),h=c.length();c.normalize();const d=l.clone().sub(a),u=d.length(),f=d.addScaledVector(c,-d.dot(c)).normalize(),m=new D().crossVectors(f,c),v=Wt(h,.03,u);v.translate(h/2,.015,u/2);const g=new Se;g.applyMatrix4(new Qt().makeBasis(c,m,f).setPosition(a));const p=new Jt(v,i);return p.castShadow=!0,g.add(p),{pivot:g,surface:p}}const Nl={id:"fl220",name:"FL-220",mass:62e3,wingArea:122.6,span:35.8,cl0:1.1,clAlpha:5.5,alphaStall:16.5*Lt,cd0:.085,kInduced:.042,cySide:.9,maxThrust:24e4,idleThrust:.06,spoolTime:1.3,rollOmega:2.3,rollZeta:.95,pitchOmega:1.9,pitchZeta:1,yawTau:.55,trimPitch:3*Lt,maxPitchUp:12*Lt,maxPitchDown:-10*Lt,vApp:135*ie,vRef:131*ie,brakeMu:.42,turbulenceGain:1,main:{x:3.8,y:-3.73,z:1.6,k:127e4,c:15e4,travel:.45,wheelR:.57},nose:{x:0,y:-3.73,z:-11.6,k:32e4,c:5e4,travel:.4,wheelR:.38},strikes:[["wing",17.6,.9,5.2],["wing",-17.6,.9,5.2],["engine",5.75,-2.95,-4.2],["engine",-5.75,-2.95,-4.2],["tail",0,-.35,15.6],["belly",0,-2.15,0],["nose",0,-2.1,-14.5]]},Cx={fl220:Nl},sd={beginner:{label:"Beginner",maxBank:25*Lt,autoThrottle:!0,stallProtection:!0,decrab:1,windScale:.75,turbScale:.4,shear:0,guidance:!0,sensitivity:.9},advanced:{label:"Advanced",maxBank:32*Lt,autoThrottle:!0,stallProtection:!1,decrab:.8,windScale:1,turbScale:.85,shear:0,guidance:!0,sensitivity:1},expert:{label:"Expert",maxBank:40*Lt,autoThrottle:!0,stallProtection:!1,decrab:.6,windScale:1.3,turbScale:1.25,shear:1,guidance:!1,sensitivity:1.1}},ne={name:"LAKESHORE CITY",ident:"27",headingDeg:270,length:2800,width:45,aimDistance:300,glideDeg:3},Ei={deadZoneDeg:1.5,rollRangeDeg:16,pitchRangeDeg:13,smoothingTau:.055,spikeDeg:24},Vn={smoothness:[[0,35],[60,35],[100,33.5],[180,31],[250,27],[350,20],[500,10],[700,3],[1e3,0]],centreline:[[0,25],[.5,25],[1,24],[2,22],[4,18],[7,12],[12,5],[18,0]],zone:[[0,0],[60,4],[150,11],[230,15],[450,15],[560,12],[720,7],[900,3],[1100,0]],heading:[[0,10],[1,10],[2,9],[4,6],[7,2],[10,0]],speed:[[0,10],[3,9],[8,5],[15,1],[20,0]],speedWindowKt:8,bank:[[0,3],[1,3],[3,2],[6,.5],[8,0]],crashFpm:1e3,ratings:[[98,"LEGENDARY"],[95,"BUTTER LANDING"],[90,"EXCELLENT LANDING"],[80,"SMOOTH LANDING"],[70,"SAFE LANDING"],[50,"FIRM LANDING"],[0,"ROUGH LANDING"]]},Rx={low:{maxPixelRatio:1,shadowSize:1024,trees:5e3,terrainGrid:769,clouds:14,bloom:!1,reflections:128},medium:{maxPixelRatio:1.5,shadowSize:1024,trees:1e4,terrainGrid:769,clouds:22,bloom:!1,reflections:256},high:{maxPixelRatio:2,shadowSize:2048,trees:18e3,terrainGrid:1153,clouds:30,bloom:!0,reflections:256},ultra:{maxPixelRatio:2.5,shadowSize:2048,trees:28e3,terrainGrid:1153,clouds:38,bloom:!0,reflections:512}},Px=1/120;function Lx(s,t,e){const n=new Se,i=[[.55,-.5],[.86,-.52],[.97,-.34],[1,0],[.97,.34],[.86,.52],[.55,.5]].map(([l,c])=>new ot(l*s,c*t)),r=new za(i,28);r.rotateZ(Math.PI/2);const a=new Jt(r,e.tire);a.castShadow=!0;const o=new vn;o.add(ye(s*.56,s*.56,t*.86,20),e.hub,Ut(0,0,0,0,0,Math.PI/2)),o.add(ye(s*.2,s*.24,t*1.08,12),e.hub,Ut(0,0,0,0,0,Math.PI/2));for(let l=0;l<6;l++){const c=l/6*Math.PI*2;o.add(ye(s*.07,s*.07,t*.9,6),e.dark,Ut(0,Math.cos(c)*s*.38,Math.sin(c)*s*.38,0,0,Math.PI/2))}return n.add(a),o.build(n),n}function Po(s,t,e){const n=s==="main"?Nl.main:Nl.nose,i=s==="main",r=new Se,a=i?-1.12:-1.82;r.position.set(i?t*n.x:0,a,n.z);const o=n.y+n.wheelR-a,l=i?.15:.1,c=i?.088:.06,h=i?1.25:.95,d=new vn;d.add(ye(l,l,h,16),e.strut,Ut(0,-h/2,0)),d.add(ye(l*1.18,l*1.18,.09,16),e.hub,Ut(0,-h,0)),d.add(ye(.018,.018,h*.9,6),e.dark,Ut(l*.9,-h/2,l*.6)),i?(d.add(ye(.05,.05,1.25,8),e.strut,Ut(-t*.5,-.45,.05,0,0,-t*1)),d.add(ye(.04,.04,.9,8),e.strut,Ut(0,-.5,.36,.75,0,0)),d.add(Wt(.04,1.35,.95),e.white,Ut(t*.27,-.72,0))):(d.add(Wt(.03,.62,1.7),e.white,Ut(.36,-.28,.25,0,0,.16)),d.add(Wt(.03,.62,1.7),e.white,Ut(-.36,-.28,.25,0,0,-.16)),d.add(ye(.035,.035,.9,8),e.strut,Ut(0,-.4,.33,.8,0,0)),d.add(Wt(.2,.12,.1),e.dark,Ut(0,-.85,-.14))),d.build(r,{cast:!0});const u=new Se;r.add(u);const f=new vn,m=-h+.55;f.add(ye(c,c,m-o,14),e.chrome,Ut(0,(m+o)/2,0));const v=i?.47:.25;f.add(ye(c*.85,c*.85,v*2,12),e.hub,Ut(0,o,0,0,0,Math.PI/2)),f.add(Wt(c*2.6,c*2.4,c*2.6),e.hub,Ut(0,o+c*.4,0)),f.build(u,{cast:!0});const g=[];for(const P of[-1,1]){const A=Lx(n.wheelR,i?.42:.22,e);A.position.set(P*v,o,0),u.add(A),g.push(A)}const p=Wt(i?.09:.06,1,i?.05:.04),y=new Jt(p,e.strut),M=new Jt(p,e.strut);r.add(y,M);const x={group:r,lower:u,wheels:g,linkUpper:y,linkLower:M,axleY:o};return rd(x,0,s),x}const aa=new D,oa=new D,Lo=new D;function Gh(s,t,e){s.position.copy(t).add(e).multiplyScalar(.5);const n=e.y-t.y,i=e.z-t.z;s.scale.y=Math.hypot(n,i),s.rotation.x=Math.atan2(i,n)}function rd(s,t,e){s.lower.position.y=t;const n=e==="main",i=n?.52:.4,r=-(n?.17:.12);aa.set(0,-(n?1.25:.95)+.05,r),oa.set(0,s.axleY+.2+t,r);const a=Math.min(aa.y-oa.y,2*i-.01),o=Math.sqrt(Math.max(4e-4,i*i-a*a/4));Lo.set(0,(aa.y+oa.y)/2,r-o),Gh(s.linkUpper,aa,Lo),Gh(s.linkLower,Lo,oa)}const Fl=-16.6,la=1.98;let ca=null,Hh=null;function Dx(){if(ca)return ca;const s=Mx(),t=(e,n={})=>new Uh({color:e,roughness:.34,metalness:.05,clearcoat:1,clearcoatRoughness:.07,side:Ee,...n});return ca={fuselage:t(16777215,{map:s.map,bumpMap:s.bump,bumpScale:.6}),white:t(15856372),navy:t(662584),orange:t(15886875),tail:t(16777215,{map:Sx()}),wing:new Uh({color:13225684,roughness:.36,metalness:.55,clearcoat:.5,clearcoatRoughness:.2,side:Ee}),chrome:new Xt({color:15330802,roughness:.13,metalness:1,side:Ee}),dark:new Xt({color:1316378,roughness:.7,metalness:.4,side:Ee}),tire:new Xt({color:1513498,roughness:.93,metalness:0}),hub:new Xt({color:12172740,roughness:.38,metalness:.9}),strut:new Xt({color:14146270,roughness:.45,metalness:.5}),fan:new Xt({color:5659750,roughness:.32,metalness:.95,side:Ee}),exhaust:new Xt({color:7168600,roughness:.42,metalness:.9,side:Ee}),spinner:new Xt({map:wx(),roughness:.4,metalness:.5}),nacelle:t(15330286,{roughness:.4})},ca}function Ix(){const s=[],e=wn-13.2;for(let r=0;r<=18;r++){const a=Math.pow(r/18,1.6),o=la*Math.pow(1-Math.pow(1-a,2.1),.6);s.push([a*5.4,Math.max(o,.02),-.5*Math.pow(1-a,2)])}for(let r=1;r<=14;r++)s.push([5.4+(e-5.4)*r/14,la,0]);for(let r=1;r<=20;r++){const a=r/20,o=la*(1-.87*Math.pow(a,1.55));s.push([e+(wn-e)*a,o,(la-o)*.8])}const n=44,i=s.map(([r,a,o])=>{const l=[];for(let c=0;c<n;c++){const h=c/n*Math.PI*2;l.push(new D(-a*Math.sin(h),o-a*Math.cos(h)*1.03,Fl+r))}return l});return Oi(i,{capStart:!0,capEnd:!0,uv:(r,a)=>[s[r][0]/wn,a/n]})}function on(s){const t=-1.2+(s-1.2)*.091;let e,n;return s<=6.2?(e=-4.9+(s-1.2)/5*3.35,n=2.45-e):(e=-1.55+(s-6.2)*.5095,n=4+(s-6.2)/10.8*(1.6-4)),{le:new D(s,t,e),chord:n,tc:.15-(s-1.2)/15.8*.045,thick:new D(0,1,0),camber:.02}}const an=.72;function Vh(s,t){const e=new Se;e.scale.x=s;const n=new vn,i=[[1.2,1],[2.099,1],[2.1,an],[3.4,an],[4.8,an],[6.2,an],[8,an],[10,an],[12.5,an],[14.2,an],[15.8,an],[15.801,1],[17,1]];n.add(Oi(i.map(([f,m])=>pr(on(f),14,m)),{capStart:!0}),t.wing);const r=on(17),a=[r],o=.9;for(let f=1;f<=6;f++){const m=Math.min(f,4)*(19.5*Math.PI)/180,v=f>4?(f-4)*.85:0,g=17+o*Math.sin(m)+Math.cos(m)*v,p=r.le.y+o*(1-Math.cos(m))+Math.sin(m)*v,y=o*m+v;a.push({le:new D(g,p,r.le.z+y*.62),chord:1.6-y*.36,tc:.09,thick:new D(-Math.sin(m),Math.cos(m),0),camber:0})}n.add(Oi(a.map(f=>pr(f,14,1)),{capEnd:!0}),t.orange);const l=[];for(const f of[2.6,4.4,6.2,9,12,15,16.8]){const m=on(f),v=pr(m,14,1),g=Dn(m,.04,0);l.push(v.slice(11,18).map(p=>p.clone().sub(g).multiplyScalar(1.035).add(g)))}n.add(Oi(l,{closed:!1}),t.chrome);for(const f of[3.7,7.6,10.7]){const m=on(f),v=new Bs(1,12,8);n.add(v,t.wing,Ut(f,m.le.y-.07*m.chord-.1,m.le.z+.78*m.chord,0,0,0,.2,.3,m.chord*.3))}n.build(e,{cast:!0,receive:!0});const c=mr(on(2.1),on(6.2),an,t.wing),h=mr(on(6.2),on(12.5),an,t.wing),d=mr(on(12.5),on(15.8),an,t.wing);e.add(c.pivot,h.pivot,d.pivot);const u=[];for(let f=0;f<5;f++){const m=Ax(on(6.7+f*1.12),on(6.7+f*1.12+1.06),.57,an-.005,t.wing);e.add(m.pivot),u.push(m.surface)}return{group:e,flaps:[c.surface,h.surface],aileron:d.surface,spoilers:u}}function Ux(s,t,e,n){const i=new D(n,-1.95,-6.5),r=(u=0)=>Ut(i.x,i.y,i.z+u);t.add(li([[.96,1],[.95,.5],[.955,.16],[.985,.03],[1.03,0],[1.08,.04],[1.12,.2],[1.15,.7],[1.16,1.4],[1.15,2.1]]),s.nacelle,r()),t.add(li([[.953,.17],[.984,.028],[1.032,-.004],[1.084,.04],[1.124,.2]],40),s.chrome,r()),t.add(li([[1.06,1.9],[1.06,2.9]],32),s.dark,r()),t.add(li([[0,1.22],[.97,1.22]],32),s.dark,r()),t.add(li([[.62,2.3],[.6,3.7],[.5,4.4],[.42,4.75]],28),s.exhaust,r()),t.add(li([[.3,4.6],[.16,5],[0,5.35]],20),s.exhaust,r()),t.add(li([[0,4.55],[.41,4.6]],20),s.dark,r());const a=new Ju;[[.7,1],[3.3,1.12],[6.6,1.02],[6.8,.78],[4.7,.6],[4.2,.25],[2,.85]].forEach(([u,f],m)=>m?a.lineTo(u,f):a.moveTo(u,f));const o=new cc(a,{depth:.34,bevelEnabled:!1});o.translate(0,0,-.17),o.rotateY(-Math.PI/2),t.add(o,s.nacelle,r());const l=new Se;l.position.set(i.x,i.y,i.z+1);const c=new vn;for(let u=0;u<22;u++){const f=Wt(.035,.64,.27);f.translate(0,.635,0),f.rotateY(.6),f.rotateZ(u/22*Math.PI*2),c.add(f,s.fan)}const h=new ka(.33,.62,24);h.rotateX(-Math.PI/2),c.add(h,s.spinner,Ut(0,0,-.26)),c.build(l),e.add(l);const d=new Jt(li([[1.15,2.1],[1.11,2.8],[1,3.5],[.9,3.95],[.86,3.95],[.9,3],[.96,2.1]],40),s.nacelle);return d.position.copy(i),d.castShadow=!0,e.add(d),{fan:l,sleeve:d}}function ad(){const s=Dx();Hh??(Hh=bx());const t=new Se,e=new vn;e.add(Ix(),s.fuselage),e.add(new Bs(1,24,14),s.navy,Ut(0,-1.38,-.9,0,0,0,2.15,.95,6.6)),e.add(ye(.2,.24,.5,14),s.dark,Ut(0,1.38,Fl+wn-.15,Math.PI/2)),e.add(Wt(.04,.42,.5),s.white,Ut(0,2.22,-7)),e.add(Wt(.04,.36,.42),s.white,Ut(0,2.2,3.5)),e.add(Wt(.04,.3,.4),s.navy,Ut(0,-2.2,-9));const n=p=>({le:new D(p,.95+(p-.5)*.1,15.9+(p-.5)*.6),chord:3.7-(p-.5)/5.9*2.25,tc:.1,thick:new D(0,1,0),camber:0}),i=[];for(const p of[1,-1]){const y=new Se;y.scale.x=p;const M=new vn;M.add(Oi([[.5,1],[.899,1],[.9,.68],[3.5,.68],[6.1,.68],[6.101,1],[6.4,1]].map(([P,A])=>pr(n(P),10,A)),{capStart:!0,capEnd:!0}),s.white),M.build(y,{cast:!0,receive:!0});const x=mr(n(.9),n(6.1),.68,s.white);y.add(x.pivot),i.push(x.surface),t.add(y)}const r=p=>({le:new D(0,p,12.4+(p-1.5)*.93),chord:6.4-(p-1.5)/6.4*3.95,tc:.1,thick:new D(1,0,0),camber:0}),a=p=>[(p.z-12.4)/8.6,(p.y-1.5)/6.4],o=[[1.5,1],[2.199,1],[2.2,.68],[5,.68],[7.6,.68],[7.601,1],[7.9,1]].map(([p,y])=>pr(r(p),10,y));e.add(Oi(o,{capEnd:!0,uv:(p,y)=>a(o[p][y%o[p].length])}),s.tail);const l=mr(r(2.2),r(7.6),.68,s.tail,a);t.add(l.pivot);const c=[],h=[];for(const p of[-5.75,5.75]){const y=Ux(s,e,t,p);c.push(y.fan),h.push(y.sleeve)}e.build(t,{cast:!0,receive:!0});const d=Vh(1,s),u=Vh(-1,s);t.add(d.group,u.group);const f=[Po("main",-1,s),Po("main",1,s),Po("nose",1,s)];f.forEach(p=>t.add(p.group));const m=[],v=(p,y,M,x,P,A)=>{const E=new Xu(new sc({map:Hh,color:y,blending:Ps,depthWrite:!1,transparent:!0,fog:!1}));E.position.set(x,P,A),E.scale.setScalar(M),t.add(E),m.push({sprite:E,kind:p,size:M})},g=on(17).le.y+1.9;return v("nav",16722458,.55,-18.3,g,6.4),v("nav",2293589,.55,18.3,g,6.4),v("nav",16777215,.5,0,1.4,Fl+wn+.2),v("strobe",16777215,1.5,-18.2,g-.3,6.9),v("strobe",16777215,1.5,18.2,g-.3,6.9),v("beacon",16720920,1.1,0,2.25,-2),v("beacon",16720920,1.1,0,-2.5,1.5),v("landing",16774365,1.5,-2.6,-1.35,-4.6),v("landing",16774365,1.5,2.6,-1.35,-4.6),v("landing",16774365,1.1,0,-2.75,-11.85),{root:t,wingL:u.group,wingR:d.group,aileronL:u.aileron,aileronR:d.aileron,elevatorL:i[1],elevatorR:i[0],rudder:l.surface,flaps:[...d.flaps,...u.flaps],spoilersL:u.spoilers,spoilersR:d.spoilers,fans:c,reversers:h,gear:f,lights:m}}function Nx(s){const t=new Se,e=new vn;return s.root.updateMatrixWorld(!0),s.root.traverse(n=>{const i=n;if(!i.isMesh)return;const r=i.geometry.clone();if(i.matrixWorld.determinant()<0){const a=r.index?r.toNonIndexed():r,o=a.getAttribute("position").array;for(let l=0;l<o.length;l+=9)for(let c=0;c<3;c++){const h=o[l+3+c];o[l+3+c]=o[l+6+c],o[l+6+c]=h}a.deleteAttribute("normal"),e.add(a,i.material,i.matrixWorld)}else e.add(r,i.material,i.matrixWorld)}),e.build(t,{cast:!1,receive:!0}),t}class Fx{constructor(){S(this,"parts");S(this,"root");S(this,"flex",0);S(this,"prevVs",0);S(this,"nSmooth",1);S(this,"time",0);S(this,"lightBoost",0);S(this,"gearUp",!1);S(this,"gearK",0);this.parts=ad(),this.root=this.parts.root,this.root.rotation.order="YXZ"}snapGear(){this.gearK=this.gearUp?1:0}apply(t,e){e=Math.max(0,e);const n=this.parts;this.time+=e,this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(t.pitch,-t.heading,-t.roll),n.aileronR.rotation.x=-t.aileron*22*Lt,n.aileronL.rotation.x=t.aileron*22*Lt,n.elevatorL.rotation.x=n.elevatorR.rotation.x=-t.elevator*24*Lt,n.rudder.rotation.x=t.rudder*18*Lt;for(const f of n.flaps)f.rotation.x=t.flaps*33*Lt,f.position.set(0,-.14*t.flaps,.5*t.flaps);const i=t.onGround?0:vt(Math.abs(t.aileron)-.45,0,1)*.35,r=Math.max(t.spoilers,t.aileron>0?i:0),a=Math.max(t.spoilers,t.aileron<0?i:0);n.spoilersR.forEach(f=>f.rotation.x=-r*46*Lt),n.spoilersL.forEach(f=>f.rotation.x=-a*46*Lt),n.reversers.forEach(f=>f.position.z=-6.5+t.reverser*.62);const o=9+62*t.n1;n.fans.forEach(f=>f.rotation.z-=o*e),this.gearK=vt(this.gearK+(this.gearUp?e/2.2:-e*4),0,1);for(let f=0;f<3;f++){const m=n.gear[f];rd(m,t.gear[f],f===2?"nose":"main"),m.group.visible=this.gearK<.97,m.group.scale.setScalar(Math.max(.02,1-this.gearK));for(const v of m.wheels)v.rotation.x-=t.wheelSpin[f]*e}if(e>0){const f=1+(t.vs-this.prevVs)/e/Ii;this.prevVs=t.vs,this.nSmooth=Il(this.nSmooth,vt(f,0,2.5),6,e)}const l=t.onGround?-.9*Lt*(.4+.6*t.spoilers):(this.nSmooth-1)*2.2*Lt+.3*Lt;this.flex=Il(this.flex,vt(l,-1.2*Lt,1.8*Lt),5,e),n.wingR.rotation.z=this.flex,n.wingL.rotation.z=-this.flex;const c=this.time,h=c%1.3<.06||c%1.3>.16&&c%1.3<.22?1:0,d=(c+.5)%1.05<.12?1:0,u=1+this.lightBoost*1.4;for(const f of n.lights){const m=f.kind==="strobe"?h:f.kind==="beacon"?d:1;f.sprite.visible=m>0,f.sprite.scale.setScalar(f.size*(f.kind==="landing"?1+this.lightBoost*2.2:u))}}wheelWorld(t,e){const n=this.parts.gear[t];return e.set(0,n.axleY-.5,0),n.lower.localToWorld(e)}}const ha=[[500,"Five hundred"],[400,"Four hundred"],[300,"Three hundred"],[200,"Two hundred"],[100,"One hundred"],[50,"Fifty"],[40,"Forty"],[30,"Thirty"],[20,"Twenty"],[10,"Ten"],[5,"Five"]];class Ox{constructor(){S(this,"armed",ha.map(()=>!0));S(this,"prevFt",1/0)}reset(t){this.prevFt=t/Un,this.armed=ha.map(([e])=>this.prevFt>e)}update(t){const e=t/Un;let n=null;for(let i=0;i<ha.length;i++){const[r,a]=ha[i];this.armed[i]&&this.prevFt>r&&e<=r?(this.armed[i]=!1,n=a):!this.armed[i]&&e>r+60&&(this.armed[i]=!0)}return this.prevFt=e,n}}class Bx{constructor(){S(this,"ctx",null);S(this,"failed",!1);S(this,"master");S(this,"bus",{});S(this,"noise");S(this,"eng");S(this,"wind");S(this,"roll");S(this,"rain");S(this,"stall");S(this,"volumes",{master:.9,engines:.7,environment:.7,callouts:1,music:.5,ui:.7});S(this,"muted",!1);S(this,"voice",null);S(this,"voices",[]);S(this,"speechUnlocked",!1)}init(){if(!this.speechUnlocked&&"speechSynthesis"in window)try{const t=new SpeechSynthesisUtterance(" ");t.volume=0,speechSynthesis.speak(t),this.speechUnlocked=!0}catch{}if(this.ctx||this.failed){this.resume();return}try{const t=window.AudioContext||window.webkitAudioContext,e=this.ctx=new t;this.master=e.createGain();const n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination);for(const _ of["engines","environment","callouts","music","ui"])this.bus[_]=e.createGain(),this.bus[_].connect(this.master);this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const i=this.noise.getChannelData(0);let r=0;for(let _=0;_<i.length;_++){const C=Math.random()*2-1;r=(r+.02*C)/1.02,i[_]=C*.5+r*6}const a=_=>{const C=e.createBufferSource();return C.buffer=this.noise,C.loop=!0,C.playbackRate.value=.9+Math.random()*.2,C.connect(_),C.start(),C},o=(_,C,U=.7)=>{const F=e.createBiquadFilter();return F.type=_,F.frequency.value=C,F.Q.value=U,F},l=(_,C)=>{const U=e.createGain();return U.gain.value=_,U.connect(C),U},c=l(0,this.bus.engines),h=o("lowpass",180);a(h),h.connect(c);const d=l(0,this.bus.engines),u=e.createOscillator(),f=e.createOscillator();u.type="sawtooth",f.type="triangle";const m=o("bandpass",1800,2.5);u.connect(m),f.connect(m),m.connect(d),u.start(),f.start();const v=l(0,this.bus.engines),g=o("bandpass",2400,.5);a(g),g.connect(v),this.eng={rumble:c,rumbleLp:h,whine:u,whine2:f,whineGain:d,hiss:v,hissBp:g};const p=l(0,this.bus.environment),y=o("bandpass",600,.4);a(y),y.connect(p),this.wind={gain:p,bp:y};const M=l(0,this.bus.environment),x=o("lowpass",140);a(x),x.connect(M),this.roll={gain:M,lp:x},this.rain=l(0,this.bus.environment);const P=o("highpass",3500);a(P),P.connect(this.rain),this.stall=l(0,this.bus.ui);const A=e.createOscillator();A.type="square",A.frequency.value=520;const E=e.createOscillator();E.type="square",E.frequency.value=5;const L=e.createGain();L.gain.value=.5;const b=e.createGain();if(b.gain.value=.5,E.connect(L).connect(b.gain),A.connect(b).connect(o("lowpass",1800)).connect(this.stall),A.start(),E.start(),this.applyVolumes(),"speechSynthesis"in window){const _=()=>{const C=speechSynthesis.getVoices();this.voices=C.filter(U=>/^en/i.test(U.lang)).slice(0,6),this.voice=C.find(U=>/en[-_]US/i.test(U.lang)&&/Samantha|Google US|Aria|Alex|Daniel/i.test(U.name))??C.find(U=>/^en/i.test(U.lang))??null};_(),speechSynthesis.addEventListener?.("voiceschanged",_)}}catch{this.failed=!0,this.ctx=null}}setVolumes(t,e){this.volumes=t,this.muted=e,this.applyVolumes()}applyVolumes(){if(this.ctx){this.master.gain.value=this.muted?0:this.volumes.master;for(const t of Object.keys(this.bus))this.bus[t].gain.value=this.volumes[t]}}resume(){this.ctx?.resume().catch(()=>{})}suspend(){this.ctx?.suspend().catch(()=>{});try{speechSynthesis?.cancel()}catch{}}update(t,e){const n=this.ctx;if(!n)return;const i=n.currentTime,r=.08,a=e.active?1:0,o=vt(t.n1,0,1),l=t.reverser,c=(u,f)=>u.setTargetAtTime(f,i,r);c(this.eng.rumble.gain,a*(.1+.5*o+.25*l*o)),c(this.eng.rumbleLp.frequency,120+420*o+300*l),c(this.eng.whine.frequency,380+1500*o),c(this.eng.whine2.frequency,(380+1500*o)*1.503),c(this.eng.whineGain.gain,a*(.012+.035*o)),c(this.eng.hiss.gain,a*(.03+.2*o+.3*l*o)),c(this.eng.hissBp.frequency,1600+1600*o-700*l);const h=vt(t.ias/80,0,1.3);c(this.wind.gain.gain,a*.34*h*h*(t.onGround?.7:1)*(1+.5*t.spoilers)),c(this.wind.bp.frequency,300+500*h);const d=t.onGround?vt(t.gs/70,0,1):0;c(this.roll.gain.gain,a*(.75*d+vt(t.slip/30,0,.3))),c(this.roll.lp.frequency,70+150*d),c(this.rain.gain,a*.1*e.rain),c(this.stall.gain,a&&e.stall?.12:0)}burst(t,e,n,i,r,a,o=1){const l=this.ctx;if(!l)return;const c=l.createBufferSource();c.buffer=this.noise;const h=l.createBiquadFilter();h.type=e,h.Q.value=o,h.frequency.setValueAtTime(n,l.currentTime),h.frequency.exponentialRampToValueAtTime(Math.max(20,i),l.currentTime+r);const d=l.createGain();d.gain.setValueAtTime(a,l.currentTime),d.gain.exponentialRampToValueAtTime(8e-4,l.currentTime+r),c.connect(h).connect(d).connect(this.bus[t]),c.start(0,Math.random()),c.stop(l.currentTime+r+.05)}tone(t,e,n,i,r,a="sine"){const o=this.ctx;if(!o)return;const l=o.createOscillator();l.type=a,l.frequency.setValueAtTime(e,o.currentTime),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),o.currentTime+i);const c=o.createGain();c.gain.setValueAtTime(r,o.currentTime),c.gain.exponentialRampToValueAtTime(8e-4,o.currentTime+i),l.connect(c).connect(this.bus[t]),l.start(),l.stop(o.currentTime+i+.05)}touchdown(t){const e=vt(Math.abs(t)/700,.08,1.2);this.burst("environment","bandpass",2600,1500,.16+.12*e,.25+.5*e,4),this.tone("environment",95,38,.25+.25*e,.35+.9*e),this.burst("environment","lowpass",380,60,.3+.3*e,.3+.9*e)}noseTouch(){this.tone("environment",80,40,.2,.3),this.burst("environment","bandpass",2200,1400,.1,.15,4)}spoilers(){this.burst("environment","bandpass",900,500,.5,.16,1.5),this.tone("environment",220,160,.35,.05,"sawtooth")}reverse(){this.burst("engines","lowpass",300,900,1.6,.5)}crash(){this.burst("environment","lowpass",900,50,1.4,1.6),this.tone("environment",70,25,.9,1.2)}alarm(){for(let t=0;t<4;t++)setTimeout(()=>this.tone("ui",1250,950,.16,.3,"square"),t*230)}seatbelt(t){this.tone("ui",988,988,.9,.22),t&&setTimeout(()=>this.tone("ui",784,784,1.1,.22),420)}click(){this.tone("ui",880,660,.07,.12,"triangle")}success(){[660,880,1320].forEach((t,e)=>setTimeout(()=>this.tone("ui",t,t,.35,.1,"triangle"),e*110))}radio(t,e="tower"){this.burst("callouts","bandpass",1800,1800,.1,.22,2);const n=this.muted?0:this.volumes.master*this.volumes.callouts;if(!(n<=0))try{if("speechSynthesis"in window){const i=new SpeechSynthesisUtterance(t.replace(/\b(\d)(\d)(\d)\b/g,"$1 $2 $3")),r=this.voices,a=e==="tower"?0:e==="you"?1:2+e.length%2;if(r.length&&(i.voice=r[a%r.length]),i.rate=e==="tower"?1.15:1.22,i.pitch=e==="tower"?1:e==="you"?1.25:e==="kestrel"?.7:.85,i.volume=vt(n*(e==="tower"||e==="you"?1:.75),0,1),speechSynthesis.pending&&e!=="tower")return;speechSynthesis.speak(i)}}catch{}}callout(t){const e=this.muted?0:this.volumes.master*this.volumes.callouts;if(!(e<=0)){try{if("speechSynthesis"in window){const n=new SpeechSynthesisUtterance(t);n.rate=1.25,n.pitch=.8,n.volume=vt(e,0,1),this.voice&&(n.voice=this.voice),speechSynthesis.cancel(),speechSynthesis.speak(n);return}}catch{}this.tone("callouts",1e3,1e3,.12,.2,"square")}}}const Wh={cockpit:{dist:1,height:14,lookAhead:150,lookUp:-21,fov:40},chase:{dist:1,height:14,lookAhead:150,lookUp:-21,fov:40},low:{dist:.85,height:7,lookAhead:170,lookUp:-3,fov:44},high:{dist:1.4,height:30,lookAhead:140,lookUp:-26,fov:40}};class zx{constructor(){S(this,"mode","chase");S(this,"yaw",0);S(this,"pos",new D);S(this,"look",new D);S(this,"roll",0);S(this,"cfg",{...Wh.chase});S(this,"shake",0);S(this,"init",!1);S(this,"orbit",0);S(this,"eul",new Qe(0,0,0,"YXZ"));S(this,"q",new Je)}nextMode(){const t=["chase","cockpit","low","high"];return this.mode=t[(t.indexOf(this.mode)+1)%t.length],this.mode}reset(){this.init=!1,this.shake=0}addShake(t){this.shake=Math.max(this.shake,t)}cockpit(t,e,n,i,r){const a=t.aspect<1?78:58;(Math.abs(t.fov-a)>.01||t.near!==.5)&&(t.fov=a,t.near=.5,t.updateProjectionMatrix()),this.eul.set(e.pitch-.05,-e.heading,-e.roll),this.q.setFromEuler(this.eul),this.init?t.quaternion.slerp(this.q,1-Math.exp(-n*14)):t.quaternion.copy(this.q);const o=Math.sin(e.heading)*Math.cos(e.pitch),l=Math.sin(e.pitch),c=-Math.cos(e.heading)*Math.cos(e.pitch);this.shake=Math.max(0,this.shake-n*1.8);const h=this.shake*.12+(e.onGround?vt(e.gs/70,0,1)*.02:0)+r*.02;t.position.set(e.x+o*14.6+h*ke(i*17,1),e.y+l*14.6+1+h*ke(i*21,2),e.z+c*14.6),this.pos.copy(t.position),this.yaw=e.heading,this.init=!0}update(t,e,n,i,r,a){if(this.mode==="cockpit"){this.cockpit(t,e,n,i,r);return}const o=Wh[this.mode],l=this.init?1-Math.exp(-n*3):1;for(const U of["dist","height","lookAhead","lookUp","fov"])this.cfg[U]+=(o[U]-this.cfg[U])*l;const c=t.aspect<1,h=c?62:this.cfg.fov,d=Math.tan(h*Math.PI/360)*t.aspect,f=vt(18/(d*(c?.8:.58))*this.cfg.dist,30,95);(Math.abs(t.fov-h)>.01||t.near!==2)&&(t.near=2,t.fov=h,t.updateProjectionMatrix());const m=e.heading+this.orbit;this.init||(this.yaw=m,this.roll=0),this.yaw+=Ua(m-this.yaw)*(1-Math.exp(-n*2.4)),this.roll=Il(this.roll,e.roll*.07,2.5,n);const v=Math.sin(this.yaw),g=-Math.cos(this.yaw),p=c?2.4*this.cfg.height*(f/80):this.cfg.height*(f/46),y=e.x-v*f,M=e.y+p,x=e.z-g*f;this.init||this.pos.set(y,M,x);const P=1-Math.exp(-n*7);this.pos.x+=(y-this.pos.x)*P,this.pos.z+=(x-this.pos.z)*P,this.pos.y+=(M-this.pos.y)*(1-Math.exp(-n*3.2));const A=a(this.pos.x,this.pos.z)+2.2;this.pos.y<A&&(this.pos.y=A);const E=e.x+v*this.cfg.lookAhead,L=e.y+this.cfg.lookUp+(c?3:0),b=e.z+g*this.cfg.lookAhead;this.init||this.look.set(E,L,b),this.look.lerp(new D(E,L,b),1-Math.exp(-n*5)),this.init=!0,this.shake=Math.max(0,this.shake-n*1.8);const _=e.onGround?vt(e.gs/70,0,1)*.05:0,C=this.shake*.5+_+r*.05;t.position.set(this.pos.x+C*ke(i*17,1),this.pos.y+C*ke(i*21,2)+r*.25*ke(i*.9,3),this.pos.z+C*.5*ke(i*19,4)),t.up.set(Math.sin(this.roll)*Math.cos(this.yaw),Math.cos(this.roll),Math.sin(this.roll)*Math.sin(this.yaw)),t.lookAt(this.look)}}const kx=["Chase","Runway side","Tower","Runway front","Landing gear","Wing","Overhead","Tracking"],Gx=new D;class Hx{constructor(){S(this,"view","Runway side");S(this,"pos",new D);S(this,"look",new D);S(this,"init",!1);S(this,"spotZ",-420)}reset(){this.init=!1}update(t,e,n,i){const r=Math.sin(e.heading),a=-Math.cos(e.heading),o=Math.cos(e.heading),l=Math.sin(e.heading),c=this.pos,h=this.look,d=Math.min(1,t.aspect);let u=38,f=!1,m=1;const v=Gx.set(e.x,e.y,e.z);switch(this.view){case"Chase":c.set(e.x-r*52,e.y+11,e.z-a*52),h.set(e.x+r*140,e.y+5,e.z+a*140);break;case"Runway side":{c.set(-70,2.1,this.spotZ),h.copy(v),h.y-=1;const g=c.distanceTo(v);u=vt(2*Math.atan(21/g/d)*180/Math.PI,3,70),f=!0;break}case"Tower":{c.set(-340,40.5,-640),h.copy(v),u=vt(2*Math.atan(26/c.distanceTo(v)/d)*180/Math.PI,2.5,40),f=!0;break}case"Runway front":{c.set(.6,1.6,Math.min(-650,e.z-420)),h.copy(v),u=vt(2*Math.atan(30/c.distanceTo(v)/d)*180/Math.PI,4,40),f=!0;break}case"Landing gear":c.set(e.x+o*8.5-r*3.5,e.y-2.3,e.z+l*8.5-a*3.5),h.set(e.x+o*1.5-r*1.5,e.y-3.2,e.z+l*1.5-a*1.5),u=44,m=.3,f=!0;break;case"Wing":c.set(e.x+o*2.6+r*3.5,e.y+1.1-e.roll*2.6,e.z+l*2.6+a*3.5),h.set(e.x+o*16-r*30,e.y-4-e.roll*16,e.z+l*16-a*30),u=62,m=.3,f=!0;break;case"Overhead":c.set(e.x-r*8,e.y+85,e.z-a*8),h.set(e.x+r*10,e.y,e.z+a*10),u=36;break;case"Tracking":{const g=i*.12+.6;c.set(e.x+Math.cos(g)*58,Math.max(e.y+6+5*Math.sin(i*.2),3),e.z+Math.sin(g)*58),h.copy(v),u=34;break}}f||!this.init?(t.position.copy(c),this.init=!0):t.position.lerp(c,1-Math.exp(-n*6)),t.position.y<1.2&&(t.position.y=1.2),(Math.abs(t.fov-u)>.01||t.near!==m)&&(t.fov=u,t.near=m,t.updateProjectionMatrix()),t.up.set(0,1,0),t.lookAt(h)}}const Do=54;class Vx{constructor(){S(this,"group",new Se);S(this,"wings",[]);S(this,"off",[]);S(this,"m",new Qt);S(this,"q",new Je);S(this,"e",new Qe(0,0,0,"YXZ"));S(this,"p",new D);S(this,"s",new D(1,1,1));const t=new gi({color:16052712,side:Ee});for(const n of[-1,1]){const i=new ue;i.setAttribute("position",new pe(new Float32Array([0,0,.45,n*2.1,0,.05,0,0,-.5,0,0,-.5,n*2.1,0,.05,n*1.2,0,-.35]),3));const r=new Zn(i,t,Do);r.frustumCulled=!1,this.wings.push(r),this.group.add(r)}const e=qe(4471);for(let n=0;n<Do;n++){const i=e()*Math.PI*2,r=Math.sqrt(e())*26;this.off.push(Math.cos(i)*r,(e()-.5)*16,Math.sin(i)*r,e()*6.28,.8+e()*.5)}this.group.visible=!1}update(t,e){if(this.group.visible=!!t,!!t){for(let n=0;n<Do;n++){const i=n*5,r=this.off[i+3],a=this.off[i+4],o=r+e*.25*a;this.p.set(t.x+this.off[i]+Math.sin(e*.5*a+r)*4,t.y+this.off[i+1]+Math.sin(e*.8+r)*1.5,t.z+this.off[i+2]+Math.cos(e*.45*a+r)*4);const l=Math.sin(e*7*a+r)*.6;for(let c=0;c<2;c++)this.e.set(0,o,(c===0?1:-1)*l),this.q.setFromEuler(this.e),this.m.compose(this.p,this.q,this.s),this.wings[c].setMatrixAt(n,this.m)}for(const n of this.wings)n.instanceMatrix.needsUpdate=!0}}}const An=220,gr=-8600,vr=-10200,ze=79,ws=81,od=["park","homes","shops","industry","towers","plaza"],Vi=0,Tr=1,In=2,Ni=3,ks=4,Gs=5,qi=[];qi[Vi]=[Vi,Tr,In,ks,Gs];qi[Tr]=[Tr,Vi,In];qi[In]=[In,Tr,Vi,Ni,ks,Gs];qi[Ni]=[Ni,In];qi[ks]=[ks,In,Gs,Vi];qi[Gs]=[Gs,ks,In,Vi];const Wx=qi.map(s=>s.reduce((t,e)=>t|1<<e,0)),Xx=63,$x=s=>{let t=0;for(let e=s;e;e&=e-1)t++;return t};let qx=null;function ld(s,t){return Math.min(di(s,t),di(s-100,t-100),di(s+100,t-100),di(s-100,t+100),di(s+100,t+100))}const Ol=(s,t)=>Math.abs(s)<950?0:Math.max(1-xe(450,1500,Math.hypot(s-Na.x,t-Na.z)),.42*(1-xe(300,800,Math.hypot(s-1900,t+1500))));function Yx(s=20261225){const t=ze*ws,e=new Int8Array(t).fill(-1),n=new Uint8Array(t),i=qe(s),r=new Float32Array(6);for(let h=0;h<ws;h++)for(let d=0;d<ze;d++){const u=gr+d*An,f=vr+h*An,m=h*ze+d;if(ld(u,f)<.05)continue;let v=Xx;Ol(u,f)<.06&&(v&=-49),n[m]=v}const a=[],o=[[1,0],[-1,0],[0,1],[0,-1]],l=h=>{for(a.push(h);a.length;){const d=a.pop(),u=d%ze,f=(d-u)/ze;let m=0;for(let v=0;v<6;v++)n[d]&1<<v&&(m|=Wx[v]);for(const[v,g]of o){const p=u+v,y=f+g;if(p<0||y<0||p>=ze||y>=ws)continue;const M=y*ze+p;if(!n[M]||e[M]>=0)continue;const x=n[M]&m;x!==n[M]&&(n[M]=x||1<<In,a.push(M))}}};let c=0;for(const[h,d]of[[4300,-5200],[5300,1300],[-5700,900],[3e3,-7700],[-4900,-7e3],[-6200,-3300]]){const u=Math.round((h-gr)/An),f=Math.round((d-vr)/An),m=f*ze+u;!n[m]||!(n[m]&1<<Ni)||(e[m]=Ni,n[m]=1<<Ni,l(m),c++)}for(;;){let h=-1,d=99,u=0;for(let P=0;P<t;P++){if(!n[P]||e[P]>=0)continue;const A=$x(n[P]);A<d?(d=A,h=P,u=1):A===d&&i()<1/++u&&(h=P)}if(h<0)break;const f=h%ze,m=(h-f)/ze,v=gr+f*An,g=vr+m*An,p=Ol(v,g),y=Math.hypot(v,g+1400)>4300;r[Vi]=.5,r[Tr]=1.9*(1-p),r[In]=.55+1.4*p,r[Ni]=p>.05?0:y?.3:.05,r[ks]=7*p*p,r[Gs]=3.5*p;for(const[P,A]of o){const E=f+P,L=m+A;if(E<0||L<0||E>=ze||L>=ws)continue;const b=e[L*ze+E];b>=0&&(r[b]*=[2.1,1.6,1.7,2.3,2.4,1.8][b])}let M=0;for(let P=0;P<6;P++)n[h]&1<<P||(r[P]=0),M+=r[P];let x=In;if(M>0){let P=i()*M;for(let A=0;A<6;A++)if(P-=r[A],r[A]>0&&P<=0){x=A;break}}else for(let P=0;P<6;P++)if(n[h]&1<<P){x=P;break}e[h]=x,n[h]=1<<x,l(h),c++}return{zone:e,steps:c}}function cd(){return qx??(qx=Yx())}function Zx(s,t){const e=Math.round((s-gr)/An),n=Math.round((t-vr)/An);if(e<0||n<0||e>=ze||n>=ws)return null;const i=cd().zone[n*ze+e];return i<0?null:od[i]}const Ve=-1.6,Hs=4107;function gc(s,t){const e=1-xe(820,1350,Math.abs(s-90)),n=xe(-4100,-3600,t)*(1-xe(40,120,t));return e*n}function Bl(s){return 600+46*Hi(s/340,3.3,3,Hs+5)+26*Ha(s/90,9.1,Hs+6)}function Fi(s,t){const e=Hi(t/900,s/900,3,Hs+9),n=1-xe(2150+420*e,3150+420*e,Math.abs(s)),i=xe(Bl(s),Bl(s)+85,t),r=1-xe(6300,7100,t+500*e);return i*n*r}const Xa=330,vc=24,hd=-430,Wn=0,Na={x:-2300,z:-3300},ud=(s,t)=>s>-520&&s<820&&t>-3450&&t<170;function di(s,t){return ud(s,t)||Math.abs(t-Xa)<vc+26||Math.abs(s)<150&&t>0&&t<700||t>Bl(s)-60&&Fi(s,t+60)>0||Fi(s,t)>0?0:1-xe(5600,8600,Math.hypot(s,t+1400))}function zl(s,t){return Zx(s,t)==="park"}function Ke(s,t){const e=gc(s,t),n=Fi(s,t);if(e>=.9999&&n<=0)return 0;const i=Math.hypot(s,t+1400);let r=Wn+xe(9500,17e3,i)*(30+150*(.5+.5*Hi(s/3200,t/3200,3,Hs+3)));return r=_e(r,0,e),n>0&&(r=_e(r,-26-10*Hi(s/500,t/500,2,Hs+10),n)),r}function dd(s,t,e,n){if(e<Ve+1.6||e>1180||n>.5||Math.abs(s-90)<760&&t>-3550&&t<60||Math.abs(s)<95&&t>=60&&t<400||Math.abs(t-Xa)<vc+30)return 0;if(di(s,t)>.04)return zl(s,t)?.7:0;if(Math.hypot(s,t+1400)<5600)return Math.abs(s)<500&&t>0?0:.06;const i=Hi(s/520,t/520,3,Hs+20);let r=xe(-.42,-.02,i);r*=1-xe(880,1180,e),r*=1-xe(.3,.5,n);const a=1-xe(1200,3200,Math.hypot(s,t+1200));return vt(r*(.8+.2*a)+.25*a*xe(-.6,0,i),0,1)}const Io=ne.width/2;function Kx(s,t){if(t<=0&&t>=-2800&&Math.abs(s)<=Io)return{h:0,surface:"runway"};if(t<=60&&t>=-2860&&Math.abs(s)<=Io+7.5)return{h:0,surface:"paved"};if(s>Io&&s<180&&(Math.abs(t+62)<20||Math.abs(t+950)<20||Math.abs(t+1400)<20||Math.abs(t+1850)<20||Math.abs(t+2738)<20))return{h:0,surface:"paved"};const e=Ke(s,t);return e<Ve?{h:Ve,surface:"water"}:gc(s,t)>.98?Math.abs(s-180)<11.5&&t<-40&&t>-2760?{h:0,surface:"paved"}:s>230&&s<430&&t<-520&&t>-1280?{h:0,surface:"paved"}:{h:e,surface:"grass"}:{h:e,surface:e>40?"terrain":"grass"}}function Rn(s,t,e,n,i,r,a,o,l){const c=new $i(s,t,e).toNonIndexed();c.translate(n,i,r);const h=c.getAttribute("position").count,d=new Float32Array(h*3);for(let u=0;u<h;u++)d[u*3]=a,d[u*3+1]=o,d[u*3+2]=l;return c.setAttribute("color",new pe(d,3)),c}function jx(){const s=[[-.85,-1.35],[.85,-1.35],[-.85,1.35],[.85,1.35]].map(([t,e])=>Rn(.28,.66,.66,t,.33,e,.04,.04,.04));return Va([Rn(1.85,.62,4.5,0,.62,0,1,1,1),Rn(1.66,.55,2.3,0,1.2,.25,.16,.2,.26),Rn(1.5,.14,.06,0,.72,-2.26,3,3,2.6),Rn(1.5,.12,.06,0,.78,2.26,3,.15,.1),...s])}function Jx(){const s=[[-1.1,-4.6],[1.1,-4.6],[-1.1,2.2],[1.1,2.2],[-1.1,3.6],[1.1,3.6]].map(([t,e])=>Rn(.35,1,1,t,.5,e,.04,.04,.04));return Va([Rn(2.5,2.9,10,0,2.4,1.2,1,1,1),Rn(2.4,2.3,2.2,0,1.75,-5.2,.5,.52,.56),Rn(2,.18,.06,0,.95,-6.32,3,3,2.6),Rn(2.2,.16,.06,0,1.1,6.22,3,.15,.1),...s])}const Uo=7600,No=3300,ua=[15921906,14277340,1842464,2829875,9080210,11735579,2047882,10263708,15196884,3104068,15790320,4474960];class Qx{constructor(t=300,e=46,n=26){S(this,"group",new Se);S(this,"meshes");S(this,"cars",[]);S(this,"m",new Qt);S(this,"q",[new Je,new Je,new Je,new Je]);S(this,"p",new D);S(this,"one",new D(1.3,1.3,1.3));const i=new Xt({vertexColors:!0,roughness:.45,metalness:.35}),r=new Zn(jx(),i,t+n),a=new Zn(Jx(),i,e);this.meshes=[r,a];const o=new D(0,1,0);[-Math.PI/2,Math.PI/2,0,Math.PI].forEach((d,u)=>this.q[u].setFromAxisAngle(o,d));const l=qe(5150),c=new Nt;let h=0;for(let d=0;d<t+e;d++){const u=d>=t,f=l()<.5?1:-1,m=u?2+Math.floor(l()*2):Math.floor(l()*4),v=u?24+l()*3:33-m*2.2+l()*3;this.cars.push({mesh:u?1:0,idx:u?d-t:h++,road:0,lane:m,dir:f,s0:l()*Uo,v}),c.setHex(u?[16053492,15328472,2903962,11871007,16237873][Math.floor(l()*5)]:ua[Math.floor(l()*ua.length)]),(u?a:r).setColorAt(u?d-t:h-1,c)}for(let d=0;d<n;d++){const u=l()<.5?1:-1;this.cars.push({mesh:0,idx:h++,road:1,lane:Math.floor(l()*2),dir:u,s0:l()*No,v:15+l()*5}),c.setHex(ua[Math.floor(l()*ua.length)]),r.setColorAt(h-1,c)}for(const d of this.meshes)d.frustumCulled=!1,d.castShadow=!0,this.group.add(d);this.update(0)}update(t){for(const e of this.cars){let n;if(e.road===0){const i=(e.s0+e.v*t)%Uo-Uo/2;this.p.set(e.dir*i,Wn+.14,Xa+e.dir*(3+e.lane*6)),n=e.dir>0?0:1}else{const i=(e.s0+e.v*t)%No-No/2;this.p.set(hd+e.dir*(1.9+e.lane*3.75),.12,-1550-e.dir*i),n=e.dir>0?2:3}this.m.compose(this.p,this.q[n],this.one),this.meshes[e.mesh].setMatrixAt(e.idx,this.m)}for(const e of this.meshes)e.instanceMatrix.needsUpdate=!0}}function t_(s){const t=new Xt({vertexColors:!0,roughness:.85,metalness:0,envMapIntensity:.9});return t.onBeforeCompile=e=>{e.uniforms.uNight=s.uNight,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 info;
varying vec3 vWPos; varying vec3 vWN; varying vec2 vInfo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = position; vWN = normal; vInfo = info;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uNight; varying vec3 vWPos; varying vec3 vWN; varying vec2 vInfo;
        float win; vec3 roomGlow; float wallH; float wallRough;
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
        // procedural noise: every bay of the facade gets its own shade and its own roughness
        float bay = h13(vec3(floor(g), floor(vInfo.y * 61.0)));
        wallCol *= streak * (0.9 + 0.2 * bay) * (1.0 - 0.12 * (1.0 - blur) * smoothstep(0.06, 0.0, f.y));
        wallRough = 0.55 + 0.4 * h13(vec3(floor(g) + 3.7, floor(vInfo.y * 61.0)));
        // height field for bump mapping: windows are set back into the wall, panels have joints
        vec2 pj = abs(fract(g * vec2(1.0, 1.0)) - 0.5);
        wallH = (-0.1 * win - 0.02 * smoothstep(0.47, 0.5, max(pj.x, pj.y))) * (1.0 - blur);
        diffuseColor.rgb *= mix(wallCol, inside, win);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(wallRough, 0.07, win);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // bump mapping from the height field (screen-space derivatives)
          vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
          float dhx = dFdx(wallH), dhy = dFdy(wallH);
          vec3 b1 = cross(dpy, normal), b2 = cross(normal, dpx);
          float det = dot(dpx, b1);
          normal = normalize(abs(det) * normal - sign(det) * (dhx * b1 + dhy * b2));
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += roomGlow;`)},t}class e_{constructor(){S(this,"group",new Se);S(this,"uniforms",{uNight:{value:0}});S(this,"zones",{});S(this,"count",0);const t=qe(8812),e=[],n=[],i=[],r=[],a=[],o=[],l=[],c=[],h=[],d=[],u=[],f=(F,G,X,N,Y,B,st,dt,mt,H,gt)=>{const V=F.length/3;F.push(N,dt,Y,B,dt,Y,B,dt,st,N,dt,st);for(let $=0;$<4;$++)G.push(mt,H,gt);X.push(V,V+2,V+1,V,V+3,V+2)},m=(F,G,X,N,Y,B,st=0)=>{const dt=Wn-.5,mt=Wn+Y,H=F-X/2,gt=F+X/2,V=G-N/2,$=G+N/2,ct=[[H,$,gt,$,0,1,X],[gt,$,gt,V,1,0,N],[gt,V,H,V,0,-1,X],[H,V,H,$,-1,0,N]],K=t();for(const[xt,_t,St,J,at,I,pt]of ct){const et=e.length/3;e.push(xt,dt,_t,St,dt,J,St,mt,J,xt,mt,_t),i.push(st,K,st,K,st,K,st,K);for(let yt=0;yt<4;yt++)n.push(at,0,I),r.push(B[0],B[1],B[2]);a.push(et,et+1,et+2,et,et+2,et+3)}const ht=.3+.16*K;f(o,l,c,H,V,gt,$,mt,ht,ht,ht*1.04),this.count++},v=cd();for(let F=0;F<ze;F++)for(let G=0;G<ws;G++){const X=v.zone[G*ze+F];if(X<0)continue;const N=od[X];if(this.zones[N]=(this.zones[N]??0)+1,N==="park")continue;const Y=gr+F*An,B=vr+G*An,st=ld(Y,B),dt=Ol(Y,B),mt=Math.abs(Y)<950,H=Math.hypot(Y,B+1400)>4200,gt=N==="homes"?[.24+t()*.05,.33+t()*.06,.18]:N==="plaza"?[.46,.44,.4]:N==="industry"?[.27,.27,.28]:[.31,.31,.32];if(f(h,d,u,Y-99,B-99,Y+99,B+99,Wn+.06,gt[0],gt[1],gt[2]),N==="plaza"){const ct=.6+t()*.3;m(Y+(t()-.5)*60,B+(t()-.5)*60,34,34,70+dt*200*t(),[ct*.7,ct*.85,ct],1);continue}const V=N==="industry"?1:N==="homes"&&!H?3:H&&N!=="towers"?1:2,$=198/V;for(let ct=0;ct<V;ct++)for(let K=0;K<V;K++){if(N!=="towers"&&t()>.4+st*.6)continue;const ht=Y-99+$*(ct+.5),xt=B-99+$*(K+.5);let _t,St,J,at=0,I;if(N==="towers"){_t=45+dt*(40+Math.pow(t(),1.6)*250),St=$*(.38+t()*.22),J=$*(.38+t()*.22);const pt=.55+t()*.35;at=t()<.6?1:.35,I=at>.5?[pt*.72,pt*.86,pt]:[pt,pt*.97,pt*.92]}else if(N==="shops"){_t=mt?12+t()*10:16+t()*38,St=$*(.42+t()*.25),J=$*(.42+t()*.25);const pt=.6+t()*.3;I=[pt,pt*.95,pt*.88],at=t()<.3?.7:.1}else if(N==="industry"){_t=9+t()*7,St=$*(.6+t()*.25),J=$*(.5+t()*.3);const pt=.66+t()*.25;I=[pt*.95,pt,pt*1.03]}else _t=6.6+Math.floor(t()*3)*3.3,St=$*(.42+t()*.25),J=$*(.42+t()*.25),I=[.66+t()*.28,.54+t()*.25,.42+t()*.22];m(ht+(t()-.5)*$*.12,xt+(t()-.5)*$*.12,St,J,_t,I,at)}}const g=(F,G,X,N,Y)=>{const B=new ue;return B.setAttribute("position",new qt(F,3)),B.setAttribute("color",new qt(G,3)),N?B.setAttribute("normal",new qt(N,3)):B.setAttribute("normal",new qt(new Float32Array(F.length).map((st,dt)=>dt%3===1?1:0),3)),Y&&B.setAttribute("info",new qt(Y,2)),B.setIndex(X),B},p=t_(this.uniforms),y=new Xt({vertexColors:!0,roughness:.95}),M=new Jt(g(h,d,u),new Xt({vertexColors:!0,roughness:.95,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));M.receiveShadow=!0,this.group.add(new Jt(g(e,r,a,n,i),p),new Jt(g(o,l,c),y),M);const x=new Xt({color:13223613,roughness:.8}),P=Na.x-380,A=Na.z+520,E=new Jt(new Kn(6,13,330,12),x);E.position.set(P,Wn+165,A);const L=new Jt(new Kn(24,15,22,20),new Xt({color:9410723,roughness:.4,metalness:.5}));L.position.set(P,Wn+300,A);const b=new Jt(new Kn(.8,3.5,120,6),x);b.position.set(P,Wn+390,A),this.group.add(E,L,b);const _=(F,G)=>{const X=bn(256,64,N=>{N.fillStyle="#34363a",N.fillRect(0,0,256,64);const Y=G*2;for(let B=1;B<Y;B++){const st=B/Y*256;B===G?(N.fillStyle="#b9b9b0",N.fillRect(st-5,0,10,64)):(N.fillStyle="#e8e8e2",N.fillRect(st-1.5,0,3,30))}N.fillStyle="#e8e8e2",N.fillRect(3,0,3,64),N.fillRect(250,0,3,64)});return X.wrapT=Us,X.repeat.set(1,F/24),X.anisotropy=8,new Xt({map:X,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})},C=new Jt(new ln(vc*2,9e3),_(9e3,4));C.rotation.set(-Math.PI/2,0,Math.PI/2),C.position.set(0,Wn+.12,Xa);const U=new Jt(new ln(15,3500),_(3500,2));U.rotation.x=-Math.PI/2,U.position.set(hd,.1,-1550),C.receiveShadow=U.receiveShadow=!0,this.group.add(C,U)}setNight(t){this.uniforms.uNight.value=t}}const or=26e3,n_=[["NORDIC 52",-18e3,9e3,1.9,210,9400],["POLAR 908",14e3,-2e4,-2.6,190,7300],["LAKEAIR 12",6e3,16e3,.3,120,2400],["KESTREL 77",-9e3,-15e3,1.1,150,4300],["SUMMIT 340",2e4,4e3,-1.3,170,5800],["CARGO 6",-3e3,22e3,-.4,130,3100]],Xh=s=>((s+or)%(2*or)+2*or)%(2*or)-or;function i_(s,t=[]){t.length=0;for(const[e,n,i,r,a,o]of n_)t.push({id:e,x:Xh(n+Math.sin(r)*a*s),z:Xh(i-Math.cos(r)*a*s),alt:o,heading:r});return t}function Fo(s,t){const e=t.x-s.x,n=t.z-s.z,i=Math.sin(s.heading),r=Math.cos(s.heading);return{x:e*r+n*i,y:e*i-n*r}}const da=118;class s_{constructor(t){S(this,"root");S(this,"g");S(this,"last",-1);this.root=document.createElement("canvas"),this.root.id="radar";const e=Math.min(3,window.devicePixelRatio||1);this.root.width=this.root.height=da*e,this.g=this.root.getContext("2d"),this.g.scale(e,e),t.appendChild(this.root)}show(t){this.root.classList.toggle("on",t)}draw(t,e,n,i){if(t-this.last<.1&&t>=this.last)return;this.last=t;const r=this.g,a=da/2,o=a-3,l=o/i;r.clearRect(0,0,da,da),r.save(),r.beginPath(),r.arc(a,a,o,0,7),r.fillStyle="rgba(6,18,34,0.42)",r.fill(),r.strokeStyle="rgba(255,255,255,0.45)",r.lineWidth=1,r.stroke(),r.clip(),r.beginPath(),r.arc(a,a,o/2,0,7),r.strokeStyle="rgba(255,255,255,0.2)",r.stroke();const c=t*1.6;r.beginPath(),r.moveTo(a,a),r.lineTo(a+Math.sin(c)*o,a-Math.cos(c)*o),r.strokeStyle="rgba(120,255,170,0.28)",r.stroke();const h=Fo(e,{x:0,z:0}),d=Fo(e,{x:0,z:-2800});r.beginPath(),r.moveTo(a+h.x*l,a-h.y*l),r.lineTo(a+d.x*l,a-d.y*l),r.strokeStyle="#fff",r.lineWidth=2.5,r.stroke(),r.font="600 8px system-ui, sans-serif",r.textAlign="center";for(const u of n){const f=Fo(e,u);let m=f.x*l,v=-f.y*l;const g=Math.hypot(m,v);if(g>o-5){if(!u.near)continue;m*=(o-5)/g,v*=(o-5)/g}const p=u.near||Math.hypot(f.x,f.y)<2500&&Math.abs(u.alt-e.y)<400;r.fillStyle=p?"#ff9a3d":"#8dffb5",r.beginPath(),r.moveTo(a+m,a+v-4),r.lineTo(a+m+4,a+v),r.lineTo(a+m,a+v+4),r.lineTo(a+m-4,a+v),r.closePath(),r.fill();const y=Math.round(Math.max(0,u.alt)/Un/100);r.fillText(`${u.id.split(" ")[0].slice(0,3)}${u.id.split(" ")[1]??""} ${String(y).padStart(2,"0")}`,a+m,a+v+(v>o-22?-7:13))}r.restore(),r.fillStyle="#fff",r.beginPath(),r.moveTo(a,a-6),r.lineTo(a+4.5,a+5),r.lineTo(a,a+2.5),r.lineTo(a-4.5,a+5),r.closePath(),r.fill()}}const xc="flare.flight.v1";function r_(s=Date.now()){try{const t=JSON.parse(localStorage.getItem(xc)??"null");return!t||typeof t.landAt!="number"?null:s-t.landAt>24*36e5?(kl(),null):t}catch{return null}}function $h(s){try{localStorage.setItem(xc,JSON.stringify(s))}catch{}return s}function kl(){try{localStorage.removeItem(xc)}catch{}}const ba=5600,xr=120,qh=2300,a_=0,o_=-1400,l_=Math.atan(xr*xr/(ba*Ii));function Ta(s){const t=xr/ba*s;return{t:s,x:a_-ba*Math.cos(t),y:qh+6*Math.sin(s*.21),z:o_-ba*Math.sin(t),heading:Math.atan2(Math.sin(t),Math.cos(t)),pitch:2.5*Lt+.4*Lt*Math.sin(s*.33),roll:l_+1.2*Lt*Math.sin(s*.27),aileron:0,elevator:0,rudder:0,flaps:0,spoilers:0,reverser:0,gear:[0,0,0],wheelSpin:[0,0,0],slip:0,n1:.62,ias:xr,gs:xr,vs:0,agl:qh,onGround:!1,windX:0,windZ:0}}function c_(s){const t=Math.max(0,Math.ceil(s/1e3)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=t%60;return e>0?`${e}:${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`:`${n}:${String(i).padStart(2,"0")}`}const Yh=36,h_=13,u_=26,Zh=9,Kh=[{id:"KESTREL 414",text:"Flare 220, traffic, twelve o clock, opposite direction, just above you. Maintain your altitude.",turn:Math.PI,v:140,side:-40,up:100,ahead:0},{id:"SUMMIT 185",text:"Flare 220, faster traffic passing on your right, same direction. Maintain speed and heading.",turn:.02,v:165,side:46,up:36,ahead:0},{id:"LAKEAIR 731",text:"Flare 220, traffic crossing left to right, just below you. Maintain your altitude.",turn:.5,v:130,side:0,up:-60,ahead:220}];function jh(s,t={id:"",text:"",t0:0,x:0,y:0,z:0,heading:0,visible:!1}){const e=Math.floor((s-Zh)/Yh),n=Zh+e*Yh;if(t.visible=e>=0&&s-n<u_,e<0)return t;const i=Kh[e%Kh.length],r=n+h_,a=Ta(r),o=a.heading+i.turn,l=Math.sin(a.heading),c=-Math.cos(a.heading),h=Math.cos(a.heading),d=Math.sin(a.heading);return t.id=i.id,t.text=i.text,t.t0=n,t.heading=o,t.x=a.x+h*i.side+l*i.ahead+Math.sin(o)*i.v*(s-r),t.z=a.z+d*i.side+c*i.ahead-Math.cos(o)*i.v*(s-r),t.y=a.y+i.up,t}function un(s){const t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstElementChild}const ee=(s,t)=>s.querySelector(t),fd='<svg viewBox="0 0 76 52" fill="none"><path d="M4 40 L50 8 L72 6 L40 30 Z" fill="#ff6b1a"/><path d="M4 40 L40 30 L58 42 Z" fill="#f5f7fa"/><path d="M8 48 Q38 50 70 34" stroke="#f5f7fa" stroke-width="3" stroke-linecap="round"/></svg>',Ne={stats:'<svg viewBox="0 0 24 24"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>',sound:'<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',mute:'<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4zM17 9l5 6M22 9l-5 6"/></svg>',settings:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',help:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17h.01"/></svg>',camera:'<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',recal:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/></svg>',wind:'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"><path d="M12 20V5M6 11l6-6 6 6"/></svg>'};function Ai(s,t,e=2200){const n=un(`<div class="toast">${t}</div>`);s.appendChild(n),requestAnimationFrame(()=>n.classList.add("on")),setTimeout(()=>{n.classList.remove("on"),setTimeout(()=>n.remove(),400)},e)}const d_='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="9" r="5"/><path d="M14 44 V26 a10 10 0 0 1 20 0 V44"/><path d="M15 22 L34 38"/><rect x="20" y="29" width="9" height="7" rx="1.5" fill="currentColor" stroke="none"/></svg>';class f_{constructor(t,e){S(this,"root");S(this,"flight",null);S(this,"ready",!1);S(this,"shownAt",0);S(this,"beltOn",!0);S(this,"autoOff",!1);S(this,"towerUntil",0);this.h=e,this.root=un(`<div id="cruise" class="screen">
      <div class="c-top">
        <div class="c-tag" data-f="tag">AUTOPILOT</div>
        <div class="c-clock" data-f="clock">2:00</div>
        <div class="c-label" data-f="label"></div>
      </div>
      <button class="c-belt" data-a="belt" aria-label="Seatbelt sign">${d_}</button>
      <div class="c-score" data-f="score"></div>
      <div class="c-bottom">
        <button class="btn primary big" data-a="descend">START DESCENT</button>
        <button class="btn primary big" data-a="retry">TRY AGAIN</button>
        <button class="btn ghost" data-a="menu">MENU</button>
        <div class="c-links"><button class="link" data-a="skip">Skip wait</button><button class="link" data-a="end">End flight</button></div>
      </div>
    </div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const i=n.target.closest("[data-a]");i&&(i.dataset.a==="belt"?this.setBelt(!this.beltOn):e[i.dataset.a]())})}f(t){return ee(this.root,`[data-f="${t}"]`)}setBelt(t,e=!0){this.beltOn=t,this.root.classList.toggle("belt",t),e&&this.h.belt(t)}show(t){this.flight=t,this.ready=!1,this.shownAt=performance.now(),this.autoOff=!1,this.root.classList.remove("failed","ready"),this.setBelt(!0,!1);const e=t.score,n=e.items.filter(i=>i.points<i.max).sort((i,r)=>i.points/i.max-r.points/r.max)[0];this.f("score").textContent=`TAKE-OFF ${e.total} · ${n?n.note:e.rating}`,this.f("score").classList.remove("gone"),this.update(Date.now()),this.root.classList.add("on")}showFailed(t){this.flight=null,this.root.classList.remove("ready","belt"),this.root.classList.add("failed","on"),this.f("tag").textContent="TAKE-OFF FAILED",this.f("clock").textContent=t,this.f("label").textContent='Stay on the centreline, wait for "rotate", then tilt back.',this.f("score").textContent=""}tower(t){this.f("label").textContent=t,this.root.classList.add("talk"),this.towerUntil=performance.now()+8e3}hide(){this.root.classList.remove("on")}update(t){const e=this.flight;if(!e)return!1;const n=e.landAt-t,i=n<=0;this.f("tag").textContent=i?"TIME TO LAND":"AUTOPILOT · LANDS IN",this.f("clock").textContent=i?"NOW":c_(n),performance.now()>this.towerUntil&&(this.f("label").textContent="",this.root.classList.remove("talk")),this.root.classList.toggle("ready",i);const r=performance.now()-this.shownAt;!i&&!this.autoOff&&r>5e3&&(this.autoOff=!0,this.beltOn&&this.setBelt(!1)),r>9e3&&this.f("score").classList.add("gone");const a=i&&!this.ready;return a&&!this.beltOn&&this.setBelt(!0),this.ready=i,a}}class p_{constructor(t){S(this,"calibrated",!1);S(this,"needsRecalibration",!1);this.motion=t;const e=()=>{this.calibrated&&(this.needsRecalibration=!0)};window.addEventListener("orientationchange",e),screen.orientation?.addEventListener?.("change",e)}async calibrate(){const t=await this.motion.requestPermission();return t==="active"&&(this.motion.calibrate(),this.calibrated=!0,this.needsRecalibration=!1),t}recalibrate(){return this.motion.status!=="active"?!1:(this.motion.calibrate(),this.calibrated=!0,this.needsRecalibration=!1,!0)}}class m_{constructor(){S(this,"roll",0);S(this,"pitch",0);S(this,"active",!1);S(this,"keys",new Set);S(this,"onAction",()=>{});window.addEventListener("keydown",t=>{if(t.target?.tagName==="INPUT")return;const e=t.key.length===1?t.key.toLowerCase():t.key;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e)&&t.preventDefault(),!t.repeat&&(this.keys.add(e),e==="r"?this.onAction("restart"):e==="p"||e==="Escape"?this.onAction("pause"):e==="c"?this.onAction("camera"):e==="`"&&this.onAction("dev"),["a","d","w","s","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&(this.active=!0))}),window.addEventListener("keyup",t=>this.keys.delete(t.key.length===1?t.key.toLowerCase():t.key)),window.addEventListener("blur",()=>this.keys.clear())}update(t){const e=(...a)=>a.some(o=>this.keys.has(o)),n=(e("d","ArrowRight")?1:0)-(e("a","ArrowLeft")?1:0),i=(e("s","ArrowUp")?1:0)-(e("w","ArrowDown")?1:0),r=(a,o)=>{const l=o===0?3.2:1.7;return vt(a+vt(o-a,-l*t,l*t),-1,1)};this.roll=r(this.roll,n),this.pitch=r(this.pitch,i*.8)}}function Gl(s,t){return[s[3]*t[0]+s[0]*t[3]+s[1]*t[2]-s[2]*t[1],s[3]*t[1]-s[0]*t[2]+s[1]*t[3]+s[2]*t[0],s[3]*t[2]+s[0]*t[1]-s[1]*t[0]+s[2]*t[3],s[3]*t[3]-s[0]*t[0]-s[1]*t[1]-s[2]*t[2]]}function g_(s,t,e,n){const i=t*Lt,r=s*Lt,a=-e*Lt,o=Math.cos(i/2),l=Math.cos(r/2),c=Math.cos(a/2),h=Math.sin(i/2),d=Math.sin(r/2),u=Math.sin(a/2);let f=[h*l*c+o*d*u,o*d*c-h*l*u,o*l*u-h*d*c,o*l*c+h*d*u];f=Gl(f,[-Math.SQRT1_2,0,0,Math.SQRT1_2]);const m=-n*Lt/2;return Gl(f,[0,0,Math.sin(m),Math.cos(m)])}function v_(s){const t=-s[0],e=-s[1],n=-s[2],i=s[3];return[2*(t*e-i*n),1-2*(t*t+n*n),2*(e*n+i*t)]}function x_(s){return{roll:-Math.asin(Math.max(-1,Math.min(1,s[0]))),pitch:-Math.atan2(s[2],s[1])}}function __(s,t){return Gl([-s[0],-s[1],-s[2],s[3]],t)}function Jh(s,t,e,n){const i=Math.abs(s);if(i<=t)return 0;const r=Math.min(1,(i-t)/(e-t)*n);return Math.sign(s)*(.6*r+.4*r*r*r)}function y_(){const s=screen.orientation;if(s&&typeof s.angle=="number")return s.angle;const t=window.orientation;return typeof t=="number"?(t+360)%360:0}class M_{constructor(){S(this,"status","unknown");S(this,"sensitivity",1);S(this,"invertPitch",!1);S(this,"rollDeg",0);S(this,"pitchDeg",0);S(this,"samples",0);S(this,"q",[0,0,0,1]);S(this,"neutralQ",[0,0,0,1]);S(this,"rawRoll",0);S(this,"rawPitch",0);S(this,"fRoll",0);S(this,"fPitch",0);S(this,"nRoll",0);S(this,"nPitch",0);S(this,"lastT",0);S(this,"rejected",0);S(this,"listening",!1);S(this,"simulated",!1);S(this,"onEvent",t=>{this.simulated||t.beta===null||t.gamma===null||this.ingest(t.alpha??0,t.beta,t.gamma,y_(),performance.now()/1e3)})}get supported(){return typeof window<"u"&&"DeviceOrientationEvent"in window}async requestPermission(){if(!this.supported)return this.status="unsupported";const t=DeviceOrientationEvent;try{if(typeof t.requestPermission=="function"&&await t.requestPermission()!=="granted")return this.status="denied"}catch{return this.status="denied"}this.listening||(window.addEventListener("deviceorientation",this.onEvent,!0),this.listening=!0),this.status!=="active"&&(this.status="waiting");const e=this.samples;return await new Promise(n=>setTimeout(n,900)),this.samples===e&&!this.simulated?this.status="unsupported":this.status="active"}ingest(t,e,n,i,r){this.q=g_(t,e,n,i);const a=x_(v_(this.q)),o=a.roll/Lt,l=a.pitch/Lt;if(this.samples>0&&this.rejected<3&&(Math.abs(o-this.rawRoll)>Ei.spikeDeg||Math.abs(l-this.rawPitch)>Ei.spikeDeg)){this.rejected++;return}this.rejected=0,this.rawRoll=o,this.rawPitch=l;const c=this.samples?Math.min(.1,Math.max(.001,r-this.lastT)):1;this.lastT=r;const h=this.samples?1-Math.exp(-c/Ei.smoothingTau):1;this.fRoll+=(o-this.fRoll)*h,this.fPitch+=(l-this.fPitch)*h,this.samples++,this.status==="waiting"&&(this.status="active"),this.rollDeg=this.fRoll-this.nRoll,this.pitchDeg=S_(this.fPitch-this.nPitch)}calibrate(){this.neutralQ=[...this.q],this.fRoll=this.rawRoll,this.fPitch=this.rawPitch,this.nRoll=this.fRoll,this.nPitch=this.fPitch,this.rollDeg=this.pitchDeg=0}relative(){return __(this.neutralQ,this.q)}read(){const t=Jh(this.pitchDeg,Ei.deadZoneDeg,Ei.pitchRangeDeg,this.sensitivity);return{roll:Jh(this.rollDeg,Ei.deadZoneDeg,Ei.rollRangeDeg,this.sensitivity),pitch:this.invertPitch?-t:t}}simulate(t){this.simulated=t,t&&(this.status="active")}dispose(){this.listening&&window.removeEventListener("deviceorientation",this.onEvent,!0),this.listening=!1}}function S_(s){return((s+180)%360+360)%360-180}class w_{constructor(t){S(this,"roll",0);S(this,"pitch",0);S(this,"invertPitch",!1);S(this,"el");S(this,"knob");S(this,"id",null);S(this,"ox",0);S(this,"oy",0);S(this,"radius",70);S(this,"enabled",!1);S(this,"down",t=>{!this.enabled||this.id!==null||t.target.closest("button, .panel, input, select")||(this.id=t.pointerId,this.ox=t.clientX,this.oy=t.clientY,this.el.style.left=this.ox+"px",this.el.style.top=this.oy+"px",this.el.style.display="block",this.el.classList.remove("idle"),t.preventDefault())});S(this,"move",t=>{if(t.pointerId!==this.id)return;let e=t.clientX-this.ox,n=t.clientY-this.oy;const i=Math.hypot(e,n);i>this.radius&&(e*=this.radius/i,n*=this.radius/i),this.knob.style.transform=`translate(calc(-50% + ${e}px), calc(-50% + ${n}px))`;const r=o=>Math.sign(o)*Math.pow(Math.abs(o),1.4);this.roll=vt(r(e/this.radius),-1,1);const a=vt(r(n/this.radius),-1,1);this.pitch=this.invertPitch?-a:a});S(this,"up",t=>{t.pointerId===this.id&&this.release()});this.host=t,this.el=document.createElement("div"),this.el.className="joystick",this.knob=document.createElement("div"),this.knob.className="joystick-knob",this.el.appendChild(this.knob),t.appendChild(this.el),t.addEventListener("pointerdown",this.down),window.addEventListener("pointermove",this.move),window.addEventListener("pointerup",this.up),window.addEventListener("pointercancel",this.up)}setEnabled(t){this.enabled=t,t||this.release(),this.el.classList.toggle("idle",t),t&&this.id===null&&this.park()}park(){this.el.style.left=`calc(100% - ${this.radius+46}px - env(safe-area-inset-right))`,this.el.style.top=`calc(100% - ${this.radius+40}px - env(safe-area-inset-bottom))`,this.el.style.display=this.enabled?"block":"none",this.knob.style.transform="translate(-50%, -50%)"}release(){this.id=null,this.roll=this.pitch=0,this.el.classList.add("idle"),this.park()}dispose(){this.host.removeEventListener("pointerdown",this.down),window.removeEventListener("pointermove",this.move),window.removeEventListener("pointerup",this.up),window.removeEventListener("pointercancel",this.up),this.el.remove()}}class b_{constructor(t){S(this,"motion",new M_);S(this,"keyboard",new m_);S(this,"touch");S(this,"calibration");S(this,"mode","touch");this.touch=new w_(t),this.calibration=new p_(this.motion)}setMode(t){this.mode=t}setFlying(t){this.touch.setEnabled(t&&this.mode!=="motion")}setOptions(t){this.motion.sensitivity=t.sensitivity,this.motion.invertPitch=t.invertPitch,this.touch.invertPitch=t.invertPitch}read(t){this.keyboard.update(t);let e=this.keyboard.pitch,n=this.keyboard.roll;if(this.mode==="motion"&&this.motion.status==="active"){const i=this.motion.read();e+=i.pitch,n+=i.roll}else e+=this.touch.pitch,n+=this.touch.roll;return{pitch:Math.max(-1,Math.min(1,e)),roll:Math.max(-1,Math.min(1,n)),throttle:null}}}function fi(s,t,e){let n=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Er(s,t,e,n){const i=Math.floor(s),r=Math.floor(t),a=s-i,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=v=>(v%e+e)%e,d=fi(h(i),h(r),n),u=fi(h(i+1),h(r),n),f=fi(h(i),h(r+1),n),m=fi(h(i+1),h(r+1),n);return d+(u-d)*l+(f-d)*c+(d-u-f+m)*l*c}function jn(s,t,e,n,i){let r=0,a=.5,o=0;for(let l=0;l<n;l++)r+=a*Er(s,t,e,i+l),o+=a,a*=.5,s*=2,t*=2,e*=2;return r/o}function $a(s,t,e){const n=new Uint8Array(s*s*4);for(let r=0;r<s;r++)for(let a=0;a<s;a++)t(a,r,n,(r*s+a)*4);const i=new ki(n,s,s,Fe);return i.wrapS=i.wrapT=Us,i.magFilter=We,i.minFilter=Pn,i.generateMipmaps=!0,i.anisotropy=8,e&&(i.colorSpace=Ge),i.needsUpdate=!0,i}function T_(){return $a(256,(t,e,n,i)=>{const r=jn(t/256*16,e/256*16,16,4,11),a=fi(t,e,5)*.25;n[i]=Math.min(255,(r*.85+a)*255),n[i+1]=jn(t/256*4,e/256*4,4,4,23)*255,n[i+2]=jn(t/256*32,e/256*32,32,2,31)*255,n[i+3]=255},!1)}function E_(){const t=new Float32Array(65536);for(let e=0;e<256;e++)for(let n=0;n<256;n++){const i=n/256,r=e/256;let a=jn(i*8,r*8,8,5,41);a+=.45*(1-Math.abs(2*Er(i*16+a*1.5,r*16,16,7)-1)),a+=.2*(1-Math.abs(2*Er(i*32,r*32+a,32,9)-1)),t[e*256+n]=a}return $a(256,(e,n,i,r)=>{const a=t[n*256+(e+1)%256]-t[n*256+(e+256-1)%256],o=t[(n+1)%256*256+e]-t[(n+256-1)%256*256+e],l=-a*9,c=-o*9,h=Math.hypot(l,c,1);i[r]=l/h*127+128,i[r+1]=c/h*127+128,i[r+2]=1/h*127+128,i[r+3]=255},!1)}function _r(s,t,e){return $a(512,(i,r,a,o)=>{const l=jn(i/512*4,r/512*4,4,4,e),c=fi(i,r,e+3),h=fi(i>>1,r>>1,e+9)>.93?26:0,d=i%128<2?-10:0,u=s+(l-.5)*t*2.2+(c-.5)*t+h+d;a[o]=u*.98,a[o+1]=u,a[o+2]=u*1.03,a[o+3]=255},!0)}function A_(){return bn(256,1024,(s,t,e)=>{s.clearRect(0,0,t,e);const n=qe(77);for(let i=0;i<520;i++){const r=n()<.5?-1:1,a=t/2+r*(t*.11+(n()-.5)*t*.09)+(n()-.5)*t*.22*n(),o=Math.pow(n(),1.6)*e*.85,l=40+n()*240,c=s.createLinearGradient(0,e-o,0,e-o-l),h=.05+n()*.12;c.addColorStop(0,"rgba(8,8,9,0)"),c.addColorStop(.15,`rgba(8,8,9,${h})`),c.addColorStop(1,"rgba(8,8,9,0)"),s.fillStyle=c,s.fillRect(a-1.6,e-o-l,2.2+n()*2.4,l)}})}function C_(){const t=new Uint8Array(65536);for(let n=0;n<128;n++)for(let i=0;i<128;i++){const r=i/128-.5,a=n/128-.5,o=Math.hypot(r,a)*2,l=jn(i/128*4,n/128*4,4,4,53);let c=1-o-(.5-l)*1.1;c=Math.max(0,Math.min(1,c*3.2));const h=(n*128+i)*4;t[h]=t[h+1]=t[h+2]=255,t[h+3]=c*c*(3-2*c)*255}const e=new ki(t,128,128,Fe);return e.magFilter=We,e.minFilter=Pn,e.generateMipmaps=!0,e.needsUpdate=!0,e}function pd(){return bn(64,64,(s,t)=>{const e=s.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=e,s.fillRect(0,0,t,t)},!1)}function R_(){return bn(256,128,(s,t,e)=>{s.fillStyle="#31506b",s.fillRect(0,0,t,e);const n=qe(5);for(let i=0;i<16;i++)for(let r=0;r<4;r++){const a=30+n()*26;s.fillStyle=`hsl(${205+n()*12},${32+n()*14}%,${a}%)`,s.fillRect(i*16+1,r*32+2,14,28)}s.fillStyle="#c9ced4";for(let i=0;i<=4;i++)s.fillRect(0,i*32-1,t,2.5)})}function Oo(s,t,e){return bn(128,64,(n,i,r)=>{n.fillStyle=e,n.fillRect(0,0,i,r),n.fillStyle=t,n.font="bold 46px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,i/2,r/2+3)})}function P_(s){return bn(512,512,(t,e,n)=>{t.clearRect(0,0,e,n),t.fillStyle="#eceae4",t.font='900 440px "Arial Narrow", "Helvetica Neue", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.save(),t.translate(e/2,n/2+20),t.scale(.86,1.12),t.fillText(s,0,0),t.restore();const i=qe(s.length*31+7);t.globalCompositeOperation="destination-out";for(let r=0;r<900;r++)t.fillStyle=`rgba(0,0,0,${i()*.35})`,t.fillRect(i()*e,i()*n,2+i()*7,1+i()*3)})}function fa(s){const e=[[118,118,120],[74,104,52],[196,180,140],[122,98,70]][s];return $a(256,(n,i,r,a)=>{const o=jn(n/256*8,i/256*8,8,4,40+s*9),l=fi(n,i,60+s);let c=.72+.5*(o-.5)+.16*(l-.5),h=e[0],d=e[1],u=e[2];if(s===0)(n%64<2||i%64<2)&&(c*=.8),jn(n/256*4,i/256*4,4,3,77)>.62&&l>.5&&(c*=.82);else if(s===1){c+=.14*(Er(n/256*64,i/256*8,64,81)-.5);const f=jn(n/256*4,i/256*4,4,2,83);h+=26*(f-.5),d+=14*(f-.5)}else s===2?c+=.1*(Er(n/256*4,i/256*32,32,85)-.5):(l>.93&&(c*=.7),h+=14*(o-.5));r[a]=Math.max(0,Math.min(255,h*c)),r[a+1]=Math.max(0,Math.min(255,d*c)),r[a+2]=Math.max(0,Math.min(255,u*c)),r[a+3]=255},!0)}const ci=160;class L_{constructor(){S(this,"points");S(this,"pos",new Float32Array(ci*3));S(this,"vel",new Float32Array(ci*3));S(this,"data",new Float32Array(ci*3));S(this,"life",new Float32Array(ci));S(this,"maxLife",new Float32Array(ci));S(this,"next",0);S(this,"uniforms",{uMap:{value:pd()},uScale:{value:600},uColor:{value:new Nt(14211286)}});const t=new ue;t.setAttribute("position",new pe(this.pos,3)),t.setAttribute("aData",new pe(this.data,3)),this.points=new rc(t,new Ae({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aData; uniform float uScale; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = min(aData.x * uScale / max(-mv.z, 1.0), 420.0); vA = aData.y; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uMap; uniform vec3 uColor; varying float vA;
        void main(){ float a = texture2D(uMap, gl_PointCoord).a * vA; if (a < 0.004) discard; gl_FragColor = vec4(uColor * 1.6, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.points.frustumCulled=!1,this.points.renderOrder=6}burst(t,e,n,i,r=!1){const a=Math.round(5+16*i);for(let o=0;o<a;o++){const l=this.next;this.next=(this.next+1)%ci,this.pos.set([t.x+(Math.random()-.5)*.8,t.y+Math.random()*.3,t.z+(Math.random()-.5)*1.2],l*3),this.vel.set([e*.25+(Math.random()-.5)*2.5,.6+Math.random()*(r?3.5:1.6),n*.25+(Math.random()-.5)*2.5],l*3),this.maxLife[l]=this.life[l]=(r?.7:1.6)+Math.random()*(.8+i),this.data[l*3]=(r?.7:1.1)+i*1.6}}trail(t,e){const n=this.next;this.next=(this.next+1)%ci,this.pos.set([t.x,t.y,t.z],n*3),this.vel.set([(Math.random()-.5)*.6,(Math.random()-.5)*.4,(Math.random()-.5)*.6],n*3),this.maxLife[n]=this.life[n]=3.2,this.data[n*3]=e}update(t,e,n){this.uniforms.uScale.value=e,this.uniforms.uColor.value.set(n?13161176:14342356);for(let i=0;i<ci;i++){if(this.life[i]<=0){this.data[i*3+1]=0;continue}this.life[i]-=t;const r=1-this.life[i]/this.maxLife[i],a=Math.exp(-t*2.2);this.vel[i*3]*=a,this.vel[i*3+2]*=a,this.vel[i*3+1]*=Math.exp(-t*.8);for(let o=0;o<3;o++)this.pos[i*3+o]+=this.vel[i*3+o]*t;this.data[i*3]+=t*2.6,this.data[i*3+1]=.42*Math.min(1,r*9)*(1-r)*(1-r)}this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("aData").needsUpdate=!0}}const pa=1400;class D_{constructor(){S(this,"lines");S(this,"seeds",new Float32Array(pa*3));S(this,"arr",new Float32Array(pa*6));for(let e=0;e<pa*3;e++)this.seeds[e]=Math.random();const t=new ue;t.setAttribute("position",new pe(this.arr,3)),this.lines=new Mv(t,new $u({color:13622246,transparent:!0,opacity:.26,depthWrite:!1})),this.lines.frustumCulled=!1,this.lines.visible=!1,this.lines.renderOrder=7}update(t,e,n,i,r,a){if(this.lines.visible=a>0,!this.lines.visible)return;const o=46,l=-n*.6,c=-9-i,h=-r*.6,d=1/Math.hypot(l,c,h),u=.7+Math.hypot(l,h)*.014;for(let f=0;f<pa;f++){const m=this.seeds,v=M=>(M%o+o)%o-o/2,g=v(m[f*3]*o+l*t-e.x)+e.x,p=v(m[f*3+1]*o+c*t-e.y)+e.y,y=v(m[f*3+2]*o+h*t-e.z)+e.z;this.arr.set([g,p,y,g-l*d*u,p-c*d*u,y-h*d*u],f*6)}this.lines.geometry.getAttribute("position").needsUpdate=!0}}function I_(s){for(const[t,e]of Vn.ratings)if(s>=t)return e;return"ROUGH LANDING"}function U_(s,t,e){if(t.failure||!s)return{total:0,rating:t.failure??"NO LANDING",failed:!0,categories:[],penalties:[],feedback:[t.failureDetail??"The aircraft did not land on the runway."],touchdown:s,flags:t};const n=Math.abs(s.vsFpm),i=Math.abs(s.offsetM),r=e.vRef/ie,a=Math.max(r-s.speedKt,s.speedKt-(r+Vn.speedWindowKt),0),o=s.pitchDeg>=1.5&&s.pitchDeg<=7.5?2:Math.max(0,2-.6*Math.min(Math.abs(s.pitchDeg-1.5),Math.abs(s.pitchDeg-7.5))),l=[{key:"smooth",label:"Landing smoothness",points:vs(n,Vn.smoothness),max:35},{key:"centre",label:"Centreline accuracy",points:vs(i,Vn.centreline),max:25},{key:"zone",label:"Touchdown zone",points:vs(s.distanceM,Vn.zone),max:15},{key:"heading",label:"Heading alignment",points:vs(Math.abs(s.headingErrDeg),Vn.heading),max:10},{key:"speed",label:"Landing speed",points:vs(a,Vn.speed),max:10},{key:"attitude",label:"Wings level and pitch",points:vs(Math.abs(s.bankDeg),Vn.bank)+o,max:5}],c=[];t.bounces>0&&c.push({label:t.bounces>1?"Multiple bounces":"Bounced landing",points:Math.min(16,8*t.bounces)}),n>400&&c.push({label:"Hard touchdown",points:Math.min(15,(n-400)/15)}),t.noseFirst&&c.push({label:"Nose wheel touched first",points:15}),t.tailStrike&&c.push({label:"Tail strike",points:25}),t.excursion&&c.push({label:"Left the runway",points:20}),t.heldUpTraffic&&c.push({label:"Flight behind had to go around",points:10}),s.distanceM>900&&c.push({label:"Long landing",points:Math.min(15,5+(s.distanceM-900)/50)}),Math.abs(s.bankDeg)>6&&c.push({label:"Excessive bank",points:Math.min(10,(Math.abs(s.bankDeg)-6)*2)}),s.pitchDeg>9&&c.push({label:"Excessive pitch",points:Math.min(8,(s.pitchDeg-9)*3)});let h=l.reduce((d,u)=>d+u.points,0)-c.reduce((d,u)=>d+u.points,0);return h=Math.max(0,Math.min(100,Math.round(h))),{total:h,rating:I_(h),failed:!1,categories:l,penalties:c,feedback:N_(s,t,l,a,r),touchdown:s,flags:t}}function N_(s,t,e,n,i){const r=[],a=Math.abs(s.vsFpm),o=s.offsetM>0?"right":"left",l=c=>{const h=e.find(d=>d.key===c);return h.max-h.points};return t.bounces&&r.push("The aircraft bounced. Hold a steady nose-up attitude instead of pulling harder after touchdown."),t.noseFirst&&r.push("The nose wheel touched first. Raise the nose a little more in the flare so the main wheels land first."),t.tailStrike&&r.push("The tail touched the runway. Flare more gently."),t.heldUpTraffic&&r.push("You landed long with Summit 185 close behind, so it had to go around. Touch down near the white blocks or go around yourself."),t.excursion&&r.push("The aircraft left the runway during rollout. Keep steering along the centreline."),a<=180&&l("smooth")<5?r.push(a<=100?"Your main wheels touched down beautifully.":"Excellent flare."):a>500?r.push("That was a hard touchdown. Start tilting back at about 30 feet to slow the descent."):a>250&&r.push("Firm touchdown. Flare a little earlier and hold it."),s.distanceM>560?r.push(s.speedKt>i+10?"You carried too much speed and floated past the target.":"You raised the nose too early and floated past the target."):s.distanceM<150&&r.push(`You touched down only ${Math.round(s.distanceM)} m past the threshold. Aim for the large white blocks.`),Math.abs(s.offsetM)>2&&r.push(`Your approach was stable, but you touched down ${Math.abs(s.offsetM).toFixed(1)} m ${o} of the centreline.`),Math.abs(s.headingErrDeg)>3&&r.push("The nose was not lined up with the runway. Correct the crosswind slightly earlier."),Math.abs(s.bankDeg)>3&&r.push("Try to keep the wings level through touchdown."),n>5&&r.push(s.speedKt<i?"You were slow at touchdown. Avoid holding the nose up for too long.":"You were fast at touchdown. Avoid diving at the runway."),r.length===0&&r.push("A clean, well-judged landing."),r.slice(0,3)}function md(s){const t=ne.glideDeg;return s>t+.5?4:s>t+.17?3:s>t-.17?2:s>t-.5?1:0}const pn=ne.length,Sn=ne.width/2;function De(s,t,e,n,i,r=1){const a=new ue,o=Math.min(s,e),l=Math.max(s,e),c=Math.min(t,n),h=Math.max(t,n);return a.setAttribute("position",new qt([o,i,h,l,i,h,o,i,c,l,i,h,l,i,c,o,i,c],3)),a.setAttribute("uv",new qt([o/r,h/r,l/r,h/r,o/r,c/r,l/r,h/r,l/r,c/r,o/r,c/r],2)),a.setAttribute("normal",new qt([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),a}class F_{constructor(t){S(this,"group",new Se);S(this,"asphalt");S(this,"papi",[]);S(this,"papiState",-1);S(this,"lights");this.lights=t;const e=x=>({polygonOffset:!0,polygonOffsetFactor:x,polygonOffsetUnits:x*2});this.asphalt=new Xt({map:_r(52,20,3),roughness:.88,metalness:0,envMapIntensity:.6,...e(-1)});const n=new Xt({map:_r(74,16,8),roughness:.92,...e(-.5)}),i=new Xt({color:15131868,map:_r(215,26,12),roughness:.78,...e(-2)}),r=new vn;r.add(De(-Sn-7.5,60,Sn+7.5,-pn-60,0,24),n),r.add(De(-Sn,0,Sn,-pn,0,22),this.asphalt);const a=(x,P,A,E)=>r.add(De(x,P,A,E,0,6),i);for(const x of[0,1]){const P=E=>x===0?-E:-pn+E;for(let E=0;E<6;E++)for(const L of[-1,1])a(L*(2.2+E*3.4),P(6),L*(2.2+E*3.4+1.8),P(36));for(const E of[-1,1])a(E*9,P(ne.aimDistance),E*17,P(ne.aimDistance+45));const A=[[150,3],[450,2],[600,2],[750,1],[900,1]];for(const[E,L]of A)for(let b=0;b<L;b++)for(const _ of[-1,1])a(_*(9+b*3),P(E),_*(9+b*3+1.8),P(E+22.5))}for(let x=-95;x>-pn+95;x-=50)a(-.45,x,.45,x-30);for(const x of[-1,1])a(x*(Sn-1.4),0,x*(Sn-.5),-pn);r.build(this.group,{receive:!0});const o=x=>new Xt({map:P_(x),transparent:!0,alphaTest:.35,roughness:.8,...e(-3)}),l=new Jt(new ln(21,21),o(ne.ident));l.rotation.x=-Math.PI/2,l.position.set(0,0,-58);const c=new Jt(new ln(21,21),o("09"));c.rotation.set(-Math.PI/2,0,Math.PI),c.position.set(0,0,-pn+58);const h=new gi({map:A_(),transparent:!0,depthWrite:!1,...e(-4)}),d=new Jt(new ln(34,760),h);d.rotation.x=-Math.PI/2,d.position.set(0,0,-470);const u=new Jt(new ln(34,760),h);u.rotation.set(-Math.PI/2,0,Math.PI),u.position.set(0,0,-pn+470);for(const x of[l,c,d,u])x.receiveShadow=!0,this.group.add(x);const f=16774880,m=3211114,v=16724e3,g=16756768;for(let x=0;x<=pn;x+=60)for(const P of[-1,1])t.add(P*(Sn+1.5),.4,-x,x>pn-600?g:f,1.25);for(let x=15;x<pn;x+=30)t.add(0,.12,-x,x>pn-300?v:f,.75);for(let x=-Sn;x<=Sn;x+=3)t.add(x,.3,1.5,m,1.3),t.add(x,.3,-pn-1.5,v,1.3);const p=new Xt({color:14263572,roughness:.6,metalness:.3}),y=new vn;for(let x=60;x<=720;x+=60){const P=2.6+x*.004,A=x===300,E=A?15:3.2;for(let _=-E;_<=E+.01;_+=A?2.5:1.6)t.add(_,P+.25,x,f,1.5);x>300&&t.add(0,P+.6,x,16777215,2.4,.08+(720-x)/60*.11);const L=x<100?0:Ve-3,b=P-L;for(const _ of[-.55,.55])for(const C of[-.55,.55])y.add(Wt(.1,b,.1),p,Ut(_,L+b/2,x+C));for(let _=L+3.2;_<P;_+=1.6)y.add(Wt(1.2,.07,.07),p,Ut(0,_,x-.55)),y.add(Wt(1.2,.07,.07),p,Ut(0,_,x+.55)),y.add(Wt(.07,.07,1.2),p,Ut(-.55,_,x)),y.add(Wt(.07,.07,1.2),p,Ut(.55,_,x)),y.add(Wt(1.55,.05,.05),p,Ut(0,_-.8,x-.55,0,0,.8));if(y.add(Wt(E*2+.8,.12,.14),p,Ut(0,P,x)),y.add(Wt(E*1.2+.6,.1,.12),p,Ut(0,P-1.5,x)),A)for(const _ of[-13,13])y.add(Wt(.16,b,.16),p,Ut(_,L+b/2,x))}const M=new Xt({color:14729754,roughness:.7});for(let x=0;x<4;x++){const P=-(Sn+15+x*9);y.add(Wt(1.1,.5,1.3),M,Ut(P,.55,-300)),y.add(Wt(.12,.5,.12),M,Ut(P,.25,-300)),this.papi.push(t.add(P,.75,-300+.8,16777215,3.2))}y.build(this.group,{cast:!1,receive:!0})}updatePapi(t,e,n){const i=Math.hypot(n+ne.aimDistance,t+Sn+28),r=md(Math.atan2(e-.75,Math.max(1,i))/Lt);if(r!==this.papiState){this.papiState=r;for(let a=0;a<4;a++)this.lights.setColor(this.papi[a],a>=4-r?16777215:16718352)}}setWet(t){this.asphalt.roughness=.88-.68*t,this.asphalt.color.setScalar(1-.35*t),this.asphalt.envMapIntensity=.6+1.2*t}}const lr=ne.width/2;class O_{constructor(t){S(this,"group",new Se);S(this,"blocks",[]);S(this,"shadowMesh");S(this,"sock",new Se);S(this,"movers",[]);S(this,"glass");S(this,"template");const e=H=>({polygonOffset:!0,polygonOffsetFactor:H,polygonOffsetUnits:H*2}),n={taxi:new Xt({map:_r(88,16,21),roughness:.9,...e(-.6)}),apron:new Xt({map:_r(128,14,33),roughness:.9,...e(-.6)}),yellow:new Xt({color:14726165,roughness:.8,...e(-2)}),road:new Xt({color:5000786,roughness:.95,...e(-.6)}),concrete:new Xt({color:13223613,roughness:.85}),white:new Xt({color:15527664,roughness:.6}),grey:new Xt({color:9409948,roughness:.7,metalness:.2}),dark:new Xt({color:2895926,roughness:.7}),glass:new Xt({map:R_(),roughness:.12,metalness:.75,envMapIntensity:1.4,emissive:16762496,emissiveIntensity:0}),cab:new Xt({color:1913922,roughness:.08,metalness:.9,envMapIntensity:1.5}),hangar:new Xt({color:11975874,roughness:.55,metalness:.45}),orange:new Xt({color:15886875,roughness:.6}),red:new Xt({color:13121068,roughness:.6}),blue:new Xt({color:2776476,roughness:.6}),tyre:new Xt({color:1513498,roughness:.95})};n.glass.map.wrapS=n.glass.map.wrapT=Us,this.glass=n.glass;const i=new vn,r=(H,gt,V,$,ct,K,ht=0)=>{i.add(Wt($,K,ct),H,Ut(gt,ht+K/2,V)),ht===0&&this.blocks.push({x:gt,z:V,w:$,d:ct,h:K})},a=180;i.add(De(a-11.5,-40,a+11.5,-2760,0,20),n.taxi);for(const H of[-62,-950,-1400,-1850,-2738])i.add(De(lr+7.5,H-14,a-11.5,H+14,0,20),n.taxi),i.add(De(lr+7.5,H-.15,a,H+.15,0),n.yellow);i.add(De(a-.15,-40,a+.15,-2760,0),n.yellow),i.add(De(230,-520,470,-1280,0,26),n.apron);for(const H of[-700,-1100])i.add(De(a+11.5,H-14,230,H+14,0,20),n.taxi),i.add(De(a,H-.15,300,H+.15,0),n.yellow);for(const H of[-835,-975])i.add(De(300,H-.15,440,H+.15,0),n.yellow);i.add(De(299.85,-700,300.15,-1100,0),n.yellow),i.add(De(-470,-840,-230,-1090,0,26),n.apron),i.add(De(-230,-946,-lr-7.5,-974,0,20),n.taxi),i.add(De(-230,-960.15,-lr-7.5,-959.85,0),n.yellow),i.add(De(585,-300,597,-1500,0),n.road),i.add(De(597,-1488,880,-1500,0),n.road),i.add(De(-250,-560,-238,-840,0),n.road),n.glass.map.repeat.set(4,1),r(n.glass,515,-900,90,280,16),i.add(Wt(104,1.4,296),n.white,Ut(513,17.1,-900,0,0,.045)),i.add(Wt(8,3,296),n.white,Ut(563,19.2,-900)),r(n.concrete,575,-900,30,200,9),r(n.concrete,520,-1075,70,50,11);for(const H of[-800,-870,-940,-1010])i.add(Wt(40,2.9,3.2),n.white,Ut(450,5.2,H)),i.add(ye(2.6,2.6,3.3,12),n.white,Ut(430,5.2,H)),i.add(Wt(9,2.7,3),n.white,Ut(424,5,H+5,0,.9,0)),i.add(Wt(.6,3.8,.6),n.grey,Ut(430,1.9,H)),i.add(Wt(.6,3.8,.6),n.grey,Ut(452,1.9,H));for(const H of[-560,-720,-900,-1080,-1240])i.add(ye(.28,.4,26,8),n.grey,Ut(474,13,H)),i.add(Wt(1.2,1.6,5),n.dark,Ut(473.4,26.4,H)),t.add(473,26,H,16773590,5);const l=-340,c=-640;i.add(ye(3.6,5.2,34,10),n.concrete,Ut(l,17,c)),i.add(ye(7.4,4.2,3.4,12),n.concrete,Ut(l,35.6,c)),i.add(ye(7.2,6.6,4.2,12),n.cab,Ut(l,39.4,c)),i.add(ye(8.2,8.2,.7,12),n.white,Ut(l,41.8,c)),i.add(ye(.12,.12,9,6),n.grey,Ut(l,46.5,c)),i.add(ye(.08,.08,5,6),n.grey,Ut(l+2.5,44.5,c+1)),i.add(Wt(3.4,.5,.9),n.white,Ut(l-2,43.2,c-2)),this.blocks.push({x:l,z:c,w:9,d:9,h:41}),t.add(l,51.2,c,16722458,2.2),r(n.concrete,-330,-715,62,34,9),r(n.white,-292,-770,36,24,6),r(n.concrete,-390,-770,44,22,7);for(const H of[-900,-1020]){r(n.hangar,-435,H,62,78,13);const gt=new Kn(130,130,62,16,1,!0,Math.PI/2-.305,.61);gt.rotateZ(Math.PI/2),i.add(gt,n.hangar,Ut(-435,-111,H)),i.add(Wt(.4,11,60),n.dark,Ut(-403.8,5.5,H))}const h=(H,gt,V,$,ct)=>{const K=(xt,_t,St)=>new Qt().makeRotationY($).setPosition(gt,0,V).multiply(Ut(xt,_t,St)),ht=(xt,_t)=>{for(const St of[-1,1])for(const J of[-1,1])H.add(ye(.45,.45,.35,10),n.tyre,K(St*_t/2,.45,J*xt/2.6).multiply(Ut(0,0,0,0,0,Math.PI/2)))};if(ct==="fuel"){H.add(Wt(2.5,2.4,2.4),n.white,K(0,1.9,-3.6));const xt=ye(1.25,1.25,6.4,12);xt.rotateX(Math.PI/2),H.add(xt,n.orange,K(0,2.1,1)),H.add(Wt(2.4,.4,9.4),n.dark,K(0,.75,-.2)),ht(9,2.5)}else ct==="tug"?(H.add(Wt(2.2,1,4.2),n.white,K(0,.95,0)),H.add(Wt(1.6,.9,1.4),n.dark,K(0,1.8,.8)),ht(3.6,2.2)):ct==="van"?(H.add(Wt(2,1.9,4.8),n.white,K(0,1.35,0)),H.add(Wt(1.9,.7,1.4),n.dark,K(0,1.85,-1.4)),H.add(Wt(1.2,.25,.5),n.orange,K(0,2.4,0)),ht(4,2)):ct==="cart"?(H.add(Wt(1.6,.25,2.8),n.grey,K(0,.6,0)),H.add(Wt(1.5,1.1,2.6),n.blue,K(0,1.3,0)),ht(2.4,1.6)):(H.add(Wt(2.2,1.2,5.6),n.white,K(0,1,0)),H.add(Wt(1.8,.3,6.6),n.grey,K(0,3.1,-.6).multiply(Ut(0,0,0,.5,0,0))),ht(5,2.2))};h(i,392,-812,.3,"fuel"),h(i,388,-998,-.2,"fuel"),h(i,372,-835,Math.PI/2,"tug"),h(i,418,-858,1.2,"stairs"),h(i,404,-952,.6,"van");for(let H=0;H<4;H++)h(i,398+H*3.4,-988+H%2*.4,Math.PI/2,H===0?"tug":"cart");for(let H=0;H<5;H++)h(i,455,-620-H*6,Math.PI/2,H%2?"van":"cart");h(i,-300,-880,.4,"van");const d=new Map,u=(H,gt,V,$,ct="#111",K="#f2c21a")=>{const ht=H+K;d.has(ht)||d.set(ht,new Xt({map:Oo(H,ct,K),roughness:.6,emissive:16777215,emissiveMap:Oo(H,ct,K),emissiveIntensity:.25})),i.add(Wt($,$*.5,.25),d.get(ht),Ut(gt,$*.25+.35,V)),i.add(Wt(.1,.4,.1),n.dark,Ut(gt-$*.3,.2,V)),i.add(Wt(.1,.4,.1),n.dark,Ut(gt+$*.3,.2,V))};["A1","A2","A3","A4"].forEach((H,gt)=>u(H,lr+16,[-62,-950,-1850,-2738][gt]+20,2.4)),u("27-09",a-22,-40,3.2,"#fff","#c22");for(let H=1;H<=8;H++)u(String(9-H),-36.5,-H*300,1.7,"#fff","#111");const f=-560,m=720,v=28,g=-3480,p=new gi({color:10133670,transparent:!0,opacity:.3,side:Ee,depthWrite:!1}),y=[],M=(H,gt,V,$)=>{const ct=Math.hypot(V-H,$-gt),K=new ln(ct,2.4),ht=new Jt(K,p);ht.position.set((H+V)/2,1.2,(gt+$)/2),ht.rotation.y=Math.atan2(gt-$,V-H),this.group.add(ht);for(let xt=0;xt<=ct;xt+=30)y.push(H+(V-H)*xt/ct,gt+($-gt)*xt/ct)};M(f,v,-90,v),M(90,v,m,v),M(m,v,m,g),M(m,g,f,g),M(f,g,f,v);const x=new Zn(Wt(.12,2.6,.12),n.grey,y.length/2),P=new Qt;for(let H=0;H<y.length/2;H++)x.setMatrixAt(H,P.makeTranslation(y[H*2],1.3,y[H*2+1]));this.group.add(x),i.build(this.group,{cast:!1,receive:!0});const A=new Jt(ye(.09,.12,6.5,8),n.white);A.position.set(-78,3.25,-255),this.group.add(A);const E=new Kn(.2,.5,3.4,12,4,!0);E.rotateX(Math.PI/2),E.translate(0,0,1.75);const L=Oo("","#fff","#f26a1b"),_=L.image.getContext("2d");_.fillStyle="#fff";for(let H=0;H<3;H++)_.fillRect(0,8+H*22,128,10);const C=new Jt(E,new Xt({map:L,side:Ee,roughness:.8}));this.sock.add(C),this.sock.position.set(-78,6.3,-255),this.group.add(this.sock);const U=Nx(ad());this.template=U,U.position.set(408,3.53,-835),U.rotation.y=-Math.PI/2;const F=U.clone();F.position.set(408,3.53,-975);const G=U.clone();G.rotation.y=Math.PI,this.group.add(U,F,G),this.movers.push({obj:G,update:H=>G.position.set(a,3.53,-2600+H*7%2300)});for(const[H,gt]of[[0,9],[140,6]]){const V=new Se,$=new vn;h($,0,0,0,H?"tug":"van"),$.build(V),this.group.add(V),this.movers.push({obj:V,update:ct=>{const K=(ct*gt+H)%1400,ht=K<700;V.position.set(ht?250:262,0,ht?-560-K:-1260+(K-700)),V.rotation.y=ht?0:Math.PI}})}const X=qe(606),N=[];for(const[H,gt,V,$]of[])for(let ct=0;ct<V;ct++){const K=H+(X()-.5)*2*$,ht=gt+(X()-.5)*2*$;N.push(K,Ke(K,ht),ht,X()),X()<.6&&t.add(K,Ke(K,ht)+5,ht,16760944,1.6)}const Y=Wt(1,1,1);Y.translate(0,.5,0);const B=new Zn(Y,new Xt({roughness:.8}),N.length/4),st=new ka(.75,.55,4);st.rotateY(Math.PI/4),st.translate(0,1.27,0);const dt=new Zn(st,new Xt({color:6962736,roughness:.85}),N.length/4),mt=new Nt;for(let H=0;H<N.length/4;H++){const gt=N[H*4+3];P.compose(new D(N[H*4],N[H*4+1]-.3,N[H*4+2]),new Je().setFromAxisAngle(new D(0,1,0),gt*3),new D(9+gt*6,5+gt*2.5,8+gt*4)),B.setMatrixAt(H,P),dt.setMatrixAt(H,P),B.setColorAt(H,mt.setHSL(.09,.2,.72+.2*gt))}this.group.add(B,dt),this.shadowMesh=new Jt(new ue,new gi({color:659488,transparent:!0,opacity:.42,depthWrite:!1,...e(-5)})),this.group.add(this.shadowMesh);for(let H=-1030;H<=-770;H+=20)t.add(469.5,6+H*7%5,H,16767392,1.5)}makeTraffic(){const t=this.template.clone();return t.rotation.order="YXZ",t}setSun(t,e){const n=[];if(t.y>.05){const i=Math.min(9,1/Math.tan(Math.asin(t.y))),r=-t.x/Math.hypot(t.x,t.z)*i,a=-t.z/Math.hypot(t.x,t.z)*i;for(const o of this.blocks){const l=[];for(const h of[-1,1])for(const d of[-1,1]){const u=o.x+h*o.w/2,f=o.z+d*o.d/2;l.push([u,f],[u+r*o.h,f+a*o.h])}const c=B_(l);for(let h=1;h<c.length-1;h++)n.push(c[0][0],0,c[0][1],c[h+1][0],0,c[h+1][1],c[h][0],0,c[h][1])}}this.shadowMesh.geometry.dispose(),this.shadowMesh.geometry=new ue,this.shadowMesh.geometry.setAttribute("position",new qt(n,3)),this.shadowMesh.visible=n.length>0&&e<.5,this.glass.emissiveIntensity=e?.9:t.y<.2?.35:0}update(t,e,n){for(const r of this.movers)r.update(t);const i=Math.hypot(e,n);this.sock.rotation.set(0,Math.atan2(e,n)+.08*Math.sin(t*2.3),0),this.sock.children[0].rotation.x=Math.max(.06,1.25-i*.2)+.04*Math.sin(t*5.1)}}function B_(s){s=s.slice().sort((i,r)=>i[0]-r[0]||i[1]-r[1]);const t=(i,r,a)=>(r[0]-i[0])*(a[1]-i[1])-(r[1]-i[1])*(a[0]-i[0]),e=[],n=[];for(const i of s){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],i)<=0;)e.pop();e.push(i)}for(const i of s.slice().reverse()){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],i)<=0;)n.pop();n.push(i)}return e.slice(0,-1).concat(n.slice(0,-1))}class z_{constructor(){S(this,"points");S(this,"pos",[]);S(this,"col",[]);S(this,"size",[]);S(this,"uniforms",{uIntensity:{value:1},uScale:{value:600},uFog:{value:0},uTime:{value:0}});S(this,"colorAttr",null);this.points=new rc(new ue)}add(t,e,n,i,r=1,a=0){const o=new Nt(i);return this.pos.push(t,e,n),this.col.push(o.r,o.g,o.b),this.size.push(r,a),this.pos.length/3-1}build(){const t=this.points.geometry;t.setAttribute("position",new qt(this.pos,3)),this.colorAttr=new qt(this.col,3),t.setAttribute("color",this.colorAttr),t.setAttribute("aSize",new qt(this.size,2)),t.computeBoundingSphere(),this.points.material=new Ae({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:Ps,vertexShader:`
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
        }`}),this.points.frustumCulled=!1,this.points.renderOrder=5}setColor(t,e){const n=new Nt(e);this.colorAttr.setXYZ(t,n.r,n.g,n.b),this.colorAttr.needsUpdate=!0}update(t,e,n,i){this.uniforms.uIntensity.value=t,this.uniforms.uFog.value=e,this.uniforms.uScale.value=n,this.uniforms.uTime.value=i}}class k_{constructor(t,e){S(this,"sun",new ax(16777215,3));S(this,"hemi",new nx(16777215,4473924,1));S(this,"landing",new sx(16773848,0,900,.32,.6,1.2));S(this,"dir",new D(0,1,0));S(this,"envTarget",null);this.scene=t;const n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(e,e),n.camera.near=10,n.camera.far=900;const i=46;n.camera.left=-i,n.camera.right=i,n.camera.top=i,n.camera.bottom=-i,n.bias=-4e-4,n.normalBias=.06,t.add(this.sun,this.sun.target,this.hemi,this.landing,this.landing.target)}apply(t,e){this.dir.copy(e),this.sun.color.set(t.sunColor),this.sun.intensity=t.sunIntensity,this.hemi.color.set(t.hemiSky),this.hemi.groundColor.set(t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.scene.environmentIntensity=t.envIntensity,this.landing.intensity=t.night?26e3:t.rain||t.fogDensity>3e-4?5e3:0}follow(t,e,n){this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(this.dir,420),this.sun.shadow.radius=vt(1+n*.09,1,9);const i=Math.sin(e),r=-Math.cos(e);this.landing.position.set(t.x+i*4,t.y-1.5,t.z+r*4),this.landing.target.position.set(t.x+i*260,t.y-34,t.z+r*260)}captureEnvironment(t,e,n,i){const r=new Ou(n,{type:gn,generateMipmaps:!1}),a=new Nu(5,6e4,r);a.position.copy(e);const o=i.map(d=>d.visible);i.forEach(d=>d.visible=!1);const l=this.scene.environment;this.scene.environment=null,a.update(t,this.scene),i.forEach((d,u)=>d.visible=o[u]);const c=new El(t),h=c.fromCubemap(r.texture);c.dispose(),r.dispose(),l?.dispose(),this.envTarget?.dispose(),this.envTarget=h,this.scene.environment=h.texture}}class G_{constructor(t){S(this,"group",new Se);S(this,"sunDir",new D);S(this,"sky");S(this,"skyUniforms",{uZenith:{value:new Nt},uHorizon:{value:new Nt},uSun:{value:new D(0,1,0)},uSunColor:{value:new Nt},uGain:{value:2}});S(this,"veil");S(this,"sun");S(this,"stars");S(this,"clouds");S(this,"cloudUniforms",{uMap:{value:null},uLit:{value:new Nt},uDark:{value:new Nt},uFog:{value:new Nt},uOpacity:{value:1},uSun:{value:new D},uGain:{value:2}});this.sky=new Jt(new Bs(5e4,32,16),new Ae({uniforms:this.skyUniforms,side:Xe,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunColor; uniform float uGain; varying vec3 vDir;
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
        }`})),this.group.add(this.sky),this.veil=new Jt(new Bs(49e3,24,12),new gi({side:Xe,transparent:!0,depthWrite:!1,fog:!1})),this.veil.renderOrder=1,this.group.add(this.veil),this.sun=new Xu(new sc({map:pd(),color:16773840,blending:Ps,depthWrite:!1,fog:!1,transparent:!0})),this.sun.renderOrder=2,this.group.add(this.sun);const e=qe(99),n=new Float32Array(700*3);for(let r=0;r<700;r++){const a=e()*Math.PI*2,o=Math.asin(.06+e()*.94);n.set([Math.cos(a)*Math.cos(o)*46e3,Math.sin(o)*46e3,Math.sin(a)*Math.cos(o)*46e3],r*3)}const i=new ue;i.setAttribute("position",new pe(n,3)),this.stars=new rc(i,new qu({color:14674175,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1})),this.stars.renderOrder=2,this.group.add(this.stars),this.clouds=this.buildClouds(t),this.group.add(this.clouds)}buildClouds(t){const e=qe(2027),n=[];for(let h=0;h<t;h++){const d=(e()*1.5-.75)*Math.PI+(e()<.2?Math.PI:0),u=8e3+e()*13e3,f=Math.sin(d)*u,m=-Math.cos(d)*u+500,v=1900+e()*900,g=1100+e()*1900,p=420+e()*520,y=26+Math.floor(e()*22);for(let M=0;M<y;M++){const x=e()*2-1,P=e()*2-1,A=Math.pow(e(),1.5)*(1-.6*(x*x+P*P)/2);n.push({p:new D(f+x*g,v+A*p,m+P*g*.6),s:(360+e()*420)*(1-.35*A),shade:A})}}const i=new D(0,150,2500);n.sort((h,d)=>d.p.distanceToSquared(i)-h.p.distanceToSquared(i));const r=new ln(1,1),a=new Float32Array(n.length);this.cloudUniforms.uMap.value=C_();const o=new Ae({uniforms:this.cloudUniforms,transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}),l=new Zn(r,o,n.length),c=new Qt;return n.forEach((h,d)=>{c.makeScale(h.s,h.s,h.s).setPosition(h.p),l.setMatrixAt(d,c),a[d]=h.shade}),r.setAttribute("aShade",new Cl(a,1)),l.frustumCulled=!1,l.renderOrder=3,l}apply(t){const e=t.sunElev*Lt,n=t.sunAzim*Lt;this.sunDir.set(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)).normalize();const i=this.skyUniforms;i.uZenith.value.set(t.skyZenith),i.uHorizon.value.set(t.skyHorizon),i.uSun.value.copy(this.sunDir),i.uSunColor.value.set(t.sunColor).multiplyScalar(t.night?.05:1),i.uGain.value=1/t.exposure;const r=this.veil.material;r.color.set(t.veilColor).multiplyScalar(.9/t.exposure),r.opacity=t.overcast,this.veil.visible=t.overcast>.01,this.sun.visible=t.overcast<.5,this.sun.position.copy(this.sunDir).multiplyScalar(44e3),this.sun.scale.setScalar(t.sunElev<12?9e3:6500),this.sun.material.color.set(t.sunColor).multiplyScalar(1.6),this.stars.visible=t.night>.5,this.cloudUniforms.uLit.value.set(t.cloudLit),this.cloudUniforms.uDark.value.set(t.cloudDark),this.cloudUniforms.uFog.value.set(t.fogColor),this.cloudUniforms.uOpacity.value=t.cloudOpacity,this.cloudUniforms.uSun.value.copy(this.sunDir),this.cloudUniforms.uGain.value=1.15/t.exposure,this.clouds.visible=t.cloudOpacity>.01}update(t,e){this.sky.position.set(e.position.x,0,e.position.z),this.veil.position.copy(this.sky.position),this.stars.position.copy(this.sky.position),this.sun.position.copy(this.sunDir).multiplyScalar(44e3).add(this.sky.position),this.clouds.position.x+=2.2*t,this.clouds.position.x>3e3&&(this.clouds.position.x=-3e3)}}const gd=24e3,bs=.2,H_=s=>gd*(bs*s+(1-bs)*s*s*s);function Qh(s){const t=s/gd;let e=Math.max(-1,Math.min(1,t));for(let n=0;n<5;n++)e-=(bs*e+(1-bs)*e*e*e-t)/(bs+3*(1-bs)*e*e);return e}const tu=()=>new Promise(s=>setTimeout(s,0));class V_{constructor(){S(this,"mesh");S(this,"n",0);S(this,"h");S(this,"step",3)}sample(t,e){const n=this.n,i=Math.max(0,Math.min(n-1.001,(Qh(t)+1)/2*(n-1))),r=Math.max(0,Math.min(n-1.001,(Qh(e)+1)/2*(n-1))),a=i|0,o=r|0,l=i-a,c=r-o,h=this.h,d=o*n+a;return(h[d]*(1-l)+h[d+1]*l)*(1-c)+(h[d+n]*(1-l)+h[d+n+1]*l)*c}async build(t,e){this.n=t;const n=this.h=new Float32Array(t*t),i=new Float32Array(t);for(let _=0;_<t;_++)i[_]=H_(_/(t-1)*2-1);let r=performance.now();for(let _=0;_<t;_++){const C=i[_];for(let U=0;U<t;U++)n[_*t+U]=Ke(i[U],C);performance.now()-r>40&&(e(_/t*.55),await tu(),r=performance.now())}const a=new Uint8Array(t*t*4),o=new Uint8Array(t*t*4);for(let _=0;_<t;_++){const C=i[_],U=Math.max(0,_-1),F=Math.min(t-1,_+1);for(let G=0;G<t;G++){const X=i[G],N=Math.max(0,G-1),Y=Math.min(t-1,G+1),B=n[_*t+G],st=(n[_*t+Y]-n[_*t+N])/(i[Y]-i[N]),dt=(n[F*t+G]-n[U*t+G])/(i[F]-i[U]),mt=1/Math.hypot(st,1,dt),H=-st*mt,gt=mt,V=-dt*mt,$=(_*t+G)*4;o[$]=H*127+128,o[$+1]=gt*127+128,o[$+2]=V*127+128,o[$+3]=255;const ct=1-gt,K=.5+.5*Hi(X/95,C/95,3,61),ht=.5+.5*Ha(X/21,C/21,62);let xt=86+30*K,_t=118+22*K,St=56+14*K;gc(X,C)>.5&&(xt=104+22*K,_t=132+16*K,St=66+10*K);const at=di(X,C);if(at>.04&&!zl(X,C)){const lt=Math.min(1,at*1.6),It=96+20*K;xt+=(It-xt)*lt,_t+=(It*.99-_t)*lt,St+=(It*.97-St)*lt}const I=dd(X,C,B,ct);if(I>0){const lt=Math.min(1,I*1.1);xt+=(26-xt)*lt,_t+=(48-_t)*lt,St+=(30-St)*lt}const pt=Math.min(1,xe(.2,.4,ct)+.9*xe(900,1250,B));if(pt>0){const lt=84+46*K;xt+=(lt*1.04-xt)*pt,_t+=(lt-_t)*pt,St+=(lt*.95-St)*pt}const et=xe(1e3,1420,B+320*(K-.5))*(1-.8*xe(.36,.62,ct));if(et>0&&(xt+=(240-xt)*et,_t+=(244-_t)*et,St+=(250-St)*et),B<Ve+2.4){const lt=1-xe(Ve+.4,Ve+2.4,B);if(xt+=(150-xt)*lt,_t+=(140-_t)*lt,St+=(118-St)*lt,B<Ve){const It=xe(0,6,Ve-B);xt+=(20-xt)*It,_t+=(78-_t)*It,St+=(84-St)*It}}const yt=.88+.16*ht;a[$]=Math.min(255,xt*yt),a[$+1]=Math.min(255,_t*yt),a[$+2]=Math.min(255,St*yt),a[$+3]=255}performance.now()-r>40&&(e(.55+_/t*.4),await tu(),r=performance.now())}const l=(_,C)=>{const U=new ki(_,t,t,Fe);return U.magFilter=We,U.minFilter=Pn,U.generateMipmaps=!0,U.anisotropy=8,C&&(U.colorSpace=Ge),U.needsUpdate=!0,U},c=this.step,h=(t-1)/c+1,d=new Float32Array(h*h*3),u=new Float32Array(h*h*2),f=new Float32Array(h*h*3);for(let _=0;_<h;_++)for(let C=0;C<h;C++){const U=_*h+C,F=_*c*t+C*c;d[U*3]=i[C*c],d[U*3+1]=n[F],d[U*3+2]=i[_*c],u[U*2]=(C*c+.5)/t,u[U*2+1]=(_*c+.5)/t,f[U*3]=(o[F*4]-128)/127,f[U*3+1]=(o[F*4+1]-128)/127,f[U*3+2]=(o[F*4+2]-128)/127}const m=new Uint32Array((h-1)*(h-1)*6);let v=0;for(let _=0;_<h-1;_++)for(let C=0;C<h-1;C++){const U=_*h+C,F=U+1,G=U+h,X=G+1;m[v++]=U,m[v++]=G,m[v++]=F,m[v++]=F,m[v++]=G,m[v++]=X}const g=new ue;g.setAttribute("position",new pe(d,3)),g.setAttribute("uv",new pe(u,2)),g.setAttribute("normal",new pe(f,3)),g.setAttribute("color",new pe(new Float32Array(h*h*3).fill(1),3)),g.setIndex(new pe(m,1)),g.computeBoundingSphere();const p=new Xt({map:l(a,!0),normalMap:l(o,!1),normalMapType:bu,vertexColors:!0,roughness:.94,metalness:0,envMapIntensity:.55,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),y=T_(),M=512,x=-9e3,P=-10600,A=18e3,E=new Uint8Array(M*M*4);for(let _=0;_<M;_++)for(let C=0;C<M;C++){const U=x+(C+.5)/M*A,F=P+(_+.5)/M*A,G=(_*M+C)*4,X=Fi(U,F);if(X>.45||ud(U,F))continue;if(X>0||Fi(U,F+70)>0||Fi(U+70,F)>0||Fi(U-70,F)>0){E[G+2]=255;continue}if(di(U,F)>.04){zl(U,F)?E[G+1]=255:E[G]=255;continue}const N=Math.max(0,Math.min(1,.62+.9*Hi(U/420,F/420,3,77)));E[G+1]=N*255,E[G+3]=(1-N)*255}const L=new ki(E,M,M,Fe);L.magFilter=L.minFilter=We,L.needsUpdate=!0;const b=[fa(0),fa(1),fa(2),fa(3)];p.onBeforeCompile=_=>{_.uniforms.detailMap={value:y},_.uniforms.splatMap={value:L},b.forEach((C,U)=>_.uniforms["tile"+U]={value:C}),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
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
roughnessFactor = mix(roughnessFactor, 0.38, gloss);`)},this.mesh=new Jt(g,p),this.mesh.receiveShadow=!0,this.mesh.name="terrain",e(1)}applySun(t){const e=this.mesh.geometry,n=e.getAttribute("position"),i=e.getAttribute("color"),r=i.array,a=n.array;if(t.y<=.02){r.fill(1),i.needsUpdate=!0;return}for(let o=0;o<n.count;o++){const l=a[o*3],c=a[o*3+1],h=a[o*3+2];let d=1;for(let f=45;f<11e3;f*=1.27){const m=c+t.y*f;if(m>3300)break;const v=(m-this.sample(l+t.x*f,h+t.z*f))/f;if(v<d&&(d=v,v<-.04))break}const u=xe(-.025,.035,d);r[o*3]=.4+.6*u,r[o*3+1]=.43+.57*u,r[o*3+2]=.5+.5*u}i.needsUpdate=!0}}function W_(){const s=bn(256,128,t=>{t.clearRect(0,0,256,128);const e=qe(77);for(let n=0;n<150;n++){const i=e()*6.283,r=Math.sqrt(e())*54,a=64+Math.cos(i)*r,o=64+Math.sin(i)*r*.92,l=30+(1-o/128)*26+e()*10;t.fillStyle=`hsl(${88+e()*34}, ${42+e()*20}%, ${l}%)`,t.beginPath(),t.ellipse(a,o,5+e()*5,2.6+e()*2.4,e()*3.14,0,6.283),t.fill()}t.fillStyle="#6b5440",t.fillRect(128,0,128,128);for(let n=0;n<60;n++)t.fillStyle=`rgba(${e()<.5?"40,28,18":"150,125,98"},${.25+e()*.3})`,t.fillRect(128+e()*128,0,1+e()*3,128)});return s.anisotropy=4,s}function Bo(s){const t=qe(s),e=[],n=[],i=[],r=[],a=new D,o=new D,l=new D,c=new D,h=new D,d=(v,g,p,y,M)=>{e.push(v.x,v.y,v.z),n.push(g.x,g.y,g.z),i.push(p,y),r.push(M,M,M)},u=(v,g)=>{const p=new D(0,1,0),y=t()*3.14,M=[[new D(Math.cos(y),0,Math.sin(y)),p],[new D(-Math.sin(y),0,Math.cos(y)),p],[new D(Math.cos(y),0,Math.sin(y)),new D(-Math.sin(y),0,Math.cos(y))]];for(const[x,P]of M){const A=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(const[E,L]of A)a.copy(v).addScaledVector(x,E*g).addScaledVector(P,L*g*.9),h.copy(a).sub(v).normalize().multiplyScalar(.5).add(p).normalize(),d(a,h,.25+E*.24,.5+L*.48,1)}},f=(v,g,p,y,M)=>{const x=v.clone().addScaledVector(g,p),P=y*.6;l.set(g.y,-g.x,0),l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize(),c.crossVectors(g,l).normalize();for(let E=0;E<3;E++){const L=E/3*6.283,b=(E+1)/3*6.283,_=(B,st,dt,mt,H)=>{H.copy(l).multiplyScalar(Math.cos(B)).addScaledVector(c,Math.sin(B)),mt.copy(st).addScaledVector(H,dt)},C=new D,U=new D,F=new D,G=new D,X=new D,N=new D;_(L,v,y,C,X),_(L,x,P,U,X),_(b,v,y,F,N),_(b,x,P,G,N);const Y=.75+.25*M/2;d(C,X,.56,0,Y),d(F,N,.94,0,Y),d(G,N,.94,1,Y),d(C,X,.56,0,Y),d(G,N,.94,1,Y),d(U,X,.56,1,Y)}if(M===0){u(x,.15+t()*.05);return}M===1&&u(x,.13);const A=t()*6.283;for(let E=0;E<3;E++){const L=A+E/3*6.283+(t()-.5)*.7,b=.55+t()*.4,_=g.clone().multiplyScalar(Math.cos(b)).addScaledVector(l.clone().multiplyScalar(Math.cos(L)).addScaledVector(c,Math.sin(L)),Math.sin(b)).normalize();_.y=Math.max(_.y,.15),_.normalize(),f(v.clone().addScaledVector(g,p*(.8+.2*t())),_,p*(.72+t()*.12),P,M-1),l.set(g.y,-g.x,0),l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize(),c.crossVectors(g,l).normalize()}};f(new D(0,0,0),new D(0,1,0),.36,.03,2),u(o.set(0,.74,0),.19);const m=new ue;return m.setAttribute("position",new qt(e,3)),m.setAttribute("normal",new qt(n,3)),m.setAttribute("uv",new qt(i,2)),m.setAttribute("color",new qt(r,3)),m}function X_(s){const t=new Se;t.name="vegetation";const e=qe(8123),n=1500,i=new Map;let r=0;for(let y=0;y<s*14&&r<s;y++){const M=e()<.72,x=(e()*2-1)*(M?2600:5200),P=M?900-e()*5200:7500-e()*15500,A=Ke(x,P);if(A<Ve+1.6)continue;const E=Math.hypot(Ke(x+8,P)-A,Ke(x,P+8)-A)/8,L=1-1/Math.sqrt(1+E*E);if(e()>dd(x,P,A,L))continue;const b=Math.floor(x/n)+","+Math.floor(P/n);i.has(b)||i.set(b,[]),i.get(b).push(x,A-.4,P,15+e()*13,e()),r++}const a=[Bo(11),Bo(29),Bo(53)],o=new Xt({map:W_(),alphaTest:.4,vertexColors:!0,roughness:.95,metalness:0,side:Ee,envMapIntensity:.4});o.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal *= faceDirection;`)};const l=new Qt,c=new Je,h=new D,d=new D,u=new Nt,f=new D(0,1,0);for(const y of i.values())for(let M=0;M<a.length;M++){const x=y.length/5,P=Math.floor((x+a.length-1-M)/a.length);if(P<=0)continue;const A=new Zn(a[M],o,P);for(let E=0;E<P;E++){const L=E*a.length+M,b=y[L*5+3],_=y[L*5+4];d.set(y[L*5],y[L*5+1],y[L*5+2]),c.setFromAxisAngle(f,_*6.28),h.set(b*(.9+.3*_),b*.85,b*(.9+.3*_)),A.setMatrixAt(E,l.compose(d,c,h)),A.setColorAt(E,u.setHSL(.2+.12*_,.3,.4+.2*(_*7%1)))}A.computeBoundingSphere(),A.receiveShadow=!1,t.add(A)}const m=new hc(1,1),v=m.getAttribute("position");for(let y=0;y<v.count;y++){const M=.78+.44*(Math.abs(Math.sin(v.getX(y)*12.9+v.getY(y)*78.2+v.getZ(y)*37.7)*43758.5)%1);v.setXYZ(y,v.getX(y)*M,v.getY(y)*M*.7,v.getZ(y)*M)}m.computeVertexNormals();const g=[];for(let y=0;y<26e3&&g.length<1100*5;y++){const M=(e()*2-1)*2300,x=560+e()*200;if(Math.abs(M)<70&&x<140)continue;const P=Ke(M,x);P<Ve-.9||P>Ve+3.2||g.push(M,P,x,1.2+e()*e()*5.5,e())}const p=new Zn(m,new Xt({color:10721932,roughness:.92,flatShading:!0}),g.length/5);for(let y=0;y<g.length/5;y++){const M=g[y*5+4],x=g[y*5+3];d.set(g[y*5],g[y*5+1]-x*.15,g[y*5+2]),c.setFromEuler(new Qe(M*.6,M*6.28,M*.4)),h.set(x*(.8+M*.7),x*(.5+M*.5),x),p.setMatrixAt(y,l.compose(d,c,h)),p.setColorAt(y,u.setHSL(.09,.08+.08*M,.42+.2*M))}return p.receiveShadow=!0,t.add(p),t}class $_{constructor(){S(this,"mesh");S(this,"uniforms",{uTime:{value:0},uShallow:{value:new Nt(3122074)},uDeep:{value:new Nt(741219)},uNormalMap:{value:null},uDepthMap:{value:null},uRipple:{value:1},uFlowMap:{value:null},uReflect:{value:null},uTexMat:{value:new Qt},uReflOn:{value:0}});S(this,"rt",new hn(512,512,{type:gn}));S(this,"vcam",new He);S(this,"clip",new hi(new D(0,1,0),-Ve-.05));S(this,"v1",new D);S(this,"v2",new D);S(this,"material");const a=new Uint8Array(262144);for(let m=0;m<256;m++)for(let v=0;v<256;v++){const g=-4200+(v+.5)/256*8400,p=-200+(m+.5)/256*8400,y=Ve-Ke(g,p),M=(m*256+v)*4;a[M]=Math.max(0,Math.min(255,y/14*255)),a[M+3]=255}const o=new ki(a,256,256,Fe);o.magFilter=o.minFilter=We,o.needsUpdate=!0,this.uniforms.uDepthMap.value=o,this.uniforms.uNormalMap.value=E_(),this.uniforms.uReflect.value=this.rt.texture;const l=128,c=new Uint8Array(l*l*4);for(let m=0;m<l;m++)for(let v=0;v<l;v++){const g=-4200+(v+.5)/l*8400,p=-200+(m+.5)/l*8400,y=120;let M=Ke(g+y,p)-Ke(g-y,p),x=Ke(g,p+y)-Ke(g,p-y);const P=Math.hypot(M,x)+.001,A=Math.min(1,P/6);M=M/P*A,x=x/P*A;const E=.55*(1-A);M+=Math.sin(p/700+g/1900)*E,x+=Math.cos(g/800-p/2300)*E;const L=(m*l+v)*4;c[L]=127.5+127.5*Math.max(-1,Math.min(1,M)),c[L+1]=127.5+127.5*Math.max(-1,Math.min(1,x)),c[L+3]=255}const h=new ki(c,l,l,Fe);h.magFilter=h.minFilter=We,h.needsUpdate=!0,this.uniforms.uFlowMap.value=h;const d=new ln(8400,8400,1,1);d.rotateX(-Math.PI/2),d.translate(0/2,Ve,8e3/2);const u=this.material=new Xt({color:16777215,roughness:.09,metalness:0,envMapIntensity:1.25}),f=this.uniforms;u.onBeforeCompile=m=>{Object.assign(m.uniforms,f),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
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
          #include <opaque_fragment>`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness + 0.1 * smoothstep(300.0, 6000.0, length(cameraPosition - vWPos));")},this.mesh=new Jt(d,u),this.mesh.receiveShadow=!0,this.mesh.name="water"}setColors(t,e,n){this.uniforms.uShallow.value.set(t),this.uniforms.uDeep.value.set(e),this.uniforms.uRipple.value=n}renderReflection(t,e,n){const i=this.vcam;i.fov=n.fov,i.aspect=n.aspect,i.near=n.near,i.far=n.far,i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrixInverse.copy(n.projectionMatrixInverse),n.updateMatrixWorld(),i.position.set(n.position.x,2*Ve-n.position.y,n.position.z),n.getWorldDirection(this.v1),this.v2.set(0,1,0).transformDirection(n.matrixWorld),i.up.set(this.v2.x,-this.v2.y,this.v2.z),i.lookAt(i.position.x+this.v1.x,i.position.y-this.v1.y,i.position.z+this.v1.z),i.updateMatrixWorld(),this.uniforms.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse);const r=t.getRenderTarget(),a=t.clippingPlanes,o=t.shadowMap.autoUpdate;this.mesh.visible=!1,t.shadowMap.autoUpdate=!1,t.clippingPlanes=[this.clip],t.setRenderTarget(this.rt),t.clear(),t.render(e,i),t.setRenderTarget(r),t.clippingPlanes=a,t.shadowMap.autoUpdate=o,this.mesh.visible=!0,this.uniforms.uReflOn.value=1}reflectionOff(){this.uniforms.uReflOn.value=0}update(t){this.uniforms.uTime.value=t}}const Ci={sunElev:36,sunAzim:42,skyZenith:2056132,skyHorizon:11719662,exposure:.43,sunIntensity:9.5,sunColor:16773596,hemiSky:11127039,hemiGround:5661503,hemiIntensity:1.25,envIntensity:1,fogColor:10929898,fogDensity:46e-6,overcast:0,veilColor:10134702,cloudLit:16777215,cloudDark:10465478,cloudOpacity:.95,lights:.55,rain:0,wet:0,night:0,waterShallow:3126182,waterDeep:745332,ripple:1},eu={clear:Ci,sunset:{...Ci,sunElev:6.5,sunAzim:24,skyZenith:3758236,skyHorizon:16234112,exposure:.6,sunIntensity:7.5,sunColor:16756848,hemiSky:13213864,hemiGround:4866104,hemiIntensity:1.1,fogColor:14725260,fogDensity:5e-5,cloudLit:16765600,cloudDark:9074832,lights:1,waterShallow:4886410,waterDeep:1326933},sunrise:{...Ci,sunElev:8,sunAzim:-128,skyZenith:4876968,skyHorizon:15975596,exposure:.6,sunIntensity:7,sunColor:16762010,hemiSky:12628176,hemiGround:4472892,hemiIntensity:1.2,fogColor:14205120,fogDensity:7e-5,cloudLit:16767168,cloudDark:8423592,lights:1},overcast:{...Ci,sunElev:42,sunIntensity:2.2,sunColor:15265525,hemiSky:13620958,hemiGround:5659730,hemiIntensity:3,envIntensity:.6,exposure:.55,fogColor:11121339,fogDensity:9e-5,overcast:.93,veilColor:10792374,cloudLit:12896977,cloudDark:8226190,lights:.9,waterShallow:5146246,waterDeep:1853524,ripple:1.1},rain:{...Ci,sunElev:40,sunIntensity:1.2,sunColor:14673646,hemiSky:11186876,hemiGround:4738632,hemiIntensity:2.6,envIntensity:.55,exposure:.5,fogColor:9081756,fogDensity:22e-5,overcast:1,veilColor:8358033,cloudLit:10133929,cloudDark:6054763,lights:1.5,rain:1,wet:1,waterShallow:3959404,waterDeep:1587780,ripple:1.5},fog:{...Ci,sunElev:30,sunIntensity:2,sunColor:15790318,hemiSky:13949148,hemiGround:6317148,hemiIntensity:2.8,envIntensity:.5,exposure:.55,fogColor:12830924,fogDensity:75e-5,overcast:1,veilColor:12830924,cloudOpacity:0,lights:1.8,wet:.3,waterShallow:6064778,waterDeep:2774368,ripple:.6},night:{...Ci,sunElev:24,sunAzim:-60,skyZenith:264470,skyHorizon:726832,sunIntensity:.9,sunColor:10336511,hemiSky:2900596,hemiGround:791068,hemiIntensity:1.7,envIntensity:.4,exposure:1.05,fogColor:660002,fogDensity:5e-5,overcast:.97,veilColor:462108,cloudLit:2766160,cloudDark:791072,cloudOpacity:.7,lights:4.2,night:1,waterShallow:797242,waterDeep:266010,ripple:.9}},ma=3.53,q_=6,_c=104,Rs=[-950,-1400,-1850],nu=27,Y_=39,Z_=40,xs=66,iu=13,su=27;function K_(s,t,e){const i=-300-(t+45);if(s<i){e.x=0,e.z=-300-s,e.heading=0;return}const r=Math.PI/2*45,a=s-i;if(a<r){const o=a/45;e.x=45-45*Math.cos(o),e.z=t+45-45*Math.sin(o),e.heading=o;return}e.x=Math.min(150,45+(a-r)),e.z=t,e.heading=Math.PI/2}class j_{constructor(t,e=0){S(this,"followerAbortAt",1/0);S(this,"tmp",{x:0,y:0,z:0,heading:0,pitch:0,visible:!1,onRunway:!1});this.kind=t,this.approachNo=e}get secondApproach(){return this.approachNo>0}lander(t,e){if(this.kind==="disabled"){this.landing(t,nu,!1,!0,e);const n=t-nu;if(n>0){const i=xs/4.6,r=n<i?xs*n-2.3*n*n:xs*i-2.3*i*i;e.x=Math.min(9,n*.9)*(n<i?Math.sin(n*1.7)*.4+.6:1),e.z=-300-r,e.heading=Math.min(.2,n*.02),e.pitch=0,e.onRunway=!0}return e}return this.landing(t,q_,this.kind==="slowVacate",!this.secondApproach,e)}follower(t,e){if(this.landing(Math.min(t,this.followerAbortAt),_c,!1,!this.secondApproach,e),t>this.followerAbortAt){const n=t-this.followerAbortAt;e.z-=72*n,e.y+=Math.min(n*n*1.5,8*n),e.pitch=Math.min(10,n*4)*Lt,e.onRunway=!1}return e}landing(t,e,n,i,r){if(r.visible=i,r.pitch=0,r.y=ma,r.onRunway=!1,!r.visible)return r;if(t<e){const d=-300+69*(e-t);return r.x=0,r.z=d,r.heading=0,r.y=ma+(d+300)*Math.tan(3*Lt)*Math.min(1,(e-t)/1.5+.3),r.pitch=4.5*Lt,r}const a=n?1.9:3.4,o=n?-1850:-950,l=t-e,c=(xs-iu)/a,h=l<c?xs*l-.5*a*l*l:xs*c-.5*a*c*c+iu*(l-c);return K_(h,o,r),r.pitch=l<2.5?4.5*Lt*(1-l/2.5):0,r.onRunway=Math.abs(r.x)<42,r}holder(t,e){e.visible=!0,e.y=ma,e.pitch=0,e.x=100,e.z=-62,e.heading=-Math.PI/2,e.onRunway=!1;const n=this.kind==="departure";if(!(this.kind==="lineUp"||n||this.kind==="incursion"))return e;const r=n?4:this.kind==="incursion"?Z_:20,a=this.kind==="incursion"?10:8,o=30,l=Math.max(0,t-r)*a,c=100-o;if(l<c)e.x=100-l;else{const h=Math.min(Math.PI/2,(l-c)/o);e.x=o-o*Math.sin(h),e.z=-62-o+o*Math.cos(h),e.heading=-Math.PI/2+h;const d=l-c-Math.PI/2*o;d>0&&(e.z=-92-Math.min(18,d))}if(e.onRunway=e.x<42,n&&t>su){const h=t-su,d=3,u=70/d,f=h<u?.5*d*h*h:.5*d*u*u+72*(h-u);e.x=0,e.heading=0,e.z=-110-f;const m=Math.max(0,h-u);e.pitch=Math.min(12,Math.max(0,h-u+2.5)*4)*Lt,e.y=ma+m*m*1.2+Math.max(0,m-3)*9,e.onRunway=m<.6}return e}shouldCall(t,e){return this.kind==="incursion"?this.holder(t,this.tmp).onRunway:this.kind==="disabled"?t>=Y_:this.occupiedAt(e)||this.occupiedAt(e+8)}get sudden(){return this.kind==="incursion"||this.kind==="disabled"}occupiedAt(t){return this.lander(t,this.tmp).onRunway||this.holder(t,this.tmp).onRunway}}const Ea={flareHeight:9.5,flareSink:.35,lateralTarget:0,holdBank:0,pitchBias:0,goAroundBelow:0};class J_{constructor(t,e,n={...Ea}){S(this,"integ",0);S(this,"going",!1);S(this,"exit",null);this.spec=t,this.maxBank=e,this.opt=n}update(t,e){const n=this.opt,i=t.onGround[0]||t.onGround[1],r=t.x-n.lateralTarget;let a;if(i&&t.vacate){(this.exit===null||t.z-this.exit>260)&&(this.exit=Rs.find(p=>t.z-p>(t.gs*t.gs-100)/(2*3.2)+25)??Rs[Rs.length-1]);const u=this.exit,f=t.z-u,m=f<60?10:Math.sqrt(100+2*2.9*(f-60)),v=f<52||t.x>12,g=vt(v?2.2*(Math.PI/2-t.heading)-(t.heading>.8?.04*f:0):-(.06*t.x+.3*t.vx)-1.5*t.heading,-1,1);return{pitch:t.gs>m?1:0,roll:g,throttle:null}}if(i)a=vt(-(.06*r+.3*t.vx)-1.5*t.heading,-1,1);else{const u=t.agl<25?1.6:1;let f=vt(-(.0032*u*r+.05*u*t.vx),-18*Lt,18*Lt);n.holdBank&&t.agl<12&&(f=n.holdBank),a=vt(f/this.maxBank,-1,1)}if(i)return{pitch:0,roll:a,throttle:null};if(n.goAroundBelow&&(t.agl<n.goAroundBelow||this.going))return this.going=!0,{pitch:.55,roll:a,throttle:null};const o=Math.tan(ne.glideDeg*Lt),l=(t.z+ne.aimDistance)*o;let c=-t.gs*o+vt(.22*(l-t.agl),-2.5,2.5),h=0;n.flareHeight>0&&t.agl<n.flareHeight&&(c=Math.max(c,-(n.flareSink+(3.3-n.flareSink)*(t.agl/n.flareHeight))),h=n.pitchBias);const d=c-t.vy;return this.integ=vt(this.integ+.1*d*e,-.6,.6),{pitch:vt(.28*d+this.integ+h,-1,1),roll:a,throttle:null}}}const Q_={clear:"Clear skies",sunrise:"Sunrise",sunset:"Golden sunset",overcast:"Overcast",rain:"Rain",fog:"Fog",night:"Night"};function ys(s=new Date){return s.toISOString().slice(0,10)}function t1(s=new Date){return Date.UTC(s.getUTCFullYear(),s.getUTCMonth(),s.getUTCDate()+1)-s.getTime()}function ga(s=ys()){const t=_x("flare-daily-"+s),e=qe(t),n=h=>{let d=e()*h.reduce((u,f)=>u+f[1],0);for(const[u,f]of h)if((d-=f)<=0)return u;return h[0][0]},i=n([["beginner",3],["advanced",3],["expert",1.5]]),r=n([["clear",5],["sunset",2],["sunrise",1],["overcast",1.5],["rain",1.2],["fog",.8],["night",1.2]]),a=i==="beginner"?0:i==="advanced"?1:2,o=e()<.5?-1:1,l=(25+e()*60)*o,c=4+e()*6+a*(2+e()*5)+(r==="rain"?3:0);return{id:"daily-"+s,ranked:!0,airport:"alpine-bay",aircraft:"fl220",runway:ne.ident,weather:r,difficulty:i,startAlt:(640+e()*60)*Un,startDist:3600,startOffset:(18+e()*22)*(e()<.5?-1:1),startHeading:0,airspeed:135*ie,wind:{dirDeg:(ne.headingDeg+l+360)%360,speed:c*ie,gust:(1+e()*2+a*1.5)*ie,turbulence:.25+.2*a+(r==="rain"?.2:0),shear:0,seed:t},surprise:n(i==="beginner"?[["none",1.5],["gust",2],["departure",1.5],["pressure",1.5],["slowVacate",1],["lineUp",1],["incursion",1],["disabled",1]]:[["none",1],["gust",1.5],["shear",1.5],["departure",1.5],["pressure",1.5],["slowVacate",1],["lineUp",1],["incursion",2],["disabled",1.5]]),seed:t}}function va(s={}){const t={id:"practice",ranked:!1,airport:"alpine-bay",aircraft:"fl220",runway:ne.ident,weather:"clear",difficulty:"beginner",startAlt:668*Un,startDist:3600,startOffset:24,startHeading:0,airspeed:135*ie,wind:{dirDeg:200,speed:8*ie,gust:2*ie,turbulence:.25,shear:0,seed:20261},surprise:"none",seed:20261},e={...t,...s,wind:{...t.wind,...s.wind??{}}};return s.windKt!==void 0&&(e.wind.speed=s.windKt*ie),s.windDir!==void 0&&(e.wind.dirDeg=s.windDir),e}const _s={cl:0,cd:0,cy:0,stalled:!1,groundEffect:0};function e1(s,t,e,n,i){const r=xx(vt(1-n/s.span,0,1)),a=s.cl0+s.clAlpha*s.alphaStall,o=t>s.alphaStall;let l=o?Math.max(.7,a-3.2*(t-s.alphaStall)):s.cl0+s.clAlpha*t;l=Math.max(l,-.5),l*=(1+.09*r)*(1-.6*i);let c=s.cd0+s.kInduced*(1-.4*r)*l*l+.07*i+.6*e*e;return o&&(c+=1.4*(t-s.alphaStall)),_s.cl=l,_s.cd=c,_s.cy=-s.cySide*e,_s.stalled=o,_s.groundEffect=r,_s}function n1(s){const t=s.cl0+s.clAlpha*s.alphaStall;return Math.sqrt(2*s.mass*9.80665/(1.225*s.wingArea*t))}const i1={runway:{roll:.018,brake:1,side:.7},paved:{roll:.02,brake:1,side:.7},grass:{roll:.09,brake:.45,side:.3},water:{roll:.6,brake:0,side:.2},terrain:{roll:.3,brake:.4,side:.4}};function s1(s,t,e,n,i){if(t<=0)return 0;const r=Math.min(t,s.travel),a=n>0?(r-e)/n:0;let o=s.k*r+s.c*(a<0?.3:1)*a;return t>s.travel&&(o+=s.k*12*(t-s.travel)+s.c*4*Math.max(0,-i)),Math.max(0,o)}class zo{constructor(){S(this,"t",0);S(this,"x",0);S(this,"y",0);S(this,"z",0);S(this,"vx",0);S(this,"vy",0);S(this,"vz",0);S(this,"heading",0);S(this,"pitch",0);S(this,"roll",0);S(this,"p",0);S(this,"q",0);S(this,"r",0);S(this,"throttle",0);S(this,"n1",0);S(this,"flaps",1);S(this,"spoilers",0);S(this,"reverser",0);S(this,"brake",0);S(this,"aileron",0);S(this,"elevator",0);S(this,"rudder",0);S(this,"gearComp",[0,0,0]);S(this,"gearLoad",[0,0,0]);S(this,"onGround",[!1,!1,!1]);S(this,"gearSurface",["runway","runway","runway"]);S(this,"wheelSpin",[0,0,0]);S(this,"wheelSlip",[0,0,0]);S(this,"ias",0);S(this,"gs",0);S(this,"alpha",0);S(this,"beta",0);S(this,"agl",0);S(this,"loadFactor",1);S(this,"stalled",!1);S(this,"stallWarn",!1);S(this,"groundEffect",0);S(this,"crashed",!1);S(this,"goAround",!1);S(this,"vacate",!1);S(this,"takeoff",!1);S(this,"holdBrake",!1);S(this,"engineLoss",0)}}const Ri=[0,0,0];class r1{constructor(t,e,n){S(this,"s",new zo);S(this,"events",[]);S(this,"atInt",0);S(this,"trimThr",.2);S(this,"prevV",0);S(this,"wowTime",0);S(this,"airTime",0);S(this,"noseTime",0);S(this,"vStall");this.spec=t,this.assist=e,this.env=n,this.vStall=n1(t)}reset(t){const e=this.s=new zo,n=this.spec;e.x=t.x,e.z=t.z,e.y=t.alt-n.main.y,e.heading=t.headingOffset,e.pitch=n.trimPitch,this.env.windAt(e.x,e.y,e.z,0,Ri);const i=t.glideDeg*Lt;e.vx=Math.sin(e.heading)*Math.cos(i)*t.airspeed+Ri[0],e.vy=-Math.sin(i)*t.airspeed,e.vz=-Math.cos(e.heading)*Math.cos(i)*t.airspeed+Ri[2];const r=.5*zh*t.airspeed*t.airspeed*n.wingArea,a=n.mass*Ii/r,l=(r*(n.cd0+n.kInduced*a*a)-n.mass*Ii*Math.sin(i))/n.maxThrust;e.n1=e.throttle=vt((l-n.idleThrust)/(1-n.idleThrust),0,1),this.trimThr=e.throttle,this.atInt=0,this.prevV=t.airspeed,this.wowTime=this.airTime=this.noseTime=0,this.events.length=0,this.step(0,{pitch:0,roll:0,throttle:null})}resetOnRunway(t){const e=this.s=new zo;e.x=0,e.z=t,e.y=-this.spec.main.y-.12,e.takeoff=!0,e.holdBrake=!0,e.flaps=.45,this.trimThr=0,this.atInt=0,this.prevV=0,this.wowTime=this.airTime=this.noseTime=0,this.events.length=0;for(let n=0;n<240;n++)this.step(1/120,{pitch:0,roll:0,throttle:null});e.t=0,this.events.length=0}step(t,e){const n=this.s,i=this.spec,r=this.env,a=this.assist,o=vt(e.pitch,-1,1),l=vt(e.roll,-1,1);this.events.length=0;const c=Math.cos(n.heading),h=Math.sin(n.heading),d=Math.cos(n.pitch),u=Math.sin(n.pitch),f=Math.cos(n.roll),m=Math.sin(n.roll),v=h*d,g=u,p=-c*d,y=c,M=h,x=-h*u,P=d,A=c*u,E=y*f-x*m,L=-P*m,b=M*f-A*m,_=x*f+y*m,C=P*f,U=A*f+M*m;r.windAt(n.x,n.y,n.z,n.t,Ri);const F=n.vx-Ri[0],G=n.vy-Ri[1],X=n.vz-Ri[2],N=Math.max(1,Math.hypot(F,G,X)),Y=F/N,B=G/N,st=X/N,dt=Y*v+B*g+st*p,mt=Y*_+B*C+st*U,H=Y*E+B*L+st*b,gt=Math.atan2(-mt,dt),V=Math.asin(vt(H,-1,1)),$=n.onGround[0]||n.onGround[1],ct=n.onGround[0]&&n.onGround[1],K=$||n.onGround[2];$?this.wowTime+=t:this.wowTime=0,K?this.airTime=0:this.airTime+=t,n.onGround[2]&&$?this.noseTime+=t:this.noseTime=0;const ht=Math.hypot(n.vx,n.vz),xt=!n.takeoff&&(this.wowTime>.55||n.spoilers>0&&this.airTime<.35)?1:0;n.spoilers=vt(n.spoilers+(xt?2.4:-3)*t,0,1);const _t=this.noseTime>.3&&ht>25&&!n.crashed&&!n.takeoff;if(n.reverser=vt(n.reverser+(_t?.8:-.8)*t,0,1),n.takeoff&&!n.crashed)n.brake=n.holdBrake?1:0;else if(n.vacate&&!n.crashed){const it=this.noseTime>.5?o>.15?.62+.38*o:ht>26?.62:0:0;n.brake=vt(n.brake+vt(it-n.brake,-2.5*t,1.6*t),0,1)}else n.brake=vt(n.brake+(this.noseTime>.8||$&&n.crashed?.7:-2)*t,0,.62);let St=n.throttle;if(n.crashed)St=0;else if(n.takeoff)St=n.holdBrake?0:Math.min(.92,St+.4*t);else if($)St=n.reverser>.85&&ht>31?.72:n.vacate&&n.reverser<.1&&o<.15&&ht<24?vt((24-ht)*.05,0,.3):0;else if(e.throttle!==null)St=vt(e.throttle,0,1);else if(n.goAround)St=Math.min(.92,St+.7*t);else if(a.autoThrottle)if(n.agl<8&&n.t>1)St=Math.max(0,St-.55*t);else{const it=i.vApp-N,Ft=t>0?(N-this.prevV)/t:0;this.atInt=vt(this.atInt+.006*it*t,-.25,.25);const le=vt(this.trimThr+.03*it-.05*Ft+this.atInt,0,1);St+=vt(le-St,-.5*t,.5*t)}this.prevV=N,n.throttle=St,t>0&&(n.n1+=(St-n.n1)*(1-Math.exp(-t/i.spoolTime)));let J=i.maxThrust*(i.idleThrust+(1-i.idleThrust)*n.n1)*(1-n.engineLoss);n.reverser>.85?J=-.45*i.maxThrust*n.n1:n.reverser>.05&&(J=i.maxThrust*i.idleThrust*.3);const at=e1(i,gt,V,n.agl+2.6,n.spoilers),I=.5*zh*N*N*i.wingArea;let pt=I*at.cl,et=I*at.cd;const yt=I*at.cy;n.crashed&&(pt*=.2,et*=3,J=0);let lt=L*st-b*B,It=b*Y-E*st,Et=E*B-L*Y;const R=Math.hypot(lt,It,Et)||1;lt/=R,It/=R,Et/=R;const w=i.mass;let W=pt*lt-et*Y+yt*E+J*v,Q=pt*It-et*B+yt*L+J*g-w*Ii,rt=pt*Et-et*st+yt*b+J*p;const tt=h,Dt=-c,Mt=c,Ct=h,Kt=n.vx*tt+n.vz*Dt,ut=n.vx*Mt+n.vz*Ct;let Pt=1e9;for(let it=0;it<3;it++){const Ft=it===2?i.nose:i.main,le=it===0?-Ft.x:it===1?Ft.x:0,Pe=n.x+E*le+_*Ft.y-v*Ft.z,oe=n.y+L*le+C*Ft.y-g*Ft.z,tn=n.z+b*le+U*Ft.y-p*Ft.z,Ue=r.groundAt(Pe,tn),Qn=oe-Ue.h;it<2&&Qn<Pt&&(Pt=Qn);const qs=n.onGround[it],en=s1(Ft,-Qn,n.gearComp[it],t,n.vy);n.gearComp[it]=vt(-Qn,0,Ft.travel),n.gearLoad[it]=en,n.onGround[it]=Qn<0,n.gearSurface[it]=Ue.surface,n.onGround[it]&&!qs&&this.events.push({type:"gearTouch",gear:it,vs:n.vy,surface:Ue.surface,load:en}),!n.onGround[it]&&qs&&this.events.push({type:"gearLift",gear:it,vs:n.vy,surface:Ue.surface,load:0});const Yi=Kt/Ft.wheelR;if(n.onGround[it]){Q+=en;const xi=i1[Ue.surface],Zi=Ue.surface==="runway"||Ue.surface==="paved"?r.friction:1,Ki=it<2?n.brake*i.brakeMu*xi.brake*Zi:0,Ys=-vt(Kt/.4,-1,1)*en*(xi.roll+Ki),_i=-en*vt(ut*.6,-xi.side*Zi,xi.side*Zi);W+=Ys*tt+_i*Mt,rt+=Ys*Dt+_i*Ct,n.wheelSlip[it]=Math.abs(Yi-n.wheelSpin[it])*Ft.wheelR,n.wheelSpin[it]+=(Yi-n.wheelSpin[it])*Math.min(1,t*13)}else n.wheelSlip[it]=0,n.wheelSpin[it]*=Math.exp(-t*.12)}if(n.crashed){const it=Math.exp(-t*(n.gearSurface[0]==="water"?2.2:.9));n.vx*=it,n.vz*=it}const Gt=vt(N/i.vRef,.25,1.15);let Ht=l*a.maxBank,Rt=i.rollOmega*Gt;ct?(Ht=0,Rt=5):$&&(Ht*=.3,Rt=3.5);const te=Rt*Rt*(Ht-n.roll)-2*i.rollZeta*Rt*n.p+(K?0:r.turbRoll(n.t)*i.turbulenceGain);let Vt=o>=0?i.trimPitch+o*(i.maxPitchUp-i.trimPitch):i.trimPitch+o*(i.trimPitch-i.maxPitchDown),re=i.pitchOmega*Gt;const O=Math.asin(vt(B,-1,1));a.stallProtection?Vt=Math.min(Vt,O+i.alphaStall-2.5*Lt):at.stalled&&(Vt-=3*Lt+2*(gt-i.alphaStall)),$&&(Vt=n.vacate?0:Math.max(0,o)*4.5*Lt*vt((N-40)/25,0,1),re=1.15,n.takeoff&&(Vt=Math.max(0,o)*18*Lt*vt((N-i.vRef*.84)/8,0,1),re=1.5)),n.crashed&&(Vt=0,re=1.5);const bt=re*re*(Vt-n.pitch)-2*i.pitchZeta*re*n.q+(K?0:r.turbPitch(n.t)*i.turbulenceGain);let j;if($){const it=Math.atan2(ut,Math.max(5,Kt)),Ft=(ht<18?15:9-6*vt(ht/60,0,1))*Lt,le=n.gearSurface[0]==="grass"||n.gearSurface[1]==="grass";j=l*Ft+(ht>8?1.4*it:0)+(le?.05*Math.sin(n.t*7.3)*vt(ht/30,0,1):0)}else{const it=a.decrab*xe(18,5,n.agl)*(n.t>1?1:0);j=Ii/N*Math.tan(n.roll)*d+(1-it)*1.6*V+it*1.2*Ua(-n.heading)+n.engineLoss*.035}const nt=(j-n.r)/i.yawTau;n.vx+=W/w*t,n.vy+=Q/w*t,n.vz+=rt/w*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.p+=te*t,n.q+=bt*t,n.r+=nt*t,n.roll=vt(n.roll+n.p*t,-1.2,1.2),n.pitch=vt(n.pitch+n.q*t,-.5,.5),n.heading=Ua(n.heading+n.r*t),n.t+=t,n.ias=N,n.gs=Math.hypot(n.vx,n.vz),n.alpha=gt,n.beta=V,n.agl=Pt,n.loadFactor=pt/(w*Ii),n.stalled=at.stalled&&!K,n.stallWarn=!K&&(gt>i.alphaStall-3*Lt||N<this.vStall*1.07),n.groundEffect=at.groundEffect;const Tt=1-Math.exp(-t*14);n.aileron+=(vt((Ht-n.roll)*2.6-n.p*.7,-1,1)-n.aileron)*Tt,n.elevator+=(vt((Vt-n.pitch)*7-n.q*1.2+.12,-1,1)-n.elevator)*Tt,n.rudder+=(vt((j-n.r)*2.5,-1,1)-n.rudder)*Tt}}class a1{constructor(t){this.cfg=t}components(){const t=(this.cfg.dirDeg-ne.headingDeg)*Lt;return{head:this.cfg.speed*Math.cos(t),cross:this.cfg.speed*Math.sin(t)}}windAt(t,e,n,i,r){const a=this.cfg,o=a.seed,l=.65*ke(i*.23,o+1)+.35*ke(i*.71,o+2),c=Math.max(0,a.speed+a.gust*l),h=9*ke(i*.17,o+3)*vt(a.gust/4+.3,0,1.5)*Lt,d=(a.dirDeg-ne.headingDeg)*Lt+h,u=.78+.22*vt(e/110,0,1.3),f=c*u;if(r[0]=-f*Math.sin(d),r[2]=f*Math.cos(d),r[1]=a.turbulence*1.3*ke(i*.9,o+4),a.shear>0&&(r[2]-=a.shear*5.5*xe(130,35,e)*(.6+.4*ke(i*.3,o+5))),a.pulse&&i>a.pulse.t0&&i<a.pulse.t0+a.pulse.dur){const v=Math.sin(Math.PI*(i-a.pulse.t0)/a.pulse.dur);r[0]-=a.pulse.cross*v*v,r[2]+=a.pulse.head*v*v}const m=a.turbulence;r[0]+=m*1.1*ke(i*1.4,o+6),r[2]+=m*.9*ke(i*1.1,o+7)}turbRoll(t){const e=this.cfg.pulse;let n=0;if(e&&e.cross&&t>e.t0&&t<e.t0+e.dur){const i=Math.sin(Math.PI*(t-e.t0)/e.dur);n=-Math.sign(e.cross)*.4*i*i*Math.min(1,Math.abs(e.cross)/7)}return n+this.cfg.turbulence*.3*(ke(t*1.6,this.cfg.seed+8)+.5*ke(t*3.7,this.cfg.seed+9))}turbPitch(t){return this.cfg.turbulence*.08*ke(t*1.9,this.cfg.seed+10)}}function o1(s,t={}){const e={...sd[s]};return t.guidance===!1&&(e.guidance=!1),e}function vd(s,t,e){const n=Math.cos(s.heading),i=Math.sin(s.heading),r=Math.cos(s.pitch),a=Math.sin(s.pitch),o=Math.cos(s.roll),l=Math.sin(s.roll),c=i*r,h=a,d=-n*r,u=-i*a,f=r,m=n*a,v=n*o-u*l,g=-f*l,p=i*o-m*l,y=u*o+n*l,M=f*o,x=m*o+i*l;for(const[P,A,E,L]of t.strikes){const b=s.y+g*A+M*E-h*L,_=s.x+v*A+y*E-c*L,C=s.z+p*A+x*E-d*L,U=e.groundAt(_,C);if(b<U.h)return{part:P,surface:U.surface}}return null}class l1{constructor(t){S(this,"phase","approach");S(this,"touchdown",null);S(this,"touchdownTime",-1);S(this,"failTime",-1);S(this,"flags",{bounces:0,noseFirst:!1,tailStrike:!1,excursion:!1,failure:null,failureDetail:null});S(this,"events",[]);S(this,"maxImpactFpm",0);S(this,"towerCalled",!1);S(this,"mustVacate",!1);S(this,"vacated",!1);S(this,"goAround",!1);S(this,"goAroundDone",!1);S(this,"airborneAfterTd",!1);S(this,"spoilersSeen",!1);S(this,"reverseSeen",!1);S(this,"minAglSeen",1e9);S(this,"maxIasNearRunway",0);S(this,"phys",null);S(this,"resultAt",-1);this.spec=t}get complete(){return this.resultAt>=0&&(this.phys?this.phys.s.t>=this.resultAt:!0)}update(t,e,n={occupied:!1,occupiedOnArrival:!1}){const i=t.s;if(this.phys=t,this.events.length=0,this.phase==="failed"){this.resultAt<0&&i.t>this.failTime+2.4&&(this.resultAt=i.t);return}const r=i.onGround[0]||i.onGround[1];this.minAglSeen=Math.min(this.minAglSeen,i.agl),i.z<300&&(this.maxIasNearRunway=Math.max(this.maxIasNearRunway,i.ias));for(const o of e){if(o.type!=="gearTouch")continue;const l=o.vs/fc;if(this.maxImpactFpm=Math.max(this.maxImpactFpm,-l),o.surface==="water")return this.fail(i.t,"LANDED IN THE LAKE","You touched down in the water short of the runway. Keep the two white and two red lights beside the runway.");if(o.gear===2){if(!this.touchdown&&!c1(e,o)&&(this.flags.noseFirst=!0,-l>420))return this.fail(i.t,"NOSE GEAR COLLAPSE","The nose wheel hit the runway first and hard. Tilt back to raise the nose before touchdown.");this.events.push({type:"noseTouch",t:i.t,gear:2,vsFpm:l,surface:o.surface});continue}if(!this.touchdown&&(n.occupied||this.towerCalled))return this.fail(i.t,"RUNWAY OCCUPIED","The tower told you to go around because another aircraft was on the runway. Pull back and climb away, then you get a fresh approach.");if(-l>Vn.crashFpm)return this.fail(i.t,"CRASH LANDING",`The aircraft hit the ground at ${Math.round(-l)} ft/min. Reduce the descent before touchdown.`);if(o.surface!=="runway"){if(i.z>0)return this.fail(i.t,"LANDED SHORT","You touched down before the runway. Hold the glide path a little longer.");if(!this.touchdown)return this.fail(i.t,"MISSED THE RUNWAY","You touched down beside the runway. Line up with the centreline earlier.")}this.touchdown?this.airborneAfterTd&&(this.airborneAfterTd=!1):(this.touchdown={vsFpm:l,offsetM:i.x,distanceM:-(i.z+this.spec.main.z),speedKt:i.ias/ie,bankDeg:i.roll/Lt,pitchDeg:i.pitch/Lt,headingErrDeg:i.heading/Lt},this.touchdownTime=i.t,this.phase="rollout",n.vacateBy!==void 0&&(this.mustVacate=!0,i.vacate=!0)),this.events.push({type:"mainTouch",t:i.t,gear:o.gear,vsFpm:l,surface:o.surface})}const a=vd(i,this.spec,t.env);if(a){if(a.surface==="water")return this.fail(i.t,"DITCHED IN THE LAKE","The aircraft hit the water. Reduce your descent rate earlier.");if(a.part==="wing")return this.fail(i.t,"WING STRIKE","A wingtip hit the ground. Level the wings before touchdown.");if(a.part==="engine")return this.fail(i.t,"ENGINE STRIKE","An engine pod hit the ground. Keep the bank angle small near the runway.");if(a.part==="tail"){if(!this.flags.tailStrike&&(this.flags.tailStrike=!0,i.vy<-1.8||i.pitch>11.5*Lt))return this.fail(i.t,"TAIL STRIKE","The tail hit the runway hard. Flare gently, only a few degrees.")}else return this.fail(i.t,"CRASH",a.surface==="terrain"?"The aircraft hit terrain.":"The fuselage hit the ground.")}if(this.touchdown)!r&&i.agl>.3&&!this.airborneAfterTd&&(this.airborneAfterTd=!0,this.flags.bounces++,this.events.push({type:"bounce",t:i.t})),r&&(i.gearSurface[0]==="grass"||i.gearSurface[1]==="grass")&&!this.flags.excursion&&(this.flags.excursion=!0),i.spoilers>.05&&!this.spoilersSeen&&(this.spoilersSeen=!0,this.events.push({type:"spoilers",t:i.t})),i.reverser>.85&&!this.reverseSeen&&(this.reverseSeen=!0,this.events.push({type:"reverse",t:i.t})),this.mustVacate&&this.resultAt<0?!this.vacated&&Math.abs(i.x)>50&&i.gearSurface[0]!=="runway"&&i.gearSurface[1]!=="runway"?(this.vacated=!0,this.resultAt=i.t+2.2,this.events.push({type:"radio",t:i.t,who:"tower",detail:"Flare 220, runway vacated, thank you. Summit 185, cleared to land."})):n.vacateBy!==void 0&&i.t>n.vacateBy&&(this.flags.heldUpTraffic=!0,this.resultAt=i.t+3.5,this.events.push({type:"tower",t:i.t,detail:"Summit 185, go around. Runway still occupied."})):(this.resultAt<0&&i.t>this.touchdownTime+5&&r&&(this.resultAt=i.t),this.resultAt<0&&i.t>this.touchdownTime+14&&(this.resultAt=i.t)),this.resultAt>=0&&i.t>=this.resultAt&&(i.vacate=!1),i.gs<.5&&this.phase!=="stopped"&&(this.phase="stopped",this.events.push({type:"stopped",t:i.t})),i.z<-2855&&r&&(this.flags.excursion=!0);else{if(this.phase=i.agl<15?"flare":"approach",!this.towerCalled&&n.occupiedOnArrival&&(i.agl<95||n.sudden)&&i.agl>10&&(this.towerCalled=!0,this.events.push({type:"tower",t:i.t,banner:!!n.sudden,detail:n.sudden?"Flare 220, go around! I say again, go around! Aircraft on the runway!":"Flare 220, go around. Traffic on the runway."})),!this.goAround&&this.minAglSeen<115&&i.agl>8&&(i.vy>1.5&&i.agl>this.minAglSeen+22||i.vy>.6&&i.pitch>6.5*Lt&&i.agl>this.minAglSeen+5)&&(this.goAround=!0,i.goAround=!0,this.events.push({type:"goAround",t:i.t})),this.goAround&&!this.goAroundDone&&i.agl>125&&i.vy>0&&(this.goAroundDone=!0,this.events.push({type:"goAroundDone",t:i.t})),this.goAround)return;if(i.z<-2800*.62){const o=this.maxIasNearRunway>this.spec.vApp+8*ie;return this.fail(i.t,"OVERSHOOT",o?"You approached too fast and floated past the landing zone.":this.minAglSeen<12?"You flared too early and floated past the landing zone.":"You stayed too high and flew past the landing zone.")}if(i.t>150||i.y>900||Math.abs(i.x)>4e3)return this.fail(i.t,"APPROACH ABANDONED","The aircraft left the approach area.")}}pilotGoAround(t){this.goAround||this.touchdown||this.phase==="failed"||(this.goAround=!0,t.s.goAround=!0,this.minAglSeen=Math.min(this.minAglSeen,110),this.events.push({type:"goAround",t:t.s.t}))}fail(t,e,n){this.phase="failed",this.phys&&(this.phys.s.crashed=!0),this.failTime=t,this.flags.failure=e,this.flags.failureDetail=n,this.events.push({type:"fail",t,detail:e})}}function c1(s,t){for(const e of s){if(e===t)return!1;if(e.type==="gearTouch"&&e.gear<2)return!0}return!1}function h1(s,t=0,e=0){return{t:s.t,x:s.x,y:s.y,z:s.z,heading:s.heading,pitch:s.pitch,roll:s.roll,aileron:s.aileron,elevator:s.elevator,rudder:s.rudder,flaps:s.flaps,spoilers:s.spoilers,reverser:s.reverser,gear:[s.gearComp[0],s.gearComp[1],s.gearComp[2]],wheelSpin:[s.wheelSpin[0],s.wheelSpin[1],s.wheelSpin[2]],slip:Math.max(s.wheelSlip[0],s.wheelSlip[1]),n1:s.n1,ias:s.ias,gs:s.gs,vs:s.vy,agl:s.agl,onGround:s.onGround[0]||s.onGround[1],windX:t,windZ:e}}function Aa(s,t,e,n){const i=n??{};i.gear??(i.gear=[0,0,0]),i.wheelSpin??(i.wheelSpin=[0,0,0]),i.t=_e(s.t,t.t,e),i.x=_e(s.x,t.x,e),i.y=_e(s.y,t.y,e),i.z=_e(s.z,t.z,e),i.heading=s.heading+Ua(t.heading-s.heading)*e,i.pitch=_e(s.pitch,t.pitch,e),i.roll=_e(s.roll,t.roll,e),i.aileron=_e(s.aileron,t.aileron,e),i.elevator=_e(s.elevator,t.elevator,e),i.rudder=_e(s.rudder,t.rudder,e),i.flaps=_e(s.flaps,t.flaps,e),i.spoilers=_e(s.spoilers,t.spoilers,e),i.reverser=_e(s.reverser,t.reverser,e);for(let r=0;r<3;r++)i.gear[r]=_e(s.gear[r],t.gear[r],e),i.wheelSpin[r]=_e(s.wheelSpin[r],t.wheelSpin[r],e);return i.slip=_e(s.slip,t.slip,e),i.n1=_e(s.n1,t.n1,e),i.ias=_e(s.ias,t.ias,e),i.gs=_e(s.gs,t.gs,e),i.vs=_e(s.vs,t.vs,e),i.agl=_e(s.agl,t.agl,e),i.onGround=e<.5?s.onGround:t.onGround,i.windX=_e(s.windX,t.windX,e),i.windZ=_e(s.windZ,t.windZ,e),i}class u1{constructor(t=30){S(this,"frames",[]);S(this,"events",[]);S(this,"nextT",0);this.rate=t}record(t){t.t+1e-9<this.nextT||(this.frames.push({...t,gear:[...t.gear],wheelSpin:[...t.wheelSpin]}),this.nextT=t.t+1/this.rate)}addEvents(t){for(const e of t)this.events.push({...e})}get duration(){return this.frames.length?this.frames[this.frames.length-1].t:0}sample(t,e){const n=this.frames;if(t<=n[0].t)return Aa(n[0],n[0],0,e);const i=n.length-1;if(t>=n[i].t)return Aa(n[i],n[i],0,e);let r=0,a=i;for(;a-r>1;){const o=r+a>>1;n[o].t<=t?r=o:a=o}return Aa(n[r],n[a],(t-n[r].t)/(n[a].t-n[r].t),e)}}const d1={tower:"TOWER",you:"YOU",kestrel:"KESTREL 414",lakeair:"LAKEAIR 731",summit:"SUMMIT 185"};function f1(s,t,e){const i=`wind ${String(Math.round(s.wind.dirDeg/10)*10||360).padStart(3,"0")} at ${Math.round(s.wind.speed/ie)}`;if(e>0){const l=[{t:2,who:"tower",text:`Flare 220, the runway is clear. ${i}. Cleared to land.`,banner:!0},{t:7,who:"you",text:"Cleared to land, Flare 220."}];return t==="incursion"&&l.push({t:41.5,who:"kestrel",text:"Kestrel 414, taxiing onto the runway."}),l}const r=[{t:1.2,who:"you",text:"Lakeshore Tower, Flare 220, on final, runway 27."},{t:5,who:"tower",text:t==="disabled"?"Flare 220, Lakeshore Tower. Number two behind Lakeair on short final. Continue approach.":"Flare 220, Lakeshore Tower. Number two. Traffic ahead is touching down. Continue approach."}],a=t,o=l=>{r.push({t:18.5,who:"summit",text:"Lakeshore Tower, Summit 185, on final behind the Flare."}),r.push(l?{t:23,who:"tower",text:"Summit 185, cleared to land, number two behind the Flare. Flare 220, keep coming and land short, or turn around. Your decision.",banner:!0,decide:!0}:{t:22.5,who:"tower",text:"Summit 185, number two behind the Flare. Continue approach.",look:!0})};return a==="departure"?(r.push({t:10,who:"tower",text:"Kestrel 414, behind the landing traffic, line up and wait."}),r.push({t:14,who:"kestrel",text:"Line up and wait, Kestrel 414."}),o(!1),r.push({t:26,who:"tower",text:`Kestrel 414, ${i}. Cleared for take-off. Traffic on short final.`}),r.push({t:29.5,who:"kestrel",text:"Rolling, Kestrel 414."}),r.push({t:33,who:"tower",text:"Flare 220, traffic is departing ahead of you. Continue. Expect late landing clearance.",banner:!0}),r.push({t:47,who:"tower",text:"Flare 220, departing traffic is airborne. Cleared to land.",banner:!0}),r):(r.push({t:11,who:"kestrel",text:"Tower, Kestrel 414, holding short runway 27, ready for departure."}),a==="lineUp"?(r.push({t:15,who:"tower",text:"Kestrel 414, line up and wait runway 27."}),o(!1),r):(r.push({t:14.5,who:"tower",text:"Kestrel 414, hold short. Traffic on final."}),a==="slowVacate"?(o(!1),r.push({t:26,who:"tower",text:"Lakeair 731, expedite vacating. Traffic on final."}),r.push({t:29.5,who:"lakeair",text:"Lakeair 731, we missed the exit. Taking the next one."}),r):a==="disabled"?(o(!1),r.push({t:30,who:"lakeair",text:"Mayday, Lakeair 731, burst tyre, we are stopping on the runway!"}),r.push({t:34,who:"tower",text:"Lakeair 731, roger, emergency vehicles are rolling."}),r):(o(a==="pressure"),a==="pressure"?(r.push({t:38,who:"tower",text:`Flare 220, ${i}. Cleared to land.`}),r):(r.push({t:29,who:"tower",text:`Flare 220, ${i}. Runway 27, cleared to land.`,banner:!0}),r.push({t:34,who:"you",text:"Cleared to land, Flare 220."}),a==="incursion"&&r.push({t:41.5,who:"kestrel",text:"Kestrel 414, taxiing onto the runway."}),r))))}const p1=-110,m1=122*ie,ko=136*ie,g1=1e3*Un,ru=1e3,v1=34;class x1{constructor(t,e){S(this,"phase","hold");S(this,"events",[]);S(this,"failure",null);S(this,"maxOff",0);S(this,"liftoffIas",0);S(this,"liftoffT",-1);S(this,"tailStrike",!1);S(this,"birdHit",!1);S(this,"flock",null);S(this,"gearUp",!1);S(this,"resultAt",-1);S(this,"said",new Set);S(this,"stallTime",0);S(this,"sinkTime",0);S(this,"minDist",1e9);S(this,"endOff",0);S(this,"t",0);this.spec=t,this.opts=e}get complete(){return this.resultAt>=0&&this.t>=this.resultAt}once(t,e){this.said.has(t)||(this.said.add(t),this.events.push({...e,t:this.t}))}fail(t,e,n){this.phase="failed",this.failure=e,n&&(t.s.crashed=!0),t.s.holdBrake=!0,this.resultAt=this.t+3,this.events.push({type:"fail",t:this.t,detail:e})}update(t,e){const n=t.s;if(this.t=n.t,this.events.length=0,this.phase==="failed"||this.phase==="done")return;const i=n.onGround[0]||n.onGround[1]||n.onGround[2];if(this.phase==="hold"){n.t>.6&&this.once("clr",{type:"radio",who:"tower",banner:!0,detail:`Flare 220, wind ${this.opts.windText}, runway ${ne.ident}, cleared for take-off.`}),n.t>4.4&&this.once("rb",{type:"radio",who:"you",detail:"Cleared for take-off, Flare 220."}),n.t>6&&(this.phase="roll",n.holdBrake=!1);return}let r=vd(n,this.spec,t.env);if(!r&&(n.onGround[0]||n.onGround[1])&&n.pitch>9.5*Lt&&(r={part:"tail",surface:"runway"}),r)if(r.part==="tail"&&i&&!n.crashed)this.tailStrike||(this.tailStrike=!0,this.events.push({type:"radio",t:n.t,who:"tower",banner:!0,detail:"Tail strike! You pulled the nose up too far."}));else{this.fail(t,r.surface==="water"?"Hit the water":`${r.part[0].toUpperCase()}${r.part.slice(1)} hit the ground`,!0);return}if(this.phase==="roll"){if(this.maxOff=Math.max(this.maxOff,Math.abs(n.x)),n.ias>80*ie&&this.once("80",{type:"callout",detail:"Eighty knots"}),n.ias>m1&&this.once("v1",{type:"callout",detail:"V one"}),n.ias>ko&&this.once("vr",{type:"callout",detail:"Rotate"}),i&&n.gearSurface.some((h,d)=>n.onGround[d]&&h!=="runway"&&h!=="paved")&&n.gs>8){this.fail(t,"Left the runway",!1);return}if(i&&n.z<-2760){this.fail(t,"Ran out of runway",!1);return}!i&&n.agl>1.2&&(this.phase="climb",this.liftoffIas=n.ias,this.liftoffT=n.t);return}if(n.t>this.liftoffT+1.5&&e.some(h=>h.type==="gearTouch")){this.fail(t,"Came back down after take-off",Math.abs(n.x)>ne.width/2||n.z<-2800);return}n.agl>12&&n.vy>1&&(this.gearUp||(this.gearUp=!0,this.events.push({type:"gearUp",t:n.t})),this.once("pos",{type:"callout",detail:"Positive rate. Gear up."})),n.stallWarn&&(this.stallTime+=1/120),n.vy<-.5&&(this.sinkTime+=1/120);const a=Math.max(30,n.gs),o=n.vx/a,l=n.vz/a;this.opts.birds&&!this.flock&&n.y>150*Un&&(this.flock={x:n.x+o*ru,y:n.y,z:n.z+l*ru,t0:n.t,passed:!1},this.events.push({type:"birds",t:n.t}));const c=this.flock;if(c&&!c.passed){const h=c.x-n.x,d=c.z-n.z,u=h*o+d*l,f=Math.hypot(h,d);this.minDist=Math.min(this.minDist,f),c.y=n.y+n.vy*vt(u/a,0,20),f<v1&&!this.birdHit?(this.birdHit=!0,c.passed=!0,n.engineLoss=.5,this.events.push({type:"birdStrike",t:n.t})):u<-20&&(c.passed=!0,this.events.push({type:"radio",t:n.t,who:"tower",detail:"Flare 220, you are clear of the birds. Nicely done."}))}n.y+this.spec.main.y>=g1&&(!c||c.passed)&&(this.phase="done",this.endOff=Math.abs(n.x),this.resultAt=n.t+3.2,this.events.push({type:"depDone",t:n.t}))}hint(t){const e=t.s;return this.phase==="hold"?{text:"Hold steady. Power comes up by itself.",urgent:!1}:this.phase==="roll"?e.ias>=ko?{text:"ROTATE: TILT BACK",urgent:!0}:Math.abs(e.x)>5?{text:e.x>0?"Steer left":"Steer right",urgent:Math.abs(e.x)>12}:{text:"Stay on the centreline",urgent:!1}:this.phase==="climb"?this.flock&&!this.flock.passed?{text:"BIRDS: BANK AWAY",urgent:!0}:e.stallWarn?{text:"Nose too high",urgent:!0}:e.vy<2?{text:"Tilt back to climb",urgent:!0}:this.birdHit?{text:"Engine damaged. Keep climbing.",urgent:!1}:{text:"Hold the nose up",urgent:!1}:null}score(){const t=[],e=Math.round(30*vt(1-(this.maxOff-2)/16,0,1));t.push({label:"Centreline",points:e,max:30,note:`${this.maxOff.toFixed(1)} m off at worst`});const n=(this.liftoffIas-ko)/ie,i=this.tailStrike?0:Math.round(30*vt(1-(n-14)/16,0,1)*vt(1+(n+1)/9,0,1));t.push({label:"Rotation",points:i,max:30,note:this.tailStrike?"Tail strike":n<-1?`Too early: lifted off at ${Math.round(this.liftoffIas/ie)} kt, before rotate speed`:n>14?`Late: lifted off at ${Math.round(this.liftoffIas/ie)} kt`:`Lifted off at ${Math.round(this.liftoffIas/ie)} kt`});const r=Math.round(20*vt(1-this.stallTime/3-this.sinkTime/3,0,1));t.push({label:"Climb",points:r,max:20,note:this.stallTime>.3?"Nose too high":this.sinkTime>.3?"Lost height":"Steady"}),this.opts.birds?t.push({label:"Birds",points:this.birdHit?0:20,max:20,note:this.birdHit?"Bird strike, engine damaged":`Avoided by ${Math.round(this.minDist)} m`}):t.push({label:"Track",points:Math.round(20*vt(1-(this.endOff-60)/240,0,1)),max:20,note:`${Math.round(this.endOff)} m off the runway line`});const a=t.reduce((l,c)=>l+c.points,0),o=a>=92?"TEXTBOOK":a>=78?"SMOOTH":a>=60?"SAFE":"ROUGH";return{total:a,rating:o,items:t}}}const _1={clear:1,sunrise:1,sunset:1,overcast:1,rain:.62,fog:.9,night:1};class y1{constructor(t,e={}){S(this,"spec");S(this,"tuning");S(this,"wind");S(this,"physics");S(this,"landing");S(this,"recorder",new u1);S(this,"events",[]);S(this,"distanceFlown",0);S(this,"traffic");S(this,"pulseAnnounced",!1);S(this,"radio");S(this,"radioIdx",0);S(this,"welcomed",!1);S(this,"second",!1);S(this,"kind","none");S(this,"approachNo",0);S(this,"w",[0,0,0]);S(this,"dep",null);this.challenge=t,this.spec=Cx[t.aircraft],this.tuning=o1(t.difficulty,e);const n=this.tuning,i=e.departure?2:e.approachNo??(e.secondApproach?2:0);this.approachNo=i;const r=qe(t.seed+991)();this.kind=e.departure?"none":i===0?t.surprise:i===1?r<.5?"none":r<.75?"gust":"incursion":"none",this.traffic=new j_(this.kind,i),this.radio=e.departure?[]:f1(t,this.kind,i),this.second=i>0;const a=qe(t.seed+77)()<.5?-1:1,o=t.difficulty==="beginner"?.65:1,l=(t.startDist-1250)/t.airspeed,c=this.kind==="gust"?{t0:l,dur:5.5,cross:a*15*ie*o,head:0}:this.kind==="shear"?{t0:l+7,dur:6.5,cross:0,head:-14*ie*o}:void 0;this.wind=new a1({pulse:c,...t.wind,speed:t.wind.speed*(t.ranked?1:n.windScale),turbulence:t.wind.turbulence*n.turbScale,shear:Math.max(t.wind.shear,n.shear)});const h={groundAt:Kx,windAt:(d,u,f,m,v)=>this.wind.windAt(d,u,f,m,v),turbRoll:d=>this.wind.turbRoll(d),turbPitch:d=>this.wind.turbPitch(d),friction:_1[t.weather]};if(this.physics=new r1(this.spec,n,h),this.landing=new l1(this.spec),e.departure){const d=String(Math.round(t.wind.dirDeg/10)*10||360).padStart(3,"0");this.dep=new x1(this.spec,{birds:e.departure.birds,windText:`${d} at ${Math.round(t.wind.speed/ie)}`}),this.physics.resetOnRunway(p1),this.recorder.record(this.frame());return}this.physics.reset({x:t.startOffset,z:t.startDist,alt:t.startAlt,headingOffset:t.startHeading,airspeed:t.airspeed,glideDeg:3}),this.recorder.record(this.frame())}get state(){return this.physics.s}step(t,e){const n=this.physics.s,i=this.dep;if(i){const l=i.phase==="failed"||i.phase==="hold";this.physics.step(t,l?{pitch:0,roll:0,throttle:null}:i.phase==="done"?{pitch:.55,roll:0,throttle:null}:e),i.update(this.physics,this.physics.events),i.phase==="failed"&&this.landing.failTime<0&&(this.landing.phase="failed",this.landing.failTime=n.t),this.events=i.events,this.distanceFlown+=n.gs*t,this.recorder.record(this.frame());return}this.physics.step(t,this.landing.phase==="failed"?{pitch:0,roll:0,throttle:0}:e);const r=n.t+Math.max(0,n.z)/Math.max(30,n.gs);this.landing.update(this.physics,this.physics.events,{occupied:this.traffic.occupiedAt(n.t),occupiedOnArrival:this.traffic.shouldCall(n.t,r),pressure:this.kind==="pressure",sudden:this.traffic.sudden,vacateBy:this.approachNo===0?_c-9:void 0}),this.landing.flags.heldUpTraffic&&this.traffic.followerAbortAt===1/0&&(this.traffic.followerAbortAt=n.t),this.events=this.landing.events;const a=this.wind.cfg.pulse;a&&!this.pulseAnnounced&&n.t>=a.t0&&!this.landing.touchdown&&(this.pulseAnnounced=!0,this.events.push({type:"tower",t:n.t,detail:a.head?"Caution, wind shear on final.":`Wind gust from the ${a.cross>0?"right":"left"}.`}));const o=this.landing;for(;this.radioIdx<this.radio.length&&this.radio[this.radioIdx].t<=n.t;){const l=this.radio[this.radioIdx++];o.towerCalled||o.goAround||o.touchdown||o.phase==="failed"||this.events.push({type:"radio",t:n.t,who:l.who,detail:l.text,banner:l.banner,decide:l.decide,look:l.look})}o.touchdown&&!this.welcomed&&n.t>o.touchdownTime+2.6&&o.phase!=="failed"&&(this.welcomed=!0,this.events.push(o.mustVacate?{type:"radio",t:n.t,who:"tower",banner:!0,detail:"Flare 220, vacate right at the first exit. Summit 185 is on final behind you."}:{type:"radio",t:n.t,who:"tower",detail:"Flare 220, welcome to Lakeshore City. Vacate right when able."})),this.events.length&&this.recorder.addEvents(this.events),this.distanceFlown+=n.gs*t,this.recorder.record(this.frame())}frame(){const t=this.physics.s;return this.wind.windAt(t.x,t.y,t.z,t.t,this.w),h1(t,this.w[0],this.w[2])}score(){return U_(this.landing.touchdown,this.landing.flags,this.spec)}}function M1(s,t,e,n=!1){if(s.onGround[0]||s.onGround[1]){if(!s.vacate)return null;const l=Rs.find(d=>s.z>d+25)??Rs[Rs.length-1],c=s.z-l;return s.x>6||s.heading>.3?{text:"Keep turning · clear the runway",urgent:!1}:c<75?s.gs>15?{text:"BRAKE · TILT BACK",urgent:!0}:{text:"EXIT NOW · TILT RIGHT",urgent:!0}:(s.gs*s.gs-144)/(2*3.2)>c-90&&s.gs>14?{text:"BRAKE · TILT BACK",urgent:!1}:{text:`Exit right in ${Math.round(c/10)*10} m`,urgent:!1}}if(s.goAround)return{text:"Climb away",urgent:!1};if(n)return{text:"TURN AROUND · PULL BACK",urgent:!0};const i=s.agl/.3048;if(s.stallWarn)return{text:"Lower the nose",urgent:!0};if(i<34&&i>6&&s.vy<-1.7)return{text:"FLARE NOW",urgent:!0};if(i<34)return s.vy>-.5&&i>12?{text:"Hold steady",urgent:!1}:null;if(Math.abs(s.roll)>14*Lt&&i<200)return{text:"Level your wings",urgent:!0};const r=s.z+ne.aimDistance;if(r>150){const l=Math.atan2(s.agl,r)/Lt;if(l>ne.glideDeg+.75)return{text:s.pitch>t.trimPitch+1*Lt?"Lower the nose":"Too high",urgent:!1};if(l<ne.glideDeg-.75)return{text:"Reduce descent",urgent:l<ne.glideDeg-1.3}}const a=s.x+s.vx*4,o=Math.max(6,Math.min(30,s.z*.012+6));return a>o?{text:"Steer slightly left",urgent:!1}:a<-o?{text:"Steer slightly right",urgent:!1}:Math.abs(s.ias-t.vApp)>9*ie?{text:"Watch your speed",urgent:!1}:s.t<5&&Math.abs(e)>2.5*ie?{text:e>0?"Crosswind from the right":"Crosswind from the left",urgent:!1}:null}const xd=[{id:"first",name:"FIRST TOUCHDOWN",text:"Complete your first successful landing."},{id:"butter",name:"BUTTER PILOT",text:"Achieve a score of 95 or higher."},{id:"centre",name:"DEAD CENTRE",text:"Land within 0.5 metres of the centreline."},{id:"crosswind",name:"CROSSWIND MASTER",text:"Land safely with a crosswind of 12 knots or more."},{id:"night",name:"NIGHT OWL",text:"Complete a night landing."},{id:"week",name:"PERFECT WEEK",text:"Complete seven consecutive daily challenges."},{id:"captain",name:"CAPTAIN",text:"Complete 100 successful landings."},{id:"legend",name:"LEGEND",text:"Achieve a perfect score of 100."}];function S1(s,t,e,n,i){const r=s.stats;r.flights++,r.distance+=i;let a=!1;const o=!t.failed&&t.touchdown;if(o){const h=t.touchdown;r.landings++,r.totalScore+=t.total,a=t.total>r.best&&r.best>0,r.best=Math.max(r.best,t.total),r.smoothestFpm=r.smoothestFpm===null?Math.abs(h.vsFpm):Math.min(r.smoothestFpm,Math.abs(h.vsFpm)),r.closestCentre=r.closestCentre===null?Math.abs(h.offsetM):Math.min(r.closestCentre,Math.abs(h.offsetM)),e.weather==="night"&&r.nightLandings++,Math.abs(n)>=12*ie&&r.crosswindLandings++}else r.failures++;const l=[],c=(h,d)=>{d&&!s.achievements[h]&&(s.achievements[h]=new Date().toISOString(),l.push(xd.find(u=>u.id===h).name))};if(o){const h=t.touchdown;c("first",!0),c("butter",t.total>=95),c("centre",Math.abs(h.offsetM)<=.5),c("crosswind",Math.abs(n)>=12*ie&&t.total>=70),c("night",e.weather==="night"),c("captain",r.landings>=100),c("legend",t.total>=100)}return c("week",s.streak.current>=7),{unlocked:l,personalBest:a}}class w1{constructor(){S(this,"available",!1)}async submit(){return null}async top(){return null}}class b1{constructor(){S(this,"hapticsEnabled",!0)}haptic(t){if(this.hapticsEnabled)try{navigator.vibrate?.(t)}catch{}}get hapticsSupported(){return typeof navigator<"u"&&"vibrate"in navigator}async share(t,e,n){try{if(n&&navigator.canShare){const i=new File([n],"flare-landing.png",{type:"image/png"});if(navigator.canShare({files:[i]}))return await navigator.share({title:t,text:e,files:[i]}),"shared"}if(navigator.share)return await navigator.share({title:t,text:e}),"shared"}catch(i){if(i.name==="AbortError")return"failed"}if(n){const i=document.createElement("a");return i.href=URL.createObjectURL(n),i.download="flare-landing.png",i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),2e3),"downloaded"}try{return await navigator.clipboard.writeText(e),"copied"}catch{return"failed"}}onPause(t){document.addEventListener("visibilitychange",()=>{document.hidden&&t()}),window.addEventListener("pagehide",t),window.addEventListener("blur",t)}onResume(t){document.addEventListener("visibilitychange",()=>{document.hidden||t()})}async tryPortrait(){try{await screen.orientation?.lock?.("portrait")}catch{}}get isTouch(){return matchMedia("(pointer: coarse)").matches}}const au="flare.save.v1",T1=()=>({settings:{control:"auto",sensitivity:1,invertPitch:!1,guidance:!0,quality:"auto",practiceDifficulty:"beginner",practiceWeather:"clear",haptics:!0,volume:{master:.9,engines:.7,environment:.7,callouts:1,music:.5,ui:.7},muted:!1},stats:{flights:0,landings:0,failures:0,best:0,totalScore:0,smoothestFpm:null,closestCentre:null,distance:0,nightLandings:0,crosswindLandings:0},daily:{},achievements:{},streak:{current:0,longest:0,lastDate:null}}),E1=3;class A1{constructor(){S(this,"data");const t=T1();try{const e=localStorage.getItem(au);if(e){const n=JSON.parse(e);t.settings={...t.settings,...n.settings,volume:{...t.settings.volume,...n.settings?.volume??{}}},t.stats={...t.stats,...n.stats},t.daily=n.daily??{},t.achievements=n.achievements??{},t.streak={...t.streak,...n.streak}}}catch{}this.data=t}save(){try{localStorage.setItem(au,JSON.stringify(this.data))}catch{}}attemptsLeft(t){return Math.max(0,E1-(this.data.daily[t]?.attempts.length??0))}beginDaily(t){var n;const e=(n=this.data.daily)[t]??(n[t]={attempts:[],best:0});return e.attempts.push(0),this.save(),e.attempts.length-1}finishDaily(t,e,n){var o;const i=(o=this.data.daily)[t]??(o[t]={attempts:[0],best:0});i.attempts[e]=n;const r=n>i.best;i.best=Math.max(i.best,n);const a=this.data.streak;if(a.lastDate!==t){const l=new Date(t+"T00:00:00Z");l.setUTCDate(l.getUTCDate()-1),a.current=a.lastDate===l.toISOString().slice(0,10)?a.current+1:1,a.longest=Math.max(a.longest,a.current),a.lastDate=t}return this.save(),r}}class C1{constructor(t,e,n){S(this,"root");S(this,"raf",0);S(this,"done",()=>{});S(this,"cancelCb",()=>{});this.input=e,this.onGesture=n,this.root=un(`<div id="calibrate" class="screen modal"><div class="panel">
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
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",i=>{const r=i.target.closest("[data-a]")?.dataset.a;r&&(this.onGesture(),r==="cal"?this.calibrate():r==="fly"?this.finish("motion"):r==="touch"?this.finish("touch"):r==="back"&&(this.hide(),this.cancelCb()))})}show(t,e){this.done=t,this.cancelCb=e,this.set("Hold your phone comfortably","Your current position will become your neutral flight position.","",!1),this.stage(!1);const n=ee(this.root,'[data-a="cal"]');n.textContent="CALIBRATE",n.className="btn primary",this.root.classList.add("on")}hide(){this.root.classList.remove("on"),cancelAnimationFrame(this.raf)}set(t,e,n,i){ee(this.root,'[data-f="l1"]').textContent=t,ee(this.root,'[data-f="l2"]').textContent=e;const r=ee(this.root,'[data-f="status"]');r.textContent=n,r.classList.toggle("warn",i)}stage(t){ee(this.root,'[data-f="phone"]').style.display=t?"none":"",ee(this.root,'[data-f="pad"]').style.display=t?"":"none",ee(this.root,'[data-a="fly"]').style.display=t?"":"none"}async calibrate(){this.set("Calibrating…","Keep the phone still for a moment.","",!1);const t=await this.input.calibration.calibrate();if(t==="active"){this.input.setMode("motion"),this.set("Sensors responding","Tilt left and right, forward and back. The aircraft behind follows your phone.","Neutral position set",!1);const e=ee(this.root,'[data-a="cal"]');e.textContent="RECALIBRATE",e.className="btn ghost",this.stage(!0);const n=ee(this.root,'[data-f="pad"] i'),i=()=>{const r=this.input.motion.read(),a=n.parentElement.offsetWidth*.4;n.style.transform=`translate(${r.roll*a}px, ${r.pitch*a}px)`,this.raf=requestAnimationFrame(i)};cancelAnimationFrame(this.raf),i()}else t==="denied"?this.set("Motion access was denied","You can fly with the on-screen stick instead. To use tilt controls, allow Motion & Orientation access for this site and try again.","Touch controls available",!0):this.set("No motion sensors found","This device is not reporting its orientation. You can fly with the on-screen stick, the mouse or the keyboard.","Touch and keyboard controls available",!0)}finish(t){t==="motion"&&this.input.calibration.recalibrate(),this.input.setMode(t),this.hide(),this.done(t)}}class R1{constructor(t,e){S(this,"root");S(this,"out");const n=(r,a,o,l,c,h=1)=>`<label>${a}<input type="range" data-k="${r}" min="${o}" max="${l}" step="${h}" value="${c}"><span data-o="${r}">${c}</span></label>`;this.root=un(`<div id="dev">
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
vs ${(r.vy/fc).toFixed(0)} fpm  agl ${(r.agl/Un).toFixed(0)} ft
pitch ${(r.pitch*57.3).toFixed(1)} roll ${(r.roll*57.3).toFixed(1)} hdg ${(r.heading*57.3).toFixed(1)}
aoa ${(r.alpha*57.3).toFixed(1)} beta ${(r.beta*57.3).toFixed(1)} n ${r.loadFactor.toFixed(2)}
thr ${r.throttle.toFixed(2)} n1 ${r.n1.toFixed(2)} ge ${r.groundEffect.toFixed(2)}
x ${r.x.toFixed(1)} z ${r.z.toFixed(0)}
gear ${r.gearComp.map(l=>l.toFixed(2)).join(" ")} spl ${r.spoilers.toFixed(1)} rev ${r.reverser.toFixed(1)}`),this.out.textContent=o}}class P1{constructor(t,e){S(this,"root");S(this,"f",{});S(this,"hintShown",0);S(this,"hintText","");S(this,"lastText",0);S(this,"radioUntil",0);S(this,"decideUntil",0);S(this,"decideDur",7);S(this,"towerUntil",0);this.root=un(`<div id="hud" class="screen">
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
    </div>`),t.appendChild(this.root),this.root.querySelectorAll("[data-f]").forEach(n=>this.f[n.dataset.f]=n),this.root.addEventListener("click",n=>{const i=n.target.closest("[data-a]");if(!i)return;const r=i.dataset.a;if(r==="sound"){const a=e.sound();i.innerHTML=a?Ne.mute:Ne.sound,i.classList.toggle("off",a)}else e[r]()})}setMuted(t){const e=ee(this.root,'[data-a="sound"]');e.innerHTML=t?Ne.mute:Ne.sound,e.classList.toggle("off",t)}radio(t,e,n){this.f.radioWho.textContent=t+":",this.f.radioText.textContent=e,this.f.radio.classList.add("on"),this.radioUntil=n+Math.min(7,2.5+e.length*.05)}decide(t,e=0,n=7){this.f.decide.classList.toggle("on",t),this.decideDur=n,this.decideUntil=t?e+n:0}setDeparture(t){this.root.classList.toggle("dep",t)}setView(t){this.f.cockpit.classList.toggle("on",t)}tower(t,e,n=!1){this.f.towerText.textContent=t,this.f.tower.classList.add("on"),this.f.tower.classList.toggle("urgent",n),this.root.classList.toggle("alarm",n),this.towerUntil=e+5.5}show(t){this.f.yoke.style.display=t?"":"none",this.f.tower.classList.remove("on"),this.root.classList.remove("alarm"),this.f.radio.classList.remove("on"),this.decide(!1),ee(this.root,'[data-a="recalibrate"]').style.display=t?"":"none",this.root.classList.add("on"),this.f.hint.classList.remove("on"),this.hintText="",this.hintShown=-10}hide(){this.root.classList.remove("on")}update(t,e,n,i,r={pitch:0,roll:0},a=null,o=null){const l=this.f;l.yoke.style.transform=`translateY(${r.pitch*12}px) rotate(${r.roll*55}deg) scale(${1-r.pitch*.06})`,this.towerUntil&&i>this.towerUntil&&(l.tower.classList.remove("on"),this.root.classList.remove("alarm"),this.towerUntil=0),this.radioUntil&&i>this.radioUntil&&(l.radio.classList.remove("on"),this.radioUntil=0),this.decideUntil&&(l.dbar.style.width=`${Math.max(0,(this.decideUntil-i)/this.decideDur)*100}%`,i>this.decideUntil&&this.decide(!1));const c=t.ias/ie,h=Math.max(0,t.agl/Un),d=t.vs/fc;l.iasTicks.style.transform=`translateY(${c%10*2}px)`,l.altTicks.style.transform=`translateY(${h%20*1}px)`;const u=e.vRef/ie-4,f=e.vApp/ie+8;l.band.style.top=`calc(50% - ${(f-c)*2}px)`,l.band.style.height=`${(f-u)*2}px`;const m=t.z+ne.aimDistance,v=vt(-t.x/Math.max(12,Math.min(60,12+t.z*.02)),-1,1);l.loc.style.transform=`translateX(${v*120}px) rotate(45deg)`;const g=Math.atan2(t.agl,Math.max(30,m))/Lt,p=t.onGround||m<60?0:vt((ne.glideDeg-g)/1,-1,1);if(l.gs.style.transform=`translateY(${p*34}px) rotate(45deg)`,l.vsDot.style.left=`${50+vt(d/1200,-1,1)*50}%`,l.stall.classList.toggle("on",n),i-this.lastText<.08)return;this.lastText=i,l.ias.textContent=String(Math.round(c)),l.alt.textContent=String(h>50?Math.round(h/10)*10:Math.round(h)),l.vs.textContent=(d>0?"+":"")+String(Math.round(d/10)*10),l.dist.style.color=a!==null?"#ff6a5c":"",l.dist.style.fontWeight=a!==null?"700":"",o?l.dist.textContent=o:a!==null?l.dist.textContent=a>0?`SUMMIT 185 LANDS IN ${Math.ceil(a)} s`:"SUMMIT 185 GOING AROUND":l.dist.textContent=t.z>0?`${(t.z/1e3).toFixed(1)} km`:t.onGround?`${Math.round(-t.z)} m`:"OVER RWY";const y=Math.hypot(t.windX,t.windZ),M=(Math.atan2(-t.windX,t.windZ)/Lt+ne.headingDeg+720)%360;l.wind.textContent=`${String(Math.round(M/10)*10||360).padStart(3,"0")}° / ${Math.round(y/ie)} KT`,l.windArrow.style.transform=`rotate(${Math.atan2(t.windX,-t.windZ)/Lt}deg)`,l.hdg.textContent=`HDG ${String(Math.round((t.heading/Lt+ne.headingDeg+360)%360)||360).padStart(3,"0")}°`;const x=md(Math.atan2(t.y,Math.max(1,m))/Lt);l.papi.querySelectorAll("i").forEach((P,A)=>P.classList.toggle("w",A>=4-x)),l.papi.style.visibility=t.onGround||m<0?"hidden":"visible"}setHint(t,e){const n=this.f.hint;if(!t){e-this.hintShown>1.2&&(n.classList.remove("on"),this.hintText="");return}t.text!==this.hintText&&(e-this.hintShown>1||t.urgent)?(this.hintText=t.text,this.hintShown=e,n.textContent=t.text,n.classList.toggle("urgent",t.urgent),n.classList.add("on")):t.text===this.hintText&&(this.hintShown=Math.max(this.hintShown,e-.6))}}class L1{constructor(t,e){S(this,"root");S(this,"timer",0);this.root=un(`<div id="menu" class="screen">
      <div class="top">
        <div class="logo">${fd}<span>FLARE</span></div>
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
    </div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const i=n.target.closest("[data-a]");if(!i)return;const r=i.dataset.a;if(r==="sound"){const a=e.sound();i.innerHTML=a?Ne.mute:Ne.sound,i.classList.toggle("off",a)}else e[r]()})}setMuted(t){const e=ee(this.root,'[data-a="sound"]');e.innerHTML=t?Ne.mute:Ne.sound,e.classList.toggle("off",t)}show(t,e,n,i){ee(this.root,'[data-f="wind"]').innerHTML=`Wind <b>${Math.round(t.wind.speed/ie)} KT</b>`,ee(this.root,'[data-f="wx"]').textContent=Q_[t.weather],ee(this.root,'[data-f="diff"]').textContent=sd[t.difficulty].label,ee(this.root,'[data-f="left"]').textContent=e>0?`${e} ranked attempt${e===1?"":"s"} left`:`Today's best ${n??0}`,ee(this.root,'[data-a="start"]').textContent=e>0?"START LANDING":"FLY AGAIN (UNRANKED)",ee(this.root,'[data-f="howto"]').textContent=i?"Tilt your phone to fly":"Arrow keys or drag to fly";const r=()=>{const a=t1(),o=Math.floor(a/36e5),l=Math.floor(a%36e5/6e4);ee(this.root,'[data-f="next"]').textContent=`Next in ${o}h ${String(l).padStart(2,"0")}m`};r(),clearInterval(this.timer),this.timer=window.setInterval(r,3e4),this.root.classList.add("on")}hide(){this.root.classList.remove("on"),clearInterval(this.timer)}}class D1{constructor(t){S(this,"root");this.root=un(`<div id="loading" class="screen on"><div>
      <div class="logo">${fd}<span>FLARE</span></div>
      <div class="bar"><i></i></div><div class="label" data-f="msg">Preparing</div><div data-f="err"></div></div></div>`),t.appendChild(this.root)}progress(t,e){ee(this.root,".bar i").style.width=`${Math.round(t*100)}%`,ee(this.root,'[data-f="msg"]').textContent=`${e} · ${Math.round(t*100)}%`}error(t,e,n){const i=un(`<div class="error-box"><b>${t}</b><p style="color:var(--dim);font-size:14px;line-height:1.5">${e}</p><div class="actions"></div></div>`);for(const[a,o]of n){const l=un(`<button class="btn ghost small">${a}</button>`);l.onclick=o,ee(i,".actions").appendChild(l)}const r=ee(this.root,'[data-f="err"]');r.innerHTML="",r.appendChild(i),this.root.classList.add("on")}hide(){this.root.classList.remove("on")}}class I1{constructor(t,e){S(this,"root");this.root=un(`<div class="screen modal" id="pause"><div class="panel" style="text-align:center;max-width:400px">
      <h2 data-f="title">PAUSED</h2><p data-f="msg">Your flight is frozen exactly where you left it.</p>
      <div class="actions"><button class="btn primary" data-a="resume">RESUME</button></div>
      <div class="actions" style="margin-top:10px"><button class="btn ghost small" data-a="recalibrate">RECALIBRATE</button><button class="btn ghost small" data-a="restart">RESTART</button><button class="btn ghost small" data-a="menu">MAIN MENU</button></div>
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const i=n.target.closest("[data-a]")?.dataset.a;i&&e[i]()})}show(t,e,n){ee(this.root,'[data-f="title"]').textContent=t,ee(this.root,'[data-f="msg"]').textContent=e,ee(this.root,'[data-a="recalibrate"]').style.display=n?"":"none",this.root.classList.add("on")}hide(){this.root.classList.remove("on")}get open(){return this.root.classList.contains("on")}}class U1{constructor(t,e){S(this,"root");S(this,"slider");S(this,"dragging",!1);this.root=un(`<div id="replay" class="screen">
      <div class="tag chip">REPLAY · YOUR ACTUAL FLIGHT</div>
      <div class="bar">
        <button class="btn ghost small" data-a="toggle">PAUSE</button>
        <input type="range" min="0" max="1" step="0.001" value="0">
        <div class="seg" data-f="speeds">${[.25,.5,1,2].map(r=>`<button data-s="${r}" class="${r===1?"on":""}">${r}x</button>`).join("")}</div>
        <select data-f="view">${kx.map(r=>`<option>${r}</option>`).join("")}</select>
        <button class="btn ghost small on" data-a="slowmo">SLOW-MO TOUCHDOWN: ON</button>
        <button class="btn primary small" data-a="exit">DONE</button>
      </div></div>`),t.appendChild(this.root),this.slider=ee(this.root,'input[type="range"]'),this.slider.addEventListener("input",()=>{this.dragging=!0,e.seek(parseFloat(this.slider.value))}),this.slider.addEventListener("change",()=>this.dragging=!1);const n=ee(this.root,'[data-f="view"]');n.style.cssText="background:rgba(255,255,255,.08);color:#fff;border:1px solid var(--line);border-radius:10px;padding:7px 10px;font:inherit;font-size:13px",n.addEventListener("change",()=>e.view(n.value));let i=!0;this.root.addEventListener("click",r=>{const a=r.target,o=a.closest("[data-s]");if(o){e.speed(parseFloat(o.dataset.s)),this.root.querySelectorAll("[data-s]").forEach(c=>c.classList.toggle("on",c===o));return}const l=a.closest("[data-a]")?.dataset.a;l==="toggle"?a.closest("[data-a]").textContent=e.toggle()?"PAUSE":"PLAY":l==="slowmo"?(i=!i,e.slowmo(i),a.closest("[data-a]").textContent=`SLOW-MO TOUCHDOWN: ${i?"ON":"OFF"}`):l==="exit"&&e.exit()})}show(t){ee(this.root,'[data-f="view"]').value=t,ee(this.root,'[data-a="toggle"]').textContent="PAUSE",this.root.classList.add("on")}setProgress(t){this.dragging||(this.slider.value=String(t))}hide(){this.root.classList.remove("on")}}class N1{constructor(t,e){S(this,"root");S(this,"raf",0);this.root=un(`<div id="results" class="screen"><div class="panel">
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
        <div>Bank angle <b>${Math.abs(i.bankDeg).toFixed(1)}°</b></div><div>Heading error <b>${Math.abs(i.headingErrDeg).toFixed(1)}°</b></div></div>`,r+=t.categories.map(h=>`<div class="cat"><div class="h"><span>${h.label}</span><b>${h.points.toFixed(h.points%1?1:0)} / ${h.max}</b></div><div class="track"><i data-w="${h.points/h.max*100}"></i></div></div>`).join(""),r+=t.penalties.map(h=>`<div class="penalty"><span>${h.label}</span><span>−${h.points.toFixed(0)}</span></div>`).join("")),r+=t.feedback.map(h=>`<div class="feedback">${h}</div>`).join(""),e.unlocked.length&&(r+=`<div class="feedback" style="border-color:var(--good)">Achievement unlocked: ${e.unlocked.join(", ")}</div>`),r+='<button class="more" data-a="share">Share result</button></div>',this.root.classList.remove("open"),ee(this.root,'[data-f="body"]').innerHTML=r,this.root.classList.add("on");const o=ee(this.root,'[data-f="score"]'),l=performance.now();cancelAnimationFrame(this.raf);const c=()=>{const h=Math.min(1,(performance.now()-l)/1300);o.textContent=String(Math.round(t.total*(1-Math.pow(1-h,3)))),h<1&&(this.raf=requestAnimationFrame(c))};c(),setTimeout(()=>this.root.querySelectorAll(".track i").forEach(h=>h.style.width=h.dataset.w+"%"),60)}hide(){this.root.classList.remove("on"),cancelAnimationFrame(this.raf)}}function F1(s,t){const i=document.createElement("canvas");i.width=1080,i.height=1350;const r=i.getContext("2d"),a=r.createLinearGradient(0,0,0,1350);a.addColorStop(0,"#12305a"),a.addColorStop(1,"#071426"),r.fillStyle=a,r.fillRect(0,0,1080,1350),r.save(),r.translate(1080/2-150,120),r.scale(4,4),r.fillStyle="#ff6b1a",r.beginPath(),r.moveTo(4,40),r.lineTo(50,8),r.lineTo(72,6),r.lineTo(40,30),r.fill(),r.fillStyle="#f5f7fa",r.beginPath(),r.moveTo(4,40),r.lineTo(40,30),r.lineTo(58,42),r.fill(),r.restore(),r.textAlign="center",r.fillStyle="#f5f7fa";const o=(l,c,h,d="#f5f7fa",u=0)=>{r.font=h,r.fillStyle=d,r.letterSpacing=u+"px",r.fillText(l,1080/2,c)};return o("FLARE",420,"italic 800 110px Helvetica, Arial, sans-serif","#f5f7fa",26),o(t?"DAILY LANDING CHALLENGE":"PRACTICE LANDING",500,"600 34px Helvetica, Arial, sans-serif","rgba(245,247,250,0.7)",8),o(ne.name,600,"800 64px Helvetica, Arial, sans-serif","#f5f7fa",10),o(`${s.total}/100`,810,"800 210px Helvetica, Arial, sans-serif"),o(s.rating,900,"800 58px Helvetica, Arial, sans-serif","#ff8a3d",8),s.touchdown&&!s.failed&&(o(`Vertical speed: ${Math.round(s.touchdown.vsFpm)} ft/min`,1010,"500 38px Helvetica, Arial, sans-serif","rgba(245,247,250,0.85)"),o(`Centreline offset: ${Math.abs(s.touchdown.offsetM).toFixed(1)} m`,1064,"500 38px Helvetica, Arial, sans-serif","rgba(245,247,250,0.85)")),o("“Can you beat my landing?”",1230,"italic 600 44px Helvetica, Arial, sans-serif"),new Promise(l=>i.toBlob(c=>l(c),"image/png"))}class O1{constructor(t,e,n){S(this,"root");this.store=e,this.onChange=n,this.root=un('<div class="screen modal" id="panels"></div>'),t.appendChild(this.root),this.root.addEventListener("click",i=>{const r=i.target;(r===this.root||r.closest('[data-a="close"]'))&&this.hide();const a=r.closest("[data-set]");a&&(this.apply(a.dataset.set,a.dataset.v),this.settings())}),this.root.addEventListener("input",i=>{const r=i.target;r.dataset.set&&this.apply(r.dataset.set,r.type==="checkbox"?String(r.checked):r.value)})}get open(){return this.root.classList.contains("on")}hide(){this.root.classList.remove("on")}show(t){this.root.innerHTML=`<div class="panel">${t}<div class="actions"><button class="btn primary small" data-a="close">DONE</button></div></div>`,this.root.classList.add("on")}apply(t,e){const n=this.store.data.settings;t.startsWith("vol.")?n.volume[t.slice(4)]=parseFloat(e):t==="sensitivity"?n.sensitivity=parseFloat(e):e==="true"||e==="false"?n[t]=e==="true":n[t]=e,this.store.save(),this.onChange()}settings(){const t=this.store.data.settings,e=(r,a,o)=>`<div class="seg">${o.map(([l,c])=>`<button class="${a===l?"on":""}" data-set="${r}" data-v="${l}">${c}</button>`).join("")}</div>`,n=(r,a,o=0,l=1)=>`<input type="range" min="${o}" max="${l}" step="0.05" value="${a}" data-set="${r}">`,i=(r,a)=>`<input type="checkbox" ${a?"checked":""} data-set="${r}" style="width:20px;height:20px;accent-color:var(--orange)">`;this.show(`<h2>SETTINGS</h2>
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
      ${xd.map(a=>`<div class="row" style="opacity:${t.achievements[a.id]?1:.45}"><span><b>${a.name}</b><br><span style="color:var(--dim);font-size:12px">${a.text}</span></span><span class="v">${t.achievements[a.id]?"✓":""}</span></div>`).join("")}
      <p>Global leaderboards are not connected in this build, so no rankings are shown.</p>`)}help(){this.show(`<h2>HOW TO PLAY</h2>
      <p><b style="color:#fff">Tilt left or right</b> to bank and steer toward the runway centreline.</p>
      <p><b style="color:#fff">Tilt the top edge away</b> to lower the nose and descend faster. <b style="color:#fff">Tilt it toward you</b> to raise the nose.</p>
      <p>Follow the lights beside the runway: two white and two red means you are on the correct glide path.</p>
      <p>At about 30 feet, <b style="color:#fff">gently tilt back</b> to flare. Touch down softly on the main wheels, on the centreline, near the large white blocks.</p>
      <p>Small, smooth corrections score best. You get three ranked attempts each day and unlimited practice.</p>`)}}class B1{constructor(){S(this,"stages",[])}add(t,e,n){return this.stages.push({name:t,weight:e,run:n}),this}async load(t){const e=this.stages.reduce((i,r)=>i+r.weight,0);let n=0;for(const i of this.stages){t(n/e,i.name),await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));try{await i.run(r=>t((n+i.weight*r)/e,i.name))}catch(r){throw new Error(`${i.name} failed: ${r.message}`)}n+=i.weight}t(1,"Ready"),this.stages=[]}}class z1{constructor(t,e,n){S(this,"acc",0);S(this,"last",0);S(this,"raf",0);S(this,"running",!1);S(this,"maxFps",0);S(this,"lastRender",0);this.step=t,this.fixed=e,this.render=n}start(){if(this.running)return;this.running=!0,this.last=performance.now();const t=e=>{if(!this.running||(this.raf=requestAnimationFrame(t),this.maxFps&&e-this.lastRender<1e3/this.maxFps-1))return;const n=Math.max(0,Math.min(.1,(e-this.last)/1e3));this.last=e,this.lastRender=e,this.acc+=n;let i=0;for(;this.acc>=this.step&&i++<16;)this.fixed(this.step),this.acc-=this.step;this.acc>this.step&&(this.acc=0),this.render(this.acc/this.step,n)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}resync(){this.last=performance.now(),this.acc=0}}class yc{constructor(t){S(this,"fps",60);S(this,"frameMs",16.7);S(this,"pixelRatio",1);S(this,"level");S(this,"preset");S(this,"slow",0);S(this,"fast",0);S(this,"minRatio",.6);S(this,"touch",!1);S(this,"shed",0);S(this,"onResize",()=>{});S(this,"onShed",()=>{});this.level=t==="auto"?yc.detect():t,this.preset=Rx[this.level],this.pixelRatio=Math.min(window.devicePixelRatio||1,this.preset.maxPixelRatio),this.touch=matchMedia("(pointer: coarse)").matches,this.touch&&(this.minRatio=Math.min(1.3,this.pixelRatio))}static detect(){const t=matchMedia("(pointer: coarse)").matches,e=navigator.hardwareConcurrency||4;return t?e>=4?"medium":"low":e>=8?"high":"medium"}frame(t){this.frameMs+=(t*1e3-this.frameMs)*.05,this.fps=1e3/this.frameMs,this.frameMs>21?(this.slow+=t,this.fast=0):this.frameMs<14?(this.fast+=t,this.slow=0):this.slow=this.fast=0;const e=Math.min(window.devicePixelRatio||1,this.preset.maxPixelRatio);this.slow>1.5&&this.pixelRatio>this.minRatio?(this.pixelRatio=Math.max(this.minRatio,this.pixelRatio*.85),this.slow=0,this.onResize()):this.slow>2.5&&this.shed<2?(this.shed++,this.slow=0,this.onShed(this.shed)):this.fast>6&&this.pixelRatio<e&&(this.pixelRatio=Math.min(e,this.pixelRatio*1.1),this.fast=0,this.onResize())}}const Ts=class Ts{constructor(t,e,n){S(this,"renderer");S(this,"scene",new vv);S(this,"camera",new He(40,1,2,7e4));S(this,"camA",new He);S(this,"camB",new He);S(this,"composer",null);S(this,"perf");S(this,"store",new A1);S(this,"platform",new b1);S(this,"leaderboard",new w1);S(this,"audio",new Bx);S(this,"input");S(this,"terrain",new V_);S(this,"water");S(this,"sky");S(this,"lighting");S(this,"lights",new z_);S(this,"runway");S(this,"airport");S(this,"smoke",new L_);S(this,"rain",new D_);S(this,"aircraft");S(this,"weather",eu.clear);S(this,"weatherKind",null);S(this,"mode","loading");S(this,"paused",!1);S(this,"session");S(this,"challenge");S(this,"autopilot",null);S(this,"prev");S(this,"cur");S(this,"view",{});S(this,"chase",new zx);S(this,"replayCam",new Hx);S(this,"cineBlend",0);S(this,"callouts",new Ox);S(this,"time",0);S(this,"lastInput",{pitch:0,roll:0});S(this,"pendingFx",[]);S(this,"score",null);S(this,"dailyIndex",-1);S(this,"dailyKey","");S(this,"replay",{t:0,speed:1,playing:!0,slowmo:!0,evIndex:0});S(this,"sprayAcc",0);S(this,"trafficMesh",[]);S(this,"ts",{x:0,y:0,z:0,heading:0,pitch:0,visible:!1,onRunway:!1});S(this,"goArounds",0);S(this,"depOpts",null);S(this,"pendingDep",null);S(this,"birds",new Vx);S(this,"city");S(this,"cars");S(this,"radar");S(this,"contacts",[]);S(this,"cruise");S(this,"cruiseT",0);S(this,"passing",jh(0));S(this,"passCalled",-1);S(this,"cruiseSide",1);S(this,"cutKind","behind");S(this,"flight",null);S(this,"lastSurprise",null);S(this,"cutUntil",0);S(this,"real",0);S(this,"inCut",!1);S(this,"loop");S(this,"ui");S(this,"loading");S(this,"menu");S(this,"calib");S(this,"hud");S(this,"results");S(this,"panels");S(this,"pauseUi");S(this,"replayBar");S(this,"dev");S(this,"handsOff",!1);S(this,"pendingChallenge");S(this,"tmp",new D);this.canvas=t,this.params=n,this.ui=e,this.loading=new D1(e);const i=n.get("q");this.perf=new yc(i&&["low","medium","high","ultra"].includes(i)?i:this.store.data.settings.quality),this.input=new b_(e),this.loop=new z1(Px,r=>this.fixedUpdate(r),(r,a)=>this.render(r,a))}async start(){try{if(this.renderer=new gv({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",stencil:!1}),!this.renderer.capabilities.isWebGL2)throw new Error("WebGL 2 is not available")}catch{this.loading.error("3D graphics are not available","FLARE needs WebGL 2. Try updating your browser, enabling hardware acceleration, or opening the game on a newer device. A simplified 2D fallback is not included in this build.",[["Try again",()=>location.reload()]]);return}const t=this.renderer;t.outputColorSpace=Ge,t.toneMapping=Xl,t.shadowMap.enabled=!0,t.shadowMap.type=Wl,this.canvas.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.loop.stop(),this.audio.suspend(),this.loading.error("Graphics were interrupted","The device reclaimed the graphics context. Your statistics are saved.",[["Reload",()=>location.reload()]])}),t.debug.onShaderError=(i,r,a,o)=>{console.error("Shader failed to compile"),this.loading.error("A shader failed to compile","This graphics driver rejected one of the game shaders. Try the Low graphics setting.",[["Use low graphics",()=>{location.search="?q=low"}],["Reload",()=>location.reload()]])};const e=this.perf.preset,n=new B1;n.add("Assembling aircraft",2,()=>{this.aircraft=new Fx,this.scene.add(this.aircraft.root)}).add("Shaping mountains",6,i=>this.terrain.build(e.terrainGrid,i).then(()=>{this.scene.add(this.terrain.mesh)})).add("Planting forests",2,()=>{this.scene.add(X_(Math.round(e.trees*.6)))}).add("Building airport",3,()=>{this.runway=new F_(this.lights),this.airport=new O_(this.lights),this.lights.build(),this.scene.add(this.runway.group,this.airport.group,this.lights.points),this.trafficMesh=[this.airport.makeTraffic(),this.airport.makeTraffic(),this.airport.makeTraffic()],this.scene.add(...this.trafficMesh),this.city=new e_,this.cars=new Qx,this.scene.add(this.city.group,this.cars.group)}).add("Filling the lake",1,()=>{this.water=new $_,this.scene.add(this.water.mesh)}).add("Lighting the scene",2,()=>{this.sky=new G_(e.clouds),this.scene.add(this.sky.group,this.smoke.points,this.rain.lines,this.birds.group),this.lighting=new k_(this.scene,e.shadowSize),this.scene.fog=new ic(16777215,3e-5),this.setupPipeline(),this.buildUi(),this.newAttract(),this.applyWeather(this.challenge.weather),this.resize(),this.renderer.compile(this.scene,this.camera)});try{await n.load((i,r)=>this.loading.progress(i,r))}catch(i){console.error(i),this.loading.error("Loading failed",String(i.message),[["Try again",()=>location.reload()],["Use low graphics",()=>{location.search="?q=low"}]]);return}window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),250)),this.perf.onResize=()=>this.resize(),this.platform.onPause(()=>this.pause("PAUSED","Your flight is frozen exactly where you left it.")),this.applySettings(),this.loading.hide(),this.showMenu(),this.loop.start(),this.params.get("dev")&&this.dev.toggle()}setupPipeline(){if(!this.perf.preset.bloom)return;const t=this.renderer.getDrawingBufferSize(new ot),e=new hn(t.x,t.y,{type:gn,samples:4});this.composer=new fx(this.renderer,e),this.composer.addPass(new gx(this.scene,this.camera)),this.composer.addPass(new zs(new ot(t.x/2,t.y/2),.2,.5,1.15)),this.composer.addPass(new mx)}resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(this.perf.pixelRatio),this.renderer.setSize(t,e,!1),this.composer?.setPixelRatio(this.perf.pixelRatio),this.composer?.setSize(t,e);for(const n of[this.camera,this.camA,this.camB])n.aspect=t/e,n.updateProjectionMatrix()}buildUi(){const t=this.ui,e=()=>{this.audio.init(),this.audio.click()};this.menu=new L1(t,{start:()=>{e(),this.beginFlight(!0)},practice:()=>{e(),this.beginFlight(!1)},takeoff:()=>{e(),this.beginFlight(!1,!1,!0)},stats:()=>{e(),this.panels.stats()},settings:()=>{e(),this.panels.settings()},help:()=>{e(),this.panels.help()},sound:()=>this.toggleMute()}),this.calib=new C1(t,this.input,()=>this.audio.init()),this.hud=new P1(t,{pause:()=>this.pause("PAUSED","Your flight is frozen exactly where you left it."),recalibrate:()=>{this.input.calibration.recalibrate()&&Ai(t,"Neutral position reset")},sound:()=>this.toggleMute(),camera:()=>{const n=this.chase.nextMode();Ai(t,`View: ${n==="chase"?"behind":n}`,900)},commit:()=>{this.cutUntil=Math.min(this.cutUntil,this.real+.5),this.hud.decide(!1),this.audio.radio("Committed to land, Flare 220.","you"),this.hud.radio("YOU","Committed to land, Flare 220.",this.time)},goAround:()=>{this.cutUntil=Math.min(this.cutUntil,this.real+.5),this.hud.decide(!1),this.session.landing.pilotGoAround(this.session.physics),this.audio.radio("Going around, Flare 220.","you"),this.hud.tower("Going around. Pull back and climb.",this.time)}}),this.results=new N1(t,{again:()=>{this.audio.click(),this.results.hide(),this.beginFlight(this.challenge.id.startsWith("daily"),!0)},replay:()=>{this.audio.click(),this.startReplay()},share:()=>this.share(),menu:()=>{this.audio.click(),this.results.hide(),this.showMenu()}}),this.perf.onShed=n=>{const i=this.scene.getObjectByName("vegetation");i&&i.children.forEach((r,a)=>{r.isInstancedMesh&&a%3!==0&&(r.visible=!1)}),n>=2&&this.cars&&(this.cars.group.visible=!1)},this.radar=new s_(t),this.cruise=new f_(t,{descend:()=>{e(),this.cruise.hide(),kl(),this.flight=null,this.beginFlight(!1,!0)},end:()=>{this.cruise.hide(),kl(),this.flight=null,this.showMenu()},skip:()=>{this.flight&&(this.flight.landAt=Date.now(),$h(this.flight))},retry:()=>{e(),this.cruise.hide(),this.beginFlight(!1,!0,!0)},menu:()=>{this.audio.click(),this.cruise.hide(),this.showMenu()},belt:n=>{this.audio.init(),this.audio.seatbelt(n)}}),this.panels=new O1(t,this.store,()=>this.applySettings()),this.pauseUi=new I1(t,{resume:()=>this.resume(),recalibrate:()=>{this.input.calibration.recalibrate(),this.resume(),Ai(t,"Neutral position reset")},restart:()=>{this.pauseUi.hide(),this.paused=!1,this.audio.resume(),this.startSession(this.challenge,null,!1,this.depOpts),this.enterFlight()},menu:()=>{this.pauseUi.hide(),this.paused=!1,this.audio.resume(),this.showMenu()}}),this.replayBar=new U1(t,{seek:n=>{this.replay.t=n*this.session.recorder.duration,this.replay.evIndex=this.session.recorder.events.findIndex(i=>i.t>this.replay.t),this.replay.evIndex<0&&(this.replay.evIndex=1e9)},speed:n=>this.replay.speed=n,view:n=>{this.replayCam.view=n,this.replayCam.reset()},toggle:()=>this.replay.playing=!this.replay.playing,slowmo:n=>this.replay.slowmo=n,exit:()=>{this.replayBar.hide(),this.mode="results",this.replayCam.view="Runway side",this.results.show(this.score,{ranked:this.challenge.ranked,personalBest:!1,attemptsLeft:this.store.attemptsLeft(ys()),unlocked:[]})}}),this.dev=new R1(t,{restart:n=>this.devFlight(va({windKt:n.windKt,windDir:n.windDir,startAlt:n.altFt*Un,airspeed:n.speedKt*ie,startDist:n.dist,weather:n.weather,difficulty:n.difficulty}),null),scenario:n=>{const i={autoland:{},"no flare":{flareHeight:0},"early flare":{flareHeight:30,flareSink:.15},"late flare":{flareHeight:2.2},"offset 60 m":{lateralTarget:60},"bank at touchdown":{holdBank:20*Lt}};this.devFlight(va({startOffset:20}),n==="hands off"?"off":{...Ea,...i[n]})},simulate:(n,i,r)=>{this.input.motion.simulate(n),n&&(this.input.motion.ingest(0,i,r,0,performance.now()/1e3),this.input.calibration.calibrated||this.input.calibration.recalibrate(),this.input.setMode("motion"))}}),this.input.keyboard.onAction=n=>{n==="dev"?this.dev.toggle():n==="pause"?this.paused?this.resume():this.mode==="flight"&&this.pause("PAUSED","Your flight is frozen exactly where you left it."):n==="camera"&&(this.mode==="flight"||this.mode==="menu")?Ai(t,`Camera: ${this.chase.nextMode()}`,900):n==="restart"&&(this.mode==="results"?(this.results.hide(),this.cruise.hide(),this.beginFlight(!1,!0)):this.mode==="flight"&&(this.input.mode==="motion"&&this.input.calibration.recalibrate()?Ai(t,"Neutral position reset"):(this.startSession(this.challenge,null,!1,this.depOpts),this.enterFlight())))}}applySettings(){const t=this.store.data.settings;this.input.setOptions({sensitivity:t.sensitivity,invertPitch:t.invertPitch}),this.platform.hapticsEnabled=t.haptics,this.audio.setVolumes(t.volume,t.muted),this.menu?.setMuted(t.muted),this.hud?.setMuted(t.muted)}toggleMute(){const t=this.store.data.settings;return t.muted=!t.muted,this.store.save(),this.audio.init(),this.applySettings(),t.muted}applyWeather(t){if(t===this.weatherKind)return;this.weatherKind=t;const e=this.weather=eu[t];this.sky.apply(e),this.lighting.apply(e,this.sky.sunDir);const n=this.scene.fog;n.color.set(e.fogColor),n.density=e.fogDensity,this.renderer.toneMappingExposure=e.exposure,this.terrain.applySun(e.night?new D(0,-1,0):this.sky.sunDir),this.airport.setSun(this.sky.sunDir,e.night),this.city.setNight(e.night?1:e.lights>1?.35:0),this.water.setColors(e.waterShallow,e.waterDeep,e.ripple),this.runway.setWet(e.wet),this.aircraft.lightBoost=e.night?1:e.lights>1?.4:0,this.sky.update(0,this.camera),this.lighting.captureEnvironment(this.renderer,new D(0,30,900),this.perf.preset.reflections,[this.water.mesh,this.aircraft.root,this.lights.points,this.smoke.points,this.rain.lines])}startSession(t,e=null,n=!1,i=null){this.challenge=t,this.depOpts=i,this.session=new y1(t,{guidance:this.store.data.settings.guidance,approachNo:n?this.goArounds:0,departure:i??void 0}),this.autopilot=e&&e!=="off"?new J_(this.session.spec,this.session.tuning.maxBank,e):null,this.handsOff=e==="off",this.prev=this.session.frame(),this.cur=this.session.frame(),this.callouts.reset(this.session.state.agl),this.chase.reset(),this.replayCam.reset(),this.cineBlend=0,this.cutUntil=0,this.score=null,this.pendingFx.length=0,this.applyWeather(t.weather)}newAttract(){const t=ga();this.startSession({...t,ranked:!1,startOffset:0,surprise:"none",wind:{...t.wind,turbulence:.12,gust:.5}},{...Ea}),this.challenge=t}showMenu(){this.mode="menu",this.hud.hide(),this.replayBar.hide(),this.input.setFlying(!1),this.newAttract();const t=ys();if(this.flight=r_(),this.flight){this.enterCruise();return}this.menu.show(ga(),this.store.attemptsLeft(t),this.store.data.daily[t]?.best??null,this.platform.isTouch)}enterCruise(){this.mode="cruise",this.menu.hide(),this.hud.hide(),this.results.hide(),this.input.setFlying(!1),this.cruiseT=0,this.passCalled=-1,this.prev=Ta(0),this.cur=Ta(0),this.chase.reset(),this.cineBlend=0,this.aircraft.gearUp=!0,this.aircraft.snapGear(),this.cruise.show(this.flight)}finishDeparture(){const t=this.session.dep;if(this.hud.hide(),this.input.setFlying(!1),t.phase==="failed"){this.mode="results",this.cruise.showFailed(t.failure??"Take-off failed");return}const e=Number(this.params.get("cruise"))||2;this.flight=$h({started:Date.now(),landAt:Date.now()+e*6e4,score:t.score()}),this.audio.success(),this.enterCruise()}beginFlight(t,e=!1,n=!1){const i=ys(),r=this.store.data.settings;let a;if(this.pendingDep=null,n){const l=Number(localStorage.getItem("flare.depIndex")??0)||0;try{localStorage.setItem("flare.depIndex",String(l+1))}catch{}this.pendingDep={birds:[!0,!1,!0,!0,!1][l%5]},a=va({difficulty:r.practiceDifficulty,weather:r.practiceWeather})}else if(t)a=this.store.attemptsLeft(i)>0?ga(i):{...ga(i),ranked:!1,id:"daily-unranked"};else{const l=["incursion","pressure","disabled","departure","gust","slowVacate",r.practiceDifficulty==="beginner"?"none":"shear","lineUp","none"],c=Number(localStorage.getItem("flare.practiceIndex")??0)||0,h=l[c%l.length];try{localStorage.setItem("flare.practiceIndex",String(c+1))}catch{}a=va({difficulty:r.practiceDifficulty,weather:r.practiceWeather,surprise:h})}this.pendingChallenge=a;const o=r.control==="motion"||r.control==="auto"&&this.platform.isTouch;this.menu.hide(),o&&!(e&&this.input.mode==="motion"&&this.input.motion.status==="active")?(this.mode="calibrate",this.calib.show(()=>this.launch(),()=>this.showMenu())):(o?this.input.calibration.recalibrate():this.input.setMode("touch"),this.launch())}launch(){const t=this.pendingChallenge;this.dailyIndex=-1,this.goArounds=0,t.ranked&&(this.dailyKey=ys(),this.dailyIndex=this.store.beginDaily(this.dailyKey)),this.startSession(t,null,!1,this.pendingDep),this.enterFlight(),this.platform.tryPortrait()}enterFlight(){this.mode="flight",this.results.hide(),this.menu.hide(),this.hud.show(this.input.mode==="motion"),this.hud.setDeparture(!!this.session.dep),this.input.setFlying(!this.autopilot&&!this.handsOff),this.audio.init(),this.loop.resync()}devFlight(t,e){this.menu.hide(),this.results.hide(),this.calib.hide(),this.replayBar.hide(),this.startSession(t,e),this.enterFlight()}pause(t,e){if(this.paused||this.mode!=="flight"){document.hidden&&this.audio.suspend();return}this.paused=!0,this.audio.suspend(),this.pauseUi.show(t,e,this.input.mode==="motion")}resume(){this.paused&&(this.input.mode==="motion"&&this.input.calibration.needsRecalibration&&this.input.calibration.recalibrate(),this.paused=!1,this.pauseUi.hide(),this.audio.resume(),this.loop.resync())}finishFlight(){const t=this.session,e=this.score=t.score();this.mode="results",this.hud.hide(),this.input.setFlying(!1);let n=!1,i=[];if(!this.autopilot&&!this.handsOff){this.dailyIndex>=0&&this.store.finishDaily(this.dailyKey,this.dailyIndex,e.total);const r=S1(this.store.data,e,this.challenge,t.wind.components().cross,t.distanceFlown);n=r.personalBest,i=r.unlocked,this.store.save(),this.challenge.ranked&&this.leaderboard.available&&this.leaderboard.submit({challengeId:this.challenge.id,score:e.total,touchdown:e.touchdown,replay:t.recorder.frames})}!e.failed&&e.total>=90&&this.audio.success(),this.results.show(e,{ranked:this.challenge.ranked,personalBest:n,attemptsLeft:this.store.attemptsLeft(ys()),unlocked:i})}startReplay(){this.results.hide(),this.mode="replay",this.replay.t=0,this.replay.evIndex=0,this.replay.playing=!0,this.replayCam.view="Runway side";const t=this.session.landing.touchdown;this.replayCam.spotZ=t?-t.distanceM-60:-300,this.replayCam.reset(),this.replayBar.show(this.replayCam.view)}async share(){if(!this.score)return;const t=this.score,e=await F1(t,this.challenge.ranked),n=`FLARE · ${this.challenge.ranked?"Daily Landing Challenge":"Practice"} · Lakeshore City · ${t.total}/100 ${t.rating}. Can you beat my landing?`,i=await this.platform.share("FLARE",n,e);i==="downloaded"?Ai(this.ui,"Result card saved"):i==="copied"&&Ai(this.ui,"Result copied")}fixedUpdate(t){if(this.paused||this.mode==="loading"||this.mode==="replay")return;if(this.mode==="cruise"){this.cruiseT+=t,this.prev=this.cur,this.cur=Ta(this.cruiseT);return}const e=this.session;let n=this.input.read(t);if(this.mode==="menu"||this.mode==="calibrate"){const i=this.autopilot.update(e.state,t);this.mode==="calibrate"?n={pitch:vt(i.pitch+n.pitch*.8,-1,1),roll:vt(i.roll*.4+n.roll,-1,1),throttle:null}:n=i,e.step(t,n),(e.state.agl<55||e.landing.phase==="failed"||Math.abs(e.state.x)>300)&&this.newAttract()}else if(this.mode==="flight"){if(this.autopilot?n=this.autopilot.update(e.state,t):this.handsOff&&(n={pitch:0,roll:0,throttle:null}),this.input.mode==="motion"&&this.input.calibration.needsRecalibration&&!this.autopilot){this.pause("SCREEN ROTATED","Hold your phone comfortably, then resume. Your new position becomes neutral.");return}if(e.dep){if(e.step(t,n),this.handleEvents(e.events),e.dep.complete){this.finishDeparture();return}this.lastInput=n,this.prev=this.cur,this.cur=e.frame();return}if(e.step(this.real<this.cutUntil&&this.cutKind!=="abort"?t*.2:t,n),this.handleEvents(e.events),e.landing.goAroundDone){this.reapproach();return}const i=this.callouts.update(e.state.agl);i&&!e.landing.touchdown&&this.audio.callout(i),e.landing.complete&&this.finishFlight()}else this.mode==="results"&&(e.step(t,{pitch:0,roll:0,throttle:null}),this.handleEvents(e.events));this.lastInput=n,this.prev=this.cur,this.cur=e.frame()}reapproach(){this.goArounds++;const t=this.autopilot?{...Ea}:this.handsOff?"off":null;this.startSession(this.challenge,t,!0),this.enterFlight(),this.hud.radio("TOWER","Good go-around, Flare 220. Turning you back onto final.",this.time)}handleEvents(t){for(const e of t){this.pendingFx.push({...e});const n=vt(Math.abs(e.vsFpm??0)/600,0,1.3);if(e.type==="mainTouch")this.audio.touchdown(e.vsFpm??0),this.chase.addShake(.25+n*1.6),this.platform.haptic(n<.3?18:n<.7?45:[90,40,60]);else if(e.type==="noseTouch")this.audio.noseTouch(),this.chase.addShake(.3),this.platform.haptic(12);else if(e.type==="radio"){if(this.mode!=="flight"&&this.mode!=="results")continue;const i=e.who??"tower";this.audio.radio(e.detail??"",i),e.banner&&this.mode==="flight"?(this.hud.tower(e.detail??"",this.time),this.platform.haptic(25)):this.hud.radio(d1[i],e.detail??"",this.time),e.look&&this.mode==="flight"&&!this.autopilot&&(this.cutKind="behind",this.cutUntil=this.real+3.2),e.decide&&this.mode==="flight"&&!this.autopilot&&(this.cutKind="behind",this.cutUntil=this.real+Ts.CUT_SECONDS,this.hud.decide(!0,this.time,Ts.CUT_SECONDS))}else if(e.type==="tower"&&this.mode==="flight"){const i=e.detail??"";!this.autopilot&&/^Summit 185, go around/.test(i)?(this.cutKind="abort",this.cutUntil=this.real+3.8):!this.autopilot&&/go around/i.test(i)?(this.cutKind="runway",this.cutUntil=this.real+3):this.cutUntil=Math.min(this.cutUntil,this.real),this.hud.decide(!1),this.hud.tower(e.banner?"GO AROUND! DON'T LAND. Aircraft on the runway.":e.detail??"",this.time,!!e.banner),e.banner&&(this.audio.alarm(),this.chase.addShake(.4)),this.audio.radio(e.detail??""),this.platform.haptic(e.banner?[120,60,120,60,200]:[40,60,40])}else e.type==="callout"&&this.mode==="flight"?(this.audio.callout(e.detail??""),this.hud.radio("COCKPIT",e.detail??"",this.time)):e.type==="gearUp"?this.audio.noseTouch():e.type==="birds"&&this.mode==="flight"?(this.hud.tower("BIRDS AHEAD! Bank left or right.",this.time,!0),this.audio.alarm(),this.audio.radio("Flare 220, caution, flock of birds, twelve o clock."),this.platform.haptic([120,60,120,60,200])):e.type==="birdStrike"?(this.audio.touchdown(900),this.audio.alarm(),this.chase.addShake(1.8),this.platform.haptic([200,80,200]),this.hud.tower("BIRD STRIKE. Engine damaged. Keep the nose up.",this.time,!0),this.audio.radio("Bird strike. Engine two damaged.","you")):e.type==="depDone"&&this.mode==="flight"?(this.hud.tower("Autopilot engaged. You can let go.",this.time),this.audio.radio("Flare 220, contact departure. Good day.")):e.type==="goAround"&&this.mode==="flight"?this.hud.tower("Going around. Keep climbing.",this.time):e.type==="spoilers"?this.audio.spoilers():e.type==="reverse"?this.audio.reverse():e.type==="fail"&&(this.audio.crash(),this.chase.addShake(2.2),this.platform.haptic([120,60,120]))}}render(t,e){if(this.mode==="loading")return;const n=this.paused?0:e;this.time+=n,this.real+=n;const i=this.session;let r,a=n;if(this.mode==="replay"){const m=this.replay,v=i.recorder;let g=m.speed;const p=i.landing.touchdownTime;for(m.slowmo&&p>0&&m.t>p-1.2&&m.t<p+1.6&&(g*=.3),a=m.playing?e*g:0,m.t+=a,m.t>=v.duration&&(m.t=0,m.evIndex=0,this.replayCam.reset()),r=v.sample(m.t,this.view);m.evIndex<v.events.length&&v.events[m.evIndex].t<=m.t;)this.pendingFx.push(v.events[m.evIndex++]);this.replayBar.setProgress(m.t/v.duration)}else r=Aa(this.prev,this.cur,this.paused?1:t,this.view);for(let m=0;m<3;m++){const v=m===0?i.traffic.lander(r.t,this.ts):m===1?i.traffic.holder(r.t,this.ts):i.traffic.follower(r.t,this.ts),g=this.trafficMesh[m];g.visible=v.visible&&this.mode!=="cruise",g.position.set(v.x,v.y,v.z),g.rotation.set(v.pitch,-v.heading,0)}if(this.mode==="cruise"){const m=jh(r.t,this.passing),v=this.trafficMesh[0];v.visible=m.visible,v.position.set(m.x,m.y,m.z),v.rotation.set(.04,-m.heading,0),m.visible&&m.t0!==this.passCalled&&!this.cruise.root.classList.contains("ready")&&(this.passCalled=m.t0,this.cruise.tower(m.text),this.audio.radio(m.text),this.platform.haptic([40,60,40]),setTimeout(()=>{this.mode==="cruise"&&this.audio.radio("Traffic in sight, maintaining, Flare 220.","you")},6500))}if(this.mode==="cruise"&&!this.paused)for(const m of[-1,1])this.smoke.trail(this.aircraft.root.localToWorld(this.tmp.set(m*5.7,-1.6,2)),2.4);this.cars.update(this.time),this.drawRadar(r),this.aircraft.gearUp=this.mode==="cruise"||!!i.dep?.gearUp&&this.mode!=="menu",this.birds.update(i.dep?.flock&&this.mode!=="cruise"?i.dep.flock:null,this.time),this.mode==="cruise"&&this.cruise.update(Date.now())&&(this.platform.haptic([80,60,80,60,160]),setTimeout(()=>this.audio.radio("Flare 220, start your descent. Runway 27 at Lakeshore City."),1800)),this.aircraft.apply(r,a),this.aircraft.root.updateMatrixWorld(!0);const o=this.weather.wet>.5;for(const m of this.pendingFx)if(m.type==="mainTouch"||m.type==="noseTouch"){const v=Math.sin(r.heading)*r.gs,g=-Math.cos(r.heading)*r.gs;this.smoke.burst(this.aircraft.wheelWorld(m.gear??0,this.tmp),v,g,vt(Math.abs(m.vsFpm??100)/500,.15,1),o)}if(this.pendingFx.length=0,r.onGround&&a>0){this.sprayAcc+=a;const m=Math.sin(r.heading)*r.gs,v=-Math.cos(r.heading)*r.gs;if((r.slip>6||o&&r.gs>18)&&this.sprayAcc>.045){this.sprayAcc=0;for(const g of[0,1])this.smoke.burst(this.aircraft.wheelWorld(g,this.tmp),m,v,o?.25:vt(r.slip/60,.05,.6),o)}}this.updateCamera(r,e);const l=this.camera,c=this.renderer.domElement.height/(2*Math.tan(l.fov*Lt/2));this.sky.update(n,l),this.water.update(this.time),this.lighting.follow(this.aircraft.root.position,r.heading,Math.max(0,r.agl)),this.airport.update(this.time,r.windX,r.windZ),this.runway.updatePapi(l.position.x,r.y,r.z),this.lights.update(this.weather.lights,this.weather.fogDensity,c,this.time),this.smoke.update(a,c,o);const h=Math.sin(r.heading)*r.gs,d=-Math.cos(r.heading)*r.gs;if(this.rain.update(this.time,l.position,h,r.vs,d,this.weather.rain),this.mode==="flight"&&i.dep){const m=i.dep,v=m.phase==="hold"?`RUNWAY ${ne.ident} · LINED UP`:m.phase==="roll"?`RUNWAY LEFT ${Math.max(0,Math.round((ne.length+r.z)/10)*10)} m`:m.phase==="done"?"AUTOPILOT ON":"CLIMB TO 1000 FT";this.hud.update(r,i.spec,i.state.stallWarn,this.time,this.lastInput,null,v),this.hud.setHint(this.autopilot?null:m.hint(i.physics),this.time)}else this.mode==="flight"&&(this.hud.update(r,i.spec,i.state.stallWarn,this.time,this.lastInput,i.landing.mustVacate?_c-9-r.t:null),this.hud.setHint((i.tuning.guidance||i.landing.towerCalled||i.state.vacate)&&!this.autopilot?M1(i.state,i.spec,i.wind.components().cross,i.landing.towerCalled):null,this.time));this.audio.update(r,{rain:this.weather.rain,stall:this.mode==="flight"&&i.state.stallWarn,active:!this.paused}),this.perf.frame(e),this.dev.open&&this.dev.update(this.perf.fps,this.perf.pixelRatio,this.renderer.info.render.calls,this.renderer.info.render.triangles,i.state,this.lastInput);const u=this.chase.mode==="cockpit"&&this.cineBlend<=0&&!this.inCut&&(this.mode==="flight"||this.mode==="menu");this.aircraft.root.visible=!u,this.hud.setView(u&&this.mode==="flight"),this.perf.preset.reflections>=256&&!this.perf.touch&&this.perf.shed===0&&this.mode!=="cruise"&&l.position.y<900&&l.position.z>-500?(this.smoke.points.visible=this.rain.lines.visible=!1,this.water.renderReflection(this.renderer,this.scene,l),this.smoke.points.visible=this.rain.lines.visible=!0):this.water.reflectionOff(),this.composer?this.composer.render(e):this.renderer.render(this.scene,l),this.aircraft.root.visible=!0}drawRadar(t){const e=(this.mode==="flight"||this.mode==="cruise")&&!this.inCut;if(this.radar.show(e),!e)return;const n=this.mode==="cruise",i=i_(n?this.cruiseT+400:t.t+400,this.contacts);if(n&&this.passing.visible&&i.push({id:this.passing.id,x:this.passing.x,z:this.passing.z,alt:this.passing.y,heading:this.passing.heading,near:!0}),!n){const r=this.session.traffic,a=["LAKEAIR 731","KESTREL 414","SUMMIT 185"];for(let l=0;l<3;l++){const c=l===0?r.lander(t.t,this.ts):l===1?r.holder(t.t,this.ts):r.follower(t.t,this.ts);c.visible&&i.push({id:a[l],x:c.x,z:c.z,alt:c.y,heading:c.heading,near:l===2||c.onRunway})}const o=this.session.dep?.flock;o&&!o.passed&&i.push({id:"BIRDS",x:o.x,z:o.z,alt:o.y,heading:0,near:!0})}this.radar.draw(this.time,t,i,n?9e3:7e3)}updateCamera(t,e){const n=this.camera,i=this.session.landing,r=(this.mode==="flight"?this.session.wind.cfg.turbulence:.1)*(t.onGround?0:1);if(this.mode==="replay"){this.replayCam.update(n,t,e,this.time);return}const a=this.mode==="flight"&&this.real<this.cutUntil;if(a&&this.cutKind!=="behind"){const c=this.session.traffic;let h=c.follower(t.t,this.ts);this.cutKind==="runway"?(h=c.holder(t.t,this.ts),!h.onRunway&&!c.lander(t.t,this.ts).visible&&c.holder(t.t,this.ts),n.position.set(h.x+34,4.5,Math.min(h.z,-40)-105),n.lookAt(h.x*.6+t.x*.4,h.y+6+t.y*.06,h.z+40)):(n.position.set(t.x+55,5,t.z-70),n.lookAt(h.x,h.y+4,h.z)),n.up.set(0,1,0);const d=this.cutKind==="abort"?n.aspect<1?15:8:n.aspect<1?34:20;(n.fov!==d||n.near!==3)&&(n.fov=d,n.near=3,n.updateProjectionMatrix()),this.inCut=!0;return}if(a){const c=this.session.traffic.follower(t.t,this.ts),h=Math.sin(t.heading),d=-Math.cos(t.heading),u=vt(1-(this.cutUntil-this.real)/Ts.CUT_SECONDS,0,1);n.position.set(t.x+h*430+Math.cos(t.heading)*(14-10*u),t.y-15+3*u,t.z+d*430+Math.sin(t.heading)*(14-10*u)),n.up.set(0,1,0),n.lookAt(t.x*.75+c.x*.25,t.y+5+(c.y-t.y)*.08,t.z*.75+c.z*.25);const f=n.aspect<1?15-2*u:7.5-u;n.fov=f,n.near=5,n.updateProjectionMatrix(),this.inCut=!0;return}if(this.inCut&&(this.inCut=!1,this.chase.reset()),this.chase.orbit=this.mode==="menu"||this.mode==="calibrate"?.16*Math.sin(this.time*.11)+.1:0,this.mode==="cruise"){this.cruiseSide+=((this.passing.visible?0:1)-this.cruiseSide)*(1-Math.exp(-e*1.3));const c=this.cruiseSide,h=t.heading+(Math.PI+.04)*(1-c)+(.42+.18*Math.sin(this.time*.05))*c,d=n.aspect<1?150+30*c:190;n.position.set(t.x+Math.sin(h)*d,t.y+16+5*Math.sin(this.time*.07),t.z-Math.cos(h)*d),n.up.set(0,1,0),n.lookAt(t.x+Math.sin(t.heading)*90*(1-c),t.y+(n.aspect<1?14:8)+22*(1-c),t.z-Math.cos(t.heading)*90*(1-c)),(n.fov!==58||n.near!==2)&&(n.fov=58,n.near=2,n.updateProjectionMatrix()),this.chase.reset();return}const o=this.mode==="results"&&i.touchdownTime>=0||(this.mode==="flight"||this.mode==="results")&&i.failTime>=0&&t.t>i.failTime+.9;if(o&&this.cineBlend===0&&(this.replayCam.view=i.failTime>=0?"Tracking":"Runway side",this.replayCam.spotZ=t.z-240,this.replayCam.reset()),this.cineBlend=vt(this.cineBlend+(o?e/1.4:-e*4),0,1),this.cineBlend<=0){this.chase.update(n,t,e,this.time,r,Ke);return}this.replayCam.view==="Runway side"&&t.z<this.replayCam.spotZ-420&&(this.replayCam.spotZ=t.z-260),this.chase.update(this.camA,t,e,this.time,r,Ke),this.replayCam.update(this.camB,t,e,this.time);const l=xe(0,1,this.cineBlend);n.position.lerpVectors(this.camA.position,this.camB.position,l),n.quaternion.slerpQuaternions(this.camA.quaternion,this.camB.quaternion,l),n.fov=this.camA.fov+(this.camB.fov-this.camA.fov)*l,n.near=1,n.updateProjectionMatrix()}};S(Ts,"CUT_SECONDS",7);let Hl=Ts;const k1=document.getElementById("game"),G1=document.getElementById("ui"),_d=new Hl(k1,G1,new URLSearchParams(location.search));window.flare=_d;_d.start();document.addEventListener("gesturestart",s=>s.preventDefault());document.addEventListener("contextmenu",s=>s.preventDefault());

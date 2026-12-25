var wu=Object.defineProperty;var bu=(i,t,e)=>t in i?wu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var E=(i,t,e)=>bu(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nl="170",Eu=0,Fl=1,Tu=2,il=1,Au=2,Fn=3,ii=0,ze=1,De=2,zn=0,hs=1,ms=2,Ol=3,Bl=4,Cu=5,yi=100,Ru=101,Pu=102,Lu=103,Du=104,Iu=200,Uu=201,Nu=202,Fu=203,io=204,so=205,Ou=206,Bu=207,zu=208,ku=209,Gu=210,Hu=211,Vu=212,Wu=213,Xu=214,ro=0,ao=1,oo=2,gs=3,lo=4,co=5,ho=6,uo=7,fh=0,qu=1,Yu=2,ni=0,ph=1,mh=2,gh=3,sl=4,$u=5,vh=6,_h=7,xh=300,vs=301,_s=302,fo=303,po=304,ca=306,js=1e3,Si=1001,mo=1002,sn=1003,Zu=1004,or=1005,$e=1006,ma=1007,Tn=1008,Hn=1009,yh=1010,Mh=1011,Qs=1012,rl=1013,Ti=1014,An=1015,Sn=1016,al=1017,ol=1018,xs=1020,Sh=35902,wh=1021,bh=1022,We=1023,Eh=1024,Th=1025,us=1026,ys=1027,ll=1028,cl=1029,Ah=1030,hl=1031,ul=1033,$r=33776,Zr=33777,Kr=33778,Jr=33779,go=35840,vo=35841,_o=35842,xo=35843,yo=36196,Mo=37492,So=37496,wo=37808,bo=37809,Eo=37810,To=37811,Ao=37812,Co=37813,Ro=37814,Po=37815,Lo=37816,Do=37817,Io=37818,Uo=37819,No=37820,Fo=37821,jr=36492,Oo=36494,Bo=36495,Ch=36283,zo=36284,ko=36285,Go=36286,Ku=3200,Ju=3201,Rh=0,Ph=1,ei="",Be="srgb",bs="srgb-linear",ha="linear",he="srgb",Oi=7680,zl=519,ju=512,Qu=513,td=514,Lh=515,ed=516,nd=517,id=518,sd=519,Ho=35044,kl="300 es",Bn=2e3,na=2001;class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ga=Math.PI/180,ia=180/Math.PI;function kn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function rd(i,t){return(i%t+t)%t}function va(i,t,e){return(1-e)*i+e*t}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,s,r,a,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],x=s[4],v=s[7],R=s[2],A=s[5],T=s[8];return r[0]=a*_+o*y+l*R,r[3]=a*m+o*x+l*A,r[6]=a*p+o*v+l*T,r[1]=c*_+h*y+f*R,r[4]=c*m+h*x+f*A,r[7]=c*p+h*v+f*T,r[2]=u*_+d*y+g*R,r[5]=u*m+d*x+g*A,r[8]=u*p+d*v+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new Yt;function Dh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ad(){const i=sa("canvas");return i.style.display="block",i}const Gl={};function Ws(i){i in Gl||(Gl[i]=!0,console.warn(i))}function od(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ld(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=Gn(i.r),i.g=Gn(i.g),i.b=Gn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ei?ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Hl=[.64,.33,.3,.6,.15,.06],Vl=[.2126,.7152,.0722],Wl=[.3127,.329],Xl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[bs]:{primaries:Hl,whitePoint:Wl,transfer:ha,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Vl,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:Hl,whitePoint:Wl,transfer:he,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Vl,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});let Bi;class hd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=sa("canvas")),Bi.width=t.width,Bi.height=t.height;const n=Bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=sa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ud=0;class Ih{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xa(s[a].image)):r.push(xa(s[a]))}else r=xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dd=0;class ke extends Es{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=Si,s=Si,r=$e,a=Tn,o=We,l=Hn,c=ke.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=kn(),this.name="",this.source=new Ih(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=xh;ke.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(d+1)/2,R=(p+1)/2,A=(h+u)/4,T=(f+_)/4,L=(g+m)/4;return x>v&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=T/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=T/r,s=L/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fd extends Es{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ih(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends fd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uh extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pd extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class si{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(f!==_||l!==u||c!==d||h!==g){let m=1-o;const p=l*u+c*d+h*g+f*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),A=Math.atan2(R,p*y);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}const v=o*y;if(l=l*m+u*v,c=c*m+d*v,h=h*m+g*v,f=f*m+_*v,m===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ya.copy(this).projectOnVector(t),this.sub(ya)}reflect(t){return this.sub(ya.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ya=new D,Yl=new si;class Li{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)),lr.applyMatrix4(t.matrixWorld),this.union(lr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),cr.subVectors(this.max,Is),zi.subVectors(t.a,Is),ki.subVectors(t.b,Is),Gi.subVectors(t.c,Is),$n.subVectors(ki,zi),Zn.subVectors(Gi,ki),li.subVectors(zi,Gi);let e=[0,-$n.z,$n.y,0,-Zn.z,Zn.y,0,-li.z,li.y,$n.z,0,-$n.x,Zn.z,0,-Zn.x,li.z,0,-li.x,-$n.y,$n.x,0,-Zn.y,Zn.x,0,-li.y,li.x,0];return!Ma(e,zi,ki,Gi,cr)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,zi,ki,Gi,cr))?!1:(hr.crossVectors($n,Zn),e=[hr.x,hr.y,hr.z],Ma(e,zi,ki,Gi,cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ln=[new D,new D,new D,new D,new D,new D,new D,new D],pn=new D,lr=new Li,zi=new D,ki=new D,Gi=new D,$n=new D,Zn=new D,li=new D,Is=new D,cr=new D,hr=new D,ci=new D;function Ma(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ci.fromArray(i,r);const o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const md=new Li,Us=new D,Sa=new D;class Di{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Sa)),this.expandByPoint(Us.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new D,wa=new D,ur=new D,Kn=new D,ba=new D,dr=new D,Ea=new D;class dl{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wa.copy(t).add(e).multiplyScalar(.5),ur.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(wa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ur),o=Kn.dot(this.direction),l=-Kn.dot(ur),c=Kn.lengthSq(),h=Math.abs(1-a*a);let f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){const _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wa).addScaledVector(ur,u),d}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){ba.subVectors(e,t),dr.subVectors(n,t),Ea.crossVectors(ba,dr);let a=this.direction.dot(Ea),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,t);const l=o*this.direction.dot(dr.crossVectors(Kn,dr));if(l<0)return null;const c=o*this.direction.dot(ba.cross(Kn));if(c<0||l+c>a)return null;const h=-o*Kn.dot(Ea);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,m){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),a=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){const u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,vd)}lookAt(t,e,n){const s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Jn.crossVectors(n,je),Jn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Jn.crossVectors(n,je)),Jn.normalize(),fr.crossVectors(je,Jn),s[0]=Jn.x,s[4]=fr.x,s[8]=je.x,s[1]=Jn.y,s[5]=fr.y,s[9]=je.y,s[2]=Jn.z,s[6]=fr.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],x=n[7],v=n[11],R=n[15],A=s[0],T=s[4],L=s[8],w=s[12],M=s[1],P=s[5],O=s[9],z=s[13],q=s[2],Z=s[6],H=s[10],Q=s[14],V=s[3],lt=s[7],ft=s[11],bt=s[15];return r[0]=a*A+o*M+l*q+c*V,r[4]=a*T+o*P+l*Z+c*lt,r[8]=a*L+o*O+l*H+c*ft,r[12]=a*w+o*z+l*Q+c*bt,r[1]=h*A+f*M+u*q+d*V,r[5]=h*T+f*P+u*Z+d*lt,r[9]=h*L+f*O+u*H+d*ft,r[13]=h*w+f*z+u*Q+d*bt,r[2]=g*A+_*M+m*q+p*V,r[6]=g*T+_*P+m*Z+p*lt,r[10]=g*L+_*O+m*H+p*ft,r[14]=g*w+_*z+m*Q+p*bt,r[3]=y*A+x*M+v*q+R*V,r[7]=y*T+x*P+v*Z+R*lt,r[11]=y*L+x*O+v*H+R*ft,r[15]=y*w+x*z+v*Q+R*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+_*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+m*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=f*m*c-_*u*c+_*l*d-o*m*d-f*l*p+o*u*p,x=g*u*c-h*m*c-g*l*d+a*m*d+h*l*p-a*u*p,v=h*_*c-g*f*c+g*o*d-a*_*d-h*o*p+a*f*p,R=g*f*l-h*_*l-g*o*u+a*_*u+h*o*m-a*f*m,A=e*y+n*x+s*v+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=y*T,t[1]=(_*u*r-f*m*r-_*s*d+n*m*d+f*s*p-n*u*p)*T,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*T,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*T,t[4]=x*T,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*T,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*T,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*T,t[8]=v*T,t[9]=(g*f*r-h*_*r-g*n*d+e*_*d+h*n*p-e*f*p)*T,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*T,t[12]=R*T,t[13]=(h*_*s-g*f*s+g*n*u-e*_*u-h*n*m+e*f*m)*T,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*T,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,_=a*h,m=a*f,p=o*f,y=l*c,x=l*h,v=l*f,R=n.x,A=n.y,T=n.z;return s[0]=(1-(_+p))*R,s[1]=(d+v)*R,s[2]=(g-x)*R,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(u+p))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+x)*T,s[9]=(m-y)*T,s[10]=(1-(u+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Hi.set(s[0],s[1],s[2]).length();const a=Hi.set(s[4],s[5],s[6]).length(),o=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const c=1/r,h=1/a,f=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=f,mn.elements[9]*=f,mn.elements[10]*=f,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Bn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let d,g;if(o===Bn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===na)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*c,d=(n+s)*h;let g,_;if(o===Bn)g=(a+r)*f,_=-2*f;else if(o===na)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Hi=new D,mn=new jt,gd=new D(0,0,0),vd=new D(1,1,1),Jn=new D,fr=new D,je=new D,$l=new jt,Zl=new si;class un{constructor(t=0,e=0,n=0,s=un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $l.makeRotationFromQuaternion(t),this.setFromRotationMatrix($l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class Nh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _d=0;const Kl=new D,Vi=new si,In=new jt,pr=new D,Ns=new D,xd=new D,yd=new si,Jl=new D(1,0,0),jl=new D(0,1,0),Ql=new D(0,0,1),tc={type:"added"},Md={type:"removed"},Wi={type:"childadded",child:null},Ta={type:"childremoved",child:null};class we extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new D,e=new un,n=new si,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Yt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Jl,t)}rotateY(t){return this.rotateOnAxis(jl,t)}rotateZ(t){return this.rotateOnAxis(Ql,t)}translateOnAxis(t,e){return Kl.copy(t).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jl,t)}translateY(t){return this.translateOnAxis(jl,t)}translateZ(t){return this.translateOnAxis(Ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pr.copy(t):pr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Ns,pr,this.up):In.lookAt(pr,Ns,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(In),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Md),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}we.DEFAULT_UP=new D(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new D,Un=new D,Aa=new D,Nn=new D,Xi=new D,qi=new D,ec=new D,Ca=new D,Ra=new D,Pa=new D,La=new Se,Da=new Se,Ia=new Se;class ln{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Un.subVectors(n,e),Aa.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(Un),l=gn.dot(Aa),c=Un.dot(Un),h=Un.dot(Aa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(a,Nn.y),l.addScaledVector(o,Nn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return La.setScalar(0),Da.setScalar(0),Ia.setScalar(0),La.fromBufferAttribute(t,e),Da.fromBufferAttribute(t,n),Ia.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(La,r.x),a.addScaledVector(Da,r.y),a.addScaledVector(Ia,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Un.subVectors(t,e),gn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),gn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Xi.subVectors(s,n),qi.subVectors(r,n),Ca.subVectors(t,n);const l=Xi.dot(Ca),c=qi.dot(Ca);if(l<=0&&c<=0)return e.copy(n);Ra.subVectors(t,s);const h=Xi.dot(Ra),f=qi.dot(Ra);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Xi,a);Pa.subVectors(t,r);const d=Xi.dot(Pa),g=qi.dot(Pa);if(g>=0&&d<=g)return e.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(qi,o);const m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return ec.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(ec,o);const p=1/(m+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},mr={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=rd(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ua(a,r,t+1/3),this.g=Ua(a,r,t),this.b=Ua(a,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=Fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return te.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Ie(Fe.r*255,0,255))*65536+Math.round(Ie(Fe.g*255,0,255))*256+Math.round(Ie(Fe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Be){te.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(mr);const n=va(jn.h,mr.h,e),s=va(jn.s,mr.s,e),r=va(jn.l,mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Dt;Dt.NAMES=Fh;let Sd=0;class ri extends Es{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=kn(),this.name="",this.blending=hs,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ai extends ri{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new D,gr=new st;class de{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ho,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gr.fromBufferAttribute(this,e),gr.applyMatrix3(t),this.setXY(e,gr.x,gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=En(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=En(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=En(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=En(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ho&&(t.usage=this.usage),t}}class Oh extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bh extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wd=0;const an=new jt,Na=new we,Yi=new D,Qe=new Li,Fs=new Li,Pe=new D;class fe extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dh(t)?Bh:Oh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return Na.lookAt(t),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Qe.min,Fs.min),Qe.expandByPoint(Pe),Pe.addVectors(Qe.max,Fs.max),Qe.expandByPoint(Pe)):(Qe.expandByPoint(Fs.min),Qe.expandByPoint(Fs.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(t,c),Pe.add(Yi)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;const c=new D,h=new D,f=new D,u=new st,d=new st,g=new st,_=new D,m=new D;function p(L,w,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),d.sub(u),g.sub(u);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(P),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[L].add(_),o[w].add(_),o[M].add(_),l[L].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,w=y.length;L<w;++L){const M=y[L],P=M.start,O=M.count;for(let z=P,q=P+O;z<q;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new D,v=new D,R=new D,A=new D;function T(L){R.fromBufferAttribute(s,L),A.copy(R);const w=o[L];x.copy(w),x.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(A,w);const P=v.dot(l[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,P)}for(let L=0,w=y.length;L<w;++L){const M=y[L],P=M.start,O=M.count;for(let z=P,q=P+O;z<q;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new de(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nc=new jt,hi=new dl,vr=new Di,ic=new D,_r=new D,xr=new D,yr=new D,Fa=new D,Mr=new D,sc=new D,Sr=new D;class ae extends we{constructor(t=new fe,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Mr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(Fa.fromBufferAttribute(f,t),a?Mr.addScaledVector(Fa,h):Mr.addScaledVector(Fa.sub(e),h))}e.add(Mr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(vr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(vr,ic)===null||hi.origin.distanceToSquared(ic)>(t.far-t.near)**2))&&(nc.copy(r).invert(),hi.copy(t.ray).applyMatrix4(nc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,R=x;v<R;v+=3){const A=o.getX(v),T=o.getX(v+1),L=o.getX(v+2);s=wr(this,p,t,n,c,h,f,A,T,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const y=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=wr(this,a,t,n,c,h,f,y,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,R=x;v<R;v+=3){const A=v,T=v+1,L=v+2;s=wr(this,p,t,n,c,h,f,A,T,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const y=m,x=m+1,v=m+2;s=wr(this,a,t,n,c,h,f,y,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function bd(i,t,e,n,s,r,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ii,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Sr);return c<e.near||c>e.far?null:{distance:c,point:Sr.clone(),object:i}}function wr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,_r),i.getVertexPosition(l,xr),i.getVertexPosition(c,yr);const h=bd(i,t,e,n,_r,xr,yr,sc);if(h){const f=new D;ln.getBarycoord(sc,_r,xr,yr,f),s&&(h.uv=ln.getInterpolatedAttribute(s,o,l,c,f,new st)),r&&(h.uv1=ln.getInterpolatedAttribute(r,o,l,c,f,new st)),a&&(h.normal=ln.getInterpolatedAttribute(a,o,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};ln.getNormal(_r,xr,yr,u.normal),h.face=u,h.barycoord=f}return h}class Ts extends fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function g(_,m,p,y,x,v,R,A,T,L,w){const M=v/T,P=R/L,O=v/2,z=R/2,q=A/2,Z=T+1,H=L+1;let Q=0,V=0;const lt=new D;for(let ft=0;ft<H;ft++){const bt=ft*P-z;for(let B=0;B<Z;B++){const pt=B*M-O;lt[_]=pt*y,lt[m]=bt*x,lt[p]=q,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[m]=0,lt[p]=A>0?1:-1,h.push(lt.x,lt.y,lt.z),f.push(B/T),f.push(1-ft/L),Q+=1}}for(let ft=0;ft<L;ft++)for(let bt=0;bt<T;bt++){const B=u+bt+Z*ft,pt=u+bt+Z*(ft+1),G=u+(bt+1)+Z*(ft+1),j=u+(bt+1)+Z*ft;l.push(B,pt,j),l.push(pt,G,j),V+=6}o.addGroup(d,V,w),d+=V,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ts(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){const t={};for(let e=0;e<i.length;e++){const n=Ms(i[e]);for(const s in n)t[s]=n[s]}return t}function Ed(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const tr={clone:Ms,merge:He};var Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Te extends ri{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kh extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new D,rc=new st,ac=new st;class Ve extends kh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,rc,ac),e.subVectors(ac,rc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $i=-90,Zi=1;class Gh extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ve($i,Zi,t,e);s.layers=this.layers,this.add(s);const r=new Ve($i,Zi,t,e);r.layers=this.layers,this.add(r);const a=new Ve($i,Zi,t,e);a.layers=this.layers,this.add(a);const o=new Ve($i,Zi,t,e);o.layers=this.layers,this.add(o);const l=new Ve($i,Zi,t,e);l.layers=this.layers,this.add(l);const c=new Ve($i,Zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hh extends ke{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vh extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ts(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:zn});r.uniforms.tEquirect.value=e;const a=new ae(s,r),o=e.minFilter;return e.minFilter===Tn&&(e.minFilter=$e),new Gh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Oa=new D,Cd=new D,Rd=new Yt;class _i{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Oa.subVectors(n,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(Oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new Di,br=new D;class fl{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],y=s[13],x=s[14],v=s[15];if(n[0].setComponents(l-r,u-c,m-d,v-p).normalize(),n[1].setComponents(l+r,u+c,m+d,v+p).normalize(),n[2].setComponents(l+a,u+h,m+g,v+y).normalize(),n[3].setComponents(l-a,u-h,m-g,v-y).normalize(),n[4].setComponents(l-o,u-f,m-_,v-x).normalize(),e===Bn)n[5].setComponents(l+o,u+f,m+_,v+x).normalize();else if(e===na)n[5].setComponents(o,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(br.x=s.normal.x>0?t.max.x:t.min.x,br.y=s.normal.y>0?t.max.y:t.min.y,br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pd(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const _=f[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class yn extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const y=p*u-a;for(let x=0;x<c;x++){const v=x*f-r;g.push(v,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const x=y+c*p,v=y+c*(p+1),R=y+1+c*(p+1),A=y+1+c*p;d.push(x,v,A),d.push(v,R,A)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dd=`#ifdef USE_ALPHAHASH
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
#endif`,Id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Od=`#ifdef USE_AOMAP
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
#endif`,Bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zd=`#ifdef USE_BATCHING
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
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tf=`#define PI 3.141592653589793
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
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nf=`vec3 transformedNormal = objectNormal;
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
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,af=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xf=`#ifdef USE_GRADIENTMAP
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
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wf=`uniform bool receiveShadow;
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
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rf=`PhysicalMaterial material;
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
#endif`,Pf=`struct PhysicalMaterial {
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
}`,Lf=`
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gf=`#if defined( USE_POINTS_UV )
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
#endif`,Hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,kp=`#define DISTANCE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,Zp=`#define MATCAP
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
}`,Kp=`#define MATCAP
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
}`,Jp=`#define NORMAL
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
}`,jp=`#define NORMAL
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
}`,Qp=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Ld,alphahash_pars_fragment:Dd,alphamap_fragment:Id,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:Fd,aomap_fragment:Od,aomap_pars_fragment:Bd,batching_pars_vertex:zd,batching_vertex:kd,begin_vertex:Gd,beginnormal_vertex:Hd,bsdfs:Vd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Zd,color_fragment:Kd,color_pars_fragment:Jd,color_pars_vertex:jd,color_vertex:Qd,common:tf,cube_uv_reflection_fragment:ef,defaultnormal_vertex:nf,displacementmap_pars_vertex:sf,displacementmap_vertex:rf,emissivemap_fragment:af,emissivemap_pars_fragment:of,colorspace_fragment:lf,colorspace_pars_fragment:cf,envmap_fragment:hf,envmap_common_pars_fragment:uf,envmap_pars_fragment:df,envmap_pars_vertex:ff,envmap_physical_pars_fragment:bf,envmap_vertex:pf,fog_vertex:mf,fog_pars_vertex:gf,fog_fragment:vf,fog_pars_fragment:_f,gradientmap_pars_fragment:xf,lightmap_pars_fragment:yf,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:Sf,lights_pars_begin:wf,lights_toon_fragment:Ef,lights_toon_pars_fragment:Tf,lights_phong_fragment:Af,lights_phong_pars_fragment:Cf,lights_physical_fragment:Rf,lights_physical_pars_fragment:Pf,lights_fragment_begin:Lf,lights_fragment_maps:Df,lights_fragment_end:If,logdepthbuf_fragment:Uf,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Ff,logdepthbuf_vertex:Of,map_fragment:Bf,map_pars_fragment:zf,map_particle_fragment:kf,map_particle_pars_fragment:Gf,metalnessmap_fragment:Hf,metalnessmap_pars_fragment:Vf,morphinstance_vertex:Wf,morphcolor_vertex:Xf,morphnormal_vertex:qf,morphtarget_pars_vertex:Yf,morphtarget_vertex:$f,normal_fragment_begin:Zf,normal_fragment_maps:Kf,normal_pars_fragment:Jf,normal_pars_vertex:jf,normal_vertex:Qf,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:ap,premultiplied_alpha_fragment:op,project_vertex:lp,dithering_fragment:cp,dithering_pars_fragment:hp,roughnessmap_fragment:up,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:vp,skinning_pars_vertex:_p,skinning_vertex:xp,skinnormal_vertex:yp,specularmap_fragment:Mp,specularmap_pars_fragment:Sp,tonemapping_fragment:wp,tonemapping_pars_fragment:bp,transmission_fragment:Ep,transmission_pars_fragment:Tp,uv_pars_fragment:Ap,uv_pars_vertex:Cp,uv_vertex:Rp,worldpos_vertex:Pp,background_vert:Lp,background_frag:Dp,backgroundCube_vert:Ip,backgroundCube_frag:Up,cube_vert:Np,cube_frag:Fp,depth_vert:Op,depth_frag:Bp,distanceRGBA_vert:zp,distanceRGBA_frag:kp,equirect_vert:Gp,equirect_frag:Hp,linedashed_vert:Vp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:$p,meshmatcap_vert:Zp,meshmatcap_frag:Kp,meshnormal_vert:Jp,meshnormal_frag:jp,meshphong_vert:Qp,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:rm,points_frag:am,shadow_vert:om,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},gt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},bn={basic:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:He([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:He([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:He([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:He([gt.points,gt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:He([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:He([gt.common,gt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:He([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:He([gt.sprite,gt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:He([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:He([gt.lights,gt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};bn.physical={uniforms:He([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Er={r:0,b:0,g:0},di=new un,um=new jt;function dm(i,t,e,n,s,r,a){const o=new Dt(0);let l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const v=g(y);v===null?p(o,l):v&&v.isColor&&(p(v,1),x=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){const v=g(x);v&&(v.isCubeTexture||v.mapping===ca)?(h===void 0&&(h=new ae(new Ts(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Ms(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),di.copy(x.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(di)),h.material.toneMapped=te.getTransfer(v.colorSpace)!==he,(f!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ae(new yn(2,2),new Te({name:"BackgroundMaterial",uniforms:Ms(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=te.getTransfer(v.colorSpace)!==he,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Er,zh(i)),n.buffers.color.setClear(Er.r,Er.g,Er.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:_,addToRenderList:m}}function fm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(M,P,O,z,q){let Z=!1;const H=f(z,O,P);r!==H&&(r=H,c(r.object)),Z=d(M,z,O,q),Z&&g(M,z,O,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(M,P,O,z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,P,O){const z=O.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let Z=q[P.id];Z===void 0&&(Z={},q[P.id]=Z);let H=Z[z];return H===void 0&&(H=u(l()),Z[z]=H),H}function u(M){const P=[],O=[],z=[];for(let q=0;q<e;q++)P[q]=0,O[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,P,O,z){const q=r.attributes,Z=P.attributes;let H=0;const Q=O.getAttributes();for(const V in Q)if(Q[V].location>=0){const ft=q[V];let bt=Z[V];if(bt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(bt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(bt=M.instanceColor)),ft===void 0||ft.attribute!==bt||bt&&ft.data!==bt.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function g(M,P,O,z){const q={},Z=P.attributes;let H=0;const Q=O.getAttributes();for(const V in Q)if(Q[V].location>=0){let ft=Z[V];ft===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));const bt={};bt.attribute=ft,ft&&ft.data&&(bt.data=ft.data),q[V]=bt,H++}r.attributes=q,r.attributesNum=H,r.index=z}function _(){const M=r.newAttributes;for(let P=0,O=M.length;P<O;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const O=r.newAttributes,z=r.enabledAttributes,q=r.attributeDivisors;O[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),q[M]!==P&&(i.vertexAttribDivisor(M,P),q[M]=P)}function y(){const M=r.newAttributes,P=r.enabledAttributes;for(let O=0,z=P.length;O<z;O++)P[O]!==M[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function x(M,P,O,z,q,Z,H){H===!0?i.vertexAttribIPointer(M,P,O,q,Z):i.vertexAttribPointer(M,P,O,z,q,Z)}function v(M,P,O,z){_();const q=z.attributes,Z=O.getAttributes(),H=P.defaultAttributeValues;for(const Q in Z){const V=Z[Q];if(V.location>=0){let lt=q[Q];if(lt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){const ft=lt.normalized,bt=lt.itemSize,B=t.get(lt);if(B===void 0)continue;const pt=B.buffer,G=B.type,j=B.bytesPerElement,ht=G===i.INT||G===i.UNSIGNED_INT||lt.gpuType===rl;if(lt.isInterleavedBufferAttribute){const $=lt.data,ct=$.stride,Rt=lt.offset;if($.isInstancedInterleavedBuffer){for(let Tt=0;Tt<V.locationSize;Tt++)p(V.location+Tt,$.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Tt=0;Tt<V.locationSize;Tt++)m(V.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Tt=0;Tt<V.locationSize;Tt++)x(V.location+Tt,bt/V.locationSize,G,ft,ct*j,(Rt+bt/V.locationSize*Tt)*j,ht)}else{if(lt.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)p(V.location+$,lt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let $=0;$<V.locationSize;$++)m(V.location+$);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let $=0;$<V.locationSize;$++)x(V.location+$,bt/V.locationSize,G,ft,bt*j,bt/V.locationSize*$*j,ht)}}else if(H!==void 0){const ft=H[Q];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(V.location,ft);break;case 3:i.vertexAttrib3fv(V.location,ft);break;case 4:i.vertexAttrib4fv(V.location,ft);break;default:i.vertexAttrib1fv(V.location,ft)}}}}y()}function R(){L();for(const M in n){const P=n[M];for(const O in P){const z=P[O];for(const q in z)h(z[q].object),delete z[q];delete P[O]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const O in P){const z=P[O];for(const q in z)h(z[q].object),delete z[q];delete P[O]}delete n[M.id]}function T(M){for(const P in n){const O=n[P];if(O[M.id]===void 0)continue;const z=O[M.id];for(const q in z)h(z[q].object),delete z[q];delete O[M.id]}}function L(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function pm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function mm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==We&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const L=T===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Hn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==An&&!L)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:R,maxSamples:A}}function gm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new _i,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,x=y*4;let v=p.clippingState||null;l.value=v,v=h(g,u,x,d);for(let R=0;R!==x;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=d;x!==_;++x,v+=4)a.copy(f[x]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function vm(i){let t=new WeakMap;function e(a,o){return o===fo?a.mapping=vs:o===po&&(a.mapping=_s),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===fo||o===po)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Vh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class pl extends kh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const os=4,oc=[.125,.215,.35,.446,.526,.582],Mi=20,Ba=new pl,lc=new Dt;let za=null,ka=0,Ga=0,Ha=!1;const xi=(1+Math.sqrt(5))/2,Ki=1/xi,cc=[new D(-xi,Ki,0),new D(xi,Ki,0),new D(-Ki,0,xi),new D(Ki,0,xi),new D(0,xi,-Ki),new D(0,xi,Ki),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Vo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(za,ka,Ga),this._renderer.xr.enabled=Ha,t.scissorTest=!1,Tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:Sn,format:We,colorSpace:bs,depthBuffer:!1},s=hc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_m(r)),this._blurMaterial=xm(r,t,e)}return s}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Ba)}_sceneToCubeUV(t,e,n,s){const o=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(lc),h.toneMapping=ni,h.autoClear=!1;const d=new Ai({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new ae(new Ts,d);let _=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(lc),_=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const x=this._cubeSize;Tr(s,y*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===vs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Tr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ba)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cc[(s-r-1)%cc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ae(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Mi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Mi;m>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const p=[];let y=0;for(let T=0;T<Mi;++T){const L=T/_,w=Math.exp(-L*L/2);p.push(w),T===0?y+=w:T<m&&(y+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const v=this._sizeLods[s],R=3*v*(s>x-os?s-x+os:0),A=4*(this._cubeSize-v);Tr(e,R,A,3*v,2*v),l.setRenderTarget(e),l.render(f,Ba)}}function _m(i){const t=[],e=[],n=[];let s=i;const r=i-os+1+oc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-os?l=oc[a-i+os-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*d),x=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let A=0;A<d;A++){const T=A%3*2/3-1,L=A>2?0:-1,w=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];y.set(w,_*g*A),x.set(u,m*g*A);const M=[A,A,A,A,A,A];v.set(M,p*g*A)}const R=new fe;R.setAttribute("position",new de(y,_)),R.setAttribute("uv",new de(x,m)),R.setAttribute("faceIndex",new de(v,p)),t.push(R),s>os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hc(i,t,e){const n=new cn(i,t,e);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xm(i,t,e){const n=new Float32Array(Mi),s=new D(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ml(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function uc(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function dc(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function ym(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===fo||l===po,h=l===vs||l===_s;if(c||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Vo(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Vo(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Mm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Sm(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(f){const u=[],d=f.index,g=f.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let x=0,v=y.length;x<v;x+=3){const R=y[x+0],A=y[x+1],T=y[x+2];u.push(R,A,A,T,T,R)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const R=x+0,A=x+1,T=x+2;u.push(R,A,A,T,T,R)}}else return;const m=new(Dh(u)?Bh:Oh)(u,1);m.version=_;const p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function wm(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*a,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*_[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function bm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Em(i,t,e){const n=new WeakMap,s=new Se;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let M=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let R=o.attributes.position.count*v,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const T=new Float32Array(R*A*4*f),L=new Uh(T,R,A,f);L.type=An,L.needsUpdate=!0;const w=v*4;for(let P=0;P<f;P++){const O=p[P],z=y[P],q=x[P],Z=R*A*4*P;for(let H=0;H<O.count;H++){const Q=H*w;g===!0&&(s.fromBufferAttribute(O,H),T[Z+Q+0]=s.x,T[Z+Q+1]=s.y,T[Z+Q+2]=s.z,T[Z+Q+3]=0),_===!0&&(s.fromBufferAttribute(z,H),T[Z+Q+4]=s.x,T[Z+Q+5]=s.y,T[Z+Q+6]=s.z,T[Z+Q+7]=0),m===!0&&(s.fromBufferAttribute(q,H),T[Z+Q+8]=s.x,T[Z+Q+9]=s.y,T[Z+Q+10]=s.z,T[Z+Q+11]=q.itemSize===4?s.w:1)}}u={count:f,texture:L,size:new st(R,A)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Tm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Xh extends ke{constructor(t,e,n,s,r,a,o,l,c,h=us){if(h!==us&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=Ti),n===void 0&&h===ys&&(n=xs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const qh=new ke,fc=new Xh(1,1),Yh=new Uh,$h=new pd,Zh=new Hh,pc=[],mc=[],gc=new Float32Array(16),vc=new Float32Array(9),_c=new Float32Array(4);function As(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=pc[s];if(r===void 0&&(r=new Float32Array(s),pc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ua(i,t){let e=mc[t];e===void 0&&(e=new Int32Array(t),mc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Am(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Lm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;_c.set(n),i.uniformMatrix2fv(this.addr,!1,_c),Ce(e,n)}}function Dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;vc.set(n),i.uniformMatrix3fv(this.addr,!1,vc),Ce(e,n)}}function Im(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;gc.set(n),i.uniformMatrix4fv(this.addr,!1,gc),Ce(e,n)}}function Um(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Bm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Hm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fc.compareFunction=Lh,r=fc):r=qh,e.setTexture2D(t||r,s)}function Vm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$h,s)}function Wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zh,s)}function Xm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yh,s)}function qm(i){switch(i){case 5126:return Am;case 35664:return Cm;case 35665:return Rm;case 35666:return Pm;case 35674:return Lm;case 35675:return Dm;case 35676:return Im;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Fm;case 35669:case 35673:return Om;case 5125:return Bm;case 36294:return zm;case 36295:return km;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}function Ym(i,t){i.uniform1fv(this.addr,t)}function $m(i,t){const e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function Zm(i,t){const e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function Km(i,t){const e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function Jm(i,t){const e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jm(i,t){const e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qm(i,t){const e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function t0(i,t){i.uniform1iv(this.addr,t)}function e0(i,t){i.uniform2iv(this.addr,t)}function n0(i,t){i.uniform3iv(this.addr,t)}function i0(i,t){i.uniform4iv(this.addr,t)}function s0(i,t){i.uniform1uiv(this.addr,t)}function r0(i,t){i.uniform2uiv(this.addr,t)}function a0(i,t){i.uniform3uiv(this.addr,t)}function o0(i,t){i.uniform4uiv(this.addr,t)}function l0(i,t,e){const n=this.cache,s=t.length,r=ua(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||qh,r[a])}function c0(i,t,e){const n=this.cache,s=t.length,r=ua(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$h,r[a])}function h0(i,t,e){const n=this.cache,s=t.length,r=ua(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Zh,r[a])}function u0(i,t,e){const n=this.cache,s=t.length,r=ua(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yh,r[a])}function d0(i){switch(i){case 5126:return Ym;case 35664:return $m;case 35665:return Zm;case 35666:return Km;case 35674:return Jm;case 35675:return jm;case 35676:return Qm;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}class f0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qm(e.type)}}class p0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d0(e.type)}}class m0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function xc(i,t){i.seq.push(t),i.map[t.id]=t}function g0(i,t,e){const n=i.name,s=n.length;for(Va.lastIndex=0;;){const r=Va.exec(n),a=Va.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xc(e,c===void 0?new f0(o,i,t):new p0(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new m0(o),xc(e,f)),e=f}}}class Qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);g0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function yc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const v0=37297;let _0=0;function x0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Mc=new Yt;function y0(i){te._getMatrix(Mc,te.workingColorSpace,i);const t=`mat3( ${Mc.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+x0(i.getShaderSource(t),a)}else return s}function M0(i,t){const e=y0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function S0(i,t){let e;switch(t){case ph:e="Linear";break;case mh:e="Reinhard";break;case gh:e="Cineon";break;case sl:e="ACESFilmic";break;case vh:e="AgX";break;case _h:e="Neutral";break;case $u:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ar=new D;function w0(){te.getLuminanceCoefficients(Ar);const i=Ar.x.toFixed(4),t=Ar.y.toFixed(4),e=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function E0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Xs(i){return i!==""}function wc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const A0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(i){return i.replace(A0,R0)}const C0=new Map;function R0(i,t){let e=Zt[t];if(e===void 0){const n=C0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wo(e)}const P0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(i){return i.replace(P0,L0)}function L0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function D0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===il?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function I0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case _s:t="ENVMAP_TYPE_CUBE";break;case ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function U0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _s:t="ENVMAP_MODE_REFRACTION";break}return t}function N0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fh:t="ENVMAP_BLENDING_MULTIPLY";break;case qu:t="ENVMAP_BLENDING_MIX";break;case Yu:t="ENVMAP_BLENDING_ADD";break}return t}function F0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function O0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=D0(e),c=I0(e),h=U0(e),f=N0(e),u=F0(e),d=b0(e),g=E0(r),_=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),p.length>0&&(p+=`
`)):(m=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),p=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ni?S0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,M0("linearToOutputTexel",e.outputColorSpace),w0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Wo(a),a=wc(a,e),a=bc(a,e),o=Wo(o),o=wc(o,e),o=bc(o,e),a=Ec(a),o=Ec(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+a,v=y+p+o,R=yc(s,s.VERTEX_SHADER,x),A=yc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(P){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(R).trim(),q=s.getShaderInfoLog(A).trim();let Z=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,A);else{const Q=Sc(s,R,"vertex"),V=Sc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+Q+`
`+V)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||q==="")&&(H=!1);H&&(P.diagnostics={runnable:Z,programLog:O,vertexShader:{log:z,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(R),s.deleteShader(A),L=new Qr(s,_),w=T0(s,_)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,v0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=A,this}let B0=0;class z0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new k0(t),e.set(t,n)),n}}class k0{constructor(t){this.id=B0++,this.code=t,this.usedTimes=0}}function G0(i,t,e,n,s,r,a){const o=new Nh,l=new z0,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,P,O,z){const q=O.fog,Z=z.geometry,H=w.isMeshStandardMaterial?O.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),V=Q&&Q.mapping===ca?Q.image.height:null,lt=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,bt=ft!==void 0?ft.length:0;let B=0;Z.morphAttributes.position!==void 0&&(B=1),Z.morphAttributes.normal!==void 0&&(B=2),Z.morphAttributes.color!==void 0&&(B=3);let pt,G,j,ht;if(lt){const se=bn[lt];pt=se.vertexShader,G=se.fragmentShader}else pt=w.vertexShader,G=w.fragmentShader,l.update(w),j=l.getVertexShaderID(w),ht=l.getFragmentShaderID(w);const $=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Rt=z.isInstancedMesh===!0,Tt=z.isBatchedMesh===!0,zt=!!w.map,tt=!!w.matcap,at=!!Q,I=!!w.aoMap,Ct=!!w.lightMap,rt=!!w.bumpMap,Mt=!!w.normalMap,dt=!!w.displacementMap,kt=!!w.emissiveMap,xt=!!w.metalnessMap,C=!!w.roughnessMap,S=w.anisotropy>0,k=w.clearcoat>0,K=w.dispersion>0,it=w.iridescence>0,J=w.sheen>0,Pt=w.transmission>0,mt=S&&!!w.anisotropyMap,St=k&&!!w.clearcoatMap,$t=k&&!!w.clearcoatNormalMap,ot=k&&!!w.clearcoatRoughnessMap,Et=it&&!!w.iridescenceMap,Gt=it&&!!w.iridescenceThicknessMap,Ht=J&&!!w.sheenColorMap,wt=J&&!!w.sheenRoughnessMap,Jt=!!w.specularMap,Vt=!!w.specularColorMap,ne=!!w.specularIntensityMap,U=Pt&&!!w.transmissionMap,vt=Pt&&!!w.thicknessMap,Y=!!w.gradientMap,et=!!w.alphaMap,_t=w.alphaTest>0,nt=!!w.alphaHash,It=!!w.extensions;let oe=ni;w.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(oe=i.toneMapping);const Re={shaderID:lt,shaderType:w.type,shaderName:w.name,vertexShader:pt,fragmentShader:G,defines:w.defines,customVertexShaderID:j,customFragmentShaderID:ht,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&z._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&z.instanceColor!==null,instancingMorph:Rt&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:bs,alphaToCoverage:!!w.alphaToCoverage,map:zt,matcap:tt,envMap:at,envMapMode:at&&Q.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:Ct,bumpMap:rt,normalMap:Mt,displacementMap:u&&dt,emissiveMap:kt,normalMapObjectSpace:Mt&&w.normalMapType===Ph,normalMapTangentSpace:Mt&&w.normalMapType===Rh,metalnessMap:xt,roughnessMap:C,anisotropy:S,anisotropyMap:mt,clearcoat:k,clearcoatMap:St,clearcoatNormalMap:$t,clearcoatRoughnessMap:ot,dispersion:K,iridescence:it,iridescenceMap:Et,iridescenceThicknessMap:Gt,sheen:J,sheenColorMap:Ht,sheenRoughnessMap:wt,specularMap:Jt,specularColorMap:Vt,specularIntensityMap:ne,transmission:Pt,transmissionMap:U,thicknessMap:vt,gradientMap:Y,opaque:w.transparent===!1&&w.blending===hs&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:_t,alphaHash:nt,combine:w.combine,mapUv:zt&&_(w.map.channel),aoMapUv:I&&_(w.aoMap.channel),lightMapUv:Ct&&_(w.lightMap.channel),bumpMapUv:rt&&_(w.bumpMap.channel),normalMapUv:Mt&&_(w.normalMap.channel),displacementMapUv:dt&&_(w.displacementMap.channel),emissiveMapUv:kt&&_(w.emissiveMap.channel),metalnessMapUv:xt&&_(w.metalnessMap.channel),roughnessMapUv:C&&_(w.roughnessMap.channel),anisotropyMapUv:mt&&_(w.anisotropyMap.channel),clearcoatMapUv:St&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:wt&&_(w.sheenRoughnessMap.channel),specularMapUv:Jt&&_(w.specularMap.channel),specularColorMapUv:Vt&&_(w.specularColorMap.channel),specularIntensityMapUv:ne&&_(w.specularIntensityMap.channel),transmissionMapUv:U&&_(w.transmissionMap.channel),thicknessMapUv:vt&&_(w.thicknessMap.channel),alphaMapUv:et&&_(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Mt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(zt||et),fog:!!q,useFog:w.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ct,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:B,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:zt&&w.map.isVideoTexture===!0&&te.getTransfer(w.map.colorSpace)===he,decodeVideoTextureEmissive:kt&&w.emissiveMap.isVideoTexture===!0&&te.getTransfer(w.emissiveMap.colorSpace)===he,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===De,flipSided:w.side===ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:It&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&w.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(y(M,w),x(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){const M=g[w.type];let P;if(M){const O=bn[M];P=tr.clone(O.uniforms)}else P=w.uniforms;return P}function R(w,M){let P;for(let O=0,z=h.length;O<z;O++){const q=h[O];if(q.cacheKey===M){P=q,++P.usedTimes;break}}return P===void 0&&(P=new O0(i,M,w,r),h.push(P)),P}function A(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:L}}function H0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function V0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ac(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,g,_,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),t++,p}function o(f,u,d,g,_,m){const p=a(f,u,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,_,m){const p=a(f,u,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||V0),n.length>1&&n.sort(u||Ac),s.length>1&&s.sort(u||Ac)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function W0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Cc,i.set(n,[a])):s>=r.length?(a=new Cc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function X0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Dt};break;case"SpotLight":e={position:new D,direction:new D,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function q0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Y0=0;function $0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Z0(i){const t=new X0,e=q0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new jt,a=new jt;function o(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,y=0,x=0,v=0,R=0,A=0,T=0;c.sort($0);for(let w=0,M=c.length;w<M;w++){const P=c[w],O=P.color,z=P.intensity,q=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*z,f+=O.g*z,u+=O.b*z;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],z);T++}else if(P.isDirectionalLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,V=e.get(P);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=H,d++}else if(P.isSpotLight){const H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(O).multiplyScalar(z),H.distance=q,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[_]=H;const Q=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,Q.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=Q.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=Z,v++}_++}else if(P.isRectAreaLight){const H=t.get(P);H.color.copy(O).multiplyScalar(z),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=H,m++}else if(P.isPointLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const Q=P.shadow,V=e.get(P);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=H,g++}else if(P.isHemisphereLight){const H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(z),H.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==x||L.numSpotShadows!==v||L.numSpotMaps!==R||L.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=x,L.numSpotShadows=v,L.numSpotMaps=R,L.numLightProbes=T,n.version=Y0++)}function l(c,h){let f=0,u=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Rc(i){const t=new Z0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function K0(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Rc(i),t.set(s,[o])):r>=a.length?(o=new Rc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class J0 extends ri{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class j0 extends ri{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tg=`uniform sampler2D shadow_pass;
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
}`;function eg(i,t,e){let n=new fl;const s=new st,r=new st,a=new Se,o=new J0({depthPacking:Ju}),l=new j0,c={},h=e.maxTextureSize,f={[ii]:ze,[ze]:ii,[De]:De},u=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Q0,fragmentShader:tg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new fe;g.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ae(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let p=this.type;this.render=function(A,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(zn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const z=p!==Fn&&this.type===Fn,q=p===Fn&&this.type!==Fn;for(let Z=0,H=A.length;Z<H;Z++){const Q=A[Z],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const lt=V.getFrameExtents();if(s.multiply(lt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,V.mapSize.y=r.y)),V.map===null||z===!0||q===!0){const bt=this.type!==Fn?{minFilter:sn,magFilter:sn}:{};V.map!==null&&V.map.dispose(),V.map=new cn(s.x,s.y,bt),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ft=V.getViewportCount();for(let bt=0;bt<ft;bt++){const B=V.getViewport(bt);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),O.viewport(a),V.updateMatrices(Q,bt),n=V.getFrustum(),v(T,L,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===Fn&&y(V,L),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,P)};function y(A,T){const L=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new cn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,L,u,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,L,d,_,null)}function x(A,T,L,w){let M=null;const P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=M.uuid,z=T.uuid;let q=c[O];q===void 0&&(q={},c[O]=q);let Z=q[z];Z===void 0&&(Z=M.clone(),q[z]=Z,T.addEventListener("dispose",R)),M=Z}if(M.visible=T.visible,M.wireframe=T.wireframe,w===Fn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=i.properties.get(M);O.light=L}return M}function v(A,T,L,w,M){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Fn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const z=t.update(A),q=A.material;if(Array.isArray(q)){const Z=z.groups;for(let H=0,Q=Z.length;H<Q;H++){const V=Z[H],lt=q[V.materialIndex];if(lt&&lt.visible){const ft=x(A,lt,w,M);A.onBeforeShadow(i,A,T,L,z,ft,V),i.renderBufferDirect(L,null,z,ft,A,V),A.onAfterShadow(i,A,T,L,z,ft,V)}}}else if(q.visible){const Z=x(A,q,w,M);A.onBeforeShadow(i,A,T,L,z,Z,null),i.renderBufferDirect(L,null,z,Z,A,null),A.onAfterShadow(i,A,T,L,z,Z,null)}}const O=A.children;for(let z=0,q=O.length;z<q;z++)v(O[z],T,L,w,M)}function R(A){A.target.removeEventListener("dispose",R);for(const L in c){const w=c[L],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const ng={[ro]:ao,[oo]:ho,[lo]:uo,[gs]:co,[ao]:ro,[ho]:oo,[uo]:lo,[co]:gs};function ig(i,t){function e(){let U=!1;const vt=new Se;let Y=null;const et=new Se(0,0,0,0);return{setMask:function(_t){Y!==_t&&!U&&(i.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){U=_t},setClear:function(_t,nt,It,oe,Re){Re===!0&&(_t*=oe,nt*=oe,It*=oe),vt.set(_t,nt,It,oe),et.equals(vt)===!1&&(i.clearColor(_t,nt,It,oe),et.copy(vt))},reset:function(){U=!1,Y=null,et.set(-1,0,0,0)}}}function n(){let U=!1,vt=!1,Y=null,et=null,_t=null;return{setReversed:function(nt){if(vt!==nt){const It=t.get("EXT_clip_control");vt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const oe=_t;_t=null,this.setClear(oe)}vt=nt},getReversed:function(){return vt},setTest:function(nt){nt?$(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(nt){Y!==nt&&!U&&(i.depthMask(nt),Y=nt)},setFunc:function(nt){if(vt&&(nt=ng[nt]),et!==nt){switch(nt){case ro:i.depthFunc(i.NEVER);break;case ao:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case lo:i.depthFunc(i.EQUAL);break;case co:i.depthFunc(i.GEQUAL);break;case ho:i.depthFunc(i.GREATER);break;case uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=nt}},setLocked:function(nt){U=nt},setClear:function(nt){_t!==nt&&(vt&&(nt=1-nt),i.clearDepth(nt),_t=nt)},reset:function(){U=!1,Y=null,et=null,_t=null,vt=!1}}}function s(){let U=!1,vt=null,Y=null,et=null,_t=null,nt=null,It=null,oe=null,Re=null;return{setTest:function(se){U||(se?$(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(se){vt!==se&&!U&&(i.stencilMask(se),vt=se)},setFunc:function(se,Ze,Ue){(Y!==se||et!==Ze||_t!==Ue)&&(i.stencilFunc(se,Ze,Ue),Y=se,et=Ze,_t=Ue)},setOp:function(se,Ze,Ue){(nt!==se||It!==Ze||oe!==Ue)&&(i.stencilOp(se,Ze,Ue),nt=se,It=Ze,oe=Ue)},setLocked:function(se){U=se},setClear:function(se){Re!==se&&(i.clearStencil(se),Re=se)},reset:function(){U=!1,vt=null,Y=null,et=null,_t=null,nt=null,It=null,oe=null,Re=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,x=null,v=null,R=null,A=null,T=new Dt(0,0,0),L=0,w=!1,M=null,P=null,O=null,z=null,q=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Q=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Q>=2);let lt=null,ft={};const bt=i.getParameter(i.SCISSOR_BOX),B=i.getParameter(i.VIEWPORT),pt=new Se().fromArray(bt),G=new Se().fromArray(B);function j(U,vt,Y,et){const _t=new Uint8Array(4),nt=i.createTexture();i.bindTexture(U,nt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<Y;It++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(vt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return nt}const ht={};ht[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(gs),rt(!1),Mt(Fl),$(i.CULL_FACE),I(zn);function $(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ct(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Rt(U,vt){return f[U]!==vt?(i.bindFramebuffer(U,vt),f[U]=vt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=vt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Tt(U,vt){let Y=d,et=!1;if(U){Y=u.get(vt),Y===void 0&&(Y=[],u.set(vt,Y));const _t=U.textures;if(Y.length!==_t.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,It=_t.length;nt<It;nt++)Y[nt]=i.COLOR_ATTACHMENT0+nt;Y.length=_t.length,et=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,et=!0);et&&i.drawBuffers(Y)}function zt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const tt={[yi]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};tt[Lu]=i.MIN,tt[Du]=i.MAX;const at={[Iu]:i.ZERO,[Uu]:i.ONE,[Nu]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[zu]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Vu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Xu]:i.ONE_MINUS_CONSTANT_ALPHA};function I(U,vt,Y,et,_t,nt,It,oe,Re,se){if(U===zn){_===!0&&(ct(i.BLEND),_=!1);return}if(_===!1&&($(i.BLEND),_=!0),U!==Cu){if(U!==m||se!==w){if((p!==yi||v!==yi)&&(i.blendEquation(i.FUNC_ADD),p=yi,v=yi),se)switch(U){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,x=null,R=null,A=null,T.set(0,0,0),L=0,m=U,w=se}return}_t=_t||vt,nt=nt||Y,It=It||et,(vt!==p||_t!==v)&&(i.blendEquationSeparate(tt[vt],tt[_t]),p=vt,v=_t),(Y!==y||et!==x||nt!==R||It!==A)&&(i.blendFuncSeparate(at[Y],at[et],at[nt],at[It]),y=Y,x=et,R=nt,A=It),(oe.equals(T)===!1||Re!==L)&&(i.blendColor(oe.r,oe.g,oe.b,Re),T.copy(oe),L=Re),m=U,w=!1}function Ct(U,vt){U.side===De?ct(i.CULL_FACE):$(i.CULL_FACE);let Y=U.side===ze;vt&&(Y=!Y),rt(Y),U.blending===hs&&U.transparent===!1?I(zn):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const et=U.stencilWrite;o.setTest(et),et&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function Mt(U){U!==Eu?($(i.CULL_FACE),U!==P&&(U===Fl?i.cullFace(i.BACK):U===Tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),P=U}function dt(U){U!==O&&(H&&i.lineWidth(U),O=U)}function kt(U,vt,Y){U?($(i.POLYGON_OFFSET_FILL),(z!==vt||q!==Y)&&(i.polygonOffset(vt,Y),z=vt,q=Y)):ct(i.POLYGON_OFFSET_FILL)}function xt(U){U?$(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function C(U){U===void 0&&(U=i.TEXTURE0+Z-1),lt!==U&&(i.activeTexture(U),lt=U)}function S(U,vt,Y){Y===void 0&&(lt===null?Y=i.TEXTURE0+Z-1:Y=lt);let et=ft[Y];et===void 0&&(et={type:void 0,texture:void 0},ft[Y]=et),(et.type!==U||et.texture!==vt)&&(lt!==Y&&(i.activeTexture(Y),lt=Y),i.bindTexture(U,vt||ht[U]),et.type=U,et.texture=vt)}function k(){const U=ft[lt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){pt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),pt.copy(U))}function wt(U){G.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),G.copy(U))}function Jt(U,vt){let Y=c.get(vt);Y===void 0&&(Y=new WeakMap,c.set(vt,Y));let et=Y.get(U);et===void 0&&(et=i.getUniformBlockIndex(vt,U.name),Y.set(U,et))}function Vt(U,vt){const et=c.get(vt).get(U);l.get(vt)!==et&&(i.uniformBlockBinding(vt,et,U.__bindingPointIndex),l.set(vt,et))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,ft={},f={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,x=null,v=null,R=null,A=null,T=new Dt(0,0,0),L=0,w=!1,M=null,P=null,O=null,z=null,q=null,pt.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:ct,bindFramebuffer:Rt,drawBuffers:Tt,useProgram:zt,setBlending:I,setMaterial:Ct,setFlipSided:rt,setCullFace:Mt,setLineWidth:dt,setPolygonOffset:kt,setScissorTest:xt,activeTexture:C,bindTexture:S,unbindTexture:k,compressedTexImage2D:K,compressedTexImage3D:it,texImage2D:Et,texImage3D:Gt,updateUBOMapping:Jt,uniformBlockBinding:Vt,texStorage2D:$t,texStorage3D:ot,texSubImage2D:J,texSubImage3D:Pt,compressedTexSubImage2D:mt,compressedTexSubImage3D:St,scissor:Ht,viewport:wt,reset:ne}}function Pc(i,t,e,n){const s=sg(n);switch(e){case wh:return i*t;case Eh:return i*t;case Th:return i*t*2;case ll:return i*t/s.components*s.byteLength;case cl:return i*t/s.components*s.byteLength;case Ah:return i*t*2/s.components*s.byteLength;case hl:return i*t*2/s.components*s.byteLength;case bh:return i*t*3/s.components*s.byteLength;case We:return i*t*4/s.components*s.byteLength;case ul:return i*t*4/s.components*s.byteLength;case $r:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case xo:return Math.max(i,16)*Math.max(t,8)/4;case go:case _o:return Math.max(i,8)*Math.max(t,8)/2;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jr:case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ch:case zo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ko:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sg(i){switch(i){case Hn:case yh:return{byteLength:1,components:1};case Qs:case Mh:case Sn:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case Ti:case rl:case An:return{byteLength:4,components:1};case Sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function rg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return d?new OffscreenCanvas(C,S):sa("canvas")}function _(C,S,k){let K=1;const it=xt(C);if((it.width>k||it.height>k)&&(K=k/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const J=Math.floor(K*it.width),Pt=Math.floor(K*it.height);f===void 0&&(f=g(J,Pt));const mt=S?g(J,Pt):f;return mt.width=J,mt.height=Pt,mt.getContext("2d").drawImage(C,0,0,J,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+Pt+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,S,k,K,it=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=S;if(S===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),S===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),S===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),S===i.RGBA){const Pt=it?ha:te.getTransfer(K);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Pt===he?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(C,S){let k;return C?S===null||S===Ti||S===xs?k=i.DEPTH24_STENCIL8:S===An?k=i.DEPTH32F_STENCIL8:S===Qs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ti||S===xs?k=i.DEPTH_COMPONENT24:S===An?k=i.DEPTH_COMPONENT32F:S===Qs&&(k=i.DEPTH_COMPONENT16),k}function R(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==sn&&C.minFilter!==$e?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function A(C){const S=C.target;S.removeEventListener("dispose",A),L(S),S.isVideoTexture&&h.delete(S)}function T(C){const S=C.target;S.removeEventListener("dispose",T),M(S)}function L(C){const S=n.get(C);if(S.__webglInit===void 0)return;const k=C.source,K=u.get(k);if(K){const it=K[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(C),Object.keys(K).length===0&&u.delete(k)}n.remove(C)}function w(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const k=C.source,K=u.get(k);delete K[S.__cacheKey],a.memory.textures--}function M(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let it=0;it<S.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(S.__webglFramebuffer[K][it]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=C.textures;for(let K=0,it=k.length;K<it;K++){const J=n.get(k[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(k[K])}n.remove(C)}let P=0;function O(){P=0}function z(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function q(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Z(C,S){const k=n.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(k,C,S);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function H(C,S){const k=n.get(C);if(C.version>0&&k.__version!==C.version){G(k,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Q(C,S){const k=n.get(C);if(C.version>0&&k.__version!==C.version){G(k,C,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function V(C,S){const k=n.get(C);if(C.version>0&&k.__version!==C.version){j(k,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}const lt={[js]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},ft={[sn]:i.NEAREST,[Zu]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},bt={[ju]:i.NEVER,[sd]:i.ALWAYS,[Qu]:i.LESS,[Lh]:i.LEQUAL,[td]:i.EQUAL,[id]:i.GEQUAL,[ed]:i.GREATER,[nd]:i.NOTEQUAL};function B(C,S){if(S.type===An&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===$e||S.magFilter===ma||S.magFilter===or||S.magFilter===Tn||S.minFilter===$e||S.minFilter===ma||S.minFilter===or||S.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,lt[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,lt[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,lt[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ft[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ft[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==or&&S.minFilter!==Tn||S.type===An&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function pt(C,S){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",A));const K=S.source;let it=u.get(K);it===void 0&&(it={},u.set(K,it));const J=q(S);if(J!==C.__cacheKey){it[J]===void 0&&(it[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),it[J].usedTimes++;const Pt=it[C.__cacheKey];Pt!==void 0&&(it[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&w(S)),C.__cacheKey=J,C.__webglTexture=it[J].texture}return k}function G(C,S,k){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);const it=pt(C,S),J=S.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+k);const Pt=n.get(J);if(J.version!==Pt.__version||it===!0){e.activeTexture(i.TEXTURE0+k);const mt=te.getPrimaries(te.workingColorSpace),St=S.colorSpace===ei?null:te.getPrimaries(S.colorSpace),$t=S.colorSpace===ei||mt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ot=_(S.image,!1,s.maxTextureSize);ot=kt(S,ot);const Et=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type);let Ht=x(S.internalFormat,Et,Gt,S.colorSpace,S.isVideoTexture);B(K,S);let wt;const Jt=S.mipmaps,Vt=S.isVideoTexture!==!0,ne=Pt.__version===void 0||it===!0,U=J.dataReady,vt=R(S,ot);if(S.isDepthTexture)Ht=v(S.format===ys,S.type),ne&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Ht,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Ht,ot.width,ot.height,0,Et,Gt,null));else if(S.isDataTexture)if(Jt.length>0){Vt&&ne&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,Jt[0].width,Jt[0].height);for(let Y=0,et=Jt.length;Y<et;Y++)wt=Jt[Y],Vt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,Et,Gt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,wt.width,wt.height,0,Et,Gt,wt.data);S.generateMipmaps=!1}else Vt?(ne&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,ot.width,ot.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Et,Gt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,ot.width,ot.height,0,Et,Gt,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Vt&&ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ht,Jt[0].width,Jt[0].height,ot.depth);for(let Y=0,et=Jt.length;Y<et;Y++)if(wt=Jt[Y],S.format!==We)if(Et!==null)if(Vt){if(U)if(S.layerUpdates.size>0){const _t=Pc(wt.width,wt.height,S.format,S.type);for(const nt of S.layerUpdates){const It=wt.data.subarray(nt*_t/wt.data.BYTES_PER_ELEMENT,(nt+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,nt,wt.width,wt.height,1,Et,It)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,ot.depth,Et,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,wt.width,wt.height,ot.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,ot.depth,Et,Gt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,wt.width,wt.height,ot.depth,0,Et,Gt,wt.data)}else{Vt&&ne&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,Jt[0].width,Jt[0].height);for(let Y=0,et=Jt.length;Y<et;Y++)wt=Jt[Y],S.format!==We?Et!==null?Vt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,Et,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ht,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,Et,Gt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,wt.width,wt.height,0,Et,Gt,wt.data)}else if(S.isDataArrayTexture)if(Vt){if(ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ht,ot.width,ot.height,ot.depth),U)if(S.layerUpdates.size>0){const Y=Pc(ot.width,ot.height,S.format,S.type);for(const et of S.layerUpdates){const _t=ot.data.subarray(et*Y/ot.data.BYTES_PER_ELEMENT,(et+1)*Y/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,Et,Gt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Et,Gt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,ot.width,ot.height,ot.depth,0,Et,Gt,ot.data);else if(S.isData3DTexture)Vt?(ne&&e.texStorage3D(i.TEXTURE_3D,vt,Ht,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Et,Gt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,ot.width,ot.height,ot.depth,0,Et,Gt,ot.data);else if(S.isFramebufferTexture){if(ne)if(Vt)e.texStorage2D(i.TEXTURE_2D,vt,Ht,ot.width,ot.height);else{let Y=ot.width,et=ot.height;for(let _t=0;_t<vt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ht,Y,et,0,Et,Gt,null),Y>>=1,et>>=1}}else if(Jt.length>0){if(Vt&&ne){const Y=xt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,vt,Ht,Y.width,Y.height)}for(let Y=0,et=Jt.length;Y<et;Y++)wt=Jt[Y],Vt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Et,Gt,wt):e.texImage2D(i.TEXTURE_2D,Y,Ht,Et,Gt,wt);S.generateMipmaps=!1}else if(Vt){if(ne){const Y=xt(ot);e.texStorage2D(i.TEXTURE_2D,vt,Ht,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Gt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Et,Gt,ot);m(S)&&p(K),Pt.__version=J.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function j(C,S,k){if(S.image.length!==6)return;const K=pt(C,S),it=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);const J=n.get(it);if(it.version!==J.__version||K===!0){e.activeTexture(i.TEXTURE0+k);const Pt=te.getPrimaries(te.workingColorSpace),mt=S.colorSpace===ei?null:te.getPrimaries(S.colorSpace),St=S.colorSpace===ei||Pt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const $t=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,Et=[];for(let et=0;et<6;et++)!$t&&!ot?Et[et]=_(S.image[et],!0,s.maxCubemapSize):Et[et]=ot?S.image[et].image:S.image[et],Et[et]=kt(S,Et[et]);const Gt=Et[0],Ht=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),Jt=x(S.internalFormat,Ht,wt,S.colorSpace),Vt=S.isVideoTexture!==!0,ne=J.__version===void 0||K===!0,U=it.dataReady;let vt=R(S,Gt);B(i.TEXTURE_CUBE_MAP,S);let Y;if($t){Vt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Jt,Gt.width,Gt.height);for(let et=0;et<6;et++){Y=Et[et].mipmaps;for(let _t=0;_t<Y.length;_t++){const nt=Y[_t];S.format!==We?Ht!==null?Vt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,nt.width,nt.height,Ht,nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,Jt,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,nt.width,nt.height,Ht,wt,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,Jt,nt.width,nt.height,0,Ht,wt,nt.data)}}}else{if(Y=S.mipmaps,Vt&&ne){Y.length>0&&vt++;const et=xt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Jt,et.width,et.height)}for(let et=0;et<6;et++)if(ot){Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Et[et].width,Et[et].height,Ht,wt,Et[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,Et[et].width,Et[et].height,0,Ht,wt,Et[et].data);for(let _t=0;_t<Y.length;_t++){const It=Y[_t].image[et].image;Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,It.width,It.height,Ht,wt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,Jt,It.width,It.height,0,Ht,wt,It.data)}}else{Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ht,wt,Et[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,Ht,wt,Et[et]);for(let _t=0;_t<Y.length;_t++){const nt=Y[_t];Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,Ht,wt,nt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,Jt,Ht,wt,nt.image[et])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),J.__version=it.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ht(C,S,k,K,it,J){const Pt=r.convert(k.format,k.colorSpace),mt=r.convert(k.type),St=x(k.internalFormat,Pt,mt,k.colorSpace),$t=n.get(S),ot=n.get(k);if(ot.__renderTarget=S,!$t.__hasExternalTextures){const Et=Math.max(1,S.width>>J),Gt=Math.max(1,S.height>>J);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,J,St,Et,Gt,S.depth,0,Pt,mt,null):e.texImage2D(it,J,St,Et,Gt,0,Pt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,it,ot.__webglTexture,0,rt(S)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,it,ot.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(C,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const K=S.depthTexture,it=K&&K.isDepthTexture?K.type:null,J=v(S.stencilBuffer,it),Pt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=rt(S);Mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,J,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,C)}else{const K=S.textures;for(let it=0;it<K.length;it++){const J=K[it],Pt=r.convert(J.format,J.colorSpace),mt=r.convert(J.type),St=x(J.internalFormat,Pt,mt,J.colorSpace),$t=rt(S);k&&Mt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,St,S.width,S.height):Mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,St,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,St,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);const it=K.__webglTexture,J=rt(S);if(S.depthTexture.format===us)Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(S.depthTexture.format===ys)Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Rt(C){const S=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=K}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ct(S.__webglFramebuffer,C)}else if(k){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),$(S.__webglDepthbuffer[K],C,!1);else{const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),$(S.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(C,S,k){const K=n.get(C);S!==void 0&&ht(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Rt(C)}function zt(C){const S=C.texture,k=n.get(C),K=n.get(S);C.addEventListener("dispose",T);const it=C.textures,J=C.isWebGLCubeRenderTarget===!0,Pt=it.length>1;if(Pt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,a.memory.textures++),J){k.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[mt]=[];for(let St=0;St<S.mipmaps.length;St++)k.__webglFramebuffer[mt][St]=i.createFramebuffer()}else k.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)k.__webglFramebuffer[mt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let mt=0,St=it.length;mt<St;mt++){const $t=n.get(it[mt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Mt(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const St=it[mt];k.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[mt]);const $t=r.convert(St.format,St.colorSpace),ot=r.convert(St.type),Et=x(St.internalFormat,$t,ot,St.colorSpace,C.isXRRenderTarget===!0),Gt=rt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Et,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,k.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),$(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),B(i.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)ht(k.__webglFramebuffer[mt][St],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,St);else ht(k.__webglFramebuffer[mt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let mt=0,St=it.length;mt<St;mt++){const $t=it[mt],ot=n.get($t);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),B(i.TEXTURE_2D,$t),ht(k.__webglFramebuffer,C,$t,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),m($t)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,K.__webglTexture),B(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)ht(k.__webglFramebuffer[St],C,S,i.COLOR_ATTACHMENT0,mt,St);else ht(k.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,mt,0);m(S)&&p(mt),e.unbindTexture()}C.depthBuffer&&Rt(C)}function tt(C){const S=C.textures;for(let k=0,K=S.length;k<K;k++){const it=S[k];if(m(it)){const J=y(C),Pt=n.get(it).__webglTexture;e.bindTexture(J,Pt),p(J),e.unbindTexture()}}}const at=[],I=[];function Ct(C){if(C.samples>0){if(Mt(C)===!1){const S=C.textures,k=C.width,K=C.height;let it=i.COLOR_BUFFER_BIT;const J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(C),mt=S.length>1;if(mt)for(let St=0;St<S.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let St=0;St<S.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[St]);const $t=n.get(S[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,k,K,0,0,k,K,it,i.NEAREST),l===!0&&(at.length=0,I.length=0,at.push(i.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(at.push(J),I.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let St=0;St<S.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[St]);const $t=n.get(S[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function rt(C){return Math.min(s.maxSamples,C.samples)}function Mt(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function dt(C){const S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function kt(C,S){const k=C.colorSpace,K=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==bs&&k!==ei&&(te.getTransfer(k)===he?(K!==We||it!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=Tt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Mt}function ag(i,t){function e(n,s=ei){let r;const a=te.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===bh)return i.RGB;if(n===We)return i.RGBA;if(n===Eh)return i.LUMINANCE;if(n===Th)return i.LUMINANCE_ALPHA;if(n===us)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===Ah)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===$r||n===Zr||n===Kr||n===Jr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===vo||n===_o||n===xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yo||n===Mo||n===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yo||n===Mo)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wo||n===bo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Po||n===Lo||n===Do||n===Io||n===Uo||n===No||n===Fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Io)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===No)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jr||n===Oo||n===Bo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jr)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ch||n===zo||n===ko||n===Go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class og extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ee extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lg={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hg=`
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

}`;class ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Te({vertexShader:cg,fragmentShader:hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dg extends Es{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null;const _=new ug,m=e.getContextAttributes();let p=null,y=null;const x=[],v=[],R=new st;let A=null;const T=new Ve;T.viewport=new Se;const L=new Ve;L.viewport=new Se;const w=[T,L],M=new og;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let j=x[G];return j===void 0&&(j=new Wa,x[G]=j),j.getTargetRaySpace()},this.getControllerGrip=function(G){let j=x[G];return j===void 0&&(j=new Wa,x[G]=j),j.getGripSpace()},this.getHand=function(G){let j=x[G];return j===void 0&&(j=new Wa,x[G]=j),j.getHandSpace()};function z(G){const j=v.indexOf(G.inputSource);if(j===-1)return;const ht=x[j];ht!==void 0&&(ht.update(G.inputSource,G.frame,c||a),ht.dispatchEvent({type:G.type,data:G.inputSource}))}function q(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Z);for(let G=0;G<x.length;G++){const j=v[G];j!==null&&(v[G]=null,x[G].disconnect(j))}P=null,O=null,_.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,y=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new cn(d.framebufferWidth,d.framebufferHeight,{format:We,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ht=null,$=null;m.depth&&($=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?ys:us,ht=m.stencil?xs:Ti);const ct={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new cn(u.textureWidth,u.textureHeight,{format:We,type:Hn,depthTexture:new Xh(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(G){for(let j=0;j<G.removed.length;j++){const ht=G.removed[j],$=v.indexOf(ht);$>=0&&(v[$]=null,x[$].disconnect(ht))}for(let j=0;j<G.added.length;j++){const ht=G.added[j];let $=v.indexOf(ht);if($===-1){for(let Rt=0;Rt<x.length;Rt++)if(Rt>=v.length){v.push(ht),$=Rt;break}else if(v[Rt]===null){v[Rt]=ht,$=Rt;break}if($===-1)break}const ct=x[$];ct&&ct.connect(ht)}}const H=new D,Q=new D;function V(G,j,ht){H.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(ht.matrixWorld);const $=H.distanceTo(Q),ct=j.projectionMatrix.elements,Rt=ht.projectionMatrix.elements,Tt=ct[14]/(ct[10]-1),zt=ct[14]/(ct[10]+1),tt=(ct[9]+1)/ct[5],at=(ct[9]-1)/ct[5],I=(ct[8]-1)/ct[0],Ct=(Rt[8]+1)/Rt[0],rt=Tt*I,Mt=Tt*Ct,dt=$/(-I+Ct),kt=dt*-I;if(j.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(kt),G.translateZ(dt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ct[10]===-1)G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const xt=Tt+dt,C=zt+dt,S=rt-kt,k=Mt+($-kt),K=tt*zt/C*xt,it=at*zt/C*xt;G.projectionMatrix.makePerspective(S,k,K,it,xt,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function lt(G,j){j===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(j.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let j=G.near,ht=G.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(ht=_.depthFar)),M.near=L.near=T.near=j,M.far=L.far=T.far=ht,(P!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,O=M.far),T.layers.mask=G.layers.mask|2,L.layers.mask=G.layers.mask|4,M.layers.mask=T.layers.mask|L.layers.mask;const $=G.parent,ct=M.cameras;lt(M,$);for(let Rt=0;Rt<ct.length;Rt++)lt(ct[Rt],$);ct.length===2?V(M,T,L):M.projectionMatrix.copy(T.projectionMatrix),ft(G,M,$)};function ft(G,j,ht){ht===null?G.matrix.copy(j.matrixWorld):(G.matrix.copy(ht.matrixWorld),G.matrix.invert(),G.matrix.multiply(j.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ia*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let bt=null;function B(G,j){if(h=j.getViewerPose(c||a),g=j,h!==null){const ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let $=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,$=!0);for(let Rt=0;Rt<ht.length;Rt++){const Tt=ht[Rt];let zt=null;if(d!==null)zt=d.getViewport(Tt);else{const at=f.getViewSubImage(u,Tt);zt=at.viewport,Rt===0&&(t.setRenderTargetTextures(y,at.colorTexture,u.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(y))}let tt=w[Rt];tt===void 0&&(tt=new Ve,tt.layers.enable(Rt),tt.viewport=new Se,w[Rt]=tt),tt.matrix.fromArray(Tt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Tt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(zt.x,zt.y,zt.width,zt.height),Rt===0&&(M.matrix.copy(tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),$===!0&&M.cameras.push(tt)}const ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){const Rt=f.getDepthInformation(ht[0]);Rt&&Rt.isValid&&Rt.texture&&_.init(t,Rt,s.renderState)}}for(let ht=0;ht<x.length;ht++){const $=v[ht],ct=x[ht];$!==null&&ct!==void 0&&ct.update($,j,c||a)}bt&&bt(G,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const pt=new Wh;pt.setAnimationLoop(B),this.setAnimationLoop=function(G){bt=G},this.dispose=function(){}}}const fi=new un,fg=new jt;function pg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,v=y.envMapRotation;x&&(m.envMap.value=x,fi.copy(v),fi.x*=-1,fi.y*=-1,fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(fi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function c(y,x){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));const R=x.program;n.updateUBOMapping(y,R);const A=t.render.frame;r[y.id]!==A&&(u(y),r[y.id]=A)}function h(y){const x=f();y.__bindingPointIndex=x;const v=i.createBuffer(),R=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=s[y.id],v=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,T=v.length;A<T;A++){const L=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,M=L.length;w<M;w++){const P=L[w];if(d(P,A,w,R)===!0){const O=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let Z=0;Z<z.length;Z++){const H=z[Z],Q=_(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,O+q,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,q),q+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,v,R){const A=y.value,T=x+"_"+v;if(R[T]===void 0)return typeof A=="number"||typeof A=="boolean"?R[T]=A:R[T]=A.clone(),!0;{const L=R[T];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return R[T]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(y){const x=y.uniforms;let v=0;const R=16;for(let T=0,L=x.length;T<L;T++){const w=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,P=w.length;M<P;M++){const O=w[M],z=Array.isArray(O.value)?O.value:[O.value];for(let q=0,Z=z.length;q<Z;q++){const H=z[q],Q=_(H),V=v%R,lt=V%Q.boundary,ft=V+lt;v+=lt,ft!==0&&R-ft<Q.storage&&(v+=R-ft),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=Q.storage}}}const A=v%R;return A>0&&(v+=R-A),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class gg{constructor(t={}){const{canvas:e=ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=ni,this.toneMappingExposure=1;const v=this;let R=!1,A=0,T=0,L=null,w=-1,M=null;const P=new Se,O=new Se;let z=null;const q=new Dt(0);let Z=0,H=e.width,Q=e.height,V=1,lt=null,ft=null;const bt=new Se(0,0,H,Q),B=new Se(0,0,H,Q);let pt=!1;const G=new fl;let j=!1,ht=!1;const $=new jt,ct=new jt,Rt=new D,Tt=new Se,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function at(){return L===null?V:1}let I=n;function Ct(b,N){return e.getContext(b,N)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nl}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",nt,!1),I===null){const N="webgl2";if(I=Ct(N,b),I===null)throw Ct(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let rt,Mt,dt,kt,xt,C,S,k,K,it,J,Pt,mt,St,$t,ot,Et,Gt,Ht,wt,Jt,Vt,ne,U;function vt(){rt=new Mm(I),rt.init(),Vt=new ag(I,rt),Mt=new mm(I,rt,t,Vt),dt=new ig(I,rt),Mt.reverseDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),kt=new bm(I),xt=new H0,C=new rg(I,rt,dt,xt,Mt,Vt,kt),S=new vm(v),k=new ym(v),K=new Pd(I),ne=new fm(I,K),it=new Sm(I,K,kt,ne),J=new Tm(I,it,K,kt),Ht=new Em(I,Mt,C),ot=new gm(xt),Pt=new G0(v,S,k,rt,Mt,ne,ot),mt=new pg(v,xt),St=new W0,$t=new K0(rt),Gt=new dm(v,S,k,dt,J,d,l),Et=new eg(v,J,Mt),U=new mg(I,kt,Mt,dt),wt=new pm(I,rt,kt),Jt=new wm(I,rt,kt),kt.programs=Pt.programs,v.capabilities=Mt,v.extensions=rt,v.properties=xt,v.renderLists=St,v.shadowMap=Et,v.state=dt,v.info=kt}vt();const Y=new dg(v,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(H,Q,!1))},this.getSize=function(b){return b.set(H,Q)},this.setSize=function(b,N,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,Q=N,e.width=Math.floor(b*V),e.height=Math.floor(N*V),W===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(H*V,Q*V).floor()},this.setDrawingBufferSize=function(b,N,W){H=b,Q=N,V=W,e.width=Math.floor(b*W),e.height=Math.floor(N*W),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(bt)},this.setViewport=function(b,N,W,X){b.isVector4?bt.set(b.x,b.y,b.z,b.w):bt.set(b,N,W,X),dt.viewport(P.copy(bt).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(B)},this.setScissor=function(b,N,W,X){b.isVector4?B.set(b.x,b.y,b.z,b.w):B.set(b,N,W,X),dt.scissor(O.copy(B).multiplyScalar(V).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(b){dt.setScissorTest(pt=b)},this.setOpaqueSort=function(b){lt=b},this.setTransparentSort=function(b){ft=b},this.getClearColor=function(b){return b.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(b=!0,N=!0,W=!0){let X=0;if(b){let F=!1;if(L!==null){const ut=L.texture.format;F=ut===ul||ut===hl||ut===cl}if(F){const ut=L.texture.type,yt=ut===Hn||ut===Ti||ut===Qs||ut===xs||ut===al||ut===ol,Ut=Gt.getClearColor(),Nt=Gt.getClearAlpha(),Xt=Ut.r,qt=Ut.g,Ft=Ut.b;yt?(g[0]=Xt,g[1]=qt,g[2]=Ft,g[3]=Nt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Xt,_[1]=qt,_[2]=Ft,_[3]=Nt,I.clearBufferiv(I.COLOR,0,_))}else X|=I.COLOR_BUFFER_BIT}N&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),St.dispose(),$t.dispose(),xt.dispose(),S.dispose(),k.dispose(),J.dispose(),ne.dispose(),U.dispose(),Pt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Xn),Y.removeEventListener("sessionend",Rs),Ke.stop()};function et(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const b=kt.autoReset,N=Et.enabled,W=Et.autoUpdate,X=Et.needsUpdate,F=Et.type;vt(),kt.autoReset=b,Et.enabled=N,Et.autoUpdate=W,Et.needsUpdate=X,Et.type=F}function nt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function It(b){const N=b.target;N.removeEventListener("dispose",It),oe(N)}function oe(b){Re(b),xt.remove(b)}function Re(b){const N=xt.get(b).programs;N!==void 0&&(N.forEach(function(W){Pt.releaseProgram(W)}),b.isShaderMaterial&&Pt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,W,X,F,ut){N===null&&(N=zt);const yt=F.isMesh&&F.matrixWorld.determinant()<0,Ut=yu(b,N,W,X,F);dt.setMaterial(X,yt);let Nt=W.index,Xt=1;if(X.wireframe===!0){if(Nt=it.getWireframeAttribute(W),Nt===void 0)return;Xt=2}const qt=W.drawRange,Ft=W.attributes.position;let ie=qt.start*Xt,pe=(qt.start+qt.count)*Xt;ut!==null&&(ie=Math.max(ie,ut.start*Xt),pe=Math.min(pe,(ut.start+ut.count)*Xt)),Nt!==null?(ie=Math.max(ie,0),pe=Math.min(pe,Nt.count)):Ft!=null&&(ie=Math.max(ie,0),pe=Math.min(pe,Ft.count));const ge=pe-ie;if(ge<0||ge===1/0)return;ne.setup(F,X,Ut,W,Nt);let Xe,le=wt;if(Nt!==null&&(Xe=K.get(Nt),le=Jt,le.setIndex(Xe)),F.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*at()),le.setMode(I.LINES)):le.setMode(I.TRIANGLES);else if(F.isLine){let Bt=X.linewidth;Bt===void 0&&(Bt=1),dt.setLineWidth(Bt*at()),F.isLineSegments?le.setMode(I.LINES):F.isLineLoop?le.setMode(I.LINE_LOOP):le.setMode(I.LINE_STRIP)}else F.isPoints?le.setMode(I.POINTS):F.isSprite&&le.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)le.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))le.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Bt=F._multiDrawStarts,Pn=F._multiDrawCounts,ce=F._multiDrawCount,fn=Nt?K.get(Nt).bytesPerElement:1,Fi=xt.get(X).currentProgram.getUniforms();for(let Je=0;Je<ce;Je++)Fi.setValue(I,"_gl_DrawID",Je),le.render(Bt[Je]/fn,Pn[Je])}else if(F.isInstancedMesh)le.renderInstances(ie,ge,F.count);else if(W.isInstancedBufferGeometry){const Bt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pn=Math.min(W.instanceCount,Bt);le.renderInstances(ie,ge,Pn)}else le.render(ie,ge)};function se(b,N,W){b.transparent===!0&&b.side===De&&b.forceSinglePass===!1?(b.side=ze,b.needsUpdate=!0,oi(b,N,W),b.side=ii,b.needsUpdate=!0,oi(b,N,W),b.side=De):oi(b,N,W)}this.compile=function(b,N,W=null){W===null&&(W=b),p=$t.get(W),p.init(N),x.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==W&&b.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const X=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ut=F.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){const Ut=ut[yt];se(Ut,W,F),X.add(Ut)}else se(ut,W,F),X.add(ut)}),x.pop(),p=null,X},this.compileAsync=function(b,N,W=null){const X=this.compile(b,N,W);return new Promise(F=>{function ut(){if(X.forEach(function(yt){xt.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){F(b);return}setTimeout(ut,10)}rt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Ze=null;function Ue(b){Ze&&Ze(b)}function Xn(){Ke.stop()}function Rs(){Ke.start()}const Ke=new Wh;Ke.setAnimationLoop(Ue),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(b){Ze=b,Y.setAnimationLoop(b),b===null?Ke.stop():Ke.start()},Y.addEventListener("sessionstart",Xn),Y.addEventListener("sessionend",Rs),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,L),p=$t.get(b,x.length),p.init(N),x.push(p),ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G.setFromProjectionMatrix(ct),ht=this.localClippingEnabled,j=ot.init(this.clippingPlanes,ht),m=St.get(b,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ut=v.xr.getDepthSensingMesh();ut!==null&&Ii(ut,N,-1/0,v.sortObjects)}Ii(b,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(lt,ft),tt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,tt&&Gt.addToRenderList(m,b),this.info.render.frame++,j===!0&&ot.beginShadows();const W=p.state.shadowsArray;Et.render(W,b,N),j===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const ut=N.cameras;if(F.length>0)for(let yt=0,Ut=ut.length;yt<Ut;yt++){const Nt=ut[yt];Ui(X,F,b,Nt)}tt&&Gt.render(b);for(let yt=0,Ut=ut.length;yt<Ut;yt++){const Nt=ut[yt];ai(m,b,Nt,Nt.viewport)}}else F.length>0&&Ui(X,F,b,N),tt&&Gt.render(b),ai(m,b,N);L!==null&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(v,b,N),ne.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],j===!0&&ot.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ii(b,N,W,X){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||G.intersectsSprite(b)){X&&Tt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ct);const yt=J.update(b),Ut=b.material;Ut.visible&&m.push(b,yt,Ut,W,Tt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||G.intersectsObject(b))){const yt=J.update(b),Ut=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Tt.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Tt.copy(yt.boundingSphere.center)),Tt.applyMatrix4(b.matrixWorld).applyMatrix4(ct)),Array.isArray(Ut)){const Nt=yt.groups;for(let Xt=0,qt=Nt.length;Xt<qt;Xt++){const Ft=Nt[Xt],ie=Ut[Ft.materialIndex];ie&&ie.visible&&m.push(b,yt,ie,W,Tt.z,Ft)}}else Ut.visible&&m.push(b,yt,Ut,W,Tt.z,null)}}const ut=b.children;for(let yt=0,Ut=ut.length;yt<Ut;yt++)Ii(ut[yt],N,W,X)}function ai(b,N,W,X){const F=b.opaque,ut=b.transmissive,yt=b.transparent;p.setupLightsView(W),j===!0&&ot.setGlobalState(v.clippingPlanes,W),X&&dt.viewport(P.copy(X)),F.length>0&&Ni(F,N,W),ut.length>0&&Ni(ut,N,W),yt.length>0&&Ni(yt,N,W),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Ui(b,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new cn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Sn:Hn,minFilter:Tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const ut=p.state.transmissionRenderTarget[X.id],yt=X.viewport||P;ut.setSize(yt.z,yt.w);const Ut=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(q),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Gt.render(W);const Nt=v.toneMapping;v.toneMapping=ni;const Xt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),j===!0&&ot.setGlobalState(v.clippingPlanes,X),Ni(b,W,X),C.updateMultisampleRenderTarget(ut),C.updateRenderTargetMipmap(ut),rt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ft=0,ie=N.length;Ft<ie;Ft++){const pe=N[Ft],ge=pe.object,Xe=pe.geometry,le=pe.material,Bt=pe.group;if(le.side===De&&ge.layers.test(X.layers)){const Pn=le.side;le.side=ze,le.needsUpdate=!0,Ps(ge,W,X,Xe,le,Bt),le.side=Pn,le.needsUpdate=!0,qt=!0}}qt===!0&&(C.updateMultisampleRenderTarget(ut),C.updateRenderTargetMipmap(ut))}v.setRenderTarget(Ut),v.setClearColor(q,Z),Xt!==void 0&&(X.viewport=Xt),v.toneMapping=Nt}function Ni(b,N,W){const X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ut=b.length;F<ut;F++){const yt=b[F],Ut=yt.object,Nt=yt.geometry,Xt=X===null?yt.material:X,qt=yt.group;Ut.layers.test(W.layers)&&Ps(Ut,N,W,Nt,Xt,qt)}}function Ps(b,N,W,X,F,ut){b.onBeforeRender(v,N,W,X,F,ut),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(v,N,W,X,b,ut),F.transparent===!0&&F.side===De&&F.forceSinglePass===!1?(F.side=ze,F.needsUpdate=!0,v.renderBufferDirect(W,N,X,F,b,ut),F.side=ii,F.needsUpdate=!0,v.renderBufferDirect(W,N,X,F,b,ut),F.side=De):v.renderBufferDirect(W,N,X,F,b,ut),b.onAfterRender(v,N,W,X,F,ut)}function oi(b,N,W){N.isScene!==!0&&(N=zt);const X=xt.get(b),F=p.state.lights,ut=p.state.shadowsArray,yt=F.state.version,Ut=Pt.getParameters(b,F.state,ut,N,W),Nt=Pt.getProgramCacheKey(Ut);let Xt=X.programs;X.environment=b.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(b.isMeshStandardMaterial?k:S).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Xt===void 0&&(b.addEventListener("dispose",It),Xt=new Map,X.programs=Xt);let qt=Xt.get(Nt);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===yt)return Ul(b,Ut),qt}else Ut.uniforms=Pt.getUniforms(b),b.onBeforeCompile(Ut,v),qt=Pt.acquireProgram(Ut,Nt),Xt.set(Nt,qt),X.uniforms=Ut.uniforms;const Ft=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ft.clippingPlanes=ot.uniform),Ul(b,Ut),X.needsLights=Su(b),X.lightsStateVersion=yt,X.needsLights&&(Ft.ambientLightColor.value=F.state.ambient,Ft.lightProbe.value=F.state.probe,Ft.directionalLights.value=F.state.directional,Ft.directionalLightShadows.value=F.state.directionalShadow,Ft.spotLights.value=F.state.spot,Ft.spotLightShadows.value=F.state.spotShadow,Ft.rectAreaLights.value=F.state.rectArea,Ft.ltc_1.value=F.state.rectAreaLTC1,Ft.ltc_2.value=F.state.rectAreaLTC2,Ft.pointLights.value=F.state.point,Ft.pointLightShadows.value=F.state.pointShadow,Ft.hemisphereLights.value=F.state.hemi,Ft.directionalShadowMap.value=F.state.directionalShadowMap,Ft.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ft.spotShadowMap.value=F.state.spotShadowMap,Ft.spotLightMatrix.value=F.state.spotLightMatrix,Ft.spotLightMap.value=F.state.spotLightMap,Ft.pointShadowMap.value=F.state.pointShadowMap,Ft.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=qt,X.uniformsList=null,qt}function Il(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Qr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Ul(b,N){const W=xt.get(b);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function yu(b,N,W,X,F){N.isScene!==!0&&(N=zt),C.resetTextureUnits();const ut=N.fog,yt=X.isMeshStandardMaterial?N.environment:null,Ut=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:bs,Nt=(X.isMeshStandardMaterial?k:S).get(X.envMap||yt),Xt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,pe=!!W.morphAttributes.color;let ge=ni;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ge=v.toneMapping);const Xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,le=Xe!==void 0?Xe.length:0,Bt=xt.get(X),Pn=p.state.lights;if(j===!0&&(ht===!0||b!==M)){const rn=b===M&&X.id===w;ot.setState(X,b,rn)}let ce=!1;X.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Pn.state.version||Bt.outputColorSpace!==Ut||F.isBatchedMesh&&Bt.batching===!1||!F.isBatchedMesh&&Bt.batching===!0||F.isBatchedMesh&&Bt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Bt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Bt.instancing===!1||!F.isInstancedMesh&&Bt.instancing===!0||F.isSkinnedMesh&&Bt.skinning===!1||!F.isSkinnedMesh&&Bt.skinning===!0||F.isInstancedMesh&&Bt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Bt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Bt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Bt.instancingMorph===!1&&F.morphTexture!==null||Bt.envMap!==Nt||X.fog===!0&&Bt.fog!==ut||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ot.numPlanes||Bt.numIntersection!==ot.numIntersection)||Bt.vertexAlphas!==Xt||Bt.vertexTangents!==qt||Bt.morphTargets!==Ft||Bt.morphNormals!==ie||Bt.morphColors!==pe||Bt.toneMapping!==ge||Bt.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Bt.__version=X.version);let fn=Bt.currentProgram;ce===!0&&(fn=oi(X,N,F));let Fi=!1,Je=!1,Ls=!1;const ve=fn.getUniforms(),wn=Bt.uniforms;if(dt.useProgram(fn.program)&&(Fi=!0,Je=!0,Ls=!0),X.id!==w&&(w=X.id,Je=!0),Fi||M!==b){dt.buffers.depth.getReversed()?($.copy(b.projectionMatrix),ld($),cd($),ve.setValue(I,"projectionMatrix",$)):ve.setValue(I,"projectionMatrix",b.projectionMatrix),ve.setValue(I,"viewMatrix",b.matrixWorldInverse);const qn=ve.map.cameraPosition;qn!==void 0&&qn.setValue(I,Rt.setFromMatrixPosition(b.matrixWorld)),Mt.logarithmicDepthBuffer&&ve.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Je=!0,Ls=!0)}if(F.isSkinnedMesh){ve.setOptional(I,F,"bindMatrix"),ve.setOptional(I,F,"bindMatrixInverse");const rn=F.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),ve.setValue(I,"boneTexture",rn.boneTexture,C))}F.isBatchedMesh&&(ve.setOptional(I,F,"batchingTexture"),ve.setValue(I,"batchingTexture",F._matricesTexture,C),ve.setOptional(I,F,"batchingIdTexture"),ve.setValue(I,"batchingIdTexture",F._indirectTexture,C),ve.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&ve.setValue(I,"batchingColorTexture",F._colorsTexture,C));const Ds=W.morphAttributes;if((Ds.position!==void 0||Ds.normal!==void 0||Ds.color!==void 0)&&Ht.update(F,W,fn),(Je||Bt.receiveShadow!==F.receiveShadow)&&(Bt.receiveShadow=F.receiveShadow,ve.setValue(I,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(wn.envMap.value=Nt,wn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(wn.envMapIntensity.value=N.environmentIntensity),Je&&(ve.setValue(I,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&Mu(wn,Ls),ut&&X.fog===!0&&mt.refreshFogUniforms(wn,ut),mt.refreshMaterialUniforms(wn,X,V,Q,p.state.transmissionRenderTarget[b.id]),Qr.upload(I,Il(Bt),wn,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Qr.upload(I,Il(Bt),wn,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(I,"center",F.center),ve.setValue(I,"modelViewMatrix",F.modelViewMatrix),ve.setValue(I,"normalMatrix",F.normalMatrix),ve.setValue(I,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const rn=X.uniformsGroups;for(let qn=0,Yn=rn.length;qn<Yn;qn++){const Nl=rn[qn];U.update(Nl,fn),U.bind(Nl,fn)}}return fn}function Mu(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Su(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,N,W){xt.get(b.texture).__webglTexture=N,xt.get(b.depthTexture).__webglTexture=W;const X=xt.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){const W=xt.get(b);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,W=0){L=b,A=N,T=W;let X=!0,F=null,ut=!1,yt=!1;if(b){const Nt=xt.get(b);if(Nt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Nt.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(Nt.__hasExternalTextures)C.rebindTextures(b,xt.get(b.texture).__webglTexture,xt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ft=b.depthTexture;if(Nt.__boundDepthTexture!==Ft){if(Ft!==null&&xt.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}const Xt=b.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(yt=!0);const qt=xt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qt[N])?F=qt[N][W]:F=qt[N],ut=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?F=xt.get(b).__webglMultisampledFramebuffer:Array.isArray(qt)?F=qt[W]:F=qt,P.copy(b.viewport),O.copy(b.scissor),z=b.scissorTest}else P.copy(bt).multiplyScalar(V).floor(),O.copy(B).multiplyScalar(V).floor(),z=pt;if(dt.bindFramebuffer(I.FRAMEBUFFER,F)&&X&&dt.drawBuffers(b,F),dt.viewport(P),dt.scissor(O),dt.setScissorTest(z),ut){const Nt=xt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Nt.__webglTexture,W)}else if(yt){const Nt=xt.get(b.texture),Xt=N||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nt.__webglTexture,W||0,Xt)}w=-1},this.readRenderTargetPixels=function(b,N,W,X,F,ut,yt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=xt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(Ut=Ut[yt]),Ut){dt.bindFramebuffer(I.FRAMEBUFFER,Ut);try{const Nt=b.texture,Xt=Nt.format,qt=Nt.type;if(!Mt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-X&&W>=0&&W<=b.height-F&&I.readPixels(N,W,X,F,Vt.convert(Xt),Vt.convert(qt),ut)}finally{const Nt=L!==null?xt.get(L).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(b,N,W,X,F,ut,yt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=xt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(Ut=Ut[yt]),Ut){const Nt=b.texture,Xt=Nt.format,qt=Nt.type;if(!Mt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-X&&W>=0&&W<=b.height-F){dt.bindFramebuffer(I.FRAMEBUFFER,Ut);const Ft=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ft),I.bufferData(I.PIXEL_PACK_BUFFER,ut.byteLength,I.STREAM_READ),I.readPixels(N,W,X,F,Vt.convert(Xt),Vt.convert(qt),0);const ie=L!==null?xt.get(L).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,ie);const pe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await od(I,pe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ft),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ut),I.deleteBuffer(Ft),I.deleteSync(pe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,W=0){b.isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);const X=Math.pow(2,-W),F=Math.floor(b.image.width*X),ut=Math.floor(b.image.height*X),yt=N!==null?N.x:0,Ut=N!==null?N.y:0;C.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,yt,Ut,F,ut),dt.unbindTexture()},this.copyTextureToTexture=function(b,N,W=null,X=null,F=0){b.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1],N=arguments[2],F=arguments[3]||0,W=null);let ut,yt,Ut,Nt,Xt,qt,Ft,ie,pe;const ge=b.isCompressedTexture?b.mipmaps[F]:b.image;W!==null?(ut=W.max.x-W.min.x,yt=W.max.y-W.min.y,Ut=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,Xt=W.min.y,qt=W.isBox3?W.min.z:0):(ut=ge.width,yt=ge.height,Ut=ge.depth||1,Nt=0,Xt=0,qt=0),X!==null?(Ft=X.x,ie=X.y,pe=X.z):(Ft=0,ie=0,pe=0);const Xe=Vt.convert(N.format),le=Vt.convert(N.type);let Bt;N.isData3DTexture?(C.setTexture3D(N,0),Bt=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),Bt=I.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),Bt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const Pn=I.getParameter(I.UNPACK_ROW_LENGTH),ce=I.getParameter(I.UNPACK_IMAGE_HEIGHT),fn=I.getParameter(I.UNPACK_SKIP_PIXELS),Fi=I.getParameter(I.UNPACK_SKIP_ROWS),Je=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ge.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ge.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Nt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qt);const Ls=b.isDataArrayTexture||b.isData3DTexture,ve=N.isDataArrayTexture||N.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const wn=xt.get(b),Ds=xt.get(N),rn=xt.get(wn.__renderTarget),qn=xt.get(Ds.__renderTarget);dt.bindFramebuffer(I.READ_FRAMEBUFFER,rn.__webglFramebuffer),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Yn=0;Yn<Ut;Yn++)Ls&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(b).__webglTexture,F,qt+Yn),b.isDepthTexture?(ve&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(N).__webglTexture,F,pe+Yn),I.blitFramebuffer(Nt,Xt,ut,yt,Ft,ie,ut,yt,I.DEPTH_BUFFER_BIT,I.NEAREST)):ve?I.copyTexSubImage3D(Bt,F,Ft,ie,pe+Yn,Nt,Xt,ut,yt):I.copyTexSubImage2D(Bt,F,Ft,ie,pe+Yn,Nt,Xt,ut,yt);dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ve?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Bt,F,Ft,ie,pe,ut,yt,Ut,Xe,le,ge.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Bt,F,Ft,ie,pe,ut,yt,Ut,Xe,ge.data):I.texSubImage3D(Bt,F,Ft,ie,pe,ut,yt,Ut,Xe,le,ge):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,F,Ft,ie,ut,yt,Xe,le,ge.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,F,Ft,ie,ge.width,ge.height,Xe,ge.data):I.texSubImage2D(I.TEXTURE_2D,F,Ft,ie,ut,yt,Xe,le,ge);I.pixelStorei(I.UNPACK_ROW_LENGTH,Pn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ce),I.pixelStorei(I.UNPACK_SKIP_PIXELS,fn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Je),F===0&&N.generateMipmaps&&I.generateMipmap(Bt),dt.unbindTexture()},this.copyTextureToTexture3D=function(b,N,W=null,X=null,F=0){return b.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,b=arguments[2],N=arguments[3],F=arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,W,X,F)},this.initRenderTarget=function(b){xt.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),dt.unbindTexture()},this.resetState=function(){A=0,T=0,L=null,dt.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class gl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new gl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vg extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _g{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ho,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new D;class ra{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=En(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=En(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=En(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=En(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ra(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class vl extends ri{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ji;const Os=new D,ji=new D,Qi=new D,ts=new st,Bs=new st,Kh=new jt,Cr=new D,zs=new D,Rr=new D,Lc=new st,Xa=new st,Dc=new st;class Jh extends we{constructor(t=new vl){if(super(),this.isSprite=!0,this.type="Sprite",Ji===void 0){Ji=new fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _g(e,5);Ji.setIndex([0,1,2,0,2,3]),Ji.setAttribute("position",new ra(n,3,0,!1)),Ji.setAttribute("uv",new ra(n,2,3,!1))}this.geometry=Ji,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),Kh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-Qi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Pr(Cr.set(-.5,-.5,0),Qi,a,ji,s,r),Pr(zs.set(.5,-.5,0),Qi,a,ji,s,r),Pr(Rr.set(.5,.5,0),Qi,a,ji,s,r),Lc.set(0,0),Xa.set(1,0),Dc.set(1,1);let o=t.ray.intersectTriangle(Cr,zs,Rr,!1,Os);if(o===null&&(Pr(zs.set(-.5,.5,0),Qi,a,ji,s,r),Xa.set(0,1),o=t.ray.intersectTriangle(Cr,Rr,zs,!1,Os),o===null))return;const l=t.ray.origin.distanceTo(Os);l<t.near||l>t.far||e.push({distance:l,point:Os.clone(),uv:ln.getInterpolation(Os,Cr,zs,Rr,Lc,Xa,Dc,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Pr(i,t,e,n,s,r){ts.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Bs.x=r*ts.x-s*ts.y,Bs.y=s*ts.x+r*ts.y):Bs.copy(ts),i.copy(t),i.x+=Bs.x,i.y+=Bs.y,i.applyMatrix4(Kh)}class sr extends ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=sn,h=sn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xo extends de{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const es=new jt,Ic=new jt,Lr=[],Uc=new Li,xg=new jt,ks=new ae,Gs=new Di;class fs extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Uc.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(Uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Gs.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,es),Ic.multiplyMatrices(n,es),ks.matrixWorld=Ic,ks.raycast(t,Lr);for(let a=0,o=Lr.length;a<o;a++){const l=Lr[a];l.instanceId=r,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(s*this.count),s,this.count,ll,An));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class jh extends ri{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const aa=new D,oa=new D,Nc=new jt,Hs=new dl,Dr=new Di,qa=new D,Fc=new D;class yg extends we{constructor(t=new fe,e=new jh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)aa.fromBufferAttribute(e,s-1),oa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=aa.distanceTo(oa);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(s),Dr.radius+=r,t.ray.intersectsSphere(Dr)===!1)return;Nc.copy(s).invert(),Hs.copy(t.ray).applyMatrix4(Nc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const p=h.getX(_),y=h.getX(_+1),x=Ir(this,t,Hs,l,p,y);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(d),p=Ir(this,t,Hs,l,_,m);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const p=Ir(this,t,Hs,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Ir(this,t,Hs,l,g-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ir(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(aa.fromBufferAttribute(a,s),oa.fromBufferAttribute(a,r),e.distanceSqToSegment(aa,oa,qa,Fc)>n)return;qa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(qa);if(!(l<t.near||l>t.far))return{distance:l,point:Fc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Oc=new D,Bc=new D;class Mg extends yg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Oc.fromBufferAttribute(e,s),Bc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Oc.distanceTo(Bc);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qh extends ri{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zc=new jt,qo=new dl,Ur=new Di,Nr=new D;class _l extends we{constructor(t=new fe,e=new Qh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,t.ray.intersectsSphere(Ur)===!1)return;zc.copy(s).invert(),qo.copy(t.ray).applyMatrix4(zc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,_=d;g<_;g++){const m=c.getX(g);Nr.fromBufferAttribute(f,m),kc(Nr,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,_=d;g<_;g++)Nr.fromBufferAttribute(f,g),kc(Nr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function kc(i,t,e,n,s,r,a){const o=qo.distanceSqToPoint(i);if(o<e){const l=new D;qo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Sg extends ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],a=[],o=new D,l=new jt;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xl extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wg extends xl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function yl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Fr=new D,Ya=new yl,$a=new yl,Za=new yl;class bg extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Fr.subVectors(s[0],s[1]).add(s[0]),c=Fr);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ya.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,_,m),$a.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,_,m),Za.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),$a.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Za.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ya.calc(l),$a.calc(l),Za.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Eg(i,t){const e=1-i;return e*e*t}function Tg(i,t){return 2*(1-i)*i*t}function Ag(i,t){return i*i*t}function qs(i,t,e,n){return Eg(i,t)+Tg(i,e)+Ag(i,n)}function Cg(i,t){const e=1-i;return e*e*e*t}function Rg(i,t){const e=1-i;return 3*e*e*i*t}function Pg(i,t){return 3*(1-i)*i*i*t}function Lg(i,t){return i*i*i*t}function Ys(i,t,e,n,s){return Cg(i,t)+Rg(i,e)+Pg(i,n)+Lg(i,s)}class tu extends Rn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dg extends Rn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y),Ys(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eu extends Rn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ig extends Rn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nu extends Rn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ug extends Rn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y),qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class iu extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Gc(o,l.x,c.x,h.x,f.x),Gc(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new st().fromArray(s))}return this}}var Yo=Object.freeze({__proto__:null,ArcCurve:wg,CatmullRomCurve3:bg,CubicBezierCurve:tu,CubicBezierCurve3:Dg,EllipseCurve:xl,LineCurve:eu,LineCurve3:Ig,QuadraticBezierCurve:nu,QuadraticBezierCurve3:Ug,SplineCurve:iu});class Ng extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Yo[s.type]().fromJSON(s))}return this}}class Hc extends Ng{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new eu(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new nu(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new tu(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new iu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new xl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class da extends fe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,f=new D,u=new st,d=new D,g=new D,_=new D;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=e;y++){const x=n+y*h*s,v=Math.sin(x),R=Math.cos(x);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*v,f.y=t[A].y,f.z=t[A].x*R,a.push(f.x,f.y,f.z),u.x=y/e,u.y=A/(t.length-1),o.push(u.x,u.y);const T=l[3*A+0]*v,L=l[3*A+1],w=l[3*A+0]*R;c.push(T,L,w)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const v=x+y*t.length,R=v,A=v+t.length,T=v+t.length+1,L=v+1;r.push(R,A,L),r.push(T,L,A)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.points,t.segments,t.phiStart,t.phiLength)}}class Ci extends fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let g=0;const _=[],m=n/2;let p=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(d,2));function y(){const v=new D,R=new D;let A=0;const T=(e-t)/n;for(let L=0;L<=r;L++){const w=[],M=L/r,P=M*(e-t)+t;for(let O=0;O<=s;O++){const z=O/s,q=z*l+o,Z=Math.sin(q),H=Math.cos(q);R.x=P*Z,R.y=-M*n+m,R.z=P*H,f.push(R.x,R.y,R.z),v.set(Z,T,H).normalize(),u.push(v.x,v.y,v.z),d.push(z,1-M),w.push(g++)}_.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){const M=_[w][L],P=_[w+1][L],O=_[w+1][L+1],z=_[w][L+1];(t>0||w!==0)&&(h.push(M,P,z),A+=3),(e>0||w!==r-1)&&(h.push(P,O,z),A+=3)}c.addGroup(p,A,0),p+=A}function x(v){const R=g,A=new st,T=new D;let L=0;const w=v===!0?t:e,M=v===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*M,0),u.push(0,M,0),d.push(.5,.5),g++;const P=g;for(let O=0;O<=s;O++){const q=O/s*l+o,Z=Math.cos(q),H=Math.sin(q);T.x=w*H,T.y=m*M,T.z=w*Z,f.push(T.x,T.y,T.z),u.push(0,M,0),A.x=Z*.5+.5,A.y=H*.5*M+.5,d.push(A.x,A.y),g++}for(let O=0;O<s;O++){const z=R+O,q=P+O;v===!0?h.push(q,q+1,z):h.push(q+1,q,z),L+=3}c.addGroup(p,L,v===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rr extends Ci{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new rr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ml extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new D,v=new D,R=new D;for(let A=0;A<e.length;A+=3)d(e[A+0],x),d(e[A+1],v),d(e[A+2],R),l(x,v,R,y)}function l(y,x,v,R){const A=R+1,T=[];for(let L=0;L<=A;L++){T[L]=[];const w=y.clone().lerp(v,L/A),M=x.clone().lerp(v,L/A),P=A-L;for(let O=0;O<=P;O++)O===0&&L===A?T[L][O]=w:T[L][O]=w.clone().lerp(M,O/P)}for(let L=0;L<A;L++)for(let w=0;w<2*(A-L)-1;w++){const M=Math.floor(w/2);w%2===0?(u(T[L][M+1]),u(T[L+1][M]),u(T[L][M])):(u(T[L][M+1]),u(T[L+1][M+1]),u(T[L+1][M]))}}function c(y){const x=new D;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const y=new D;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const v=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;a.push(v,1-R)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){const x=a[y+0],v=a[y+2],R=a[y+4],A=Math.max(x,v,R),T=Math.min(x,v,R);A>.9&&T<.1&&(x<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,x){const v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const y=new D,x=new D,v=new D,R=new D,A=new st,T=new st,L=new st;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),A.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),L.set(a[M+4],a[M+5]),R.copy(y).add(x).add(v).divideScalar(3);const P=m(R);_(A,M+0,y,P),_(T,M+2,x,P),_(L,M+4,v,P)}}function _(y,x,v,R){R<0&&y.x===1&&(a[x]=y.x-1),v.x===0&&v.z===0&&(a[x]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ml(t.vertices,t.indices,t.radius,t.details)}}class su extends Hc{constructor(t){super(t),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Hc().fromJSON(s))}return this}}const Fg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ru(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,u,d;if(n&&(r=Gg(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<o&&(o=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return er(r,a,e,o,l,d,0),a}};function ru(i,t,e,n,s){let r,a;if(s===jg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Vc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Vc(r,i[r],i[r+1],a);return a&&fa(a,a.next)&&(ir(a),a=a.next),a}function Ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fa(e,e.next)||Me(e.prev,e,e.next)===0)){if(ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function er(i,t,e,n,s,r,a){if(!i)return;!a&&r&&qg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Bg(i,n,s,r):Og(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ir(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zg(Ri(i),t,e),er(i,t,e,n,s,r,2)):a===2&&kg(i,t,e,n,s,r):er(Ri(i),t,e,n,s,r,1);break}}}function Og(i){const t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&ls(s,o,r,l,a,c,g.x,g.y)&&Me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bg(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Me(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,_=o>l?o>c?o:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,p=$o(d,g,t,e,n),y=$o(_,m,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&ls(o,h,l,f,c,u,x.x,x.y)&&Me(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ls(o,h,l,f,c,u,v.x,v.y)&&Me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&ls(o,h,l,f,c,u,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ls(o,h,l,f,c,u,v.x,v.y)&&Me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function zg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!fa(s,r)&&au(s,n,n.next,r)&&nr(s,r)&&nr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ir(n),ir(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function kg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zg(a,o)){let l=ou(a,o);a=Ri(a,a.next),l=Ri(l,l.next),er(a,t,e,n,s,r,0),er(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gg(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ru(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push($g(c));for(s.sort(Hg),r=0;r<s.length;r++)e=Vg(s[r],e);return e}function Hg(i,t){return i.x-t.x}function Vg(i,t){const e=Wg(i,t);if(!e)return t;const n=ou(e,i);return Ri(n,n.next),Ri(e,e.next)}function Wg(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ls(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),nr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Xg(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function Xg(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function qg(i,t,e,n){let s=i;do s.z===0&&(s.z=$o(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yg(s)}function Yg(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function $o(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ls(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Zg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kg(i,t)&&(nr(i,t)&&nr(t,i)&&Jg(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||fa(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fa(i,t){return i.x===t.x&&i.y===t.y}function au(i,t,e,n){const s=Br(Me(i,t,e)),r=Br(Me(i,t,n)),a=Br(Me(e,n,i)),o=Br(Me(e,n,t));return!!(s!==r&&a!==o||s===0&&Or(i,e,t)||r===0&&Or(i,n,t)||a===0&&Or(e,i,n)||o===0&&Or(e,t,n))}function Or(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Br(i){return i>0?1:i<0?-1:0}function Kg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&au(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function nr(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function Jg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ou(i,t){const e=new Zo(i.i,i.x,i.y),n=new Zo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vc(i,t,e,n){const s=new Zo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class $s{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return $s.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Wc(t),Xc(n,t);let a=t.length;e.forEach(Wc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Xc(n,e[l]);const o=Fg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Wc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Sl extends fe{constructor(t=new su([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Qg;let x,v=!1,R,A,T,L;p&&(x=p.getSpacedPoints(h),v=!0,u=!1,R=p.computeFrenetFrames(h,!1),A=new D,T=new D,L=new D),u||(m=0,d=0,g=0,_=0);const w=o.extractPoints(c);let M=w.shape;const P=w.holes;if(!$s.isClockWise(M)){M=M.reverse();for(let tt=0,at=P.length;tt<at;tt++){const I=P[tt];$s.isClockWise(I)&&(P[tt]=I.reverse())}}const z=$s.triangulateShape(M,P),q=M;for(let tt=0,at=P.length;tt<at;tt++){const I=P[tt];M=M.concat(I)}function Z(tt,at,I){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(at,I)}const H=M.length,Q=z.length;function V(tt,at,I){let Ct,rt,Mt;const dt=tt.x-at.x,kt=tt.y-at.y,xt=I.x-tt.x,C=I.y-tt.y,S=dt*dt+kt*kt,k=dt*C-kt*xt;if(Math.abs(k)>Number.EPSILON){const K=Math.sqrt(S),it=Math.sqrt(xt*xt+C*C),J=at.x-kt/K,Pt=at.y+dt/K,mt=I.x-C/it,St=I.y+xt/it,$t=((mt-J)*C-(St-Pt)*xt)/(dt*C-kt*xt);Ct=J+dt*$t-tt.x,rt=Pt+kt*$t-tt.y;const ot=Ct*Ct+rt*rt;if(ot<=2)return new st(Ct,rt);Mt=Math.sqrt(ot/2)}else{let K=!1;dt>Number.EPSILON?xt>Number.EPSILON&&(K=!0):dt<-Number.EPSILON?xt<-Number.EPSILON&&(K=!0):Math.sign(kt)===Math.sign(C)&&(K=!0),K?(Ct=-kt,rt=dt,Mt=Math.sqrt(S)):(Ct=dt,rt=kt,Mt=Math.sqrt(S/2))}return new st(Ct/Mt,rt/Mt)}const lt=[];for(let tt=0,at=q.length,I=at-1,Ct=tt+1;tt<at;tt++,I++,Ct++)I===at&&(I=0),Ct===at&&(Ct=0),lt[tt]=V(q[tt],q[I],q[Ct]);const ft=[];let bt,B=lt.concat();for(let tt=0,at=P.length;tt<at;tt++){const I=P[tt];bt=[];for(let Ct=0,rt=I.length,Mt=rt-1,dt=Ct+1;Ct<rt;Ct++,Mt++,dt++)Mt===rt&&(Mt=0),dt===rt&&(dt=0),bt[Ct]=V(I[Ct],I[Mt],I[dt]);ft.push(bt),B=B.concat(bt)}for(let tt=0;tt<m;tt++){const at=tt/m,I=d*Math.cos(at*Math.PI/2),Ct=g*Math.sin(at*Math.PI/2)+_;for(let rt=0,Mt=q.length;rt<Mt;rt++){const dt=Z(q[rt],lt[rt],Ct);$(dt.x,dt.y,-I)}for(let rt=0,Mt=P.length;rt<Mt;rt++){const dt=P[rt];bt=ft[rt];for(let kt=0,xt=dt.length;kt<xt;kt++){const C=Z(dt[kt],bt[kt],Ct);$(C.x,C.y,-I)}}}const pt=g+_;for(let tt=0;tt<H;tt++){const at=u?Z(M[tt],B[tt],pt):M[tt];v?(T.copy(R.normals[0]).multiplyScalar(at.x),A.copy(R.binormals[0]).multiplyScalar(at.y),L.copy(x[0]).add(T).add(A),$(L.x,L.y,L.z)):$(at.x,at.y,0)}for(let tt=1;tt<=h;tt++)for(let at=0;at<H;at++){const I=u?Z(M[at],B[at],pt):M[at];v?(T.copy(R.normals[tt]).multiplyScalar(I.x),A.copy(R.binormals[tt]).multiplyScalar(I.y),L.copy(x[tt]).add(T).add(A),$(L.x,L.y,L.z)):$(I.x,I.y,f/h*tt)}for(let tt=m-1;tt>=0;tt--){const at=tt/m,I=d*Math.cos(at*Math.PI/2),Ct=g*Math.sin(at*Math.PI/2)+_;for(let rt=0,Mt=q.length;rt<Mt;rt++){const dt=Z(q[rt],lt[rt],Ct);$(dt.x,dt.y,f+I)}for(let rt=0,Mt=P.length;rt<Mt;rt++){const dt=P[rt];bt=ft[rt];for(let kt=0,xt=dt.length;kt<xt;kt++){const C=Z(dt[kt],bt[kt],Ct);v?$(C.x,C.y+x[h-1].y,x[h-1].x+I):$(C.x,C.y,f+I)}}}G(),j();function G(){const tt=s.length/3;if(u){let at=0,I=H*at;for(let Ct=0;Ct<Q;Ct++){const rt=z[Ct];ct(rt[2]+I,rt[1]+I,rt[0]+I)}at=h+m*2,I=H*at;for(let Ct=0;Ct<Q;Ct++){const rt=z[Ct];ct(rt[0]+I,rt[1]+I,rt[2]+I)}}else{for(let at=0;at<Q;at++){const I=z[at];ct(I[2],I[1],I[0])}for(let at=0;at<Q;at++){const I=z[at];ct(I[0]+H*h,I[1]+H*h,I[2]+H*h)}}n.addGroup(tt,s.length/3-tt,0)}function j(){const tt=s.length/3;let at=0;ht(q,at),at+=q.length;for(let I=0,Ct=P.length;I<Ct;I++){const rt=P[I];ht(rt,at),at+=rt.length}n.addGroup(tt,s.length/3-tt,1)}function ht(tt,at){let I=tt.length;for(;--I>=0;){const Ct=I;let rt=I-1;rt<0&&(rt=tt.length-1);for(let Mt=0,dt=h+m*2;Mt<dt;Mt++){const kt=H*Mt,xt=H*(Mt+1),C=at+Ct+kt,S=at+rt+kt,k=at+rt+xt,K=at+Ct+xt;Rt(C,S,k,K)}}}function $(tt,at,I){l.push(tt),l.push(at),l.push(I)}function ct(tt,at,I){Tt(tt),Tt(at),Tt(I);const Ct=s.length/3,rt=y.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);zt(rt[0]),zt(rt[1]),zt(rt[2])}function Rt(tt,at,I,Ct){Tt(tt),Tt(at),Tt(Ct),Tt(at),Tt(I),Tt(Ct);const rt=s.length/3,Mt=y.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);zt(Mt[0]),zt(Mt[1]),zt(Mt[3]),zt(Mt[1]),zt(Mt[2]),zt(Mt[3])}function Tt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function zt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tv(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yo[s.type]().fromJSON(s)),new Sl(n,t.options)}}const Qg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-f),new st(u,1-g),new st(_,1-p)]:[new st(o,1-l),new st(h,1-f),new st(d,1-g),new st(m,1-p)]}};function tv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class wl extends Ml{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wl(t.radius,t.detail)}}class Ss extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new D,u=new D,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const A=R/e;f.x=-t*Math.cos(s+A*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(s+A*r)*Math.sin(a+x*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(A+v,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=h[p][y+1],v=h[p][y],R=h[p+1][y],A=h[p+1][y+1];(p!==0||a>0)&&d.push(x,v,A),(p!==n-1||l<Math.PI)&&d.push(v,R,A)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ev extends Te{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Kt extends ri{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qc extends Kt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class bl extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nv extends bl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ka=new jt,Yc=new D,$c=new D;class lu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Yc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yc),$c.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($c),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class iv extends lu{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ia*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class sv extends bl{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new iv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class rv extends lu{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class av extends bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new rv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ov{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Zc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Zc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nl);const cu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Cs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const lv=new pl(-1,1,1,-1,0,1);class cv extends fe{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}}const hv=new cv;class El{constructor(t){this._mesh=new ae(hv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class uv extends Cs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=tr.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new El(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Kc extends Cs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class dv extends Cs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class fv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uv(cu),this.copyPass.material.blending=zn,this.clock=new ov}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Kc!==void 0&&(a instanceof Kc?n=!0:a instanceof dv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const pv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class mv extends Cs{constructor(){super();const t=pv;this.uniforms=tr.clone(t.uniforms),this.material=new ev({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new El(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===he&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ph?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_h&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class gv extends Cs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Dt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const vv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ws extends Cs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new Dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,a,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new cn(r,a,{type:Sn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new cn(r,a,{type:Sn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=vv;this.highPassUniforms=tr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new st(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=cu;this.copyUniforms=tr.clone(h.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ms,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Dt,this.oldClearAlpha=1,this.basic=new Ai,this.fsQuad=new El(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ws.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ws.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Te({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Te({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ws.BlurDirectionX=new st(1,0);ws.BlurDirectionY=new st(0,1);const Ot=Math.PI/180,me=.514444,Pi=.3048,Tl=.00508,rs=9.80665,Jc=1.225,At=(i,t,e)=>i<t?t:i>e?e:i,_e=(i,t,e)=>i+(t-i)*e,_v=i=>i*i;function xe(i,t,e){const n=At((e-i)/(t-i),0,1);return n*n*(3-2*n)}const Ko=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function la(i){for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i}function ns(i,t){if(i<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(i<=t[e][0]){const[n,s]=t[e-1],[r,a]=t[e];return s+(a-s)*(i-n)/(r-n)}return t[t.length-1][1]}function Vn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function xv(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function zr(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function ar(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*r*(r*(r*6-15)+10),l=a*a*a*(a*(a*6-15)+10),c=zr(n,s,e),h=zr(n+1,s,e),f=zr(n,s+1,e),u=zr(n+1,s+1,e);return(c+(h-c)*o+(f-c)*l+(c-h-f+u)*o*l)*2-1}function _n(i,t,e,n=0){let s=.5,r=0,a=0;for(let o=0;o<e;o++)r+=s*ar(i,t,n+o*17),a+=s,i=i*2.03+11.7,t=t*2.03-5.3,s*=.5;return r/a}function jc(i,t,e,n=0){let s=.5,r=0,a=0,o=1;for(let l=0;l<e;l++){let c=1-Math.abs(ar(i,t,n+l*31));c*=c,r+=c*s*o,a+=s,o=At(c*1.6,0,1),i=i*2.07+3.1,t=t*2.07+7.9,s*=.5}return r/a}const qe=(i,t=0)=>ar(i,t*.37+.5,t);function Al(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new fe;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Qc(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);const g=Qc(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Qc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new de(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){const _=h.getComponent(u,g);o.setComponent(u+f,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function bi(i,t={}){const e=t.closed!==!1,n=i.length,s=i[0].length,r=e?s+1:s,a=new Float32Array(n*r*3),o=new Float32Array(n*r*2);for(let u=0;u<n;u++)for(let d=0;d<r;d++){const g=i[u][d%s],_=u*r+d;a[_*3]=g.x,a[_*3+1]=g.y,a[_*3+2]=g.z;const m=t.uv?t.uv(u,d,g):[u/(n-1),d/(r-1)];o[_*2]=m[0],o[_*2+1]=m[1]}const l=[];for(let u=0;u<n-1;u++)for(let d=0;d<r-1;d++){const g=u*r+d,_=g+1,m=g+r,p=m+1;l.push(g,m,_,_,m,p)}let c=new fe;if(c.setAttribute("position",new de(a,3)),c.setAttribute("uv",new de(o,2)),c.setIndex(l),c.computeVertexNormals(),e){const u=c.getAttribute("normal");for(let d=0;d<n;d++){const g=d*r,_=g+r-1,m=u.getX(g)+u.getX(_),p=u.getY(g)+u.getY(_),y=u.getZ(g)+u.getZ(_),x=Math.hypot(m,p,y)||1;u.setXYZ(g,m/x,p/x,y/x),u.setXYZ(_,m/x,p/x,y/x)}}const h=[c.toNonIndexed()],f=(u,d)=>{const g=new D;u.forEach(y=>g.add(y)),g.multiplyScalar(1/s);const _=[],m=[];for(let y=0;y<s;y++){const x=u[y],v=u[(y+1)%s];_.push(g.x,g.y,g.z,x.x,x.y,x.z,v.x,v.y,v.z);for(const R of[g,x,v]){const A=t.uv?t.uv(d,0,R):[0,0];m.push(A[0],A[1])}}const p=new fe;p.setAttribute("position",new ee(_,3)),p.setAttribute("uv",new ee(m,2)),p.computeVertexNormals(),h.push(p)};return t.capStart&&f(i[0],0),t.capEnd&&f(i[n-1],n-1),h.length>1?c=Al(h):c=h[0],c}function Lt(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=1,l=1){return new jt().compose(new D(i,t,e),new si().setFromEuler(new un(n,s,r)),new D(a,o,l))}class dn{constructor(){E(this,"map",new Map)}add(t,e,n){let s=t.index?t.toNonIndexed():t.clone();n&&s.applyMatrix4(n);for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&s.deleteAttribute(r);return s.getAttribute("uv")||s.setAttribute("uv",new de(new Float32Array(s.getAttribute("position").count*2),2)),s.getAttribute("normal")||s.computeVertexNormals(),this.map.has(e)||this.map.set(e,[]),this.map.get(e).push(s),this}build(t,e={}){const n=[];for(const[s,r]of this.map){const a=new ae(Al(r),s);r.forEach(o=>o.dispose()),a.castShadow=!!e.cast,a.receiveShadow=!!e.receive,e.name&&(a.name=e.name),t.add(a),n.push(a)}return this.map.clear(),n}}function Wt(i,t,e){return new Ts(i,t,e)}function ye(i,t,e,n=16){return new Ci(i,t,e,n)}function ti(i,t=40){const e=new da(i.map(([n,s])=>new st(n,s)),t);return e.rotateX(Math.PI/2),e}function Wn(i,t,e,n=!0){const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);const r=new Sg(s);return n&&(r.colorSpace=Be),r.anisotropy=8,r}const xn=37.6,Cl="#0a1c38",pa="#f26a1b",Rl="#f3f4f5";function yv(i,t,e,n){const s=u=>u/xn*t,r=u=>(1-u)*e,a=e/(Math.PI*1.98);i.fillStyle=n?"#808080":Rl,i.fillRect(0,0,t,e);const o=u=>.37+.2*Math.pow(Math.max(0,(u-22)/15.6),1.6);if(!n){i.fillStyle=Cl,i.beginPath(),i.moveTo(0,e);for(let d=0;d<=xn;d+=.4)i.lineTo(s(d),r(o(d)*Math.min(1,.25+d/4)));i.lineTo(t,e),i.fill(),i.strokeStyle=pa,i.lineWidth=e*.012,i.beginPath();for(let d=0;d<=xn;d+=.4){const g=r(o(d)*Math.min(1,.25+d/4))-e*.016;d===0?i.moveTo(s(d),g):i.lineTo(s(d),g)}i.stroke();const u=i.createLinearGradient(0,r(.3),0,e);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.28)"),i.fillStyle=u,i.fillRect(0,r(.3),t,e)}i.strokeStyle=n?"#5a5a5a":"rgba(40,50,70,0.13)",i.lineWidth=n?2:1.5;for(let u=1.2;u<xn-.5;u+=1.28)i.beginPath(),i.moveTo(s(u),0),i.lineTo(s(u),e),i.stroke();for(const u of[.2,.47,.66,.9])i.beginPath(),i.moveTo(s(2.5),r(u)),i.lineTo(s(35),r(u)),i.stroke();if(n){i.fillStyle="#8c8c8c";for(let u=1.2;u<xn-.5;u+=1.28)for(let d=4;d<e;d+=9)i.fillRect(s(u)+4,d,2,2)}const l=(u,d,g,_,m)=>{i.beginPath(),i.moveTo(u+m,d),i.arcTo(u+g,d,u+g,d+_,m),i.arcTo(u+g,d+_,u,d+_,m),i.arcTo(u,d+_,u,d,m),i.arcTo(u,d,u+g,d,m),i.closePath()},c=[3.9,32.3],h=[15.4,16.35];i.lineWidth=n?3:2.5,i.strokeStyle=n?"#4a4a4a":"rgba(60,70,90,0.55)";for(const u of c)l(s(u)-s(.43),r(.53)-a*.95,s(.86),a*1.9,8),i.stroke();for(const u of h)l(s(u)-s(.26),r(.56)-a*.55,s(.52),a*1.05,6),i.stroke();for(let u=5.3;u<31.2;u+=.535){if(c.some(_=>Math.abs(_-u)<.75))continue;const d=s(.25),g=a*.34;l(s(u)-d/2,r(.565)-g/2,d,g,d*.45),i.fillStyle=n?"#3c3c3c":"#0e141c",i.fill(),n||(i.strokeStyle="rgba(150,158,170,0.9)",i.lineWidth=1.5,i.stroke())}for(const u of c)l(s(u)-s(.1),r(.585)-a*.13,s(.2),a*.26,4),i.fillStyle=n?"#3c3c3c":"#0e141c",i.fill();const f=u=>{i.beginPath(),u.forEach(([d,g],_)=>_?i.lineTo(s(d),r(g)):i.moveTo(s(d),r(g))),i.closePath(),i.fillStyle=n?"#3c3c3c":"#0b1017",i.fill(),n||(i.strokeStyle="#8f96a2",i.lineWidth=2,i.stroke())};f([[1.55,.86],[2.45,.9],[2.5,.985],[1.75,.985]]),f([[2.05,.73],[2.95,.74],[2.95,.88],[1.75,.84]]),f([[3.05,.74],[3.65,.75],[3.6,.86],[3.05,.88]])}function Mv(){const e=n=>Wn(2048,1024,s=>{const r=document.createElement("canvas");if(r.width=2048,r.height=512,yv(r.getContext("2d"),2048,512,n),s.drawImage(r,0,512),s.save(),s.translate(0,512),s.scale(1,-1),s.drawImage(r,0,0),s.restore(),!n){const a=o=>{s.save();const l=7.4/xn*2048,c=.755;o?(s.translate(l+198,c*512),s.rotate(Math.PI)):s.translate(l,512+(1-c)*512),s.scale(.66,1),s.font='italic 800 74px "Helvetica Neue", Arial, sans-serif',s.fillStyle=Cl,s.textBaseline="middle",s.fillText("FLARE",0,0),s.fillStyle=pa,s.fillRect(0,44,300,7),s.restore()};a(!1),a(!0)}},!n);return{map:e(!1),bump:e(!0)}}function Sv(){return Wn(512,512,(i,t,e)=>{i.fillStyle=pa,i.fillRect(0,0,t,e);const n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,170,90,0.25)"),n.addColorStop(1,"rgba(120,30,0,0.2)"),i.fillStyle=n,i.fillRect(0,0,t,e),i.fillStyle=Rl,i.beginPath(),i.moveTo(t*.02,e*.98),i.lineTo(t*.24,e*.98),i.lineTo(t*.86,e*.02),i.lineTo(t*.64,e*.02),i.fill()})}function wv(){return Wn(128,128,(i,t,e)=>{i.fillStyle="#1b1d21",i.fillRect(0,0,t,e),i.strokeStyle="#e8e8e8",i.lineWidth=14,i.beginPath(),i.moveTo(0,e),i.lineTo(t,0),i.stroke()})}function bv(){return Wn(64,64,(i,t)=>{const e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.75)"),e.addColorStop(.5,"rgba(255,255,255,0.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)})}new Dt(Cl),new Dt(pa),new Dt(Rl);function Ev(i,t){return 5*t*(.2969*Math.sqrt(i)-.126*i-.3516*i*i+.2843*i*i*i-.1036*i*i*i*i)}function Jo(i,t){return i<.4?t/(.4*.4)*(2*.4*i-i*i):t/((1-.4)*(1-.4))*(1-2*.4+2*.4*i-i*i)}function Cn(i,t,e){return new D(i.le.x,i.le.y,i.le.z+t*i.chord).addScaledVector(i.thick,e*i.chord)}function Ei(i,t,e){return Jo(t,i.camber)+(e?1:-1)*Ev(t,i.tc)}function Zs(i,t,e=1){const n=[];for(let s=0;s<=t;s++){const r=e*.5*(1+Math.cos(Math.PI*s/t));n.push(Cn(i,r,Ei(i,r,!0)))}for(let s=1;s<=t;s++){const r=e*.5*(1-Math.cos(Math.PI*s/t));n.push(Cn(i,r,Ei(i,r,!1)))}return n}function Tv(i,t,e){const n=t.clone().sub(i).normalize(),s=e.clone().addScaledVector(n,-e.dot(n)).normalize(),r=new D().crossVectors(n,s);return new jt().makeBasis(n,s,r).setPosition(i)}function Ks(i,t,e,n,s){const r=u=>{const d=[];for(let _=0;_<=5;_++){const m=e+(1-e)*_/5;d.push(Cn(u,m,Ei(u,m,!0)))}for(let _=4;_>=0;_--){const m=e+(1-e)*_/5;d.push(Cn(u,m,Ei(u,m,!1)))}return d.push(Cn(u,e-.022,Jo(e,u.camber))),d},a=[r(i),r(t)],o=bi(a,{capStart:!0,capEnd:!0,uv:s?(u,d,g)=>s(g):void 0}),l=u=>Cn(u,e+.02,Jo(e,u.camber)),c=Tv(l(i),l(t),i.thick);o.applyMatrix4(c.clone().invert());const h=new Ee;h.applyMatrix4(c);const f=new ae(o,n);return f.castShadow=!0,f.receiveShadow=!0,h.add(f),{pivot:h,surface:f}}function Av(i,t,e,n,s){const a=Cn(i,e,Ei(i,e,!0)+.012/i.chord),o=Cn(t,e,Ei(t,e,!0)+.012/t.chord),l=Cn(i,n,Ei(i,n,!0)+.012/i.chord),c=o.clone().sub(a),h=c.length();c.normalize();const f=l.clone().sub(a),u=f.length(),d=f.addScaledVector(c,-f.dot(c)).normalize(),g=new D().crossVectors(d,c),_=Wt(h,.03,u);_.translate(h/2,.015,u/2);const m=new Ee;m.applyMatrix4(new jt().makeBasis(c,g,d).setPosition(a));const p=new ae(_,s);return p.castShadow=!0,m.add(p),{pivot:m,surface:p}}const jo={id:"fl220",name:"FL-220",mass:62e3,wingArea:122.6,span:35.8,cl0:1.1,clAlpha:5.5,alphaStall:16.5*Ot,cd0:.085,kInduced:.042,cySide:.9,maxThrust:24e4,idleThrust:.06,spoolTime:1.3,rollOmega:2.3,rollZeta:.95,pitchOmega:1.9,pitchZeta:1,yawTau:.55,trimPitch:3*Ot,maxPitchUp:12*Ot,maxPitchDown:-10*Ot,vApp:135*me,vRef:131*me,brakeMu:.42,turbulenceGain:1,main:{x:3.8,y:-3.73,z:1.6,k:127e4,c:15e4,travel:.45,wheelR:.57},nose:{x:0,y:-3.73,z:-11.6,k:32e4,c:5e4,travel:.4,wheelR:.38},strikes:[["wing",17.6,.9,5.2],["wing",-17.6,.9,5.2],["engine",5.75,-2.95,-4.2],["engine",-5.75,-2.95,-4.2],["tail",0,-.35,15.6],["belly",0,-2.15,0],["nose",0,-2.1,-14.5]]},Cv={fl220:jo},hu={beginner:{label:"Beginner",maxBank:25*Ot,autoThrottle:!0,stallProtection:!0,decrab:1,windScale:.75,turbScale:.4,shear:0,guidance:!0,sensitivity:.9},advanced:{label:"Advanced",maxBank:32*Ot,autoThrottle:!0,stallProtection:!1,decrab:.8,windScale:1,turbScale:.85,shear:0,guidance:!0,sensitivity:1},expert:{label:"Expert",maxBank:40*Ot,autoThrottle:!0,stallProtection:!1,decrab:.6,windScale:1.3,turbScale:1.25,shear:1,guidance:!1,sensitivity:1.1}},re={name:"ALPINE BAY",ident:"27",headingDeg:270,length:2800,width:45,aimDistance:300,glideDeg:3},pi={deadZoneDeg:1.5,rollRangeDeg:16,pitchRangeDeg:13,smoothingTau:.055,spikeDeg:24},On={smoothness:[[0,35],[60,35],[100,33.5],[180,31],[250,27],[350,20],[500,10],[700,3],[1e3,0]],centreline:[[0,25],[.5,25],[1,24],[2,22],[4,18],[7,12],[12,5],[18,0]],zone:[[0,0],[60,4],[150,11],[230,15],[450,15],[560,12],[720,7],[900,3],[1100,0]],heading:[[0,10],[1,10],[2,9],[4,6],[7,2],[10,0]],speed:[[0,10],[3,9],[8,5],[15,1],[20,0]],speedWindowKt:8,bank:[[0,3],[1,3],[3,2],[6,.5],[8,0]],crashFpm:1e3,ratings:[[98,"LEGENDARY"],[95,"BUTTER LANDING"],[90,"EXCELLENT LANDING"],[80,"SMOOTH LANDING"],[70,"SAFE LANDING"],[50,"FIRM LANDING"],[0,"ROUGH LANDING"]]},Rv={low:{maxPixelRatio:1,shadowSize:1024,trees:5e3,terrainGrid:769,clouds:14,bloom:!1,reflections:128},medium:{maxPixelRatio:1.5,shadowSize:1024,trees:1e4,terrainGrid:769,clouds:22,bloom:!1,reflections:256},high:{maxPixelRatio:2,shadowSize:2048,trees:18e3,terrainGrid:1153,clouds:30,bloom:!0,reflections:256},ultra:{maxPixelRatio:2.5,shadowSize:2048,trees:28e3,terrainGrid:1153,clouds:38,bloom:!0,reflections:512}},Pv=1/120;function Lv(i,t,e){const n=new Ee,s=[[.55,-.5],[.86,-.52],[.97,-.34],[1,0],[.97,.34],[.86,.52],[.55,.5]].map(([l,c])=>new st(l*i,c*t)),r=new da(s,28);r.rotateZ(Math.PI/2);const a=new ae(r,e.tire);a.castShadow=!0;const o=new dn;o.add(ye(i*.56,i*.56,t*.86,20),e.hub,Lt(0,0,0,0,0,Math.PI/2)),o.add(ye(i*.2,i*.24,t*1.08,12),e.hub,Lt(0,0,0,0,0,Math.PI/2));for(let l=0;l<6;l++){const c=l/6*Math.PI*2;o.add(ye(i*.07,i*.07,t*.9,6),e.dark,Lt(0,Math.cos(c)*i*.38,Math.sin(c)*i*.38,0,0,Math.PI/2))}return n.add(a),o.build(n),n}function Ja(i,t,e){const n=i==="main"?jo.main:jo.nose,s=i==="main",r=new Ee,a=s?-1.12:-1.82;r.position.set(s?t*n.x:0,a,n.z);const o=n.y+n.wheelR-a,l=s?.15:.1,c=s?.088:.06,h=s?1.25:.95,f=new dn;f.add(ye(l,l,h,16),e.strut,Lt(0,-h/2,0)),f.add(ye(l*1.18,l*1.18,.09,16),e.hub,Lt(0,-h,0)),f.add(ye(.018,.018,h*.9,6),e.dark,Lt(l*.9,-h/2,l*.6)),s?(f.add(ye(.05,.05,1.25,8),e.strut,Lt(-t*.5,-.45,.05,0,0,-t*1)),f.add(ye(.04,.04,.9,8),e.strut,Lt(0,-.5,.36,.75,0,0)),f.add(Wt(.04,1.35,.95),e.white,Lt(t*.27,-.72,0))):(f.add(Wt(.03,.62,1.7),e.white,Lt(.36,-.28,.25,0,0,.16)),f.add(Wt(.03,.62,1.7),e.white,Lt(-.36,-.28,.25,0,0,-.16)),f.add(ye(.035,.035,.9,8),e.strut,Lt(0,-.4,.33,.8,0,0)),f.add(Wt(.2,.12,.1),e.dark,Lt(0,-.85,-.14))),f.build(r,{cast:!0});const u=new Ee;r.add(u);const d=new dn,g=-h+.55;d.add(ye(c,c,g-o,14),e.chrome,Lt(0,(g+o)/2,0));const _=s?.47:.25;d.add(ye(c*.85,c*.85,_*2,12),e.hub,Lt(0,o,0,0,0,Math.PI/2)),d.add(Wt(c*2.6,c*2.4,c*2.6),e.hub,Lt(0,o+c*.4,0)),d.build(u,{cast:!0});const m=[];for(const R of[-1,1]){const A=Lv(n.wheelR,s?.42:.22,e);A.position.set(R*_,o,0),u.add(A),m.push(A)}const p=Wt(s?.09:.06,1,s?.05:.04),y=new ae(p,e.strut),x=new ae(p,e.strut);r.add(y,x);const v={group:r,lower:u,wheels:m,linkUpper:y,linkLower:x,axleY:o};return uu(v,0,i),v}const kr=new D,Gr=new D,ja=new D;function th(i,t,e){i.position.copy(t).add(e).multiplyScalar(.5);const n=e.y-t.y,s=e.z-t.z;i.scale.y=Math.hypot(n,s),i.rotation.x=Math.atan2(s,n)}function uu(i,t,e){i.lower.position.y=t;const n=e==="main",s=n?.52:.4,r=-(n?.17:.12);kr.set(0,-(n?1.25:.95)+.05,r),Gr.set(0,i.axleY+.2+t,r);const a=Math.min(kr.y-Gr.y,2*s-.01),o=Math.sqrt(Math.max(4e-4,s*s-a*a/4));ja.set(0,(kr.y+Gr.y)/2,r-o),th(i.linkUpper,kr,ja),th(i.linkLower,ja,Gr)}const Qo=-16.6,Hr=1.98;let Vr=null,eh=null;function Dv(){if(Vr)return Vr;const i=Mv(),t=(e,n={})=>new qc({color:e,roughness:.34,metalness:.05,clearcoat:1,clearcoatRoughness:.07,side:De,...n});return Vr={fuselage:t(16777215,{map:i.map,bumpMap:i.bump,bumpScale:.6}),white:t(15856372),navy:t(662584),orange:t(15886875),tail:t(16777215,{map:Sv()}),wing:new qc({color:13225684,roughness:.36,metalness:.55,clearcoat:.5,clearcoatRoughness:.2,side:De}),chrome:new Kt({color:15330802,roughness:.13,metalness:1,side:De}),dark:new Kt({color:1316378,roughness:.7,metalness:.4,side:De}),tire:new Kt({color:1513498,roughness:.93,metalness:0}),hub:new Kt({color:12172740,roughness:.38,metalness:.9}),strut:new Kt({color:14146270,roughness:.45,metalness:.5}),fan:new Kt({color:5659750,roughness:.32,metalness:.95,side:De}),exhaust:new Kt({color:7168600,roughness:.42,metalness:.9,side:De}),spinner:new Kt({map:wv(),roughness:.4,metalness:.5}),nacelle:t(15330286,{roughness:.4})},Vr}function Iv(){const i=[],e=xn-13.2;for(let r=0;r<=18;r++){const a=Math.pow(r/18,1.6),o=Hr*Math.pow(1-Math.pow(1-a,2.1),.6);i.push([a*5.4,Math.max(o,.02),-.5*Math.pow(1-a,2)])}for(let r=1;r<=14;r++)i.push([5.4+(e-5.4)*r/14,Hr,0]);for(let r=1;r<=20;r++){const a=r/20,o=Hr*(1-.87*Math.pow(a,1.55));i.push([e+(xn-e)*a,o,(Hr-o)*.8])}const n=44,s=i.map(([r,a,o])=>{const l=[];for(let c=0;c<n;c++){const h=c/n*Math.PI*2;l.push(new D(-a*Math.sin(h),o-a*Math.cos(h)*1.03,Qo+r))}return l});return bi(s,{capStart:!0,capEnd:!0,uv:(r,a)=>[i[r][0]/xn,a/n]})}function en(i){const t=-1.2+(i-1.2)*.091;let e,n;return i<=6.2?(e=-4.9+(i-1.2)/5*3.35,n=2.45-e):(e=-1.55+(i-6.2)*.5095,n=4+(i-6.2)/10.8*(1.6-4)),{le:new D(i,t,e),chord:n,tc:.15-(i-1.2)/15.8*.045,thick:new D(0,1,0),camber:.02}}const tn=.72;function nh(i,t){const e=new Ee;e.scale.x=i;const n=new dn,s=[[1.2,1],[2.099,1],[2.1,tn],[3.4,tn],[4.8,tn],[6.2,tn],[8,tn],[10,tn],[12.5,tn],[14.2,tn],[15.8,tn],[15.801,1],[17,1]];n.add(bi(s.map(([d,g])=>Zs(en(d),14,g)),{capStart:!0}),t.wing);const r=en(17),a=[r],o=.9;for(let d=1;d<=6;d++){const g=Math.min(d,4)*(19.5*Math.PI)/180,_=d>4?(d-4)*.85:0,m=17+o*Math.sin(g)+Math.cos(g)*_,p=r.le.y+o*(1-Math.cos(g))+Math.sin(g)*_,y=o*g+_;a.push({le:new D(m,p,r.le.z+y*.62),chord:1.6-y*.36,tc:.09,thick:new D(-Math.sin(g),Math.cos(g),0),camber:0})}n.add(bi(a.map(d=>Zs(d,14,1)),{capEnd:!0}),t.orange);const l=[];for(const d of[2.6,4.4,6.2,9,12,15,16.8]){const g=en(d),_=Zs(g,14,1),m=Cn(g,.04,0);l.push(_.slice(11,18).map(p=>p.clone().sub(m).multiplyScalar(1.035).add(m)))}n.add(bi(l,{closed:!1}),t.chrome);for(const d of[3.7,7.6,10.7]){const g=en(d),_=new Ss(1,12,8);n.add(_,t.wing,Lt(d,g.le.y-.07*g.chord-.1,g.le.z+.78*g.chord,0,0,0,.2,.3,g.chord*.3))}n.build(e,{cast:!0,receive:!0});const c=Ks(en(2.1),en(6.2),tn,t.wing),h=Ks(en(6.2),en(12.5),tn,t.wing),f=Ks(en(12.5),en(15.8),tn,t.wing);e.add(c.pivot,h.pivot,f.pivot);const u=[];for(let d=0;d<5;d++){const g=Av(en(6.7+d*1.12),en(6.7+d*1.12+1.06),.57,tn-.005,t.wing);e.add(g.pivot),u.push(g.surface)}return{group:e,flaps:[c.surface,h.surface],aileron:f.surface,spoilers:u}}function Uv(i,t,e,n){const s=new D(n,-1.95,-6.5),r=(u=0)=>Lt(s.x,s.y,s.z+u);t.add(ti([[.96,1],[.95,.5],[.955,.16],[.985,.03],[1.03,0],[1.08,.04],[1.12,.2],[1.15,.7],[1.16,1.4],[1.15,2.1]]),i.nacelle,r()),t.add(ti([[.953,.17],[.984,.028],[1.032,-.004],[1.084,.04],[1.124,.2]],40),i.chrome,r()),t.add(ti([[1.06,1.9],[1.06,2.9]],32),i.dark,r()),t.add(ti([[0,1.22],[.97,1.22]],32),i.dark,r()),t.add(ti([[.62,2.3],[.6,3.7],[.5,4.4],[.42,4.75]],28),i.exhaust,r()),t.add(ti([[.3,4.6],[.16,5],[0,5.35]],20),i.exhaust,r()),t.add(ti([[0,4.55],[.41,4.6]],20),i.dark,r());const a=new su;[[.7,1],[3.3,1.12],[6.6,1.02],[6.8,.78],[4.7,.6],[4.2,.25],[2,.85]].forEach(([u,d],g)=>g?a.lineTo(u,d):a.moveTo(u,d));const o=new Sl(a,{depth:.34,bevelEnabled:!1});o.translate(0,0,-.17),o.rotateY(-Math.PI/2),t.add(o,i.nacelle,r());const l=new Ee;l.position.set(s.x,s.y,s.z+1);const c=new dn;for(let u=0;u<22;u++){const d=Wt(.035,.64,.27);d.translate(0,.635,0),d.rotateY(.6),d.rotateZ(u/22*Math.PI*2),c.add(d,i.fan)}const h=new rr(.33,.62,24);h.rotateX(-Math.PI/2),c.add(h,i.spinner,Lt(0,0,-.26)),c.build(l),e.add(l);const f=new ae(ti([[1.15,2.1],[1.11,2.8],[1,3.5],[.9,3.95],[.86,3.95],[.9,3],[.96,2.1]],40),i.nacelle);return f.position.copy(s),f.castShadow=!0,e.add(f),{fan:l,sleeve:f}}function du(){const i=Dv();eh??(eh=bv());const t=new Ee,e=new dn;e.add(Iv(),i.fuselage),e.add(new Ss(1,24,14),i.navy,Lt(0,-1.38,-.9,0,0,0,2.15,.95,6.6)),e.add(ye(.2,.24,.5,14),i.dark,Lt(0,1.38,Qo+xn-.15,Math.PI/2)),e.add(Wt(.04,.42,.5),i.white,Lt(0,2.22,-7)),e.add(Wt(.04,.36,.42),i.white,Lt(0,2.2,3.5)),e.add(Wt(.04,.3,.4),i.navy,Lt(0,-2.2,-9));const n=p=>({le:new D(p,.95+(p-.5)*.1,15.9+(p-.5)*.6),chord:3.7-(p-.5)/5.9*2.25,tc:.1,thick:new D(0,1,0),camber:0}),s=[];for(const p of[1,-1]){const y=new Ee;y.scale.x=p;const x=new dn;x.add(bi([[.5,1],[.899,1],[.9,.68],[3.5,.68],[6.1,.68],[6.101,1],[6.4,1]].map(([R,A])=>Zs(n(R),10,A)),{capStart:!0,capEnd:!0}),i.white),x.build(y,{cast:!0,receive:!0});const v=Ks(n(.9),n(6.1),.68,i.white);y.add(v.pivot),s.push(v.surface),t.add(y)}const r=p=>({le:new D(0,p,12.4+(p-1.5)*.93),chord:6.4-(p-1.5)/6.4*3.95,tc:.1,thick:new D(1,0,0),camber:0}),a=p=>[(p.z-12.4)/8.6,(p.y-1.5)/6.4],o=[[1.5,1],[2.199,1],[2.2,.68],[5,.68],[7.6,.68],[7.601,1],[7.9,1]].map(([p,y])=>Zs(r(p),10,y));e.add(bi(o,{capEnd:!0,uv:(p,y)=>a(o[p][y%o[p].length])}),i.tail);const l=Ks(r(2.2),r(7.6),.68,i.tail,a);t.add(l.pivot);const c=[],h=[];for(const p of[-5.75,5.75]){const y=Uv(i,e,t,p);c.push(y.fan),h.push(y.sleeve)}e.build(t,{cast:!0,receive:!0});const f=nh(1,i),u=nh(-1,i);t.add(f.group,u.group);const d=[Ja("main",-1,i),Ja("main",1,i),Ja("nose",1,i)];d.forEach(p=>t.add(p.group));const g=[],_=(p,y,x,v,R,A)=>{const T=new Jh(new vl({map:eh,color:y,blending:ms,depthWrite:!1,transparent:!0,fog:!1}));T.position.set(v,R,A),T.scale.setScalar(x),t.add(T),g.push({sprite:T,kind:p,size:x})},m=en(17).le.y+1.9;return _("nav",16722458,.55,-18.3,m,6.4),_("nav",2293589,.55,18.3,m,6.4),_("nav",16777215,.5,0,1.4,Qo+xn+.2),_("strobe",16777215,1.5,-18.2,m-.3,6.9),_("strobe",16777215,1.5,18.2,m-.3,6.9),_("beacon",16720920,1.1,0,2.25,-2),_("beacon",16720920,1.1,0,-2.5,1.5),_("landing",16774365,1.5,-2.6,-1.35,-4.6),_("landing",16774365,1.5,2.6,-1.35,-4.6),_("landing",16774365,1.1,0,-2.75,-11.85),{root:t,wingL:u.group,wingR:f.group,aileronL:u.aileron,aileronR:f.aileron,elevatorL:s[1],elevatorR:s[0],rudder:l.surface,flaps:[...f.flaps,...u.flaps],spoilersL:u.spoilers,spoilersR:f.spoilers,fans:c,reversers:h,gear:d,lights:g}}function Nv(i){const t=new Ee,e=new dn;return i.root.updateMatrixWorld(!0),i.root.traverse(n=>{const s=n;if(!s.isMesh)return;const r=s.geometry.clone();if(s.matrixWorld.determinant()<0){const a=r.index?r.toNonIndexed():r,o=a.getAttribute("position").array;for(let l=0;l<o.length;l+=9)for(let c=0;c<3;c++){const h=o[l+3+c];o[l+3+c]=o[l+6+c],o[l+6+c]=h}a.deleteAttribute("normal"),e.add(a,s.material,s.matrixWorld)}else e.add(r,s.material,s.matrixWorld)}),e.build(t,{cast:!1,receive:!0}),t}class Fv{constructor(){E(this,"parts");E(this,"root");E(this,"flex",0);E(this,"prevVs",0);E(this,"nSmooth",1);E(this,"time",0);E(this,"lightBoost",0);this.parts=du(),this.root=this.parts.root,this.root.rotation.order="YXZ"}apply(t,e){e=Math.max(0,e);const n=this.parts;this.time+=e,this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(t.pitch,-t.heading,-t.roll),n.aileronR.rotation.x=-t.aileron*22*Ot,n.aileronL.rotation.x=t.aileron*22*Ot,n.elevatorL.rotation.x=n.elevatorR.rotation.x=-t.elevator*24*Ot,n.rudder.rotation.x=t.rudder*18*Ot;for(const d of n.flaps)d.rotation.x=t.flaps*33*Ot,d.position.set(0,-.14*t.flaps,.5*t.flaps);const s=t.onGround?0:At(Math.abs(t.aileron)-.45,0,1)*.35,r=Math.max(t.spoilers,t.aileron>0?s:0),a=Math.max(t.spoilers,t.aileron<0?s:0);n.spoilersR.forEach(d=>d.rotation.x=-r*46*Ot),n.spoilersL.forEach(d=>d.rotation.x=-a*46*Ot),n.reversers.forEach(d=>d.position.z=-6.5+t.reverser*.62);const o=9+62*t.n1;n.fans.forEach(d=>d.rotation.z-=o*e);for(let d=0;d<3;d++){const g=n.gear[d];uu(g,t.gear[d],d===2?"nose":"main");for(const _ of g.wheels)_.rotation.x-=t.wheelSpin[d]*e}if(e>0){const d=1+(t.vs-this.prevVs)/e/rs;this.prevVs=t.vs,this.nSmooth=Ko(this.nSmooth,At(d,0,2.5),6,e)}const l=t.onGround?-.9*Ot*(.4+.6*t.spoilers):(this.nSmooth-1)*2.2*Ot+.3*Ot;this.flex=Ko(this.flex,At(l,-1.2*Ot,1.8*Ot),5,e),n.wingR.rotation.z=this.flex,n.wingL.rotation.z=-this.flex;const c=this.time,h=c%1.3<.06||c%1.3>.16&&c%1.3<.22?1:0,f=(c+.5)%1.05<.12?1:0,u=1+this.lightBoost*1.4;for(const d of n.lights){const g=d.kind==="strobe"?h:d.kind==="beacon"?f:1;d.sprite.visible=g>0,d.sprite.scale.setScalar(d.size*(d.kind==="landing"?1+this.lightBoost*2.2:u))}}wheelWorld(t,e){const n=this.parts.gear[t];return e.set(0,n.axleY-.5,0),n.lower.localToWorld(e)}}const Wr=[[500,"Five hundred"],[400,"Four hundred"],[300,"Three hundred"],[200,"Two hundred"],[100,"One hundred"],[50,"Fifty"],[40,"Forty"],[30,"Thirty"],[20,"Twenty"],[10,"Ten"],[5,"Five"]];class Ov{constructor(){E(this,"armed",Wr.map(()=>!0));E(this,"prevFt",1/0)}reset(t){this.prevFt=t/Pi,this.armed=Wr.map(([e])=>this.prevFt>e)}update(t){const e=t/Pi;let n=null;for(let s=0;s<Wr.length;s++){const[r,a]=Wr[s];this.armed[s]&&this.prevFt>r&&e<=r?(this.armed[s]=!1,n=a):!this.armed[s]&&e>r+60&&(this.armed[s]=!0)}return this.prevFt=e,n}}class Bv{constructor(){E(this,"ctx",null);E(this,"failed",!1);E(this,"master");E(this,"bus",{});E(this,"noise");E(this,"eng");E(this,"wind");E(this,"roll");E(this,"rain");E(this,"stall");E(this,"volumes",{master:.9,engines:.7,environment:.7,callouts:1,music:.5,ui:.7});E(this,"muted",!1);E(this,"voice",null)}init(){if(this.ctx||this.failed){this.resume();return}try{const t=window.AudioContext||window.webkitAudioContext,e=this.ctx=new t;this.master=e.createGain();const n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination);for(const M of["engines","environment","callouts","music","ui"])this.bus[M]=e.createGain(),this.bus[M].connect(this.master);this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const s=this.noise.getChannelData(0);let r=0;for(let M=0;M<s.length;M++){const P=Math.random()*2-1;r=(r+.02*P)/1.02,s[M]=P*.5+r*6}const a=M=>{const P=e.createBufferSource();return P.buffer=this.noise,P.loop=!0,P.playbackRate.value=.9+Math.random()*.2,P.connect(M),P.start(),P},o=(M,P,O=.7)=>{const z=e.createBiquadFilter();return z.type=M,z.frequency.value=P,z.Q.value=O,z},l=(M,P)=>{const O=e.createGain();return O.gain.value=M,O.connect(P),O},c=l(0,this.bus.engines),h=o("lowpass",180);a(h),h.connect(c);const f=l(0,this.bus.engines),u=e.createOscillator(),d=e.createOscillator();u.type="sawtooth",d.type="triangle";const g=o("bandpass",1800,2.5);u.connect(g),d.connect(g),g.connect(f),u.start(),d.start();const _=l(0,this.bus.engines),m=o("bandpass",2400,.5);a(m),m.connect(_),this.eng={rumble:c,rumbleLp:h,whine:u,whine2:d,whineGain:f,hiss:_,hissBp:m};const p=l(0,this.bus.environment),y=o("bandpass",600,.4);a(y),y.connect(p),this.wind={gain:p,bp:y};const x=l(0,this.bus.environment),v=o("lowpass",140);a(v),v.connect(x),this.roll={gain:x,lp:v},this.rain=l(0,this.bus.environment);const R=o("highpass",3500);a(R),R.connect(this.rain),this.stall=l(0,this.bus.ui);const A=e.createOscillator();A.type="square",A.frequency.value=520;const T=e.createOscillator();T.type="square",T.frequency.value=5;const L=e.createGain();L.gain.value=.5;const w=e.createGain();if(w.gain.value=.5,T.connect(L).connect(w.gain),A.connect(w).connect(o("lowpass",1800)).connect(this.stall),A.start(),T.start(),this.applyVolumes(),"speechSynthesis"in window){const M=()=>{const P=speechSynthesis.getVoices();this.voice=P.find(O=>/en[-_]US/i.test(O.lang)&&/Samantha|Google US|Aria|Alex|Daniel/i.test(O.name))??P.find(O=>/^en/i.test(O.lang))??null};M(),speechSynthesis.addEventListener?.("voiceschanged",M)}}catch{this.failed=!0,this.ctx=null}}setVolumes(t,e){this.volumes=t,this.muted=e,this.applyVolumes()}applyVolumes(){if(this.ctx){this.master.gain.value=this.muted?0:this.volumes.master;for(const t of Object.keys(this.bus))this.bus[t].gain.value=this.volumes[t]}}resume(){this.ctx?.resume().catch(()=>{})}suspend(){this.ctx?.suspend().catch(()=>{});try{speechSynthesis?.cancel()}catch{}}update(t,e){const n=this.ctx;if(!n)return;const s=n.currentTime,r=.08,a=e.active?1:0,o=At(t.n1,0,1),l=t.reverser,c=(u,d)=>u.setTargetAtTime(d,s,r);c(this.eng.rumble.gain,a*(.1+.5*o+.25*l*o)),c(this.eng.rumbleLp.frequency,120+420*o+300*l),c(this.eng.whine.frequency,380+1500*o),c(this.eng.whine2.frequency,(380+1500*o)*1.503),c(this.eng.whineGain.gain,a*(.012+.035*o)),c(this.eng.hiss.gain,a*(.03+.2*o+.3*l*o)),c(this.eng.hissBp.frequency,1600+1600*o-700*l);const h=At(t.ias/80,0,1.3);c(this.wind.gain.gain,a*.34*h*h*(t.onGround?.7:1)*(1+.5*t.spoilers)),c(this.wind.bp.frequency,300+500*h);const f=t.onGround?At(t.gs/70,0,1):0;c(this.roll.gain.gain,a*(.75*f+At(t.slip/30,0,.3))),c(this.roll.lp.frequency,70+150*f),c(this.rain.gain,a*.1*e.rain),c(this.stall.gain,a&&e.stall?.12:0)}burst(t,e,n,s,r,a,o=1){const l=this.ctx;if(!l)return;const c=l.createBufferSource();c.buffer=this.noise;const h=l.createBiquadFilter();h.type=e,h.Q.value=o,h.frequency.setValueAtTime(n,l.currentTime),h.frequency.exponentialRampToValueAtTime(Math.max(20,s),l.currentTime+r);const f=l.createGain();f.gain.setValueAtTime(a,l.currentTime),f.gain.exponentialRampToValueAtTime(8e-4,l.currentTime+r),c.connect(h).connect(f).connect(this.bus[t]),c.start(0,Math.random()),c.stop(l.currentTime+r+.05)}tone(t,e,n,s,r,a="sine"){const o=this.ctx;if(!o)return;const l=o.createOscillator();l.type=a,l.frequency.setValueAtTime(e,o.currentTime),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),o.currentTime+s);const c=o.createGain();c.gain.setValueAtTime(r,o.currentTime),c.gain.exponentialRampToValueAtTime(8e-4,o.currentTime+s),l.connect(c).connect(this.bus[t]),l.start(),l.stop(o.currentTime+s+.05)}touchdown(t){const e=At(Math.abs(t)/700,.08,1.2);this.burst("environment","bandpass",2600,1500,.16+.12*e,.25+.5*e,4),this.tone("environment",95,38,.25+.25*e,.35+.9*e),this.burst("environment","lowpass",380,60,.3+.3*e,.3+.9*e)}noseTouch(){this.tone("environment",80,40,.2,.3),this.burst("environment","bandpass",2200,1400,.1,.15,4)}spoilers(){this.burst("environment","bandpass",900,500,.5,.16,1.5),this.tone("environment",220,160,.35,.05,"sawtooth")}reverse(){this.burst("engines","lowpass",300,900,1.6,.5)}crash(){this.burst("environment","lowpass",900,50,1.4,1.6),this.tone("environment",70,25,.9,1.2)}click(){this.tone("ui",880,660,.07,.12,"triangle")}success(){[660,880,1320].forEach((t,e)=>setTimeout(()=>this.tone("ui",t,t,.35,.1,"triangle"),e*110))}radio(t){this.burst("callouts","bandpass",1800,1800,.12,.25,2);const e=this.muted?0:this.volumes.master*this.volumes.callouts;if(!(e<=0))try{if("speechSynthesis"in window){const n=new SpeechSynthesisUtterance("Flare two two zero. "+t);n.rate=1.12,n.pitch=1,n.volume=At(e,0,1),this.voice&&(n.voice=this.voice),speechSynthesis.cancel(),speechSynthesis.speak(n)}}catch{}}callout(t){const e=this.muted?0:this.volumes.master*this.volumes.callouts;if(!(e<=0)){try{if("speechSynthesis"in window){const n=new SpeechSynthesisUtterance(t);n.rate=1.25,n.pitch=.8,n.volume=At(e,0,1),this.voice&&(n.voice=this.voice),speechSynthesis.cancel(),speechSynthesis.speak(n);return}}catch{}this.tone("callouts",1e3,1e3,.12,.2,"square")}}}const ih={chase:{dist:1,height:14,lookAhead:150,lookUp:-21,fov:40},low:{dist:.85,height:7,lookAhead:170,lookUp:-3,fov:44},high:{dist:1.4,height:30,lookAhead:140,lookUp:-26,fov:40}};class zv{constructor(){E(this,"mode","chase");E(this,"yaw",0);E(this,"pos",new D);E(this,"look",new D);E(this,"roll",0);E(this,"cfg",{...ih.chase});E(this,"shake",0);E(this,"init",!1);E(this,"orbit",0)}nextMode(){const t=["chase","low","high"];return this.mode=t[(t.indexOf(this.mode)+1)%t.length],this.mode}reset(){this.init=!1,this.shake=0}addShake(t){this.shake=Math.max(this.shake,t)}update(t,e,n,s,r,a){const o=ih[this.mode],l=this.init?1-Math.exp(-n*3):1;for(const O of["dist","height","lookAhead","lookUp","fov"])this.cfg[O]+=(o[O]-this.cfg[O])*l;const c=t.aspect<1,h=c?62:this.cfg.fov,f=Math.tan(h*Math.PI/360)*t.aspect,d=At(18/(f*(c?.8:.58))*this.cfg.dist,30,95);(Math.abs(t.fov-h)>.01||t.near!==2)&&(t.near=2,t.fov=h,t.updateProjectionMatrix());const g=e.heading+this.orbit;this.init||(this.yaw=g,this.roll=0),this.yaw+=la(g-this.yaw)*(1-Math.exp(-n*2.4)),this.roll=Ko(this.roll,e.roll*.07,2.5,n);const _=Math.sin(this.yaw),m=-Math.cos(this.yaw),p=c?2.4*this.cfg.height*(d/80):this.cfg.height*(d/46),y=e.x-_*d,x=e.y+p,v=e.z-m*d;this.init||this.pos.set(y,x,v);const R=1-Math.exp(-n*7);this.pos.x+=(y-this.pos.x)*R,this.pos.z+=(v-this.pos.z)*R,this.pos.y+=(x-this.pos.y)*(1-Math.exp(-n*3.2));const A=a(this.pos.x,this.pos.z)+2.2;this.pos.y<A&&(this.pos.y=A);const T=e.x+_*this.cfg.lookAhead,L=e.y+this.cfg.lookUp+(c?3:0),w=e.z+m*this.cfg.lookAhead;this.init||this.look.set(T,L,w),this.look.lerp(new D(T,L,w),1-Math.exp(-n*5)),this.init=!0,this.shake=Math.max(0,this.shake-n*1.8);const M=e.onGround?At(e.gs/70,0,1)*.05:0,P=this.shake*.5+M+r*.05;t.position.set(this.pos.x+P*qe(s*17,1),this.pos.y+P*qe(s*21,2)+r*.25*qe(s*.9,3),this.pos.z+P*.5*qe(s*19,4)),t.up.set(Math.sin(this.roll)*Math.cos(this.yaw),Math.cos(this.roll),Math.sin(this.roll)*Math.sin(this.yaw)),t.lookAt(this.look)}}const kv=["Chase","Runway side","Tower","Runway front","Landing gear","Wing","Overhead","Tracking"],Gv=new D;class Hv{constructor(){E(this,"view","Runway side");E(this,"pos",new D);E(this,"look",new D);E(this,"init",!1);E(this,"spotZ",-420)}reset(){this.init=!1}update(t,e,n,s){const r=Math.sin(e.heading),a=-Math.cos(e.heading),o=Math.cos(e.heading),l=Math.sin(e.heading),c=this.pos,h=this.look,f=Math.min(1,t.aspect);let u=38,d=!1,g=1;const _=Gv.set(e.x,e.y,e.z);switch(this.view){case"Chase":c.set(e.x-r*52,e.y+11,e.z-a*52),h.set(e.x+r*140,e.y+5,e.z+a*140);break;case"Runway side":{c.set(-70,2.1,this.spotZ),h.copy(_),h.y-=1;const m=c.distanceTo(_);u=At(2*Math.atan(21/m/f)*180/Math.PI,3,70),d=!0;break}case"Tower":{c.set(-340,40.5,-640),h.copy(_),u=At(2*Math.atan(26/c.distanceTo(_)/f)*180/Math.PI,2.5,40),d=!0;break}case"Runway front":{c.set(.6,1.6,Math.min(-650,e.z-420)),h.copy(_),u=At(2*Math.atan(30/c.distanceTo(_)/f)*180/Math.PI,4,40),d=!0;break}case"Landing gear":c.set(e.x+o*8.5-r*3.5,e.y-2.3,e.z+l*8.5-a*3.5),h.set(e.x+o*1.5-r*1.5,e.y-3.2,e.z+l*1.5-a*1.5),u=44,g=.3,d=!0;break;case"Wing":c.set(e.x+o*2.6+r*3.5,e.y+1.1-e.roll*2.6,e.z+l*2.6+a*3.5),h.set(e.x+o*16-r*30,e.y-4-e.roll*16,e.z+l*16-a*30),u=62,g=.3,d=!0;break;case"Overhead":c.set(e.x-r*8,e.y+85,e.z-a*8),h.set(e.x+r*10,e.y,e.z+a*10),u=36;break;case"Tracking":{const m=s*.12+.6;c.set(e.x+Math.cos(m)*58,Math.max(e.y+6+5*Math.sin(s*.2),3),e.z+Math.sin(m)*58),h.copy(_),u=34;break}}d||!this.init?(t.position.copy(c),this.init=!0):t.position.lerp(c,1-Math.exp(-n*6)),t.position.y<1.2&&(t.position.y=1.2),(Math.abs(t.fov-u)>.01||t.near!==g)&&(t.fov=u,t.near=g,t.updateProjectionMatrix()),t.up.set(0,1,0),t.lookAt(h)}}class Vv{constructor(t){E(this,"calibrated",!1);E(this,"needsRecalibration",!1);this.motion=t;const e=()=>{this.calibrated&&(this.needsRecalibration=!0)};window.addEventListener("orientationchange",e),screen.orientation?.addEventListener?.("change",e)}async calibrate(){const t=await this.motion.requestPermission();return t==="active"&&(this.motion.calibrate(),this.calibrated=!0,this.needsRecalibration=!1),t}recalibrate(){return this.motion.status!=="active"?!1:(this.motion.calibrate(),this.calibrated=!0,this.needsRecalibration=!1,!0)}}class Wv{constructor(){E(this,"roll",0);E(this,"pitch",0);E(this,"active",!1);E(this,"keys",new Set);E(this,"onAction",()=>{});window.addEventListener("keydown",t=>{if(t.target?.tagName==="INPUT")return;const e=t.key.length===1?t.key.toLowerCase():t.key;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e)&&t.preventDefault(),!t.repeat&&(this.keys.add(e),e==="r"?this.onAction("restart"):e==="p"||e==="Escape"?this.onAction("pause"):e==="c"?this.onAction("camera"):e==="`"&&this.onAction("dev"),["a","d","w","s","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&(this.active=!0))}),window.addEventListener("keyup",t=>this.keys.delete(t.key.length===1?t.key.toLowerCase():t.key)),window.addEventListener("blur",()=>this.keys.clear())}update(t){const e=(...a)=>a.some(o=>this.keys.has(o)),n=(e("d","ArrowRight")?1:0)-(e("a","ArrowLeft")?1:0),s=(e("s","ArrowUp")?1:0)-(e("w","ArrowDown")?1:0),r=(a,o)=>{const l=o===0?3.2:1.7;return At(a+At(o-a,-l*t,l*t),-1,1)};this.roll=r(this.roll,n),this.pitch=r(this.pitch,s*.8)}}function tl(i,t){return[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]]}function Xv(i,t,e,n){const s=t*Ot,r=i*Ot,a=-e*Ot,o=Math.cos(s/2),l=Math.cos(r/2),c=Math.cos(a/2),h=Math.sin(s/2),f=Math.sin(r/2),u=Math.sin(a/2);let d=[h*l*c+o*f*u,o*f*c-h*l*u,o*l*u-h*f*c,o*l*c+h*f*u];d=tl(d,[-Math.SQRT1_2,0,0,Math.SQRT1_2]);const g=-n*Ot/2;return tl(d,[0,0,Math.sin(g),Math.cos(g)])}function qv(i){const t=-i[0],e=-i[1],n=-i[2],s=i[3];return[2*(t*e-s*n),1-2*(t*t+n*n),2*(e*n+s*t)]}function Yv(i){return{roll:-Math.asin(Math.max(-1,Math.min(1,i[0]))),pitch:-Math.atan2(i[2],i[1])}}function $v(i,t){return tl([-i[0],-i[1],-i[2],i[3]],t)}function sh(i,t,e,n){const s=Math.abs(i);if(s<=t)return 0;const r=Math.min(1,(s-t)/(e-t)*n);return Math.sign(i)*(.6*r+.4*r*r*r)}function Zv(){const i=screen.orientation;if(i&&typeof i.angle=="number")return i.angle;const t=window.orientation;return typeof t=="number"?(t+360)%360:0}class Kv{constructor(){E(this,"status","unknown");E(this,"sensitivity",1);E(this,"invertPitch",!1);E(this,"rollDeg",0);E(this,"pitchDeg",0);E(this,"samples",0);E(this,"q",[0,0,0,1]);E(this,"neutralQ",[0,0,0,1]);E(this,"rawRoll",0);E(this,"rawPitch",0);E(this,"fRoll",0);E(this,"fPitch",0);E(this,"nRoll",0);E(this,"nPitch",0);E(this,"lastT",0);E(this,"rejected",0);E(this,"listening",!1);E(this,"simulated",!1);E(this,"onEvent",t=>{this.simulated||t.beta===null||t.gamma===null||this.ingest(t.alpha??0,t.beta,t.gamma,Zv(),performance.now()/1e3)})}get supported(){return typeof window<"u"&&"DeviceOrientationEvent"in window}async requestPermission(){if(!this.supported)return this.status="unsupported";const t=DeviceOrientationEvent;try{if(typeof t.requestPermission=="function"&&await t.requestPermission()!=="granted")return this.status="denied"}catch{return this.status="denied"}this.listening||(window.addEventListener("deviceorientation",this.onEvent,!0),this.listening=!0),this.status!=="active"&&(this.status="waiting");const e=this.samples;return await new Promise(n=>setTimeout(n,900)),this.samples===e&&!this.simulated?this.status="unsupported":this.status="active"}ingest(t,e,n,s,r){this.q=Xv(t,e,n,s);const a=Yv(qv(this.q)),o=a.roll/Ot,l=a.pitch/Ot;if(this.samples>0&&this.rejected<3&&(Math.abs(o-this.rawRoll)>pi.spikeDeg||Math.abs(l-this.rawPitch)>pi.spikeDeg)){this.rejected++;return}this.rejected=0,this.rawRoll=o,this.rawPitch=l;const c=this.samples?Math.min(.1,Math.max(.001,r-this.lastT)):1;this.lastT=r;const h=this.samples?1-Math.exp(-c/pi.smoothingTau):1;this.fRoll+=(o-this.fRoll)*h,this.fPitch+=(l-this.fPitch)*h,this.samples++,this.status==="waiting"&&(this.status="active"),this.rollDeg=this.fRoll-this.nRoll,this.pitchDeg=Jv(this.fPitch-this.nPitch)}calibrate(){this.neutralQ=[...this.q],this.fRoll=this.rawRoll,this.fPitch=this.rawPitch,this.nRoll=this.fRoll,this.nPitch=this.fPitch,this.rollDeg=this.pitchDeg=0}relative(){return $v(this.neutralQ,this.q)}read(){const t=sh(this.pitchDeg,pi.deadZoneDeg,pi.pitchRangeDeg,this.sensitivity);return{roll:sh(this.rollDeg,pi.deadZoneDeg,pi.rollRangeDeg,this.sensitivity),pitch:this.invertPitch?-t:t}}simulate(t){this.simulated=t,t&&(this.status="active")}dispose(){this.listening&&window.removeEventListener("deviceorientation",this.onEvent,!0),this.listening=!1}}function Jv(i){return((i+180)%360+360)%360-180}class jv{constructor(t){E(this,"roll",0);E(this,"pitch",0);E(this,"invertPitch",!1);E(this,"el");E(this,"knob");E(this,"id",null);E(this,"ox",0);E(this,"oy",0);E(this,"radius",70);E(this,"enabled",!1);E(this,"down",t=>{!this.enabled||this.id!==null||t.target.closest("button, .panel, input, select")||(this.id=t.pointerId,this.ox=t.clientX,this.oy=t.clientY,this.el.style.left=this.ox+"px",this.el.style.top=this.oy+"px",this.el.style.display="block",this.el.classList.remove("idle"),t.preventDefault())});E(this,"move",t=>{if(t.pointerId!==this.id)return;let e=t.clientX-this.ox,n=t.clientY-this.oy;const s=Math.hypot(e,n);s>this.radius&&(e*=this.radius/s,n*=this.radius/s),this.knob.style.transform=`translate(calc(-50% + ${e}px), calc(-50% + ${n}px))`;const r=o=>Math.sign(o)*Math.pow(Math.abs(o),1.4);this.roll=At(r(e/this.radius),-1,1);const a=At(r(n/this.radius),-1,1);this.pitch=this.invertPitch?-a:a});E(this,"up",t=>{t.pointerId===this.id&&this.release()});this.host=t,this.el=document.createElement("div"),this.el.className="joystick",this.knob=document.createElement("div"),this.knob.className="joystick-knob",this.el.appendChild(this.knob),t.appendChild(this.el),t.addEventListener("pointerdown",this.down),window.addEventListener("pointermove",this.move),window.addEventListener("pointerup",this.up),window.addEventListener("pointercancel",this.up)}setEnabled(t){this.enabled=t,t||this.release(),this.el.classList.toggle("idle",t),t&&this.id===null&&this.park()}park(){this.el.style.left=`calc(100% - ${this.radius+46}px - env(safe-area-inset-right))`,this.el.style.top=`calc(100% - ${this.radius+40}px - env(safe-area-inset-bottom))`,this.el.style.display=this.enabled?"block":"none",this.knob.style.transform="translate(-50%, -50%)"}release(){this.id=null,this.roll=this.pitch=0,this.el.classList.add("idle"),this.park()}dispose(){this.host.removeEventListener("pointerdown",this.down),window.removeEventListener("pointermove",this.move),window.removeEventListener("pointerup",this.up),window.removeEventListener("pointercancel",this.up),this.el.remove()}}class Qv{constructor(t){E(this,"motion",new Kv);E(this,"keyboard",new Wv);E(this,"touch");E(this,"calibration");E(this,"mode","touch");this.touch=new jv(t),this.calibration=new Vv(this.motion)}setMode(t){this.mode=t}setFlying(t){this.touch.setEnabled(t&&this.mode!=="motion")}setOptions(t){this.motion.sensitivity=t.sensitivity,this.motion.invertPitch=t.invertPitch,this.touch.invertPitch=t.invertPitch}read(t){this.keyboard.update(t);let e=this.keyboard.pitch,n=this.keyboard.roll;if(this.mode==="motion"&&this.motion.status==="active"){const s=this.motion.read();e+=s.pitch,n+=s.roll}else e+=this.touch.pitch,n+=this.touch.roll;return{pitch:Math.max(-1,Math.min(1,e)),roll:Math.max(-1,Math.min(1,n)),throttle:null}}}function wi(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function el(i,t,e,n){const s=Math.floor(i),r=Math.floor(t),a=i-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=_=>(_%e+e)%e,f=wi(h(s),h(r),n),u=wi(h(s+1),h(r),n),d=wi(h(s),h(r+1),n),g=wi(h(s+1),h(r+1),n);return f+(u-f)*l+(d-f)*c+(f-u-d+g)*l*c}function ps(i,t,e,n,s){let r=0,a=.5,o=0;for(let l=0;l<n;l++)r+=a*el(i,t,e,s+l),o+=a,a*=.5,i*=2,t*=2,e*=2;return r/o}function Pl(i,t,e){const n=new Uint8Array(i*i*4);for(let r=0;r<i;r++)for(let a=0;a<i;a++)t(a,r,n,(r*i+a)*4);const s=new sr(n,i,i,We);return s.wrapS=s.wrapT=js,s.magFilter=$e,s.minFilter=Tn,s.generateMipmaps=!0,s.anisotropy=8,e&&(s.colorSpace=Be),s.needsUpdate=!0,s}function t_(){return Pl(256,(t,e,n,s)=>{const r=ps(t/256*16,e/256*16,16,4,11),a=wi(t,e,5)*.25;n[s]=Math.min(255,(r*.85+a)*255),n[s+1]=ps(t/256*4,e/256*4,4,4,23)*255,n[s+2]=ps(t/256*32,e/256*32,32,2,31)*255,n[s+3]=255},!1)}function e_(){const t=new Float32Array(65536);for(let e=0;e<256;e++)for(let n=0;n<256;n++){const s=n/256,r=e/256;let a=ps(s*8,r*8,8,5,41);a+=.45*(1-Math.abs(2*el(s*16+a*1.5,r*16,16,7)-1)),a+=.2*(1-Math.abs(2*el(s*32,r*32+a,32,9)-1)),t[e*256+n]=a}return Pl(256,(e,n,s,r)=>{const a=t[n*256+(e+1)%256]-t[n*256+(e+256-1)%256],o=t[(n+1)%256*256+e]-t[(n+256-1)%256*256+e],l=-a*9,c=-o*9,h=Math.hypot(l,c,1);s[r]=l/h*127+128,s[r+1]=c/h*127+128,s[r+2]=1/h*127+128,s[r+3]=255},!1)}function Js(i,t,e){return Pl(512,(s,r,a,o)=>{const l=ps(s/512*4,r/512*4,4,4,e),c=wi(s,r,e+3),h=wi(s>>1,r>>1,e+9)>.93?26:0,f=s%128<2?-10:0,u=i+(l-.5)*t*2.2+(c-.5)*t+h+f;a[o]=u*.98,a[o+1]=u,a[o+2]=u*1.03,a[o+3]=255},!0)}function n_(){return Wn(256,1024,(i,t,e)=>{i.clearRect(0,0,t,e);const n=Vn(77);for(let s=0;s<520;s++){const r=n()<.5?-1:1,a=t/2+r*(t*.11+(n()-.5)*t*.09)+(n()-.5)*t*.22*n(),o=Math.pow(n(),1.6)*e*.85,l=40+n()*240,c=i.createLinearGradient(0,e-o,0,e-o-l),h=.05+n()*.12;c.addColorStop(0,"rgba(8,8,9,0)"),c.addColorStop(.15,`rgba(8,8,9,${h})`),c.addColorStop(1,"rgba(8,8,9,0)"),i.fillStyle=c,i.fillRect(a-1.6,e-o-l,2.2+n()*2.4,l)}})}function i_(){const t=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){const r=s/128-.5,a=n/128-.5,o=Math.hypot(r,a)*2,l=ps(s/128*4,n/128*4,4,4,53);let c=1-o-(.5-l)*1.1;c=Math.max(0,Math.min(1,c*3.2));const h=(n*128+s)*4;t[h]=t[h+1]=t[h+2]=255,t[h+3]=c*c*(3-2*c)*255}const e=new sr(t,128,128,We);return e.magFilter=$e,e.minFilter=Tn,e.generateMipmaps=!0,e.needsUpdate=!0,e}function fu(){return Wn(64,64,(i,t)=>{const e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)},!1)}function s_(){return Wn(256,128,(i,t,e)=>{i.fillStyle="#31506b",i.fillRect(0,0,t,e);const n=Vn(5);for(let s=0;s<16;s++)for(let r=0;r<4;r++){const a=30+n()*26;i.fillStyle=`hsl(${205+n()*12},${32+n()*14}%,${a}%)`,i.fillRect(s*16+1,r*32+2,14,28)}i.fillStyle="#c9ced4";for(let s=0;s<=4;s++)i.fillRect(0,s*32-1,t,2.5)})}function Qa(i,t,e){return Wn(128,64,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.fillStyle=t,n.font="bold 46px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,s/2,r/2+3)})}function r_(i){return Wn(512,512,(t,e,n)=>{t.clearRect(0,0,e,n),t.fillStyle="#eceae4",t.font='900 440px "Arial Narrow", "Helvetica Neue", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.save(),t.translate(e/2,n/2+20),t.scale(.86,1.12),t.fillText(i,0,0),t.restore();const s=Vn(i.length*31+7);t.globalCompositeOperation="destination-out";for(let r=0;r<900;r++)t.fillStyle=`rgba(0,0,0,${s()*.35})`,t.fillRect(s()*e,s()*n,2+s()*7,1+s()*3)})}const mi=160;class a_{constructor(){E(this,"points");E(this,"pos",new Float32Array(mi*3));E(this,"vel",new Float32Array(mi*3));E(this,"data",new Float32Array(mi*3));E(this,"life",new Float32Array(mi));E(this,"maxLife",new Float32Array(mi));E(this,"next",0);E(this,"uniforms",{uMap:{value:fu()},uScale:{value:600},uColor:{value:new Dt(14211286)}});const t=new fe;t.setAttribute("position",new de(this.pos,3)),t.setAttribute("aData",new de(this.data,3)),this.points=new _l(t,new Te({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aData; uniform float uScale; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = min(aData.x * uScale / max(-mv.z, 1.0), 420.0); vA = aData.y; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uMap; uniform vec3 uColor; varying float vA;
        void main(){ float a = texture2D(uMap, gl_PointCoord).a * vA; if (a < 0.004) discard; gl_FragColor = vec4(uColor * 1.6, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.points.frustumCulled=!1,this.points.renderOrder=6}burst(t,e,n,s,r=!1){const a=Math.round(5+16*s);for(let o=0;o<a;o++){const l=this.next;this.next=(this.next+1)%mi,this.pos.set([t.x+(Math.random()-.5)*.8,t.y+Math.random()*.3,t.z+(Math.random()-.5)*1.2],l*3),this.vel.set([e*.25+(Math.random()-.5)*2.5,.6+Math.random()*(r?3.5:1.6),n*.25+(Math.random()-.5)*2.5],l*3),this.maxLife[l]=this.life[l]=(r?.7:1.6)+Math.random()*(.8+s),this.data[l*3]=(r?.7:1.1)+s*1.6}}update(t,e,n){this.uniforms.uScale.value=e,this.uniforms.uColor.value.set(n?13161176:14342356);for(let s=0;s<mi;s++){if(this.life[s]<=0){this.data[s*3+1]=0;continue}this.life[s]-=t;const r=1-this.life[s]/this.maxLife[s],a=Math.exp(-t*2.2);this.vel[s*3]*=a,this.vel[s*3+2]*=a,this.vel[s*3+1]*=Math.exp(-t*.8);for(let o=0;o<3;o++)this.pos[s*3+o]+=this.vel[s*3+o]*t;this.data[s*3]+=t*2.6,this.data[s*3+1]=.42*Math.min(1,r*9)*(1-r)*(1-r)}this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("aData").needsUpdate=!0}}const Xr=1400;class o_{constructor(){E(this,"lines");E(this,"seeds",new Float32Array(Xr*3));E(this,"arr",new Float32Array(Xr*6));for(let e=0;e<Xr*3;e++)this.seeds[e]=Math.random();const t=new fe;t.setAttribute("position",new de(this.arr,3)),this.lines=new Mg(t,new jh({color:13622246,transparent:!0,opacity:.26,depthWrite:!1})),this.lines.frustumCulled=!1,this.lines.visible=!1,this.lines.renderOrder=7}update(t,e,n,s,r,a){if(this.lines.visible=a>0,!this.lines.visible)return;const o=46,l=-n*.6,c=-9-s,h=-r*.6,f=1/Math.hypot(l,c,h),u=.7+Math.hypot(l,h)*.014;for(let d=0;d<Xr;d++){const g=this.seeds,_=x=>(x%o+o)%o-o/2,m=_(g[d*3]*o+l*t-e.x)+e.x,p=_(g[d*3+1]*o+c*t-e.y)+e.y,y=_(g[d*3+2]*o+h*t-e.z)+e.z;this.arr.set([m,p,y,m-l*f*u,p-c*f*u,y-h*f*u],d*6)}this.lines.geometry.getAttribute("position").needsUpdate=!0}}function l_(i){for(const[t,e]of On.ratings)if(i>=t)return e;return"ROUGH LANDING"}function c_(i,t,e){if(t.failure||!i)return{total:0,rating:t.failure??"NO LANDING",failed:!0,categories:[],penalties:[],feedback:[t.failureDetail??"The aircraft did not land on the runway."],touchdown:i,flags:t};const n=Math.abs(i.vsFpm),s=Math.abs(i.offsetM),r=e.vRef/me,a=Math.max(r-i.speedKt,i.speedKt-(r+On.speedWindowKt),0),o=i.pitchDeg>=1.5&&i.pitchDeg<=7.5?2:Math.max(0,2-.6*Math.min(Math.abs(i.pitchDeg-1.5),Math.abs(i.pitchDeg-7.5))),l=[{key:"smooth",label:"Landing smoothness",points:ns(n,On.smoothness),max:35},{key:"centre",label:"Centreline accuracy",points:ns(s,On.centreline),max:25},{key:"zone",label:"Touchdown zone",points:ns(i.distanceM,On.zone),max:15},{key:"heading",label:"Heading alignment",points:ns(Math.abs(i.headingErrDeg),On.heading),max:10},{key:"speed",label:"Landing speed",points:ns(a,On.speed),max:10},{key:"attitude",label:"Wings level and pitch",points:ns(Math.abs(i.bankDeg),On.bank)+o,max:5}],c=[];t.bounces>0&&c.push({label:t.bounces>1?"Multiple bounces":"Bounced landing",points:Math.min(16,8*t.bounces)}),n>400&&c.push({label:"Hard touchdown",points:Math.min(15,(n-400)/15)}),t.noseFirst&&c.push({label:"Nose wheel touched first",points:15}),t.tailStrike&&c.push({label:"Tail strike",points:25}),t.excursion&&c.push({label:"Left the runway",points:20}),i.distanceM>900&&c.push({label:"Long landing",points:Math.min(15,5+(i.distanceM-900)/50)}),Math.abs(i.bankDeg)>6&&c.push({label:"Excessive bank",points:Math.min(10,(Math.abs(i.bankDeg)-6)*2)}),i.pitchDeg>9&&c.push({label:"Excessive pitch",points:Math.min(8,(i.pitchDeg-9)*3)});let h=l.reduce((f,u)=>f+u.points,0)-c.reduce((f,u)=>f+u.points,0);return h=Math.max(0,Math.min(100,Math.round(h))),{total:h,rating:l_(h),failed:!1,categories:l,penalties:c,feedback:h_(i,t,l,a,r),touchdown:i,flags:t}}function h_(i,t,e,n,s){const r=[],a=Math.abs(i.vsFpm),o=i.offsetM>0?"right":"left",l=c=>{const h=e.find(f=>f.key===c);return h.max-h.points};return t.bounces&&r.push("The aircraft bounced. Hold a steady nose-up attitude instead of pulling harder after touchdown."),t.noseFirst&&r.push("The nose wheel touched first. Raise the nose a little more in the flare so the main wheels land first."),t.tailStrike&&r.push("The tail touched the runway. Flare more gently."),t.excursion&&r.push("The aircraft left the runway during rollout. Keep steering along the centreline."),a<=180&&l("smooth")<5?r.push(a<=100?"Your main wheels touched down beautifully.":"Excellent flare."):a>500?r.push("That was a hard touchdown. Start tilting back at about 30 feet to slow the descent."):a>250&&r.push("Firm touchdown. Flare a little earlier and hold it."),i.distanceM>560?r.push(i.speedKt>s+10?"You carried too much speed and floated past the target.":"You raised the nose too early and floated past the target."):i.distanceM<150&&r.push(`You touched down only ${Math.round(i.distanceM)} m past the threshold. Aim for the large white blocks.`),Math.abs(i.offsetM)>2&&r.push(`Your approach was stable, but you touched down ${Math.abs(i.offsetM).toFixed(1)} m ${o} of the centreline.`),Math.abs(i.headingErrDeg)>3&&r.push("The nose was not lined up with the runway. Correct the crosswind slightly earlier."),Math.abs(i.bankDeg)>3&&r.push("Try to keep the wings level through touchdown."),n>5&&r.push(i.speedKt<s?"You were slow at touchdown. Avoid holding the nose up for too long.":"You were fast at touchdown. Avoid diving at the runway."),r.length===0&&r.push("A clean, well-judged landing."),r.slice(0,3)}function pu(i){const t=re.glideDeg;return i>t+.5?4:i>t+.17?3:i>t-.17?2:i>t-.5?1:0}const Ye=-1.6,nn=4107;function Ll(i,t){const e=1-xe(820,1350,Math.abs(i-90)),n=xe(-4100,-3600,t)*(1-xe(40,120,t));return e*n}function rh(i){return 118+46*_n(i/340,3.3,3,nn+5)+26*ar(i/90,9.1,nn+6)}function u_(i,t){const e=_n(t/900,i/900,3,nn+9),n=1-xe(2150+420*e,3150+420*e,Math.abs(i)),s=xe(rh(i),rh(i)+85,t),r=1-xe(6300,7100,t+500*e);return s*n*r}function Mn(i,t){const e=Ll(i,t),n=u_(i,t);if(e>=.9999&&n<=0)return 0;const s=Math.abs(i)+Math.max(0,-t-5200)*.5+Math.max(0,t-6400)*.7,r=xe(1400,4800,s),a=i+900*_n(i/4200,t/4200,2,nn+1),o=t+900*_n(i/4200+5.2,t/4200+1.3,2,nn+2),l=jc(a/5200,o/5200,6,nn+3),c=.72+.28*_n(i/9e3,t/9e3,2,nn+4);let h=6+26*xe(700,2300,s)+13*_n(i/650,t/650,4,nn+7);h+=xe(1100,2700,s)*(80+130*(.5+.5*_n(i/1300,t/1300,4,nn+8)));const f=Math.pow(r,1.25);return h+=f*(480+3e3*l)*c,h+=f*(300*(jc(a/1300,o/1300,4,nn+11)-.42)+55*_n(i/240,t/240,3,nn+12)),h=_e(h,0,e),n>0&&(h=_e(h,-26-10*_n(i/500,t/500,2,nn+10),n)),h}function mu(i,t,e,n){if(e<Ye+1.6||e>1180||n>.5||Math.abs(i-90)<760&&t>-3550&&t<60||Math.abs(i)<95&&t>=60&&t<400)return 0;const s=_n(i/520,t/520,3,nn+20);let r=xe(-.42,-.02,s);r*=1-xe(880,1180,e),r*=1-xe(.3,.5,n);const a=1-xe(1200,3200,Math.hypot(i,t+1200));return At(r*(.8+.2*a)+.25*a*xe(-.6,0,s),0,1)}const ah=re.width/2;function d_(i,t){if(t<=0&&t>=-2800&&Math.abs(i)<=ah)return{h:0,surface:"runway"};if(t<=60&&t>=-2860&&Math.abs(i)<=ah+7.5)return{h:0,surface:"paved"};const e=Mn(i,t);return e<Ye?{h:Ye,surface:"water"}:Ll(i,t)>.98?Math.abs(i-180)<11.5&&t<-40&&t>-2760?{h:0,surface:"paved"}:i>230&&i<430&&t<-520&&t>-1280?{h:0,surface:"paved"}:{h:e,surface:"grass"}:{h:e,surface:e>40?"terrain":"grass"}}const on=re.length,vn=re.width/2;function Le(i,t,e,n,s,r=1){const a=new fe,o=Math.min(i,e),l=Math.max(i,e),c=Math.min(t,n),h=Math.max(t,n);return a.setAttribute("position",new ee([o,s,h,l,s,h,o,s,c,l,s,h,l,s,c,o,s,c],3)),a.setAttribute("uv",new ee([o/r,h/r,l/r,h/r,o/r,c/r,l/r,h/r,l/r,c/r,o/r,c/r],2)),a.setAttribute("normal",new ee([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),a}class f_{constructor(t){E(this,"group",new Ee);E(this,"asphalt");E(this,"papi",[]);E(this,"papiState",-1);E(this,"lights");this.lights=t;const e=v=>({polygonOffset:!0,polygonOffsetFactor:v,polygonOffsetUnits:v*2});this.asphalt=new Kt({map:Js(52,20,3),roughness:.88,metalness:0,envMapIntensity:.6,...e(-1)});const n=new Kt({map:Js(74,16,8),roughness:.92,...e(-.5)}),s=new Kt({color:15131868,map:Js(215,26,12),roughness:.78,...e(-2)}),r=new dn;r.add(Le(-vn-7.5,60,vn+7.5,-on-60,0,24),n),r.add(Le(-vn,0,vn,-on,0,22),this.asphalt);const a=(v,R,A,T)=>r.add(Le(v,R,A,T,0,6),s);for(const v of[0,1]){const R=T=>v===0?-T:-on+T;for(let T=0;T<6;T++)for(const L of[-1,1])a(L*(2.2+T*3.4),R(6),L*(2.2+T*3.4+1.8),R(36));for(const T of[-1,1])a(T*9,R(re.aimDistance),T*17,R(re.aimDistance+45));const A=[[150,3],[450,2],[600,2],[750,1],[900,1]];for(const[T,L]of A)for(let w=0;w<L;w++)for(const M of[-1,1])a(M*(9+w*3),R(T),M*(9+w*3+1.8),R(T+22.5))}for(let v=-95;v>-on+95;v-=50)a(-.45,v,.45,v-30);for(const v of[-1,1])a(v*(vn-1.4),0,v*(vn-.5),-on);r.build(this.group,{receive:!0});const o=v=>new Kt({map:r_(v),transparent:!0,alphaTest:.35,roughness:.8,...e(-3)}),l=new ae(new yn(21,21),o(re.ident));l.rotation.x=-Math.PI/2,l.position.set(0,0,-58);const c=new ae(new yn(21,21),o("09"));c.rotation.set(-Math.PI/2,0,Math.PI),c.position.set(0,0,-on+58);const h=new Ai({map:n_(),transparent:!0,depthWrite:!1,...e(-4)}),f=new ae(new yn(34,760),h);f.rotation.x=-Math.PI/2,f.position.set(0,0,-470);const u=new ae(new yn(34,760),h);u.rotation.set(-Math.PI/2,0,Math.PI),u.position.set(0,0,-on+470);for(const v of[l,c,f,u])v.receiveShadow=!0,this.group.add(v);const d=16774880,g=3211114,_=16724e3,m=16756768;for(let v=0;v<=on;v+=60)for(const R of[-1,1])t.add(R*(vn+1.5),.4,-v,v>on-600?m:d,1.25);for(let v=15;v<on;v+=30)t.add(0,.12,-v,v>on-300?_:d,.75);for(let v=-vn;v<=vn;v+=3)t.add(v,.3,1.5,g,1.3),t.add(v,.3,-on-1.5,_,1.3);const p=new Kt({color:14263572,roughness:.6,metalness:.3}),y=new dn;for(let v=60;v<=720;v+=60){const R=2.6+v*.004,A=v===300,T=A?15:3.2;for(let M=-T;M<=T+.01;M+=A?2.5:1.6)t.add(M,R+.25,v,d,1.5);v>300&&t.add(0,R+.6,v,16777215,2.4,.08+(720-v)/60*.11);const L=v<100?0:Ye-3,w=R-L;for(const M of[-.55,.55])for(const P of[-.55,.55])y.add(Wt(.1,w,.1),p,Lt(M,L+w/2,v+P));for(let M=L+3.2;M<R;M+=1.6)y.add(Wt(1.2,.07,.07),p,Lt(0,M,v-.55)),y.add(Wt(1.2,.07,.07),p,Lt(0,M,v+.55)),y.add(Wt(.07,.07,1.2),p,Lt(-.55,M,v)),y.add(Wt(.07,.07,1.2),p,Lt(.55,M,v)),y.add(Wt(1.55,.05,.05),p,Lt(0,M-.8,v-.55,0,0,.8));if(y.add(Wt(T*2+.8,.12,.14),p,Lt(0,R,v)),y.add(Wt(T*1.2+.6,.1,.12),p,Lt(0,R-1.5,v)),A)for(const M of[-13,13])y.add(Wt(.16,w,.16),p,Lt(M,L+w/2,v))}const x=new Kt({color:14729754,roughness:.7});for(let v=0;v<4;v++){const R=-(vn+15+v*9);y.add(Wt(1.1,.5,1.3),x,Lt(R,.55,-300)),y.add(Wt(.12,.5,.12),x,Lt(R,.25,-300)),this.papi.push(t.add(R,.75,-300+.8,16777215,3.2))}y.build(this.group,{cast:!1,receive:!0})}updatePapi(t,e,n){const s=Math.hypot(n+re.aimDistance,t+vn+28),r=pu(Math.atan2(e-.75,Math.max(1,s))/Ot);if(r!==this.papiState){this.papiState=r;for(let a=0;a<4;a++)this.lights.setColor(this.papi[a],a>=4-r?16777215:16718352)}}setWet(t){this.asphalt.roughness=.88-.68*t,this.asphalt.color.setScalar(1-.35*t),this.asphalt.envMapIntensity=.6+1.2*t}}const Vs=re.width/2;class p_{constructor(t){E(this,"group",new Ee);E(this,"blocks",[]);E(this,"shadowMesh");E(this,"sock",new Ee);E(this,"movers",[]);E(this,"glass");E(this,"template");const e=B=>({polygonOffset:!0,polygonOffsetFactor:B,polygonOffsetUnits:B*2}),n={taxi:new Kt({map:Js(88,16,21),roughness:.9,...e(-.6)}),apron:new Kt({map:Js(128,14,33),roughness:.9,...e(-.6)}),yellow:new Kt({color:14726165,roughness:.8,...e(-2)}),road:new Kt({color:5000786,roughness:.95,...e(-.6)}),concrete:new Kt({color:13223613,roughness:.85}),white:new Kt({color:15527664,roughness:.6}),grey:new Kt({color:9409948,roughness:.7,metalness:.2}),dark:new Kt({color:2895926,roughness:.7}),glass:new Kt({map:s_(),roughness:.12,metalness:.75,envMapIntensity:1.4,emissive:16762496,emissiveIntensity:0}),cab:new Kt({color:1913922,roughness:.08,metalness:.9,envMapIntensity:1.5}),hangar:new Kt({color:11975874,roughness:.55,metalness:.45}),orange:new Kt({color:15886875,roughness:.6}),red:new Kt({color:13121068,roughness:.6}),blue:new Kt({color:2776476,roughness:.6}),tyre:new Kt({color:1513498,roughness:.95})};n.glass.map.wrapS=n.glass.map.wrapT=js,this.glass=n.glass;const s=new dn,r=(B,pt,G,j,ht,$,ct=0)=>{s.add(Wt(j,$,ht),B,Lt(pt,ct+$/2,G)),ct===0&&this.blocks.push({x:pt,z:G,w:j,d:ht,h:$})},a=180;s.add(Le(a-11.5,-40,a+11.5,-2760,0,20),n.taxi);for(const B of[-62,-950,-1850,-2738])s.add(Le(Vs+7.5,B-14,a-11.5,B+14,0,20),n.taxi),s.add(Le(Vs+7.5,B-.15,a,B+.15,0),n.yellow);s.add(Le(a-.15,-40,a+.15,-2760,0),n.yellow),s.add(Le(230,-520,470,-1280,0,26),n.apron);for(const B of[-700,-1100])s.add(Le(a+11.5,B-14,230,B+14,0,20),n.taxi),s.add(Le(a,B-.15,300,B+.15,0),n.yellow);for(const B of[-835,-975])s.add(Le(300,B-.15,440,B+.15,0),n.yellow);s.add(Le(299.85,-700,300.15,-1100,0),n.yellow),s.add(Le(-470,-840,-230,-1090,0,26),n.apron),s.add(Le(-230,-946,-Vs-7.5,-974,0,20),n.taxi),s.add(Le(-230,-960.15,-Vs-7.5,-959.85,0),n.yellow),s.add(Le(585,-300,597,-1500,0),n.road),s.add(Le(597,-1488,880,-1500,0),n.road),s.add(Le(-250,-560,-238,-840,0),n.road),n.glass.map.repeat.set(4,1),r(n.glass,515,-900,90,280,16),s.add(Wt(104,1.4,296),n.white,Lt(513,17.1,-900,0,0,.045)),s.add(Wt(8,3,296),n.white,Lt(563,19.2,-900)),r(n.concrete,575,-900,30,200,9),r(n.concrete,520,-1075,70,50,11);for(const B of[-800,-870,-940,-1010])s.add(Wt(40,2.9,3.2),n.white,Lt(450,5.2,B)),s.add(ye(2.6,2.6,3.3,12),n.white,Lt(430,5.2,B)),s.add(Wt(9,2.7,3),n.white,Lt(424,5,B+5,0,.9,0)),s.add(Wt(.6,3.8,.6),n.grey,Lt(430,1.9,B)),s.add(Wt(.6,3.8,.6),n.grey,Lt(452,1.9,B));for(const B of[-560,-720,-900,-1080,-1240])s.add(ye(.28,.4,26,8),n.grey,Lt(474,13,B)),s.add(Wt(1.2,1.6,5),n.dark,Lt(473.4,26.4,B)),t.add(473,26,B,16773590,5);const l=-340,c=-640;s.add(ye(3.6,5.2,34,10),n.concrete,Lt(l,17,c)),s.add(ye(7.4,4.2,3.4,12),n.concrete,Lt(l,35.6,c)),s.add(ye(7.2,6.6,4.2,12),n.cab,Lt(l,39.4,c)),s.add(ye(8.2,8.2,.7,12),n.white,Lt(l,41.8,c)),s.add(ye(.12,.12,9,6),n.grey,Lt(l,46.5,c)),s.add(ye(.08,.08,5,6),n.grey,Lt(l+2.5,44.5,c+1)),s.add(Wt(3.4,.5,.9),n.white,Lt(l-2,43.2,c-2)),this.blocks.push({x:l,z:c,w:9,d:9,h:41}),t.add(l,51.2,c,16722458,2.2),r(n.concrete,-330,-715,62,34,9),r(n.white,-292,-770,36,24,6),r(n.concrete,-390,-770,44,22,7);for(const B of[-900,-1020]){r(n.hangar,-435,B,62,78,13);const pt=new Ci(130,130,62,16,1,!0,Math.PI/2-.305,.61);pt.rotateZ(Math.PI/2),s.add(pt,n.hangar,Lt(-435,-111,B)),s.add(Wt(.4,11,60),n.dark,Lt(-403.8,5.5,B))}const h=(B,pt,G,j,ht)=>{const $=(Rt,Tt,zt)=>new jt().makeRotationY(j).setPosition(pt,0,G).multiply(Lt(Rt,Tt,zt)),ct=(Rt,Tt)=>{for(const zt of[-1,1])for(const tt of[-1,1])B.add(ye(.45,.45,.35,10),n.tyre,$(zt*Tt/2,.45,tt*Rt/2.6).multiply(Lt(0,0,0,0,0,Math.PI/2)))};if(ht==="fuel"){B.add(Wt(2.5,2.4,2.4),n.white,$(0,1.9,-3.6));const Rt=ye(1.25,1.25,6.4,12);Rt.rotateX(Math.PI/2),B.add(Rt,n.orange,$(0,2.1,1)),B.add(Wt(2.4,.4,9.4),n.dark,$(0,.75,-.2)),ct(9,2.5)}else ht==="tug"?(B.add(Wt(2.2,1,4.2),n.white,$(0,.95,0)),B.add(Wt(1.6,.9,1.4),n.dark,$(0,1.8,.8)),ct(3.6,2.2)):ht==="van"?(B.add(Wt(2,1.9,4.8),n.white,$(0,1.35,0)),B.add(Wt(1.9,.7,1.4),n.dark,$(0,1.85,-1.4)),B.add(Wt(1.2,.25,.5),n.orange,$(0,2.4,0)),ct(4,2)):ht==="cart"?(B.add(Wt(1.6,.25,2.8),n.grey,$(0,.6,0)),B.add(Wt(1.5,1.1,2.6),n.blue,$(0,1.3,0)),ct(2.4,1.6)):(B.add(Wt(2.2,1.2,5.6),n.white,$(0,1,0)),B.add(Wt(1.8,.3,6.6),n.grey,$(0,3.1,-.6).multiply(Lt(0,0,0,.5,0,0))),ct(5,2.2))};h(s,392,-812,.3,"fuel"),h(s,388,-998,-.2,"fuel"),h(s,372,-835,Math.PI/2,"tug"),h(s,418,-858,1.2,"stairs"),h(s,404,-952,.6,"van");for(let B=0;B<4;B++)h(s,398+B*3.4,-988+B%2*.4,Math.PI/2,B===0?"tug":"cart");for(let B=0;B<5;B++)h(s,455,-620-B*6,Math.PI/2,B%2?"van":"cart");h(s,-300,-880,.4,"van");const f=new Map,u=(B,pt,G,j,ht="#111",$="#f2c21a")=>{const ct=B+$;f.has(ct)||f.set(ct,new Kt({map:Qa(B,ht,$),roughness:.6,emissive:16777215,emissiveMap:Qa(B,ht,$),emissiveIntensity:.25})),s.add(Wt(j,j*.5,.25),f.get(ct),Lt(pt,j*.25+.35,G)),s.add(Wt(.1,.4,.1),n.dark,Lt(pt-j*.3,.2,G)),s.add(Wt(.1,.4,.1),n.dark,Lt(pt+j*.3,.2,G))};["A1","A2","A3","A4"].forEach((B,pt)=>u(B,Vs+16,[-62,-950,-1850,-2738][pt]+20,2.4)),u("27-09",a-22,-40,3.2,"#fff","#c22");for(let B=1;B<=8;B++)u(String(9-B),-36.5,-B*300,1.7,"#fff","#111");const d=-560,g=720,_=28,m=-3480,p=new Ai({color:10133670,transparent:!0,opacity:.3,side:De,depthWrite:!1}),y=[],x=(B,pt,G,j)=>{const ht=Math.hypot(G-B,j-pt),$=new yn(ht,2.4),ct=new ae($,p);ct.position.set((B+G)/2,1.2,(pt+j)/2),ct.rotation.y=Math.atan2(pt-j,G-B),this.group.add(ct);for(let Rt=0;Rt<=ht;Rt+=30)y.push(B+(G-B)*Rt/ht,pt+(j-pt)*Rt/ht)};x(d,_,-90,_),x(90,_,g,_),x(g,_,g,m),x(g,m,d,m),x(d,m,d,_);const v=new fs(Wt(.12,2.6,.12),n.grey,y.length/2),R=new jt;for(let B=0;B<y.length/2;B++)v.setMatrixAt(B,R.makeTranslation(y[B*2],1.3,y[B*2+1]));this.group.add(v),s.build(this.group,{cast:!1,receive:!0});const A=new ae(ye(.09,.12,6.5,8),n.white);A.position.set(-78,3.25,-255),this.group.add(A);const T=new Ci(.2,.5,3.4,12,4,!0);T.rotateX(Math.PI/2),T.translate(0,0,1.75);const L=Qa("","#fff","#f26a1b"),M=L.image.getContext("2d");M.fillStyle="#fff";for(let B=0;B<3;B++)M.fillRect(0,8+B*22,128,10);const P=new ae(T,new Kt({map:L,side:De,roughness:.8}));this.sock.add(P),this.sock.position.set(-78,6.3,-255),this.group.add(this.sock);const O=Nv(du());this.template=O,O.position.set(408,3.53,-835),O.rotation.y=-Math.PI/2;const z=O.clone();z.position.set(408,3.53,-975);const q=O.clone();q.rotation.y=Math.PI,this.group.add(O,z,q),this.movers.push({obj:q,update:B=>q.position.set(a,3.53,-2600+B*7%2300)});for(const[B,pt]of[[0,9],[140,6]]){const G=new Ee,j=new dn;h(j,0,0,0,B?"tug":"van"),j.build(G),this.group.add(G),this.movers.push({obj:G,update:ht=>{const $=(ht*pt+B)%1400,ct=$<700;G.position.set(ct?250:262,0,ct?-560-$:-1260+($-700)),G.rotation.y=ct?0:Math.PI}})}const Z=Vn(606),H=[];for(const[B,pt,G,j]of[[1650,-1900,70,420],[-1750,-2700,50,380],[1250,-4300,40,350]])for(let ht=0;ht<G;ht++){const $=B+(Z()-.5)*2*j,ct=pt+(Z()-.5)*2*j;H.push($,Mn($,ct),ct,Z()),Z()<.6&&t.add($,Mn($,ct)+5,ct,16760944,1.6)}const Q=Wt(1,1,1);Q.translate(0,.5,0);const V=new fs(Q,new Kt({roughness:.8}),H.length/4),lt=new rr(.75,.55,4);lt.rotateY(Math.PI/4),lt.translate(0,1.27,0);const ft=new fs(lt,new Kt({color:6962736,roughness:.85}),H.length/4),bt=new Dt;for(let B=0;B<H.length/4;B++){const pt=H[B*4+3];R.compose(new D(H[B*4],H[B*4+1]-.3,H[B*4+2]),new si().setFromAxisAngle(new D(0,1,0),pt*3),new D(9+pt*6,5+pt*2.5,8+pt*4)),V.setMatrixAt(B,R),ft.setMatrixAt(B,R),V.setColorAt(B,bt.setHSL(.09,.2,.72+.2*pt))}this.group.add(V,ft),this.shadowMesh=new ae(new fe,new Ai({color:659488,transparent:!0,opacity:.42,depthWrite:!1,...e(-5)})),this.group.add(this.shadowMesh);for(let B=-1030;B<=-770;B+=20)t.add(469.5,6+B*7%5,B,16767392,1.5)}makeTraffic(){const t=this.template.clone();return t.rotation.order="YXZ",t}setSun(t,e){const n=[];if(t.y>.05){const s=Math.min(9,1/Math.tan(Math.asin(t.y))),r=-t.x/Math.hypot(t.x,t.z)*s,a=-t.z/Math.hypot(t.x,t.z)*s;for(const o of this.blocks){const l=[];for(const h of[-1,1])for(const f of[-1,1]){const u=o.x+h*o.w/2,d=o.z+f*o.d/2;l.push([u,d],[u+r*o.h,d+a*o.h])}const c=m_(l);for(let h=1;h<c.length-1;h++)n.push(c[0][0],0,c[0][1],c[h+1][0],0,c[h+1][1],c[h][0],0,c[h][1])}}this.shadowMesh.geometry.dispose(),this.shadowMesh.geometry=new fe,this.shadowMesh.geometry.setAttribute("position",new ee(n,3)),this.shadowMesh.visible=n.length>0&&e<.5,this.glass.emissiveIntensity=e?.9:t.y<.2?.35:0}update(t,e,n){for(const r of this.movers)r.update(t);const s=Math.hypot(e,n);this.sock.rotation.set(0,Math.atan2(e,n)+.08*Math.sin(t*2.3),0),this.sock.children[0].rotation.x=Math.max(.06,1.25-s*.2)+.04*Math.sin(t*5.1)}}function m_(i){i=i.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);const t=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]),e=[],n=[];for(const s of i){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=0;)e.pop();e.push(s)}for(const s of i.slice().reverse()){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],s)<=0;)n.pop();n.push(s)}return e.slice(0,-1).concat(n.slice(0,-1))}class g_{constructor(){E(this,"points");E(this,"pos",[]);E(this,"col",[]);E(this,"size",[]);E(this,"uniforms",{uIntensity:{value:1},uScale:{value:600},uFog:{value:0},uTime:{value:0}});E(this,"colorAttr",null);this.points=new _l(new fe)}add(t,e,n,s,r=1,a=0){const o=new Dt(s);return this.pos.push(t,e,n),this.col.push(o.r,o.g,o.b),this.size.push(r,a),this.pos.length/3-1}build(){const t=this.points.geometry;t.setAttribute("position",new ee(this.pos,3)),this.colorAttr=new ee(this.col,3),t.setAttribute("color",this.colorAttr),t.setAttribute("aSize",new ee(this.size,2)),t.computeBoundingSphere(),this.points.material=new Te({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:ms,vertexShader:`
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
        }`}),this.points.frustumCulled=!1,this.points.renderOrder=5}setColor(t,e){const n=new Dt(e);this.colorAttr.setXYZ(t,n.r,n.g,n.b),this.colorAttr.needsUpdate=!0}update(t,e,n,s){this.uniforms.uIntensity.value=t,this.uniforms.uFog.value=e,this.uniforms.uScale.value=n,this.uniforms.uTime.value=s}}class v_{constructor(t,e){E(this,"sun",new av(16777215,3));E(this,"hemi",new nv(16777215,4473924,1));E(this,"landing",new sv(16773848,0,900,.32,.6,1.2));E(this,"dir",new D(0,1,0));E(this,"envTarget",null);this.scene=t;const n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(e,e),n.camera.near=10,n.camera.far=900;const s=46;n.camera.left=-s,n.camera.right=s,n.camera.top=s,n.camera.bottom=-s,n.bias=-4e-4,n.normalBias=.06,t.add(this.sun,this.sun.target,this.hemi,this.landing,this.landing.target)}apply(t,e){this.dir.copy(e),this.sun.color.set(t.sunColor),this.sun.intensity=t.sunIntensity,this.hemi.color.set(t.hemiSky),this.hemi.groundColor.set(t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.scene.environmentIntensity=t.envIntensity,this.landing.intensity=t.night?26e3:t.rain||t.fogDensity>3e-4?5e3:0}follow(t,e,n){this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(this.dir,420),this.sun.shadow.radius=At(1+n*.09,1,9);const s=Math.sin(e),r=-Math.cos(e);this.landing.position.set(t.x+s*4,t.y-1.5,t.z+r*4),this.landing.target.position.set(t.x+s*260,t.y-34,t.z+r*260)}captureEnvironment(t,e,n,s){const r=new Vh(n,{type:Sn,generateMipmaps:!1}),a=new Gh(5,6e4,r);a.position.copy(e);const o=s.map(f=>f.visible);s.forEach(f=>f.visible=!1);const l=this.scene.environment;this.scene.environment=null,a.update(t,this.scene),s.forEach((f,u)=>f.visible=o[u]);const c=new Vo(t),h=c.fromCubemap(r.texture);c.dispose(),r.dispose(),l?.dispose(),this.envTarget?.dispose(),this.envTarget=h,this.scene.environment=h.texture}}class __{constructor(t){E(this,"group",new Ee);E(this,"sunDir",new D);E(this,"sky");E(this,"skyUniforms",{uZenith:{value:new Dt},uHorizon:{value:new Dt},uSun:{value:new D(0,1,0)},uSunColor:{value:new Dt},uGain:{value:2}});E(this,"veil");E(this,"sun");E(this,"stars");E(this,"clouds");E(this,"cloudUniforms",{uMap:{value:null},uLit:{value:new Dt},uDark:{value:new Dt},uFog:{value:new Dt},uOpacity:{value:1},uSun:{value:new D},uGain:{value:2}});this.sky=new ae(new Ss(5e4,32,16),new Te({uniforms:this.skyUniforms,side:ze,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunColor; uniform float uGain; varying vec3 vDir;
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
        }`})),this.group.add(this.sky),this.veil=new ae(new Ss(49e3,24,12),new Ai({side:ze,transparent:!0,depthWrite:!1,fog:!1})),this.veil.renderOrder=1,this.group.add(this.veil),this.sun=new Jh(new vl({map:fu(),color:16773840,blending:ms,depthWrite:!1,fog:!1,transparent:!0})),this.sun.renderOrder=2,this.group.add(this.sun);const e=Vn(99),n=new Float32Array(700*3);for(let r=0;r<700;r++){const a=e()*Math.PI*2,o=Math.asin(.06+e()*.94);n.set([Math.cos(a)*Math.cos(o)*46e3,Math.sin(o)*46e3,Math.sin(a)*Math.cos(o)*46e3],r*3)}const s=new fe;s.setAttribute("position",new de(n,3)),this.stars=new _l(s,new Qh({color:14674175,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1})),this.stars.renderOrder=2,this.group.add(this.stars),this.clouds=this.buildClouds(t),this.group.add(this.clouds)}buildClouds(t){const e=Vn(2027),n=[];for(let h=0;h<t;h++){const f=(e()*1.5-.75)*Math.PI+(e()<.2?Math.PI:0),u=8e3+e()*13e3,d=Math.sin(f)*u,g=-Math.cos(f)*u+500,_=1900+e()*900,m=1100+e()*1900,p=420+e()*520,y=26+Math.floor(e()*22);for(let x=0;x<y;x++){const v=e()*2-1,R=e()*2-1,A=Math.pow(e(),1.5)*(1-.6*(v*v+R*R)/2);n.push({p:new D(d+v*m,_+A*p,g+R*m*.6),s:(360+e()*420)*(1-.35*A),shade:A})}}const s=new D(0,150,2500);n.sort((h,f)=>f.p.distanceToSquared(s)-h.p.distanceToSquared(s));const r=new yn(1,1),a=new Float32Array(n.length);this.cloudUniforms.uMap.value=i_();const o=new Te({uniforms:this.cloudUniforms,transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}),l=new fs(r,o,n.length),c=new jt;return n.forEach((h,f)=>{c.makeScale(h.s,h.s,h.s).setPosition(h.p),l.setMatrixAt(f,c),a[f]=h.shade}),r.setAttribute("aShade",new Xo(a,1)),l.frustumCulled=!1,l.renderOrder=3,l}apply(t){const e=t.sunElev*Ot,n=t.sunAzim*Ot;this.sunDir.set(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)).normalize();const s=this.skyUniforms;s.uZenith.value.set(t.skyZenith),s.uHorizon.value.set(t.skyHorizon),s.uSun.value.copy(this.sunDir),s.uSunColor.value.set(t.sunColor).multiplyScalar(t.night?.05:1),s.uGain.value=1/t.exposure;const r=this.veil.material;r.color.set(t.veilColor).multiplyScalar(.9/t.exposure),r.opacity=t.overcast,this.veil.visible=t.overcast>.01,this.sun.visible=t.overcast<.5,this.sun.position.copy(this.sunDir).multiplyScalar(44e3),this.sun.scale.setScalar(t.sunElev<12?9e3:6500),this.sun.material.color.set(t.sunColor).multiplyScalar(1.6),this.stars.visible=t.night>.5,this.cloudUniforms.uLit.value.set(t.cloudLit),this.cloudUniforms.uDark.value.set(t.cloudDark),this.cloudUniforms.uFog.value.set(t.fogColor),this.cloudUniforms.uOpacity.value=t.cloudOpacity,this.cloudUniforms.uSun.value.copy(this.sunDir),this.cloudUniforms.uGain.value=1.15/t.exposure,this.clouds.visible=t.cloudOpacity>.01}update(t,e){this.sky.position.set(e.position.x,0,e.position.z),this.veil.position.copy(this.sky.position),this.stars.position.copy(this.sky.position),this.sun.position.copy(this.sunDir).multiplyScalar(44e3).add(this.sky.position),this.clouds.position.x+=2.2*t,this.clouds.position.x>3e3&&(this.clouds.position.x=-3e3)}}const gu=24e3,cs=.2,x_=i=>gu*(cs*i+(1-cs)*i*i*i);function oh(i){const t=i/gu;let e=Math.max(-1,Math.min(1,t));for(let n=0;n<5;n++)e-=(cs*e+(1-cs)*e*e*e-t)/(cs+3*(1-cs)*e*e);return e}const lh=()=>new Promise(i=>setTimeout(i,0));class y_{constructor(){E(this,"mesh");E(this,"n",0);E(this,"h");E(this,"step",3)}sample(t,e){const n=this.n,s=Math.max(0,Math.min(n-1.001,(oh(t)+1)/2*(n-1))),r=Math.max(0,Math.min(n-1.001,(oh(e)+1)/2*(n-1))),a=s|0,o=r|0,l=s-a,c=r-o,h=this.h,f=o*n+a;return(h[f]*(1-l)+h[f+1]*l)*(1-c)+(h[f+n]*(1-l)+h[f+n+1]*l)*c}async build(t,e){this.n=t;const n=this.h=new Float32Array(t*t),s=new Float32Array(t);for(let x=0;x<t;x++)s[x]=x_(x/(t-1)*2-1);let r=performance.now();for(let x=0;x<t;x++){const v=s[x];for(let R=0;R<t;R++)n[x*t+R]=Mn(s[R],v);performance.now()-r>40&&(e(x/t*.55),await lh(),r=performance.now())}const a=new Uint8Array(t*t*4),o=new Uint8Array(t*t*4);for(let x=0;x<t;x++){const v=s[x],R=Math.max(0,x-1),A=Math.min(t-1,x+1);for(let T=0;T<t;T++){const L=s[T],w=Math.max(0,T-1),M=Math.min(t-1,T+1),P=n[x*t+T],O=(n[x*t+M]-n[x*t+w])/(s[M]-s[w]),z=(n[A*t+T]-n[R*t+T])/(s[A]-s[R]),q=1/Math.hypot(O,1,z),Z=-O*q,H=q,Q=-z*q,V=(x*t+T)*4;o[V]=Z*127+128,o[V+1]=H*127+128,o[V+2]=Q*127+128,o[V+3]=255;const lt=1-H,ft=.5+.5*_n(L/95,v/95,3,61),bt=.5+.5*ar(L/21,v/21,62);let B=86+30*ft,pt=118+22*ft,G=56+14*ft;Ll(L,v)>.5&&(B=104+22*ft,pt=132+16*ft,G=66+10*ft);const ht=mu(L,v,P,lt);if(ht>0){const Tt=Math.min(1,ht*1.1);B+=(26-B)*Tt,pt+=(48-pt)*Tt,G+=(30-G)*Tt}const $=Math.min(1,xe(.2,.4,lt)+.9*xe(900,1250,P));if($>0){const Tt=84+46*ft;B+=(Tt*1.04-B)*$,pt+=(Tt-pt)*$,G+=(Tt*.95-G)*$}const ct=xe(1e3,1420,P+320*(ft-.5))*(1-.8*xe(.36,.62,lt));if(ct>0&&(B+=(240-B)*ct,pt+=(244-pt)*ct,G+=(250-G)*ct),P<Ye+2.4){const Tt=1-xe(Ye+.4,Ye+2.4,P);if(B+=(150-B)*Tt,pt+=(140-pt)*Tt,G+=(118-G)*Tt,P<Ye){const zt=xe(0,6,Ye-P);B+=(20-B)*zt,pt+=(78-pt)*zt,G+=(84-G)*zt}}const Rt=.88+.16*bt;a[V]=Math.min(255,B*Rt),a[V+1]=Math.min(255,pt*Rt),a[V+2]=Math.min(255,G*Rt),a[V+3]=255}performance.now()-r>40&&(e(.55+x/t*.4),await lh(),r=performance.now())}const l=(x,v)=>{const R=new sr(x,t,t,We);return R.magFilter=$e,R.minFilter=Tn,R.generateMipmaps=!0,R.anisotropy=8,v&&(R.colorSpace=Be),R.needsUpdate=!0,R},c=this.step,h=(t-1)/c+1,f=new Float32Array(h*h*3),u=new Float32Array(h*h*2),d=new Float32Array(h*h*3);for(let x=0;x<h;x++)for(let v=0;v<h;v++){const R=x*h+v,A=x*c*t+v*c;f[R*3]=s[v*c],f[R*3+1]=n[A],f[R*3+2]=s[x*c],u[R*2]=(v*c+.5)/t,u[R*2+1]=(x*c+.5)/t,d[R*3]=(o[A*4]-128)/127,d[R*3+1]=(o[A*4+1]-128)/127,d[R*3+2]=(o[A*4+2]-128)/127}const g=new Uint32Array((h-1)*(h-1)*6);let _=0;for(let x=0;x<h-1;x++)for(let v=0;v<h-1;v++){const R=x*h+v,A=R+1,T=R+h,L=T+1;g[_++]=R,g[_++]=T,g[_++]=A,g[_++]=A,g[_++]=T,g[_++]=L}const m=new fe;m.setAttribute("position",new de(f,3)),m.setAttribute("uv",new de(u,2)),m.setAttribute("normal",new de(d,3)),m.setAttribute("color",new de(new Float32Array(h*h*3).fill(1),3)),m.setIndex(new de(g,1)),m.computeBoundingSphere();const p=new Kt({map:l(a,!0),normalMap:l(o,!1),normalMapType:Ph,vertexColors:!0,roughness:.94,metalness:0,envMapIntensity:.55,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),y=t_();p.onBeforeCompile=x=>{x.uniforms.detailMap={value:y},x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D detailMap;
varying vec3 vWPos;`).replace("#include <map_fragment>",`#include <map_fragment>
          vec3 dA = texture2D(detailMap, vWPos.xz * 0.043).rgb;
          vec3 dB = texture2D(detailMap, vWPos.xz * 0.0037).rgb;
          float dC = texture2D(detailMap, vWPos.xz * 0.31).b;
          diffuseColor.rgb *= (0.5 + 0.75 * dA.r) * (0.74 + 0.52 * dB.g) * (0.78 + 0.44 * dC);`)},this.mesh=new ae(m,p),this.mesh.receiveShadow=!0,this.mesh.name="terrain",e(1)}applySun(t){const e=this.mesh.geometry,n=e.getAttribute("position"),s=e.getAttribute("color"),r=s.array,a=n.array;if(t.y<=.02){r.fill(1),s.needsUpdate=!0;return}for(let o=0;o<n.count;o++){const l=a[o*3],c=a[o*3+1],h=a[o*3+2];let f=1;for(let d=45;d<11e3;d*=1.27){const g=c+t.y*d;if(g>3300)break;const _=(g-this.sample(l+t.x*d,h+t.z*d))/d;if(_<f&&(f=_,_<-.04))break}const u=xe(-.025,.035,f);r[o*3]=.4+.6*u,r[o*3+1]=.43+.57*u,r[o*3+2]=.5+.5*u}s.needsUpdate=!0}}function M_(){const i=[],t=(n,s,r,a)=>{const o=new rr(n,s,6,1,!0).toNonIndexed();o.translate(0,r+s/2,0);const l=o.getAttribute("position").count,c=new Float32Array(l*3),h=o.getAttribute("position");for(let f=0;f<l;f++){const u=(h.getY(f)-r)/s,d=a*(.55+.45*u);c.set([d,d,d],f*3)}o.setAttribute("color",new de(c,3)),i.push(o)};t(.34,.62,.12,.85),t(.25,.52,.42,1),t(.15,.36,.7,1.1);const e=new Ci(.035,.05,.2,5,1,!0).toNonIndexed();return e.translate(0,.1,0),e.setAttribute("color",new de(new Float32Array(e.getAttribute("position").count*3).fill(.5),3)),i.push(e),Al(i)}function S_(i){const t=new Ee;t.name="vegetation";const e=Vn(8123),n=1500,s=new Map;let r=0;for(let y=0;y<i*14&&r<i;y++){const x=e()<.72,v=(e()*2-1)*(x?2600:5200),R=x?900-e()*5200:7500-e()*15500,A=Mn(v,R);if(A<Ye+1.6)continue;const T=Math.hypot(Mn(v+8,R)-A,Mn(v,R+8)-A)/8,L=1-1/Math.sqrt(1+T*T);if(e()>mu(v,R,A,L))continue;const w=Math.floor(v/n)+","+Math.floor(R/n);s.has(w)||s.set(w,[]),s.get(w).push(v,A-.4,R,15+e()*13,e()),r++}const a=M_(),o=new Kt({vertexColors:!0,roughness:.95,metalness:0,side:De,envMapIntensity:.4}),l=new jt,c=new si,h=new D,f=new D,u=new Dt,d=new D(0,1,0);for(const y of s.values()){const x=y.length/5,v=new fs(a,o,x);for(let R=0;R<x;R++){const A=y[R*5+3],T=y[R*5+4];f.set(y[R*5],y[R*5+1],y[R*5+2]),c.setFromAxisAngle(d,T*6.28),h.set(A*(.85+.4*T),A,A*(.85+.4*T)),v.setMatrixAt(R,l.compose(f,c,h)),v.setColorAt(R,u.setHSL(.3+.05*T,.36+.12*T,.085+.05*(T*7%1)))}v.computeBoundingSphere(),v.receiveShadow=!1,t.add(v)}const g=new wl(1,1),_=g.getAttribute("position");for(let y=0;y<_.count;y++){const x=.78+.44*(Math.abs(Math.sin(_.getX(y)*12.9+_.getY(y)*78.2+_.getZ(y)*37.7)*43758.5)%1);_.setXYZ(y,_.getX(y)*x,_.getY(y)*x*.7,_.getZ(y)*x)}g.computeVertexNormals();const m=[];for(let y=0;y<26e3&&m.length<1100*5;y++){const x=(e()*2-1)*2300,v=40+e()*260;if(Math.abs(x)<70&&v<140)continue;const R=Mn(x,v);R<Ye-.9||R>Ye+3.2||m.push(x,R,v,1.2+e()*e()*5.5,e())}const p=new fs(g,new Kt({color:10721932,roughness:.92,flatShading:!0}),m.length/5);for(let y=0;y<m.length/5;y++){const x=m[y*5+4],v=m[y*5+3];f.set(m[y*5],m[y*5+1]-v*.15,m[y*5+2]),c.setFromEuler(new un(x*.6,x*6.28,x*.4)),h.set(v*(.8+x*.7),v*(.5+x*.5),v),p.setMatrixAt(y,l.compose(f,c,h)),p.setColorAt(y,u.setHSL(.09,.08+.08*x,.42+.2*x))}return p.receiveShadow=!0,t.add(p),t}class w_{constructor(){E(this,"mesh");E(this,"uniforms",{uTime:{value:0},uShallow:{value:new Dt(3122074)},uDeep:{value:new Dt(741219)},uNormalMap:{value:null},uDepthMap:{value:null},uRipple:{value:1}});E(this,"material");const a=new Uint8Array(262144);for(let f=0;f<256;f++)for(let u=0;u<256;u++){const d=-4200+(u+.5)/256*8400,g=-200+(f+.5)/256*8400,_=Ye-Mn(d,g),m=(f*256+u)*4;a[m]=Math.max(0,Math.min(255,_/14*255)),a[m+3]=255}const o=new sr(a,256,256,We);o.magFilter=o.minFilter=$e,o.needsUpdate=!0,this.uniforms.uDepthMap.value=o,this.uniforms.uNormalMap.value=e_();const l=new yn(8400,8400,1,1);l.rotateX(-Math.PI/2),l.translate(0/2,Ye,8e3/2);const c=this.material=new Kt({color:16777215,roughness:.09,metalness:0,envMapIntensity:1.25}),h=this.uniforms;c.onBeforeCompile=f=>{Object.assign(f.uniforms,h),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uTime; uniform float uRipple; uniform vec3 uShallow; uniform vec3 uDeep;
          uniform sampler2D uNormalMap; uniform sampler2D uDepthMap; varying vec3 vWPos;`).replace("#include <color_fragment>",`#include <color_fragment>
          vec2 dUv = vec2((vWPos.x + 4200.0) / 8400.0, (vWPos.z + 200.0) / 8400.0);
          float depth = texture2D(uDepthMap, dUv).r;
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
          normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness + 0.1 * smoothstep(300.0, 6000.0, length(cameraPosition - vWPos));")},this.mesh=new ae(l,c),this.mesh.receiveShadow=!0,this.mesh.name="water"}setColors(t,e,n){this.uniforms.uShallow.value.set(t),this.uniforms.uDeep.value.set(e),this.uniforms.uRipple.value=n}update(t){this.uniforms.uTime.value=t}}const gi={sunElev:36,sunAzim:42,skyZenith:2056132,skyHorizon:11719662,exposure:.43,sunIntensity:9.5,sunColor:16773596,hemiSky:11127039,hemiGround:5661503,hemiIntensity:1.25,envIntensity:1,fogColor:10929898,fogDensity:46e-6,overcast:0,veilColor:10134702,cloudLit:16777215,cloudDark:10465478,cloudOpacity:.95,lights:.55,rain:0,wet:0,night:0,waterShallow:3126182,waterDeep:745332,ripple:1},ch={clear:gi,sunset:{...gi,sunElev:6.5,sunAzim:24,skyZenith:3758236,skyHorizon:16234112,exposure:.6,sunIntensity:7.5,sunColor:16756848,hemiSky:13213864,hemiGround:4866104,hemiIntensity:1.1,fogColor:14725260,fogDensity:5e-5,cloudLit:16765600,cloudDark:9074832,lights:1,waterShallow:4886410,waterDeep:1326933},sunrise:{...gi,sunElev:8,sunAzim:-128,skyZenith:4876968,skyHorizon:15975596,exposure:.6,sunIntensity:7,sunColor:16762010,hemiSky:12628176,hemiGround:4472892,hemiIntensity:1.2,fogColor:14205120,fogDensity:7e-5,cloudLit:16767168,cloudDark:8423592,lights:1},overcast:{...gi,sunElev:42,sunIntensity:2.2,sunColor:15265525,hemiSky:13620958,hemiGround:5659730,hemiIntensity:3,envIntensity:.6,exposure:.55,fogColor:11121339,fogDensity:9e-5,overcast:.93,veilColor:10792374,cloudLit:12896977,cloudDark:8226190,lights:.9,waterShallow:5146246,waterDeep:1853524,ripple:1.1},rain:{...gi,sunElev:40,sunIntensity:1.2,sunColor:14673646,hemiSky:11186876,hemiGround:4738632,hemiIntensity:2.6,envIntensity:.55,exposure:.5,fogColor:9081756,fogDensity:22e-5,overcast:1,veilColor:8358033,cloudLit:10133929,cloudDark:6054763,lights:1.5,rain:1,wet:1,waterShallow:3959404,waterDeep:1587780,ripple:1.5},fog:{...gi,sunElev:30,sunIntensity:2,sunColor:15790318,hemiSky:13949148,hemiGround:6317148,hemiIntensity:2.8,envIntensity:.5,exposure:.55,fogColor:12830924,fogDensity:75e-5,overcast:1,veilColor:12830924,cloudOpacity:0,lights:1.8,wet:.3,waterShallow:6064778,waterDeep:2774368,ripple:.6},night:{...gi,sunElev:24,sunAzim:-60,skyZenith:264470,skyHorizon:726832,sunIntensity:.9,sunColor:10336511,hemiSky:2900596,hemiGround:791068,hemiIntensity:1.7,envIntensity:.4,exposure:1.05,fogColor:660002,fogDensity:5e-5,overcast:.97,veilColor:462108,cloudLit:2766160,cloudDark:791072,cloudOpacity:.7,lights:4.2,night:1,waterShallow:797242,waterDeep:266010,ripple:.9}},ta={flareHeight:9.5,flareSink:.35,lateralTarget:0,holdBank:0,pitchBias:0,goAroundBelow:0};class b_{constructor(t,e,n={...ta}){E(this,"integ",0);E(this,"going",!1);this.spec=t,this.maxBank=e,this.opt=n}update(t,e){const n=this.opt,s=t.onGround[0]||t.onGround[1],r=t.x-n.lateralTarget;let a;if(s)a=At(-(.06*r+.3*t.vx)-1.5*t.heading,-1,1);else{const u=t.agl<25?1.6:1;let d=At(-(.0032*u*r+.05*u*t.vx),-18*Ot,18*Ot);n.holdBank&&t.agl<12&&(d=n.holdBank),a=At(d/this.maxBank,-1,1)}if(s)return{pitch:0,roll:a,throttle:null};if(n.goAroundBelow&&(t.agl<n.goAroundBelow||this.going))return this.going=!0,{pitch:.55,roll:a,throttle:null};const o=Math.tan(re.glideDeg*Ot),l=(t.z+re.aimDistance)*o;let c=-t.gs*o+At(.22*(l-t.agl),-2.5,2.5),h=0;n.flareHeight>0&&t.agl<n.flareHeight&&(c=Math.max(c,-(n.flareSink+(3.3-n.flareSink)*(t.agl/n.flareHeight))),h=n.pitchBias);const f=c-t.vy;return this.integ=At(this.integ+.1*f*e,-.6,.6),{pitch:At(.28*f+this.integ+h,-1,1),roll:a,throttle:null}}}const E_={clear:"Clear skies",sunrise:"Sunrise",sunset:"Golden sunset",overcast:"Overcast",rain:"Rain",fog:"Fog",night:"Night"};function as(i=new Date){return i.toISOString().slice(0,10)}function T_(i=new Date){return Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate()+1)-i.getTime()}function qr(i=as()){const t=xv("flare-daily-"+i),e=Vn(t),n=h=>{let f=e()*h.reduce((u,d)=>u+d[1],0);for(const[u,d]of h)if((f-=d)<=0)return u;return h[0][0]},s=n([["beginner",3],["advanced",3],["expert",1.5]]),r=n([["clear",5],["sunset",2],["sunrise",1],["overcast",1.5],["rain",1.2],["fog",.8],["night",1.2]]),a=s==="beginner"?0:s==="advanced"?1:2,o=e()<.5?-1:1,l=(25+e()*60)*o,c=4+e()*6+a*(2+e()*5)+(r==="rain"?3:0);return{id:"daily-"+i,ranked:!0,airport:"alpine-bay",aircraft:"fl220",runway:re.ident,weather:r,difficulty:s,startAlt:(640+e()*60)*Pi,startDist:3600,startOffset:(18+e()*22)*(e()<.5?-1:1),startHeading:0,airspeed:135*me,wind:{dirDeg:(re.headingDeg+l+360)%360,speed:c*me,gust:(1+e()*2+a*1.5)*me,turbulence:.25+.2*a+(r==="rain"?.2:0),shear:0,seed:t},surprise:n(s==="beginner"?[["none",3],["gust",2],["slowVacate",1.2],["lineUp",1.2]]:[["none",2],["gust",2],["shear",1.5],["slowVacate",1.5],["lineUp",1.5]]),seed:t}}function to(i={}){const t={id:"practice",ranked:!1,airport:"alpine-bay",aircraft:"fl220",runway:re.ident,weather:"clear",difficulty:"beginner",startAlt:668*Pi,startDist:3600,startOffset:24,startHeading:0,airspeed:135*me,wind:{dirDeg:200,speed:8*me,gust:2*me,turbulence:.25,shear:0,seed:20261},surprise:"none",seed:20261},e={...t,...i,wind:{...t.wind,...i.wind??{}}};return i.windKt!==void 0&&(e.wind.speed=i.windKt*me),i.windDir!==void 0&&(e.wind.dirDeg=i.windDir),e}const is={cl:0,cd:0,cy:0,stalled:!1,groundEffect:0};function A_(i,t,e,n,s){const r=_v(At(1-n/i.span,0,1)),a=i.cl0+i.clAlpha*i.alphaStall,o=t>i.alphaStall;let l=o?Math.max(.7,a-3.2*(t-i.alphaStall)):i.cl0+i.clAlpha*t;l=Math.max(l,-.5),l*=(1+.09*r)*(1-.6*s);let c=i.cd0+i.kInduced*(1-.4*r)*l*l+.07*s+.6*e*e;return o&&(c+=1.4*(t-i.alphaStall)),is.cl=l,is.cd=c,is.cy=-i.cySide*e,is.stalled=o,is.groundEffect=r,is}function C_(i){const t=i.cl0+i.clAlpha*i.alphaStall;return Math.sqrt(2*i.mass*9.80665/(1.225*i.wingArea*t))}const R_={runway:{roll:.018,brake:1,side:.7},paved:{roll:.02,brake:1,side:.7},grass:{roll:.09,brake:.45,side:.3},water:{roll:.6,brake:0,side:.2},terrain:{roll:.3,brake:.4,side:.4}};function P_(i,t,e,n,s){if(t<=0)return 0;const r=Math.min(t,i.travel),a=n>0?(r-e)/n:0;let o=i.k*r+i.c*(a<0?.3:1)*a;return t>i.travel&&(o+=i.k*12*(t-i.travel)+i.c*4*Math.max(0,-s)),Math.max(0,o)}class hh{constructor(){E(this,"t",0);E(this,"x",0);E(this,"y",0);E(this,"z",0);E(this,"vx",0);E(this,"vy",0);E(this,"vz",0);E(this,"heading",0);E(this,"pitch",0);E(this,"roll",0);E(this,"p",0);E(this,"q",0);E(this,"r",0);E(this,"throttle",0);E(this,"n1",0);E(this,"flaps",1);E(this,"spoilers",0);E(this,"reverser",0);E(this,"brake",0);E(this,"aileron",0);E(this,"elevator",0);E(this,"rudder",0);E(this,"gearComp",[0,0,0]);E(this,"gearLoad",[0,0,0]);E(this,"onGround",[!1,!1,!1]);E(this,"gearSurface",["runway","runway","runway"]);E(this,"wheelSpin",[0,0,0]);E(this,"wheelSlip",[0,0,0]);E(this,"ias",0);E(this,"gs",0);E(this,"alpha",0);E(this,"beta",0);E(this,"agl",0);E(this,"loadFactor",1);E(this,"stalled",!1);E(this,"stallWarn",!1);E(this,"groundEffect",0);E(this,"crashed",!1);E(this,"goAround",!1)}}const vi=[0,0,0];class L_{constructor(t,e,n){E(this,"s",new hh);E(this,"events",[]);E(this,"atInt",0);E(this,"trimThr",.2);E(this,"prevV",0);E(this,"wowTime",0);E(this,"airTime",0);E(this,"noseTime",0);E(this,"vStall");this.spec=t,this.assist=e,this.env=n,this.vStall=C_(t)}reset(t){const e=this.s=new hh,n=this.spec;e.x=t.x,e.z=t.z,e.y=t.alt-n.main.y,e.heading=t.headingOffset,e.pitch=n.trimPitch,this.env.windAt(e.x,e.y,e.z,0,vi);const s=t.glideDeg*Ot;e.vx=Math.sin(e.heading)*Math.cos(s)*t.airspeed+vi[0],e.vy=-Math.sin(s)*t.airspeed,e.vz=-Math.cos(e.heading)*Math.cos(s)*t.airspeed+vi[2];const r=.5*Jc*t.airspeed*t.airspeed*n.wingArea,a=n.mass*rs/r,l=(r*(n.cd0+n.kInduced*a*a)-n.mass*rs*Math.sin(s))/n.maxThrust;e.n1=e.throttle=At((l-n.idleThrust)/(1-n.idleThrust),0,1),this.trimThr=e.throttle,this.atInt=0,this.prevV=t.airspeed,this.wowTime=this.airTime=this.noseTime=0,this.events.length=0,this.step(0,{pitch:0,roll:0,throttle:null})}step(t,e){const n=this.s,s=this.spec,r=this.env,a=this.assist,o=At(e.pitch,-1,1),l=At(e.roll,-1,1);this.events.length=0;const c=Math.cos(n.heading),h=Math.sin(n.heading),f=Math.cos(n.pitch),u=Math.sin(n.pitch),d=Math.cos(n.roll),g=Math.sin(n.roll),_=h*f,m=u,p=-c*f,y=c,x=h,v=-h*u,R=f,A=c*u,T=y*d-v*g,L=-R*g,w=x*d-A*g,M=v*d+y*g,P=R*d,O=A*d+x*g;r.windAt(n.x,n.y,n.z,n.t,vi);const z=n.vx-vi[0],q=n.vy-vi[1],Z=n.vz-vi[2],H=Math.max(1,Math.hypot(z,q,Z)),Q=z/H,V=q/H,lt=Z/H,ft=Q*_+V*m+lt*p,bt=Q*M+V*P+lt*O,B=Q*T+V*L+lt*w,pt=Math.atan2(-bt,ft),G=Math.asin(At(B,-1,1)),j=n.onGround[0]||n.onGround[1],ht=n.onGround[0]&&n.onGround[1],$=j||n.onGround[2];j?this.wowTime+=t:this.wowTime=0,$?this.airTime=0:this.airTime+=t,n.onGround[2]&&j?this.noseTime+=t:this.noseTime=0;const ct=Math.hypot(n.vx,n.vz),Rt=this.wowTime>.55||n.spoilers>0&&this.airTime<.35?1:0;n.spoilers=At(n.spoilers+(Rt?2.4:-3)*t,0,1);const Tt=this.noseTime>.3&&ct>25&&!n.crashed;n.reverser=At(n.reverser+(Tt?.8:-.8)*t,0,1),n.brake=At(n.brake+(this.noseTime>.8||j&&n.crashed?.7:-2)*t,0,.62);let zt=n.throttle;if(n.crashed)zt=0;else if(j)zt=n.reverser>.85&&ct>31?.72:0;else if(e.throttle!==null)zt=At(e.throttle,0,1);else if(n.goAround)zt=Math.min(.92,zt+.7*t);else if(a.autoThrottle)if(n.agl<8&&n.t>1)zt=Math.max(0,zt-.55*t);else{const nt=s.vApp-H,It=t>0?(H-this.prevV)/t:0;this.atInt=At(this.atInt+.006*nt*t,-.25,.25);const oe=At(this.trimThr+.03*nt-.05*It+this.atInt,0,1);zt+=At(oe-zt,-.5*t,.5*t)}this.prevV=H,n.throttle=zt,t>0&&(n.n1+=(zt-n.n1)*(1-Math.exp(-t/s.spoolTime)));let tt=s.maxThrust*(s.idleThrust+(1-s.idleThrust)*n.n1);n.reverser>.85?tt=-.45*s.maxThrust*n.n1:n.reverser>.05&&(tt=s.maxThrust*s.idleThrust*.3);const at=A_(s,pt,G,n.agl+2.6,n.spoilers),I=.5*Jc*H*H*s.wingArea;let Ct=I*at.cl,rt=I*at.cd;const Mt=I*at.cy;n.crashed&&(Ct*=.2,rt*=3,tt=0);let dt=L*lt-w*V,kt=w*Q-T*lt,xt=T*V-L*Q;const C=Math.hypot(dt,kt,xt)||1;dt/=C,kt/=C,xt/=C;const S=s.mass;let k=Ct*dt-rt*Q+Mt*T+tt*_,K=Ct*kt-rt*V+Mt*L+tt*m-S*rs,it=Ct*xt-rt*lt+Mt*w+tt*p;const J=h,Pt=-c,mt=c,St=h,$t=n.vx*J+n.vz*Pt,ot=n.vx*mt+n.vz*St;let Et=1e9;for(let nt=0;nt<3;nt++){const It=nt===2?s.nose:s.main,oe=nt===0?-It.x:nt===1?It.x:0,Re=n.x+T*oe+M*It.y-_*It.z,se=n.y+L*oe+P*It.y-m*It.z,Ze=n.z+w*oe+O*It.y-p*It.z,Ue=r.groundAt(Re,Ze),Xn=se-Ue.h;nt<2&&Xn<Et&&(Et=Xn);const Rs=n.onGround[nt],Ke=P_(It,-Xn,n.gearComp[nt],t,n.vy);n.gearComp[nt]=At(-Xn,0,It.travel),n.gearLoad[nt]=Ke,n.onGround[nt]=Xn<0,n.gearSurface[nt]=Ue.surface,n.onGround[nt]&&!Rs&&this.events.push({type:"gearTouch",gear:nt,vs:n.vy,surface:Ue.surface,load:Ke}),!n.onGround[nt]&&Rs&&this.events.push({type:"gearLift",gear:nt,vs:n.vy,surface:Ue.surface,load:0});const Ii=$t/It.wheelR;if(n.onGround[nt]){K+=Ke;const ai=R_[Ue.surface],Ui=Ue.surface==="runway"||Ue.surface==="paved"?r.friction:1,Ni=nt<2?n.brake*s.brakeMu*ai.brake*Ui:0,Ps=-At($t/.4,-1,1)*Ke*(ai.roll+Ni),oi=-Ke*At(ot*.6,-ai.side*Ui,ai.side*Ui);k+=Ps*J+oi*mt,it+=Ps*Pt+oi*St,n.wheelSlip[nt]=Math.abs(Ii-n.wheelSpin[nt])*It.wheelR,n.wheelSpin[nt]+=(Ii-n.wheelSpin[nt])*Math.min(1,t*13)}else n.wheelSlip[nt]=0,n.wheelSpin[nt]*=Math.exp(-t*.12)}if(n.crashed){const nt=Math.exp(-t*(n.gearSurface[0]==="water"?2.2:.9));n.vx*=nt,n.vz*=nt}const Gt=At(H/s.vRef,.25,1.15);let Ht=l*a.maxBank,wt=s.rollOmega*Gt;ht?(Ht=0,wt=5):j&&(Ht*=.3,wt=3.5);const Jt=wt*wt*(Ht-n.roll)-2*s.rollZeta*wt*n.p+($?0:r.turbRoll(n.t)*s.turbulenceGain);let Vt=o>=0?s.trimPitch+o*(s.maxPitchUp-s.trimPitch):s.trimPitch+o*(s.trimPitch-s.maxPitchDown),ne=s.pitchOmega*Gt;const U=Math.asin(At(V,-1,1));a.stallProtection?Vt=Math.min(Vt,U+s.alphaStall-2.5*Ot):at.stalled&&(Vt-=3*Ot+2*(pt-s.alphaStall)),j&&(Vt=Math.max(0,o)*4.5*Ot*At((H-40)/25,0,1),ne=1.15),n.crashed&&(Vt=0,ne=1.5);const vt=ne*ne*(Vt-n.pitch)-2*s.pitchZeta*ne*n.q+($?0:r.turbPitch(n.t)*s.turbulenceGain);let Y;if(j){const nt=Math.atan2(ot,Math.max(5,$t)),It=(9-6*At(ct/60,0,1))*Ot,oe=n.gearSurface[0]==="grass"||n.gearSurface[1]==="grass";Y=l*It+(ct>8?1.4*nt:0)+(oe?.05*Math.sin(n.t*7.3)*At(ct/30,0,1):0)}else{const nt=a.decrab*xe(18,5,n.agl)*(n.t>1?1:0);Y=rs/H*Math.tan(n.roll)*f+(1-nt)*1.6*G+nt*1.2*la(-n.heading)}const et=(Y-n.r)/s.yawTau;n.vx+=k/S*t,n.vy+=K/S*t,n.vz+=it/S*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.p+=Jt*t,n.q+=vt*t,n.r+=et*t,n.roll=At(n.roll+n.p*t,-1.2,1.2),n.pitch=At(n.pitch+n.q*t,-.5,.5),n.heading=la(n.heading+n.r*t),n.t+=t,n.ias=H,n.gs=Math.hypot(n.vx,n.vz),n.alpha=pt,n.beta=G,n.agl=Et,n.loadFactor=Ct/(S*rs),n.stalled=at.stalled&&!$,n.stallWarn=!$&&(pt>s.alphaStall-3*Ot||H<this.vStall*1.07),n.groundEffect=at.groundEffect;const _t=1-Math.exp(-t*14);n.aileron+=(At((Ht-n.roll)*2.6-n.p*.7,-1,1)-n.aileron)*_t,n.elevator+=(At((Vt-n.pitch)*7-n.q*1.2+.12,-1,1)-n.elevator)*_t,n.rudder+=(At((Y-n.r)*2.5,-1,1)-n.rudder)*_t}}class D_{constructor(t){this.cfg=t}components(){const t=(this.cfg.dirDeg-re.headingDeg)*Ot;return{head:this.cfg.speed*Math.cos(t),cross:this.cfg.speed*Math.sin(t)}}windAt(t,e,n,s,r){const a=this.cfg,o=a.seed,l=.65*qe(s*.23,o+1)+.35*qe(s*.71,o+2),c=Math.max(0,a.speed+a.gust*l),h=9*qe(s*.17,o+3)*At(a.gust/4+.3,0,1.5)*Ot,f=(a.dirDeg-re.headingDeg)*Ot+h,u=.78+.22*At(e/110,0,1.3),d=c*u;if(r[0]=-d*Math.sin(f),r[2]=d*Math.cos(f),r[1]=a.turbulence*1.3*qe(s*.9,o+4),a.shear>0&&(r[2]-=a.shear*5.5*xe(130,35,e)*(.6+.4*qe(s*.3,o+5))),a.pulse&&s>a.pulse.t0&&s<a.pulse.t0+a.pulse.dur){const _=Math.sin(Math.PI*(s-a.pulse.t0)/a.pulse.dur);r[0]-=a.pulse.cross*_*_,r[2]+=a.pulse.head*_*_}const g=a.turbulence;r[0]+=g*1.1*qe(s*1.4,o+6),r[2]+=g*.9*qe(s*1.1,o+7)}turbRoll(t){const e=this.cfg.pulse;let n=0;if(e&&e.cross&&t>e.t0&&t<e.t0+e.dur){const s=Math.sin(Math.PI*(t-e.t0)/e.dur);n=-Math.sign(e.cross)*.4*s*s*Math.min(1,Math.abs(e.cross)/7)}return n+this.cfg.turbulence*.3*(qe(t*1.6,this.cfg.seed+8)+.5*qe(t*3.7,this.cfg.seed+9))}turbPitch(t){return this.cfg.turbulence*.08*qe(t*1.9,this.cfg.seed+10)}}function I_(i,t={}){const e={...hu[i]};return t.guidance===!1&&(e.guidance=!1),e}function U_(i,t,e){const n=Math.cos(i.heading),s=Math.sin(i.heading),r=Math.cos(i.pitch),a=Math.sin(i.pitch),o=Math.cos(i.roll),l=Math.sin(i.roll),c=s*r,h=a,f=-n*r,u=-s*a,d=r,g=n*a,_=n*o-u*l,m=-d*l,p=s*o-g*l,y=u*o+n*l,x=d*o,v=g*o+s*l;for(const[R,A,T,L]of t.strikes){const w=i.y+m*A+x*T-h*L,M=i.x+_*A+y*T-c*L,P=i.z+p*A+v*T-f*L,O=e.groundAt(M,P);if(w<O.h)return{part:R,surface:O.surface}}return null}class N_{constructor(t){E(this,"phase","approach");E(this,"touchdown",null);E(this,"touchdownTime",-1);E(this,"failTime",-1);E(this,"flags",{bounces:0,noseFirst:!1,tailStrike:!1,excursion:!1,failure:null,failureDetail:null});E(this,"events",[]);E(this,"maxImpactFpm",0);E(this,"towerCalled",!1);E(this,"goAround",!1);E(this,"goAroundDone",!1);E(this,"airborneAfterTd",!1);E(this,"spoilersSeen",!1);E(this,"reverseSeen",!1);E(this,"minAglSeen",1e9);E(this,"maxIasNearRunway",0);E(this,"phys",null);E(this,"resultAt",-1);this.spec=t}get complete(){return this.resultAt>=0}update(t,e,n={occupied:!1,occupiedOnArrival:!1}){const s=t.s;if(this.phys=t,this.events.length=0,this.phase==="failed"){this.resultAt<0&&s.t>this.failTime+2.4&&(this.resultAt=s.t);return}const r=s.onGround[0]||s.onGround[1];this.minAglSeen=Math.min(this.minAglSeen,s.agl),s.z<300&&(this.maxIasNearRunway=Math.max(this.maxIasNearRunway,s.ias));for(const o of e){if(o.type!=="gearTouch")continue;const l=o.vs/Tl;if(this.maxImpactFpm=Math.max(this.maxImpactFpm,-l),o.surface==="water")return this.fail(s.t,"LANDED IN THE LAKE","You touched down in the water short of the runway. Keep the two white and two red lights beside the runway.");if(o.gear===2){if(!this.touchdown&&!F_(e,o)&&(this.flags.noseFirst=!0,-l>420))return this.fail(s.t,"NOSE GEAR COLLAPSE","The nose wheel hit the runway first and hard. Tilt back to raise the nose before touchdown.");this.events.push({type:"noseTouch",t:s.t,gear:2,vsFpm:l,surface:o.surface});continue}if(!this.touchdown&&(n.occupied||this.towerCalled))return this.fail(s.t,"RUNWAY OCCUPIED","The tower told you to go around because another aircraft was on the runway. Pull back and climb away, then you get a fresh approach.");if(-l>On.crashFpm)return this.fail(s.t,"CRASH LANDING",`The aircraft hit the ground at ${Math.round(-l)} ft/min. Reduce the descent before touchdown.`);if(o.surface!=="runway"){if(s.z>0)return this.fail(s.t,"LANDED SHORT","You touched down before the runway. Hold the glide path a little longer.");if(!this.touchdown)return this.fail(s.t,"MISSED THE RUNWAY","You touched down beside the runway. Line up with the centreline earlier.")}this.touchdown?this.airborneAfterTd&&(this.airborneAfterTd=!1):(this.touchdown={vsFpm:l,offsetM:s.x,distanceM:-(s.z+this.spec.main.z),speedKt:s.ias/me,bankDeg:s.roll/Ot,pitchDeg:s.pitch/Ot,headingErrDeg:s.heading/Ot},this.touchdownTime=s.t,this.phase="rollout"),this.events.push({type:"mainTouch",t:s.t,gear:o.gear,vsFpm:l,surface:o.surface})}const a=U_(s,this.spec,t.env);if(a){if(a.surface==="water")return this.fail(s.t,"DITCHED IN THE LAKE","The aircraft hit the water. Reduce your descent rate earlier.");if(a.part==="wing")return this.fail(s.t,"WING STRIKE","A wingtip hit the ground. Level the wings before touchdown.");if(a.part==="engine")return this.fail(s.t,"ENGINE STRIKE","An engine pod hit the ground. Keep the bank angle small near the runway.");if(a.part==="tail"){if(!this.flags.tailStrike&&(this.flags.tailStrike=!0,s.vy<-1.8||s.pitch>11.5*Ot))return this.fail(s.t,"TAIL STRIKE","The tail hit the runway hard. Flare gently, only a few degrees.")}else return this.fail(s.t,"CRASH",a.surface==="terrain"?"The aircraft hit terrain.":"The fuselage hit the ground.")}if(this.touchdown)!r&&s.agl>.3&&!this.airborneAfterTd&&(this.airborneAfterTd=!0,this.flags.bounces++,this.events.push({type:"bounce",t:s.t})),r&&(s.gearSurface[0]==="grass"||s.gearSurface[1]==="grass")&&!this.flags.excursion&&(this.flags.excursion=!0),s.spoilers>.05&&!this.spoilersSeen&&(this.spoilersSeen=!0,this.events.push({type:"spoilers",t:s.t})),s.reverser>.85&&!this.reverseSeen&&(this.reverseSeen=!0,this.events.push({type:"reverse",t:s.t})),this.resultAt<0&&s.t>this.touchdownTime+5&&r&&(this.resultAt=s.t),this.resultAt<0&&s.t>this.touchdownTime+14&&(this.resultAt=s.t),s.gs<.5&&this.phase!=="stopped"&&(this.phase="stopped",this.events.push({type:"stopped",t:s.t})),s.z<-2855&&r&&(this.flags.excursion=!0);else{if(this.phase=s.agl<15?"flare":"approach",!this.towerCalled&&n.occupiedOnArrival&&s.agl<95&&s.agl>18&&(this.towerCalled=!0,this.events.push({type:"tower",t:s.t,detail:"Go around. Traffic on the runway."})),!this.goAround&&this.minAglSeen<115&&s.agl>8&&(s.vy>1.5&&s.agl>this.minAglSeen+22||s.vy>.6&&s.pitch>6.5*Ot&&s.agl>this.minAglSeen+5)&&(this.goAround=!0,s.goAround=!0,this.events.push({type:"goAround",t:s.t})),this.goAround&&!this.goAroundDone&&s.agl>125&&s.vy>0&&(this.goAroundDone=!0,this.events.push({type:"goAroundDone",t:s.t})),this.goAround)return;if(s.z<-2800*.62){const o=this.maxIasNearRunway>this.spec.vApp+8*me;return this.fail(s.t,"OVERSHOOT",o?"You approached too fast and floated past the landing zone.":this.minAglSeen<12?"You flared too early and floated past the landing zone.":"You stayed too high and flew past the landing zone.")}if(s.t>150||s.y>900||Math.abs(s.x)>4e3)return this.fail(s.t,"APPROACH ABANDONED","The aircraft left the approach area.")}}fail(t,e,n){this.phase="failed",this.phys&&(this.phys.s.crashed=!0),this.failTime=t,this.flags.failure=e,this.flags.failureDetail=n,this.events.push({type:"fail",t,detail:e})}}function F_(i,t){for(const e of i){if(e===t)return!1;if(e.type==="gearTouch"&&e.gear<2)return!0}return!1}function O_(i,t=0,e=0){return{t:i.t,x:i.x,y:i.y,z:i.z,heading:i.heading,pitch:i.pitch,roll:i.roll,aileron:i.aileron,elevator:i.elevator,rudder:i.rudder,flaps:i.flaps,spoilers:i.spoilers,reverser:i.reverser,gear:[i.gearComp[0],i.gearComp[1],i.gearComp[2]],wheelSpin:[i.wheelSpin[0],i.wheelSpin[1],i.wheelSpin[2]],slip:Math.max(i.wheelSlip[0],i.wheelSlip[1]),n1:i.n1,ias:i.ias,gs:i.gs,vs:i.vy,agl:i.agl,onGround:i.onGround[0]||i.onGround[1],windX:t,windZ:e}}function ea(i,t,e,n){const s=n??{};s.gear??(s.gear=[0,0,0]),s.wheelSpin??(s.wheelSpin=[0,0,0]),s.t=_e(i.t,t.t,e),s.x=_e(i.x,t.x,e),s.y=_e(i.y,t.y,e),s.z=_e(i.z,t.z,e),s.heading=i.heading+la(t.heading-i.heading)*e,s.pitch=_e(i.pitch,t.pitch,e),s.roll=_e(i.roll,t.roll,e),s.aileron=_e(i.aileron,t.aileron,e),s.elevator=_e(i.elevator,t.elevator,e),s.rudder=_e(i.rudder,t.rudder,e),s.flaps=_e(i.flaps,t.flaps,e),s.spoilers=_e(i.spoilers,t.spoilers,e),s.reverser=_e(i.reverser,t.reverser,e);for(let r=0;r<3;r++)s.gear[r]=_e(i.gear[r],t.gear[r],e),s.wheelSpin[r]=_e(i.wheelSpin[r],t.wheelSpin[r],e);return s.slip=_e(i.slip,t.slip,e),s.n1=_e(i.n1,t.n1,e),s.ias=_e(i.ias,t.ias,e),s.gs=_e(i.gs,t.gs,e),s.vs=_e(i.vs,t.vs,e),s.agl=_e(i.agl,t.agl,e),s.onGround=e<.5?i.onGround:t.onGround,s.windX=_e(i.windX,t.windX,e),s.windZ=_e(i.windZ,t.windZ,e),s}class B_{constructor(t=30){E(this,"frames",[]);E(this,"events",[]);E(this,"nextT",0);this.rate=t}record(t){t.t+1e-9<this.nextT||(this.frames.push({...t,gear:[...t.gear],wheelSpin:[...t.wheelSpin]}),this.nextT=t.t+1/this.rate)}addEvents(t){for(const e of t)this.events.push({...e})}get duration(){return this.frames.length?this.frames[this.frames.length-1].t:0}sample(t,e){const n=this.frames;if(t<=n[0].t)return ea(n[0],n[0],0,e);const s=n.length-1;if(t>=n[s].t)return ea(n[s],n[s],0,e);let r=0,a=s;for(;a-r>1;){const o=r+a>>1;n[o].t<=t?r=o:a=o}return ea(n[r],n[a],(t-n[r].t)/(n[a].t-n[r].t),e)}}const eo=3.53,Yr=6,no=66,uh=13;function z_(i,t,e){const s=-300-(t+45);if(i<s){e.x=0,e.z=-300-i,e.heading=0;return}const r=Math.PI/2*45,a=i-s;if(a<r){const o=a/45;e.x=45-45*Math.cos(o),e.z=t+45-45*Math.sin(o),e.heading=o;return}e.x=Math.min(150,45+(a-r)),e.z=t,e.heading=Math.PI/2}class k_{constructor(t,e=!1){E(this,"tmp",{x:0,y:0,z:0,heading:0,pitch:0,visible:!1,onRunway:!1});this.kind=t,this.secondApproach=e}lander(t,e){if(e.visible=!this.secondApproach,e.pitch=0,e.y=eo,e.onRunway=!1,!e.visible)return e;if(t<Yr){const c=-300+69*(Yr-t);return e.x=0,e.z=c,e.heading=0,e.y=eo+(c+300)*Math.tan(3*Ot)*Math.min(1,(Yr-t)/1.5+.3),e.pitch=4.5*Ot,e}const n=this.kind==="slowVacate",s=n?1.9:3.4,r=n?-1850:-950,a=t-Yr,o=(no-uh)/s,l=a<o?no*a-.5*s*a*a:no*o-.5*s*o*o+uh*(a-o);return z_(l,r,e),e.pitch=a<2.5?4.5*Ot*(1-a/2.5):0,e.onRunway=Math.abs(e.x)<42,e}holder(t,e){if(e.visible=!this.secondApproach||this.kind!=="lineUp",e.y=eo,e.pitch=0,e.x=100,e.z=-62,e.heading=-Math.PI/2,e.onRunway=!1,this.kind!=="lineUp"||this.secondApproach)return e;const n=20,s=8,r=30,a=Math.max(0,t-n)*s,o=100-r;if(a<o)e.x=100-a;else{const l=Math.min(Math.PI/2,(a-o)/r);e.x=r-r*Math.sin(l),e.z=-62-r+r*Math.cos(l),e.heading=-Math.PI/2+l;const c=a-o-Math.PI/2*r;c>0&&(e.z=-92-Math.min(18,c))}return e.onRunway=e.x<42,e}occupiedAt(t){return this.lander(t,this.tmp).onRunway||this.holder(t,this.tmp).onRunway}}const G_={clear:1,sunrise:1,sunset:1,overcast:1,rain:.62,fog:.9,night:1};class H_{constructor(t,e={}){E(this,"spec");E(this,"tuning");E(this,"wind");E(this,"physics");E(this,"landing");E(this,"recorder",new B_);E(this,"events",[]);E(this,"distanceFlown",0);E(this,"traffic");E(this,"pulseAnnounced",!1);E(this,"w",[0,0,0]);this.challenge=t,this.spec=Cv[t.aircraft],this.tuning=I_(t.difficulty,e);const n=this.tuning;this.traffic=new k_(t.surprise,!!e.secondApproach);const s=Vn(t.seed+77)()<.5?-1:1,r=t.difficulty==="beginner"?.65:1,a=(t.startDist-1250)/t.airspeed,o=e.secondApproach?void 0:t.surprise==="gust"?{t0:a,dur:5.5,cross:s*15*me*r,head:0}:t.surprise==="shear"?{t0:a+7,dur:6.5,cross:0,head:-14*me*r}:void 0;this.wind=new D_({pulse:o,...t.wind,speed:t.wind.speed*(t.ranked?1:n.windScale),turbulence:t.wind.turbulence*n.turbScale,shear:Math.max(t.wind.shear,n.shear)});const l={groundAt:d_,windAt:(c,h,f,u,d)=>this.wind.windAt(c,h,f,u,d),turbRoll:c=>this.wind.turbRoll(c),turbPitch:c=>this.wind.turbPitch(c),friction:G_[t.weather]};this.physics=new L_(this.spec,n,l),this.landing=new N_(this.spec),this.physics.reset({x:t.startOffset,z:t.startDist,alt:t.startAlt,headingOffset:t.startHeading,airspeed:t.airspeed,glideDeg:3}),this.recorder.record(this.frame())}get state(){return this.physics.s}step(t,e){const n=this.physics.s;this.physics.step(t,this.landing.phase==="failed"?{pitch:0,roll:0,throttle:0}:e);const s=n.t+Math.max(0,n.z)/Math.max(30,n.gs);this.landing.update(this.physics,this.physics.events,{occupied:this.traffic.occupiedAt(n.t),occupiedOnArrival:this.traffic.occupiedAt(s)||this.traffic.occupiedAt(s+8)}),this.events=this.landing.events;const r=this.wind.cfg.pulse;r&&!this.pulseAnnounced&&n.t>=r.t0&&!this.landing.touchdown&&(this.pulseAnnounced=!0,this.events.push({type:"tower",t:n.t,detail:r.head?"Caution, wind shear on final.":`Wind gust from the ${r.cross>0?"right":"left"}.`})),this.events.length&&this.recorder.addEvents(this.events),this.distanceFlown+=n.gs*t,this.recorder.record(this.frame())}frame(){const t=this.physics.s;return this.wind.windAt(t.x,t.y,t.z,t.t,this.w),O_(t,this.w[0],this.w[2])}score(){return c_(this.landing.touchdown,this.landing.flags,this.spec)}}function V_(i,t,e,n=!1){if(i.onGround[0]||i.onGround[1])return null;if(i.goAround)return{text:"Climb away",urgent:!1};if(n)return{text:"GO AROUND · PULL BACK",urgent:!0};const s=i.agl/.3048;if(i.stallWarn)return{text:"Lower the nose",urgent:!0};if(s<34&&s>6&&i.vy<-1.7)return{text:"FLARE NOW",urgent:!0};if(s<34)return i.vy>-.5&&s>12?{text:"Hold steady",urgent:!1}:null;if(Math.abs(i.roll)>14*Ot&&s<200)return{text:"Level your wings",urgent:!0};const r=i.z+re.aimDistance;if(r>150){const l=Math.atan2(i.agl,r)/Ot;if(l>re.glideDeg+.75)return{text:i.pitch>t.trimPitch+1*Ot?"Lower the nose":"Too high",urgent:!1};if(l<re.glideDeg-.75)return{text:"Reduce descent",urgent:l<re.glideDeg-1.3}}const a=i.x+i.vx*4,o=Math.max(6,Math.min(30,i.z*.012+6));return a>o?{text:"Steer slightly left",urgent:!1}:a<-o?{text:"Steer slightly right",urgent:!1}:Math.abs(i.ias-t.vApp)>9*me?{text:"Watch your speed",urgent:!1}:i.t<5&&Math.abs(e)>2.5*me?{text:e>0?"Crosswind from the right":"Crosswind from the left",urgent:!1}:null}const vu=[{id:"first",name:"FIRST TOUCHDOWN",text:"Complete your first successful landing."},{id:"butter",name:"BUTTER PILOT",text:"Achieve a score of 95 or higher."},{id:"centre",name:"DEAD CENTRE",text:"Land within 0.5 metres of the centreline."},{id:"crosswind",name:"CROSSWIND MASTER",text:"Land safely with a crosswind of 12 knots or more."},{id:"night",name:"NIGHT OWL",text:"Complete a night landing."},{id:"week",name:"PERFECT WEEK",text:"Complete seven consecutive daily challenges."},{id:"captain",name:"CAPTAIN",text:"Complete 100 successful landings."},{id:"legend",name:"LEGEND",text:"Achieve a perfect score of 100."}];function W_(i,t,e,n,s){const r=i.stats;r.flights++,r.distance+=s;let a=!1;const o=!t.failed&&t.touchdown;if(o){const h=t.touchdown;r.landings++,r.totalScore+=t.total,a=t.total>r.best&&r.best>0,r.best=Math.max(r.best,t.total),r.smoothestFpm=r.smoothestFpm===null?Math.abs(h.vsFpm):Math.min(r.smoothestFpm,Math.abs(h.vsFpm)),r.closestCentre=r.closestCentre===null?Math.abs(h.offsetM):Math.min(r.closestCentre,Math.abs(h.offsetM)),e.weather==="night"&&r.nightLandings++,Math.abs(n)>=12*me&&r.crosswindLandings++}else r.failures++;const l=[],c=(h,f)=>{f&&!i.achievements[h]&&(i.achievements[h]=new Date().toISOString(),l.push(vu.find(u=>u.id===h).name))};if(o){const h=t.touchdown;c("first",!0),c("butter",t.total>=95),c("centre",Math.abs(h.offsetM)<=.5),c("crosswind",Math.abs(n)>=12*me&&t.total>=70),c("night",e.weather==="night"),c("captain",r.landings>=100),c("legend",t.total>=100)}return c("week",i.streak.current>=7),{unlocked:l,personalBest:a}}class X_{constructor(){E(this,"available",!1)}async submit(){return null}async top(){return null}}class q_{constructor(){E(this,"hapticsEnabled",!0)}haptic(t){if(this.hapticsEnabled)try{navigator.vibrate?.(t)}catch{}}get hapticsSupported(){return typeof navigator<"u"&&"vibrate"in navigator}async share(t,e,n){try{if(n&&navigator.canShare){const s=new File([n],"flare-landing.png",{type:"image/png"});if(navigator.canShare({files:[s]}))return await navigator.share({title:t,text:e,files:[s]}),"shared"}if(navigator.share)return await navigator.share({title:t,text:e}),"shared"}catch(s){if(s.name==="AbortError")return"failed"}if(n){const s=document.createElement("a");return s.href=URL.createObjectURL(n),s.download="flare-landing.png",s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),2e3),"downloaded"}try{return await navigator.clipboard.writeText(e),"copied"}catch{return"failed"}}onPause(t){document.addEventListener("visibilitychange",()=>{document.hidden&&t()}),window.addEventListener("pagehide",t),window.addEventListener("blur",t)}onResume(t){document.addEventListener("visibilitychange",()=>{document.hidden||t()})}async tryPortrait(){try{await screen.orientation?.lock?.("portrait")}catch{}}get isTouch(){return matchMedia("(pointer: coarse)").matches}}const dh="flare.save.v1",Y_=()=>({settings:{control:"auto",sensitivity:1,invertPitch:!1,guidance:!0,quality:"auto",practiceDifficulty:"beginner",practiceWeather:"clear",haptics:!0,volume:{master:.9,engines:.7,environment:.7,callouts:1,music:.5,ui:.7},muted:!1},stats:{flights:0,landings:0,failures:0,best:0,totalScore:0,smoothestFpm:null,closestCentre:null,distance:0,nightLandings:0,crosswindLandings:0},daily:{},achievements:{},streak:{current:0,longest:0,lastDate:null}}),$_=3;class Z_{constructor(){E(this,"data");const t=Y_();try{const e=localStorage.getItem(dh);if(e){const n=JSON.parse(e);t.settings={...t.settings,...n.settings,volume:{...t.settings.volume,...n.settings?.volume??{}}},t.stats={...t.stats,...n.stats},t.daily=n.daily??{},t.achievements=n.achievements??{},t.streak={...t.streak,...n.streak}}}catch{}this.data=t}save(){try{localStorage.setItem(dh,JSON.stringify(this.data))}catch{}}attemptsLeft(t){return Math.max(0,$_-(this.data.daily[t]?.attempts.length??0))}beginDaily(t){var n;const e=(n=this.data.daily)[t]??(n[t]={attempts:[],best:0});return e.attempts.push(0),this.save(),e.attempts.length-1}finishDaily(t,e,n){var o;const s=(o=this.data.daily)[t]??(o[t]={attempts:[0],best:0});s.attempts[e]=n;const r=n>s.best;s.best=Math.max(s.best,n);const a=this.data.streak;if(a.lastDate!==t){const l=new Date(t+"T00:00:00Z");l.setUTCDate(l.getUTCDate()-1),a.current=a.lastDate===l.toISOString().slice(0,10)?a.current+1:1,a.longest=Math.max(a.longest,a.current),a.lastDate=t}return this.save(),r}}function hn(i){const t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild}const Qt=(i,t)=>i.querySelector(t),_u='<svg viewBox="0 0 76 52" fill="none"><path d="M4 40 L50 8 L72 6 L40 30 Z" fill="#ff6b1a"/><path d="M4 40 L40 30 L58 42 Z" fill="#f5f7fa"/><path d="M8 48 Q38 50 70 34" stroke="#f5f7fa" stroke-width="3" stroke-linecap="round"/></svg>',Oe={stats:'<svg viewBox="0 0 24 24"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>',sound:'<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',mute:'<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4zM17 9l5 6M22 9l-5 6"/></svg>',settings:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',help:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17h.01"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',recal:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/></svg>',wind:'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"><path d="M12 20V5M6 11l6-6 6 6"/></svg>'};function ss(i,t,e=2200){const n=hn(`<div class="toast">${t}</div>`);i.appendChild(n),requestAnimationFrame(()=>n.classList.add("on")),setTimeout(()=>{n.classList.remove("on"),setTimeout(()=>n.remove(),400)},e)}class K_{constructor(t,e,n){E(this,"root");E(this,"raf",0);E(this,"done",()=>{});E(this,"cancelCb",()=>{});this.input=e,this.onGesture=n,this.root=hn(`<div id="calibrate" class="screen modal"><div class="panel">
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
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",s=>{const r=s.target.closest("[data-a]")?.dataset.a;r&&(this.onGesture(),r==="cal"?this.calibrate():r==="fly"?this.finish("motion"):r==="touch"?this.finish("touch"):r==="back"&&(this.hide(),this.cancelCb()))})}show(t,e){this.done=t,this.cancelCb=e,this.set("Hold your phone comfortably","Your current position will become your neutral flight position.","",!1),this.stage(!1);const n=Qt(this.root,'[data-a="cal"]');n.textContent="CALIBRATE",n.className="btn primary",this.root.classList.add("on")}hide(){this.root.classList.remove("on"),cancelAnimationFrame(this.raf)}set(t,e,n,s){Qt(this.root,'[data-f="l1"]').textContent=t,Qt(this.root,'[data-f="l2"]').textContent=e;const r=Qt(this.root,'[data-f="status"]');r.textContent=n,r.classList.toggle("warn",s)}stage(t){Qt(this.root,'[data-f="phone"]').style.display=t?"none":"",Qt(this.root,'[data-f="pad"]').style.display=t?"":"none",Qt(this.root,'[data-a="fly"]').style.display=t?"":"none"}async calibrate(){this.set("Calibrating…","Keep the phone still for a moment.","",!1);const t=await this.input.calibration.calibrate();if(t==="active"){this.input.setMode("motion"),this.set("Sensors responding","Tilt left and right, forward and back. The aircraft behind follows your phone.","Neutral position set",!1);const e=Qt(this.root,'[data-a="cal"]');e.textContent="RECALIBRATE",e.className="btn ghost",this.stage(!0);const n=Qt(this.root,'[data-f="pad"] i'),s=()=>{const r=this.input.motion.read(),a=n.parentElement.offsetWidth*.4;n.style.transform=`translate(${r.roll*a}px, ${r.pitch*a}px)`,this.raf=requestAnimationFrame(s)};cancelAnimationFrame(this.raf),s()}else t==="denied"?this.set("Motion access was denied","You can fly with the on-screen stick instead. To use tilt controls, allow Motion & Orientation access for this site and try again.","Touch controls available",!0):this.set("No motion sensors found","This device is not reporting its orientation. You can fly with the on-screen stick, the mouse or the keyboard.","Touch and keyboard controls available",!0)}finish(t){t==="motion"&&this.input.calibration.recalibrate(),this.input.setMode(t),this.hide(),this.done(t)}}class J_{constructor(t,e){E(this,"root");E(this,"out");const n=(r,a,o,l,c,h=1)=>`<label>${a}<input type="range" data-k="${r}" min="${o}" max="${l}" step="${h}" value="${c}"><span data-o="${r}">${c}</span></label>`;this.root=hn(`<div id="dev">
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
ias ${(r.ias/me).toFixed(1)} kt  gs ${(r.gs/me).toFixed(1)}
vs ${(r.vy/Tl).toFixed(0)} fpm  agl ${(r.agl/Pi).toFixed(0)} ft
pitch ${(r.pitch*57.3).toFixed(1)} roll ${(r.roll*57.3).toFixed(1)} hdg ${(r.heading*57.3).toFixed(1)}
aoa ${(r.alpha*57.3).toFixed(1)} beta ${(r.beta*57.3).toFixed(1)} n ${r.loadFactor.toFixed(2)}
thr ${r.throttle.toFixed(2)} n1 ${r.n1.toFixed(2)} ge ${r.groundEffect.toFixed(2)}
x ${r.x.toFixed(1)} z ${r.z.toFixed(0)}
gear ${r.gearComp.map(l=>l.toFixed(2)).join(" ")} spl ${r.spoilers.toFixed(1)} rev ${r.reverser.toFixed(1)}`),this.out.textContent=o}}class j_{constructor(t,e){E(this,"root");E(this,"f",{});E(this,"hintShown",0);E(this,"hintText","");E(this,"lastText",0);E(this,"towerUntil",0);this.root=hn(`<div id="hud" class="screen">
      <div class="hud-top">
        <div class="t1">${re.name} · RWY ${re.ident}</div>
        <div class="t2"><span data-f="dist"></span><span><span data-f="windArrow" style="display:inline-block">${Oe.wind}</span> <span data-f="wind"></span></span><span data-f="hdg"></span></div>
        <div class="papi-mini" data-f="papi"><i></i><i></i><i></i><i></i></div>
      </div>
      <div class="hud-btns">
        <button class="icon-btn" data-a="recalibrate" aria-label="Recalibrate">${Oe.recal}</button>
        <button class="icon-btn" data-a="sound" aria-label="Sound">${Oe.sound}</button>
        <button class="icon-btn" data-a="pause" aria-label="Pause">${Oe.pause}</button>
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
      <div class="hint" data-f="hint"></div>
      <div class="yoke" data-f="yoke"><svg viewBox="0 0 120 74"><path d="M12 10 v24 a12 12 0 0 0 12 12 h72 a12 12 0 0 0 12 -12 v-24" fill="none" stroke="#f5f7fa" stroke-width="9" stroke-linecap="round"/><rect x="49" y="40" width="22" height="28" rx="6" fill="#f5f7fa"/><circle cx="60" cy="54" r="4" fill="#ff6b1a"/></svg></div>
      <div class="guide"><div class="loc"><i data-f="loc"></i></div><div class="gs"><i data-f="gs"></i></div></div>
    </div>`),t.appendChild(this.root),this.root.querySelectorAll("[data-f]").forEach(n=>this.f[n.dataset.f]=n),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]");if(!s)return;const r=s.dataset.a;if(r==="sound"){const a=e.sound();s.innerHTML=a?Oe.mute:Oe.sound,s.classList.toggle("off",a)}else e[r]()})}setMuted(t){const e=Qt(this.root,'[data-a="sound"]');e.innerHTML=t?Oe.mute:Oe.sound,e.classList.toggle("off",t)}tower(t,e){this.f.towerText.textContent=t,this.f.tower.classList.add("on"),this.towerUntil=e+5.5}show(t){this.f.yoke.style.display=t?"":"none",this.f.tower.classList.remove("on"),Qt(this.root,'[data-a="recalibrate"]').style.display=t?"":"none",this.root.classList.add("on"),this.f.hint.classList.remove("on"),this.hintText="",this.hintShown=-10}hide(){this.root.classList.remove("on")}update(t,e,n,s,r={pitch:0,roll:0}){const a=this.f;a.yoke.style.transform=`translateY(${r.pitch*12}px) rotate(${r.roll*55}deg) scale(${1-r.pitch*.06})`,this.towerUntil&&s>this.towerUntil&&(a.tower.classList.remove("on"),this.towerUntil=0);const o=t.ias/me,l=Math.max(0,t.agl/Pi),c=t.vs/Tl;a.iasTicks.style.transform=`translateY(${o%10*2}px)`,a.altTicks.style.transform=`translateY(${l%20*1}px)`;const h=e.vRef/me-4,f=e.vApp/me+8;a.band.style.top=`calc(50% - ${(f-o)*2}px)`,a.band.style.height=`${(f-h)*2}px`;const u=t.z+re.aimDistance,d=At(-t.x/Math.max(12,Math.min(60,12+t.z*.02)),-1,1);a.loc.style.transform=`translateX(${d*120}px) rotate(45deg)`;const g=Math.atan2(t.agl,Math.max(30,u))/Ot,_=t.onGround||u<60?0:At((re.glideDeg-g)/1,-1,1);if(a.gs.style.transform=`translateY(${_*34}px) rotate(45deg)`,a.vsDot.style.left=`${50+At(c/1200,-1,1)*50}%`,a.stall.classList.toggle("on",n),s-this.lastText<.08)return;this.lastText=s,a.ias.textContent=String(Math.round(o)),a.alt.textContent=String(l>50?Math.round(l/10)*10:Math.round(l)),a.vs.textContent=(c>0?"+":"")+String(Math.round(c/10)*10),a.dist.textContent=t.z>0?`${(t.z/1e3).toFixed(1)} km`:t.onGround?`${Math.round(-t.z)} m`:"OVER RWY";const m=Math.hypot(t.windX,t.windZ),p=(Math.atan2(-t.windX,t.windZ)/Ot+re.headingDeg+720)%360;a.wind.textContent=`${String(Math.round(p/10)*10||360).padStart(3,"0")}° / ${Math.round(m/me)} KT`,a.windArrow.style.transform=`rotate(${Math.atan2(t.windX,-t.windZ)/Ot}deg)`,a.hdg.textContent=`HDG ${String(Math.round((t.heading/Ot+re.headingDeg+360)%360)||360).padStart(3,"0")}°`;const y=pu(Math.atan2(t.y,Math.max(1,u))/Ot);a.papi.querySelectorAll("i").forEach((x,v)=>x.classList.toggle("w",v>=4-y)),a.papi.style.visibility=t.onGround||u<0?"hidden":"visible"}setHint(t,e){const n=this.f.hint;if(!t){e-this.hintShown>1.2&&(n.classList.remove("on"),this.hintText="");return}t.text!==this.hintText&&(e-this.hintShown>1||t.urgent)?(this.hintText=t.text,this.hintShown=e,n.textContent=t.text,n.classList.toggle("urgent",t.urgent),n.classList.add("on")):t.text===this.hintText&&(this.hintShown=Math.max(this.hintShown,e-.6))}}class Q_{constructor(t,e){E(this,"root");E(this,"timer",0);this.root=hn(`<div id="menu" class="screen">
      <div class="top">
        <div class="logo">${_u}<span>FLARE</span></div>
        <div class="icons">
          <button class="icon-btn" data-a="stats" aria-label="Statistics">${Oe.stats}</button>
          <button class="icon-btn" data-a="sound" aria-label="Sound">${Oe.sound}</button>
          <button class="icon-btn" data-a="settings" aria-label="Settings">${Oe.settings}</button>
          <button class="icon-btn" data-a="help" aria-label="How to play">${Oe.help}</button>
        </div>
      </div>
      <div class="challenge">
        <div class="label">Daily landing challenge</div>
        <h1>${re.name}</h1>
        <div class="meta"><span>Runway <b>${re.ident}</b></span><span data-f="wind"></span><span data-f="wx"></span></div>
        <div class="sub"><span class="chip" data-f="diff"></span><span class="chip" data-f="left"></span><span class="chip" data-f="next"></span></div>
      </div>
      <div class="bottom">
        <button class="btn primary big" data-a="start">START LANDING</button>
        <button class="btn ghost" data-a="practice">PRACTICE MODE</button>
        <div class="tilt-demo"><div class="phone"></div><span data-f="howto">Tilt your phone to fly</span></div>
      </div>
    </div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]");if(!s)return;const r=s.dataset.a;if(r==="sound"){const a=e.sound();s.innerHTML=a?Oe.mute:Oe.sound,s.classList.toggle("off",a)}else e[r]()})}setMuted(t){const e=Qt(this.root,'[data-a="sound"]');e.innerHTML=t?Oe.mute:Oe.sound,e.classList.toggle("off",t)}show(t,e,n,s){Qt(this.root,'[data-f="wind"]').innerHTML=`Wind <b>${Math.round(t.wind.speed/me)} KT</b>`,Qt(this.root,'[data-f="wx"]').textContent=E_[t.weather],Qt(this.root,'[data-f="diff"]').textContent=hu[t.difficulty].label,Qt(this.root,'[data-f="left"]').textContent=e>0?`${e} ranked attempt${e===1?"":"s"} left`:`Today's best ${n??0}`,Qt(this.root,'[data-a="start"]').textContent=e>0?"START LANDING":"FLY AGAIN (UNRANKED)",Qt(this.root,'[data-f="howto"]').textContent=s?"Tilt your phone to fly":"Arrow keys or drag to fly";const r=()=>{const a=T_(),o=Math.floor(a/36e5),l=Math.floor(a%36e5/6e4);Qt(this.root,'[data-f="next"]').textContent=`Next in ${o}h ${String(l).padStart(2,"0")}m`};r(),clearInterval(this.timer),this.timer=window.setInterval(r,3e4),this.root.classList.add("on")}hide(){this.root.classList.remove("on"),clearInterval(this.timer)}}class tx{constructor(t){E(this,"root");this.root=hn(`<div id="loading" class="screen on"><div>
      <div class="logo">${_u}<span>FLARE</span></div>
      <div class="bar"><i></i></div><div class="label" data-f="msg">Preparing</div><div data-f="err"></div></div></div>`),t.appendChild(this.root)}progress(t,e){Qt(this.root,".bar i").style.width=`${Math.round(t*100)}%`,Qt(this.root,'[data-f="msg"]').textContent=`${e} · ${Math.round(t*100)}%`}error(t,e,n){const s=hn(`<div class="error-box"><b>${t}</b><p style="color:var(--dim);font-size:14px;line-height:1.5">${e}</p><div class="actions"></div></div>`);for(const[a,o]of n){const l=hn(`<button class="btn ghost small">${a}</button>`);l.onclick=o,Qt(s,".actions").appendChild(l)}const r=Qt(this.root,'[data-f="err"]');r.innerHTML="",r.appendChild(s),this.root.classList.add("on")}hide(){this.root.classList.remove("on")}}class ex{constructor(t,e){E(this,"root");this.root=hn(`<div class="screen modal" id="pause"><div class="panel" style="text-align:center;max-width:400px">
      <h2 data-f="title">PAUSED</h2><p data-f="msg">Your flight is frozen exactly where you left it.</p>
      <div class="actions"><button class="btn primary" data-a="resume">RESUME</button></div>
      <div class="actions" style="margin-top:10px"><button class="btn ghost small" data-a="recalibrate">RECALIBRATE</button><button class="btn ghost small" data-a="restart">RESTART</button><button class="btn ghost small" data-a="menu">MAIN MENU</button></div>
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]")?.dataset.a;s&&e[s]()})}show(t,e,n){Qt(this.root,'[data-f="title"]').textContent=t,Qt(this.root,'[data-f="msg"]').textContent=e,Qt(this.root,'[data-a="recalibrate"]').style.display=n?"":"none",this.root.classList.add("on")}hide(){this.root.classList.remove("on")}get open(){return this.root.classList.contains("on")}}class nx{constructor(t,e){E(this,"root");E(this,"slider");E(this,"dragging",!1);this.root=hn(`<div id="replay" class="screen">
      <div class="tag chip">REPLAY · YOUR ACTUAL FLIGHT</div>
      <div class="bar">
        <button class="btn ghost small" data-a="toggle">PAUSE</button>
        <input type="range" min="0" max="1" step="0.001" value="0">
        <div class="seg" data-f="speeds">${[.25,.5,1,2].map(r=>`<button data-s="${r}" class="${r===1?"on":""}">${r}x</button>`).join("")}</div>
        <select data-f="view">${kv.map(r=>`<option>${r}</option>`).join("")}</select>
        <button class="btn ghost small on" data-a="slowmo">SLOW-MO TOUCHDOWN: ON</button>
        <button class="btn primary small" data-a="exit">DONE</button>
      </div></div>`),t.appendChild(this.root),this.slider=Qt(this.root,'input[type="range"]'),this.slider.addEventListener("input",()=>{this.dragging=!0,e.seek(parseFloat(this.slider.value))}),this.slider.addEventListener("change",()=>this.dragging=!1);const n=Qt(this.root,'[data-f="view"]');n.style.cssText="background:rgba(255,255,255,.08);color:#fff;border:1px solid var(--line);border-radius:10px;padding:7px 10px;font:inherit;font-size:13px",n.addEventListener("change",()=>e.view(n.value));let s=!0;this.root.addEventListener("click",r=>{const a=r.target,o=a.closest("[data-s]");if(o){e.speed(parseFloat(o.dataset.s)),this.root.querySelectorAll("[data-s]").forEach(c=>c.classList.toggle("on",c===o));return}const l=a.closest("[data-a]")?.dataset.a;l==="toggle"?a.closest("[data-a]").textContent=e.toggle()?"PAUSE":"PLAY":l==="slowmo"?(s=!s,e.slowmo(s),a.closest("[data-a]").textContent=`SLOW-MO TOUCHDOWN: ${s?"ON":"OFF"}`):l==="exit"&&e.exit()})}show(t){Qt(this.root,'[data-f="view"]').value=t,Qt(this.root,'[data-a="toggle"]').textContent="PAUSE",this.root.classList.add("on")}setProgress(t){this.dragging||(this.slider.value=String(t))}hide(){this.root.classList.remove("on")}}class ix{constructor(t,e){E(this,"root");E(this,"raf",0);this.root=hn(`<div id="results" class="screen"><div class="panel">
      <div class="label" data-f="mode"></div>
      <div class="rating" data-f="rating"></div>
      <div class="score"><span data-f="score">0</span><small> / 100</small><span data-f="pb"></span></div>
      <div class="label">${re.name} · RUNWAY ${re.ident}</div>
      <div data-f="body"></div>
      <div class="actions">
        <button class="btn primary small" data-a="again">FLY AGAIN</button>
        <button class="btn ghost small" data-a="replay">WATCH REPLAY</button>
        <button class="btn ghost small" data-a="share">SHARE RESULT</button>
        <button class="btn ghost small" data-a="menu">MAIN MENU</button>
      </div>
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]")?.dataset.a;s&&e[s]()})}show(t,e){Qt(this.root,'[data-f="mode"]').textContent=e.ranked?`Daily challenge · ${e.attemptsLeft} ranked attempt${e.attemptsLeft===1?"":"s"} left`:"Practice flight";const n=Qt(this.root,'[data-f="rating"]');n.textContent=t.rating,n.classList.toggle("fail",t.failed),Qt(this.root,'[data-f="pb"]').innerHTML=e.personalBest&&!t.failed?'<span class="pb">PERSONAL BEST</span>':"";const s=t.touchdown;let r="";s&&!t.failed&&(r+=`<div class="measures">
        <div>Vertical speed <b>${Math.round(s.vsFpm)} ft/min</b></div><div>Centreline offset <b>${Math.abs(s.offsetM).toFixed(1)} m ${Math.abs(s.offsetM)<.05?"":s.offsetM>0?"R":"L"}</b></div>
        <div>Touchdown distance <b>${Math.round(s.distanceM)} m</b></div><div>Landing speed <b>${Math.round(s.speedKt)} kt</b></div>
        <div>Bank angle <b>${Math.abs(s.bankDeg).toFixed(1)}°</b></div><div>Heading error <b>${Math.abs(s.headingErrDeg).toFixed(1)}°</b></div></div>`,r+=t.categories.map(c=>`<div class="cat"><div class="h"><span>${c.label}</span><b>${c.points.toFixed(c.points%1?1:0)} / ${c.max}</b></div><div class="track"><i data-w="${c.points/c.max*100}"></i></div></div>`).join(""),r+=t.penalties.map(c=>`<div class="penalty"><span>${c.label}</span><span>−${c.points.toFixed(0)}</span></div>`).join("")),r+=t.feedback.map(c=>`<div class="feedback">${c}</div>`).join(""),e.unlocked.length&&(r+=`<div class="feedback" style="border-color:var(--good)">Achievement unlocked: ${e.unlocked.join(", ")}</div>`),Qt(this.root,'[data-f="body"]').innerHTML=r,this.root.classList.add("on");const a=Qt(this.root,'[data-f="score"]'),o=performance.now();cancelAnimationFrame(this.raf);const l=()=>{const c=Math.min(1,(performance.now()-o)/1300);a.textContent=String(Math.round(t.total*(1-Math.pow(1-c,3)))),c<1&&(this.raf=requestAnimationFrame(l))};l(),setTimeout(()=>this.root.querySelectorAll(".track i").forEach(c=>c.style.width=c.dataset.w+"%"),60)}hide(){this.root.classList.remove("on"),cancelAnimationFrame(this.raf)}}function sx(i,t){const s=document.createElement("canvas");s.width=1080,s.height=1350;const r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,1350);a.addColorStop(0,"#12305a"),a.addColorStop(1,"#071426"),r.fillStyle=a,r.fillRect(0,0,1080,1350),r.save(),r.translate(1080/2-150,120),r.scale(4,4),r.fillStyle="#ff6b1a",r.beginPath(),r.moveTo(4,40),r.lineTo(50,8),r.lineTo(72,6),r.lineTo(40,30),r.fill(),r.fillStyle="#f5f7fa",r.beginPath(),r.moveTo(4,40),r.lineTo(40,30),r.lineTo(58,42),r.fill(),r.restore(),r.textAlign="center",r.fillStyle="#f5f7fa";const o=(l,c,h,f="#f5f7fa",u=0)=>{r.font=h,r.fillStyle=f,r.letterSpacing=u+"px",r.fillText(l,1080/2,c)};return o("FLARE",420,"italic 800 110px Helvetica, Arial, sans-serif","#f5f7fa",26),o(t?"DAILY LANDING CHALLENGE":"PRACTICE LANDING",500,"600 34px Helvetica, Arial, sans-serif","rgba(245,247,250,0.7)",8),o(re.name,600,"800 64px Helvetica, Arial, sans-serif","#f5f7fa",10),o(`${i.total}/100`,810,"800 210px Helvetica, Arial, sans-serif"),o(i.rating,900,"800 58px Helvetica, Arial, sans-serif","#ff8a3d",8),i.touchdown&&!i.failed&&(o(`Vertical speed: ${Math.round(i.touchdown.vsFpm)} ft/min`,1010,"500 38px Helvetica, Arial, sans-serif","rgba(245,247,250,0.85)"),o(`Centreline offset: ${Math.abs(i.touchdown.offsetM).toFixed(1)} m`,1064,"500 38px Helvetica, Arial, sans-serif","rgba(245,247,250,0.85)")),o("“Can you beat my landing?”",1230,"italic 600 44px Helvetica, Arial, sans-serif"),new Promise(l=>s.toBlob(c=>l(c),"image/png"))}class rx{constructor(t,e,n){E(this,"root");this.store=e,this.onChange=n,this.root=hn('<div class="screen modal" id="panels"></div>'),t.appendChild(this.root),this.root.addEventListener("click",s=>{const r=s.target;(r===this.root||r.closest('[data-a="close"]'))&&this.hide();const a=r.closest("[data-set]");a&&(this.apply(a.dataset.set,a.dataset.v),this.settings())}),this.root.addEventListener("input",s=>{const r=s.target;r.dataset.set&&this.apply(r.dataset.set,r.type==="checkbox"?String(r.checked):r.value)})}get open(){return this.root.classList.contains("on")}hide(){this.root.classList.remove("on")}show(t){this.root.innerHTML=`<div class="panel">${t}<div class="actions"><button class="btn primary small" data-a="close">DONE</button></div></div>`,this.root.classList.add("on")}apply(t,e){const n=this.store.data.settings;t.startsWith("vol.")?n.volume[t.slice(4)]=parseFloat(e):t==="sensitivity"?n.sensitivity=parseFloat(e):e==="true"||e==="false"?n[t]=e==="true":n[t]=e,this.store.save(),this.onChange()}settings(){const t=this.store.data.settings,e=(r,a,o)=>`<div class="seg">${o.map(([l,c])=>`<button class="${a===l?"on":""}" data-set="${r}" data-v="${l}">${c}</button>`).join("")}</div>`,n=(r,a,o=0,l=1)=>`<input type="range" min="${o}" max="${l}" step="0.05" value="${a}" data-set="${r}">`,s=(r,a)=>`<input type="checkbox" ${a?"checked":""} data-set="${r}" style="width:20px;height:20px;accent-color:var(--orange)">`;this.show(`<h2>SETTINGS</h2>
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
      ${vu.map(a=>`<div class="row" style="opacity:${t.achievements[a.id]?1:.45}"><span><b>${a.name}</b><br><span style="color:var(--dim);font-size:12px">${a.text}</span></span><span class="v">${t.achievements[a.id]?"✓":""}</span></div>`).join("")}
      <p>Global leaderboards are not connected in this build, so no rankings are shown.</p>`)}help(){this.show(`<h2>HOW TO PLAY</h2>
      <p><b style="color:#fff">Tilt left or right</b> to bank and steer toward the runway centreline.</p>
      <p><b style="color:#fff">Tilt the top edge away</b> to lower the nose and descend faster. <b style="color:#fff">Tilt it toward you</b> to raise the nose.</p>
      <p>Follow the lights beside the runway: two white and two red means you are on the correct glide path.</p>
      <p>At about 30 feet, <b style="color:#fff">gently tilt back</b> to flare. Touch down softly on the main wheels, on the centreline, near the large white blocks.</p>
      <p>Small, smooth corrections score best. You get three ranked attempts each day and unlimited practice.</p>`)}}class ax{constructor(){E(this,"stages",[])}add(t,e,n){return this.stages.push({name:t,weight:e,run:n}),this}async load(t){const e=this.stages.reduce((s,r)=>s+r.weight,0);let n=0;for(const s of this.stages){t(n/e,s.name),await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));try{await s.run(r=>t((n+s.weight*r)/e,s.name))}catch(r){throw new Error(`${s.name} failed: ${r.message}`)}n+=s.weight}t(1,"Ready"),this.stages=[]}}class ox{constructor(t,e,n){E(this,"acc",0);E(this,"last",0);E(this,"raf",0);E(this,"running",!1);E(this,"maxFps",0);E(this,"lastRender",0);this.step=t,this.fixed=e,this.render=n}start(){if(this.running)return;this.running=!0,this.last=performance.now();const t=e=>{if(!this.running||(this.raf=requestAnimationFrame(t),this.maxFps&&e-this.lastRender<1e3/this.maxFps-1))return;const n=Math.max(0,Math.min(.1,(e-this.last)/1e3));this.last=e,this.lastRender=e,this.acc+=n;let s=0;for(;this.acc>=this.step&&s++<16;)this.fixed(this.step),this.acc-=this.step;this.acc>this.step&&(this.acc=0),this.render(this.acc/this.step,n)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}resync(){this.last=performance.now(),this.acc=0}}class Dl{constructor(t){E(this,"fps",60);E(this,"frameMs",16.7);E(this,"pixelRatio",1);E(this,"level");E(this,"preset");E(this,"slow",0);E(this,"fast",0);E(this,"minRatio",.6);E(this,"onResize",()=>{});this.level=t==="auto"?Dl.detect():t,this.preset=Rv[this.level],this.pixelRatio=Math.min(window.devicePixelRatio||1,this.preset.maxPixelRatio)}static detect(){const t=matchMedia("(pointer: coarse)").matches,e=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||4;return t?e>=6&&n>=4&&(window.devicePixelRatio||1)>=3?"high":e>=4?"medium":"low":e>=8?"high":"medium"}frame(t){this.frameMs+=(t*1e3-this.frameMs)*.05,this.fps=1e3/this.frameMs,this.frameMs>21?(this.slow+=t,this.fast=0):this.frameMs<14?(this.fast+=t,this.slow=0):this.slow=this.fast=0;const e=Math.min(window.devicePixelRatio||1,this.preset.maxPixelRatio);this.slow>1.5&&this.pixelRatio>this.minRatio?(this.pixelRatio=Math.max(this.minRatio,this.pixelRatio*.85),this.slow=0,this.onResize()):this.fast>6&&this.pixelRatio<e&&(this.pixelRatio=Math.min(e,this.pixelRatio*1.1),this.fast=0,this.onResize())}}class lx{constructor(t,e,n){E(this,"renderer");E(this,"scene",new vg);E(this,"camera",new Ve(40,1,2,7e4));E(this,"camA",new Ve);E(this,"camB",new Ve);E(this,"composer",null);E(this,"perf");E(this,"store",new Z_);E(this,"platform",new q_);E(this,"leaderboard",new X_);E(this,"audio",new Bv);E(this,"input");E(this,"terrain",new y_);E(this,"water");E(this,"sky");E(this,"lighting");E(this,"lights",new g_);E(this,"runway");E(this,"airport");E(this,"smoke",new a_);E(this,"rain",new o_);E(this,"aircraft");E(this,"weather",ch.clear);E(this,"weatherKind",null);E(this,"mode","loading");E(this,"paused",!1);E(this,"session");E(this,"challenge");E(this,"autopilot",null);E(this,"prev");E(this,"cur");E(this,"view",{});E(this,"chase",new zv);E(this,"replayCam",new Hv);E(this,"cineBlend",0);E(this,"callouts",new Ov);E(this,"time",0);E(this,"lastInput",{pitch:0,roll:0});E(this,"pendingFx",[]);E(this,"score",null);E(this,"dailyIndex",-1);E(this,"dailyKey","");E(this,"replay",{t:0,speed:1,playing:!0,slowmo:!0,evIndex:0});E(this,"sprayAcc",0);E(this,"trafficMesh",[]);E(this,"ts",{x:0,y:0,z:0,heading:0,pitch:0,visible:!1,onRunway:!1});E(this,"goArounds",0);E(this,"loop");E(this,"ui");E(this,"loading");E(this,"menu");E(this,"calib");E(this,"hud");E(this,"results");E(this,"panels");E(this,"pauseUi");E(this,"replayBar");E(this,"dev");E(this,"handsOff",!1);E(this,"pendingChallenge");E(this,"tmp",new D);this.canvas=t,this.params=n,this.ui=e,this.loading=new tx(e);const s=n.get("q");this.perf=new Dl(s&&["low","medium","high","ultra"].includes(s)?s:this.store.data.settings.quality),this.input=new Qv(e),this.loop=new ox(Pv,r=>this.fixedUpdate(r),(r,a)=>this.render(r,a))}async start(){try{if(this.renderer=new gg({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",stencil:!1}),!this.renderer.capabilities.isWebGL2)throw new Error("WebGL 2 is not available")}catch{this.loading.error("3D graphics are not available","FLARE needs WebGL 2. Try updating your browser, enabling hardware acceleration, or opening the game on a newer device. A simplified 2D fallback is not included in this build.",[["Try again",()=>location.reload()]]);return}const t=this.renderer;t.outputColorSpace=Be,t.toneMapping=sl,t.shadowMap.enabled=!0,t.shadowMap.type=il,this.canvas.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.loop.stop(),this.audio.suspend(),this.loading.error("Graphics were interrupted","The device reclaimed the graphics context. Your statistics are saved.",[["Reload",()=>location.reload()]])}),t.debug.onShaderError=(s,r,a,o)=>{console.error("Shader failed to compile"),this.loading.error("A shader failed to compile","This graphics driver rejected one of the game shaders. Try the Low graphics setting.",[["Use low graphics",()=>{location.search="?q=low"}],["Reload",()=>location.reload()]])};const e=this.perf.preset,n=new ax;n.add("Assembling aircraft",2,()=>{this.aircraft=new Fv,this.scene.add(this.aircraft.root)}).add("Shaping mountains",6,s=>this.terrain.build(e.terrainGrid,s).then(()=>{this.scene.add(this.terrain.mesh)})).add("Planting forests",2,()=>{this.scene.add(S_(e.trees))}).add("Building airport",3,()=>{this.runway=new f_(this.lights),this.airport=new p_(this.lights),this.lights.build(),this.scene.add(this.runway.group,this.airport.group,this.lights.points),this.trafficMesh=[this.airport.makeTraffic(),this.airport.makeTraffic()],this.scene.add(...this.trafficMesh)}).add("Filling the lake",1,()=>{this.water=new w_,this.scene.add(this.water.mesh)}).add("Lighting the scene",2,()=>{this.sky=new __(e.clouds),this.scene.add(this.sky.group,this.smoke.points,this.rain.lines),this.lighting=new v_(this.scene,e.shadowSize),this.scene.fog=new gl(16777215,3e-5),this.setupPipeline(),this.buildUi(),this.newAttract(),this.applyWeather(this.challenge.weather),this.resize(),this.renderer.compile(this.scene,this.camera)});try{await n.load((s,r)=>this.loading.progress(s,r))}catch(s){console.error(s),this.loading.error("Loading failed",String(s.message),[["Try again",()=>location.reload()],["Use low graphics",()=>{location.search="?q=low"}]]);return}window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),250)),this.perf.onResize=()=>this.resize(),this.platform.onPause(()=>this.pause("PAUSED","Your flight is frozen exactly where you left it.")),this.applySettings(),this.loading.hide(),this.showMenu(),this.loop.start(),this.params.get("dev")&&this.dev.toggle()}setupPipeline(){if(!this.perf.preset.bloom)return;const t=this.renderer.getDrawingBufferSize(new st),e=new cn(t.x,t.y,{type:Sn,samples:4});this.composer=new fv(this.renderer,e),this.composer.addPass(new gv(this.scene,this.camera)),this.composer.addPass(new ws(new st(t.x/2,t.y/2),.2,.5,1.15)),this.composer.addPass(new mv)}resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(this.perf.pixelRatio),this.renderer.setSize(t,e,!1),this.composer?.setPixelRatio(this.perf.pixelRatio),this.composer?.setSize(t,e);for(const n of[this.camera,this.camA,this.camB])n.aspect=t/e,n.updateProjectionMatrix()}buildUi(){const t=this.ui,e=()=>{this.audio.init(),this.audio.click()};this.menu=new Q_(t,{start:()=>{e(),this.beginFlight(!0)},practice:()=>{e(),this.beginFlight(!1)},stats:()=>{e(),this.panels.stats()},settings:()=>{e(),this.panels.settings()},help:()=>{e(),this.panels.help()},sound:()=>this.toggleMute()}),this.calib=new K_(t,this.input,()=>this.audio.init()),this.hud=new j_(t,{pause:()=>this.pause("PAUSED","Your flight is frozen exactly where you left it."),recalibrate:()=>{this.input.calibration.recalibrate()&&ss(t,"Neutral position reset")},sound:()=>this.toggleMute()}),this.results=new ix(t,{again:()=>{this.audio.click(),this.results.hide(),this.beginFlight(this.challenge.id.startsWith("daily"),!0)},replay:()=>{this.audio.click(),this.startReplay()},share:()=>this.share(),menu:()=>{this.audio.click(),this.results.hide(),this.showMenu()}}),this.panels=new rx(t,this.store,()=>this.applySettings()),this.pauseUi=new ex(t,{resume:()=>this.resume(),recalibrate:()=>{this.input.calibration.recalibrate(),this.resume(),ss(t,"Neutral position reset")},restart:()=>{this.pauseUi.hide(),this.paused=!1,this.audio.resume(),this.startSession(this.challenge),this.enterFlight()},menu:()=>{this.pauseUi.hide(),this.paused=!1,this.audio.resume(),this.showMenu()}}),this.replayBar=new nx(t,{seek:n=>{this.replay.t=n*this.session.recorder.duration,this.replay.evIndex=this.session.recorder.events.findIndex(s=>s.t>this.replay.t),this.replay.evIndex<0&&(this.replay.evIndex=1e9)},speed:n=>this.replay.speed=n,view:n=>{this.replayCam.view=n,this.replayCam.reset()},toggle:()=>this.replay.playing=!this.replay.playing,slowmo:n=>this.replay.slowmo=n,exit:()=>{this.replayBar.hide(),this.mode="results",this.replayCam.view="Runway side",this.results.show(this.score,{ranked:this.challenge.ranked,personalBest:!1,attemptsLeft:this.store.attemptsLeft(as()),unlocked:[]})}}),this.dev=new J_(t,{restart:n=>this.devFlight(to({windKt:n.windKt,windDir:n.windDir,startAlt:n.altFt*Pi,airspeed:n.speedKt*me,startDist:n.dist,weather:n.weather,difficulty:n.difficulty}),null),scenario:n=>{const s={autoland:{},"no flare":{flareHeight:0},"early flare":{flareHeight:30,flareSink:.15},"late flare":{flareHeight:2.2},"offset 60 m":{lateralTarget:60},"bank at touchdown":{holdBank:20*Ot}};this.devFlight(to({startOffset:20}),n==="hands off"?"off":{...ta,...s[n]})},simulate:(n,s,r)=>{this.input.motion.simulate(n),n&&(this.input.motion.ingest(0,s,r,0,performance.now()/1e3),this.input.calibration.calibrated||this.input.calibration.recalibrate(),this.input.setMode("motion"))}}),this.input.keyboard.onAction=n=>{n==="dev"?this.dev.toggle():n==="pause"?this.paused?this.resume():this.mode==="flight"&&this.pause("PAUSED","Your flight is frozen exactly where you left it."):n==="camera"&&(this.mode==="flight"||this.mode==="menu")?ss(t,`Camera: ${this.chase.nextMode()}`,900):n==="restart"&&(this.mode==="results"?(this.results.hide(),this.beginFlight(!1,!0)):this.mode==="flight"&&(this.input.mode==="motion"&&this.input.calibration.recalibrate()?ss(t,"Neutral position reset"):(this.startSession(this.challenge),this.enterFlight())))}}applySettings(){const t=this.store.data.settings;this.input.setOptions({sensitivity:t.sensitivity,invertPitch:t.invertPitch}),this.platform.hapticsEnabled=t.haptics,this.audio.setVolumes(t.volume,t.muted),this.menu?.setMuted(t.muted),this.hud?.setMuted(t.muted)}toggleMute(){const t=this.store.data.settings;return t.muted=!t.muted,this.store.save(),this.audio.init(),this.applySettings(),t.muted}applyWeather(t){if(t===this.weatherKind)return;this.weatherKind=t;const e=this.weather=ch[t];this.sky.apply(e),this.lighting.apply(e,this.sky.sunDir);const n=this.scene.fog;n.color.set(e.fogColor),n.density=e.fogDensity,this.renderer.toneMappingExposure=e.exposure,this.terrain.applySun(e.night?new D(0,-1,0):this.sky.sunDir),this.airport.setSun(this.sky.sunDir,e.night),this.water.setColors(e.waterShallow,e.waterDeep,e.ripple),this.runway.setWet(e.wet),this.aircraft.lightBoost=e.night?1:e.lights>1?.4:0,this.sky.update(0,this.camera),this.lighting.captureEnvironment(this.renderer,new D(0,30,900),this.perf.preset.reflections,[this.water.mesh,this.aircraft.root,this.lights.points,this.smoke.points,this.rain.lines])}startSession(t,e=null,n=!1){this.challenge=t,this.session=new H_(t,{guidance:this.store.data.settings.guidance,secondApproach:n}),this.autopilot=e&&e!=="off"?new b_(this.session.spec,this.session.tuning.maxBank,e):null,this.handsOff=e==="off",this.prev=this.session.frame(),this.cur=this.session.frame(),this.callouts.reset(this.session.state.agl),this.chase.reset(),this.replayCam.reset(),this.cineBlend=0,this.score=null,this.pendingFx.length=0,this.applyWeather(t.weather)}newAttract(){const t=qr();this.startSession({...t,ranked:!1,startOffset:0,surprise:"none",wind:{...t.wind,turbulence:.12,gust:.5}},{...ta}),this.challenge=t}showMenu(){this.mode="menu",this.hud.hide(),this.replayBar.hide(),this.input.setFlying(!1),this.newAttract();const t=as();this.menu.show(qr(),this.store.attemptsLeft(t),this.store.data.daily[t]?.best??null,this.platform.isTouch)}beginFlight(t,e=!1){const n=as(),s=this.store.data.settings;let r;if(t)r=this.store.attemptsLeft(n)>0?qr(n):{...qr(n),ranked:!1,id:"daily-unranked"};else{const o=Math.random(),l=o<.3?"none":o<.55?"gust":o<.7?s.practiceDifficulty==="beginner"?"gust":"shear":o<.85?"slowVacate":"lineUp";r=to({difficulty:s.practiceDifficulty,weather:s.practiceWeather,surprise:l})}this.pendingChallenge=r;const a=s.control==="motion"||s.control==="auto"&&this.platform.isTouch;this.menu.hide(),a&&!(e&&this.input.mode==="motion"&&this.input.motion.status==="active")?(this.mode="calibrate",this.calib.show(()=>this.launch(),()=>this.showMenu())):(a?this.input.calibration.recalibrate():this.input.setMode("touch"),this.launch())}launch(){const t=this.pendingChallenge;this.dailyIndex=-1,this.goArounds=0,t.ranked&&(this.dailyKey=as(),this.dailyIndex=this.store.beginDaily(this.dailyKey)),this.startSession(t),this.enterFlight(),this.platform.tryPortrait()}enterFlight(){this.mode="flight",this.results.hide(),this.menu.hide(),this.hud.show(this.input.mode==="motion"),this.input.setFlying(!this.autopilot&&!this.handsOff),this.audio.init(),this.loop.resync()}devFlight(t,e){this.menu.hide(),this.results.hide(),this.calib.hide(),this.replayBar.hide(),this.startSession(t,e),this.enterFlight()}pause(t,e){if(this.paused||this.mode!=="flight"){document.hidden&&this.audio.suspend();return}this.paused=!0,this.audio.suspend(),this.pauseUi.show(t,e,this.input.mode==="motion")}resume(){this.paused&&(this.input.mode==="motion"&&this.input.calibration.needsRecalibration&&this.input.calibration.recalibrate(),this.paused=!1,this.pauseUi.hide(),this.audio.resume(),this.loop.resync())}finishFlight(){const t=this.session,e=this.score=t.score();this.mode="results",this.hud.hide(),this.input.setFlying(!1);let n=!1,s=[];if(!this.autopilot&&!this.handsOff){this.dailyIndex>=0&&this.store.finishDaily(this.dailyKey,this.dailyIndex,e.total);const r=W_(this.store.data,e,this.challenge,t.wind.components().cross,t.distanceFlown);n=r.personalBest,s=r.unlocked,this.store.save(),this.challenge.ranked&&this.leaderboard.available&&this.leaderboard.submit({challengeId:this.challenge.id,score:e.total,touchdown:e.touchdown,replay:t.recorder.frames})}!e.failed&&e.total>=90&&this.audio.success(),this.results.show(e,{ranked:this.challenge.ranked,personalBest:n,attemptsLeft:this.store.attemptsLeft(as()),unlocked:s})}startReplay(){this.results.hide(),this.mode="replay",this.replay.t=0,this.replay.evIndex=0,this.replay.playing=!0,this.replayCam.view="Runway side";const t=this.session.landing.touchdown;this.replayCam.spotZ=t?-t.distanceM-60:-300,this.replayCam.reset(),this.replayBar.show(this.replayCam.view)}async share(){if(!this.score)return;const t=this.score,e=await sx(t,this.challenge.ranked),n=`FLARE · ${this.challenge.ranked?"Daily Landing Challenge":"Practice"} · Alpine Bay · ${t.total}/100 ${t.rating}. Can you beat my landing?`,s=await this.platform.share("FLARE",n,e);s==="downloaded"?ss(this.ui,"Result card saved"):s==="copied"&&ss(this.ui,"Result copied")}fixedUpdate(t){if(this.paused||this.mode==="loading"||this.mode==="replay")return;const e=this.session;let n=this.input.read(t);if(this.mode==="menu"||this.mode==="calibrate"){const s=this.autopilot.update(e.state,t);this.mode==="calibrate"?n={pitch:At(s.pitch+n.pitch*.8,-1,1),roll:At(s.roll*.4+n.roll,-1,1),throttle:null}:n=s,e.step(t,n),(e.state.agl<55||e.landing.phase==="failed"||Math.abs(e.state.x)>300)&&this.newAttract()}else if(this.mode==="flight"){if(this.autopilot?n=this.autopilot.update(e.state,t):this.handsOff&&(n={pitch:0,roll:0,throttle:null}),this.input.mode==="motion"&&this.input.calibration.needsRecalibration&&!this.autopilot){this.pause("SCREEN ROTATED","Hold your phone comfortably, then resume. Your new position becomes neutral.");return}if(e.step(t,n),this.handleEvents(e.events),e.landing.goAroundDone){this.reapproach();return}const s=this.callouts.update(e.state.agl);s&&!e.landing.touchdown&&this.audio.callout(s),e.landing.complete&&this.finishFlight()}else this.mode==="results"&&(e.step(t,{pitch:0,roll:0,throttle:null}),this.handleEvents(e.events));this.lastInput=n,this.prev=this.cur,this.cur=e.frame()}reapproach(){this.goArounds++;const t=this.autopilot?{...ta}:this.handsOff?"off":null;this.startSession(this.challenge,t,!0),this.enterFlight(),this.hud.tower("Good go-around. Runway is clear, cleared to land.",this.time),this.audio.radio("Runway is clear. Cleared to land.")}handleEvents(t){for(const e of t){this.pendingFx.push({...e});const n=At(Math.abs(e.vsFpm??0)/600,0,1.3);e.type==="mainTouch"?(this.audio.touchdown(e.vsFpm??0),this.chase.addShake(.25+n*1.6),this.platform.haptic(n<.3?18:n<.7?45:[90,40,60])):e.type==="noseTouch"?(this.audio.noseTouch(),this.chase.addShake(.3),this.platform.haptic(12)):e.type==="tower"&&this.mode==="flight"?(this.hud.tower(e.detail??"",this.time),this.audio.radio(e.detail??""),this.platform.haptic([40,60,40])):e.type==="goAround"&&this.mode==="flight"?this.hud.tower("Going around. Keep climbing.",this.time):e.type==="spoilers"?this.audio.spoilers():e.type==="reverse"?this.audio.reverse():e.type==="fail"&&(this.audio.crash(),this.chase.addShake(2.2),this.platform.haptic([120,60,120]))}}render(t,e){if(this.mode==="loading")return;const n=this.paused?0:e;this.time+=n;const s=this.session;let r,a=n;if(this.mode==="replay"){const u=this.replay,d=s.recorder;let g=u.speed;const _=s.landing.touchdownTime;for(u.slowmo&&_>0&&u.t>_-1.2&&u.t<_+1.6&&(g*=.3),a=u.playing?e*g:0,u.t+=a,u.t>=d.duration&&(u.t=0,u.evIndex=0,this.replayCam.reset()),r=d.sample(u.t,this.view);u.evIndex<d.events.length&&d.events[u.evIndex].t<=u.t;)this.pendingFx.push(d.events[u.evIndex++]);this.replayBar.setProgress(u.t/d.duration)}else r=ea(this.prev,this.cur,this.paused?1:t,this.view);for(let u=0;u<2;u++){const d=u===0?s.traffic.lander(r.t,this.ts):s.traffic.holder(r.t,this.ts),g=this.trafficMesh[u];g.visible=d.visible,g.position.set(d.x,d.y,d.z),g.rotation.set(d.pitch,-d.heading,0)}this.aircraft.apply(r,a),this.aircraft.root.updateMatrixWorld(!0);const o=this.weather.wet>.5;for(const u of this.pendingFx)if(u.type==="mainTouch"||u.type==="noseTouch"){const d=Math.sin(r.heading)*r.gs,g=-Math.cos(r.heading)*r.gs;this.smoke.burst(this.aircraft.wheelWorld(u.gear??0,this.tmp),d,g,At(Math.abs(u.vsFpm??100)/500,.15,1),o)}if(this.pendingFx.length=0,r.onGround&&a>0){this.sprayAcc+=a;const u=Math.sin(r.heading)*r.gs,d=-Math.cos(r.heading)*r.gs;if((r.slip>6||o&&r.gs>18)&&this.sprayAcc>.045){this.sprayAcc=0;for(const g of[0,1])this.smoke.burst(this.aircraft.wheelWorld(g,this.tmp),u,d,o?.25:At(r.slip/60,.05,.6),o)}}this.updateCamera(r,e);const l=this.camera,c=this.renderer.domElement.height/(2*Math.tan(l.fov*Ot/2));this.sky.update(n,l),this.water.update(this.time),this.lighting.follow(this.aircraft.root.position,r.heading,Math.max(0,r.agl)),this.airport.update(this.time,r.windX,r.windZ),this.runway.updatePapi(l.position.x,r.y,r.z),this.lights.update(this.weather.lights,this.weather.fogDensity,c,this.time),this.smoke.update(a,c,o);const h=Math.sin(r.heading)*r.gs,f=-Math.cos(r.heading)*r.gs;this.rain.update(this.time,l.position,h,r.vs,f,this.weather.rain),this.mode==="flight"&&(this.hud.update(r,s.spec,s.state.stallWarn,this.time,this.lastInput),this.hud.setHint((s.tuning.guidance||s.landing.towerCalled)&&!this.autopilot?V_(s.state,s.spec,s.wind.components().cross,s.landing.towerCalled):null,this.time)),this.audio.update(r,{rain:this.weather.rain,stall:this.mode==="flight"&&s.state.stallWarn,active:!this.paused}),this.perf.frame(e),this.dev.open&&this.dev.update(this.perf.fps,this.perf.pixelRatio,this.renderer.info.render.calls,this.renderer.info.render.triangles,s.state,this.lastInput),this.composer?this.composer.render(e):this.renderer.render(this.scene,l)}updateCamera(t,e){const n=this.camera,s=this.session.landing,r=(this.mode==="flight"?this.session.wind.cfg.turbulence:.1)*(t.onGround?0:1);if(this.mode==="replay"){this.replayCam.update(n,t,e,this.time);return}this.chase.orbit=this.mode==="menu"||this.mode==="calibrate"?.16*Math.sin(this.time*.11)+.1:0;const a=(this.mode==="flight"||this.mode==="results")&&(s.touchdownTime>=0&&t.t>s.touchdownTime+2.2||s.failTime>=0&&t.t>s.failTime+.9);if(a&&this.cineBlend===0&&(this.replayCam.view=s.failTime>=0?"Tracking":"Runway side",this.replayCam.spotZ=t.z-240,this.replayCam.reset()),this.cineBlend=At(this.cineBlend+(a?e/1.4:-e*4),0,1),this.cineBlend<=0){this.chase.update(n,t,e,this.time,r,Mn);return}this.replayCam.view==="Runway side"&&t.z<this.replayCam.spotZ-420&&(this.replayCam.spotZ=t.z-260),this.chase.update(this.camA,t,e,this.time,r,Mn),this.replayCam.update(this.camB,t,e,this.time);const o=xe(0,1,this.cineBlend);n.position.lerpVectors(this.camA.position,this.camB.position,o),n.quaternion.slerpQuaternions(this.camA.quaternion,this.camB.quaternion,o),n.fov=this.camA.fov+(this.camB.fov-this.camA.fov)*o,n.near=1,n.updateProjectionMatrix()}}const cx=document.getElementById("game"),hx=document.getElementById("ui"),xu=new lx(cx,hx,new URLSearchParams(location.search));window.flare=xu;xu.start();document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("contextmenu",i=>i.preventDefault());

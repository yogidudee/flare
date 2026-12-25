var Cu=Object.defineProperty;var Ru=(i,t,e)=>t in i?Cu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var w=(i,t,e)=>Ru(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rl="170",Pu=0,kl=1,Lu=2,al=1,Du=2,On=3,si=0,ke=1,De=2,kn=0,ds=1,_s=2,Gl=3,Hl=4,Iu=5,Mi=100,Uu=101,Nu=102,Fu=103,Ou=104,Bu=200,zu=201,ku=202,Gu=203,ro=204,ao=205,Hu=206,Vu=207,Wu=208,Xu=209,qu=210,Yu=211,$u=212,Zu=213,Ku=214,oo=0,lo=1,co=2,xs=3,ho=4,uo=5,fo=6,po=7,_h=0,ju=1,Ju=2,ii=0,xh=1,yh=2,Mh=3,ol=4,Qu=5,Sh=6,wh=7,bh=300,ys=301,Ms=302,mo=303,go=304,da=306,er=1e3,wi=1001,vo=1002,sn=1003,td=1004,hr=1005,$e=1006,_a=1007,Tn=1008,Vn=1009,Eh=1010,Th=1011,nr=1012,ll=1013,Ai=1014,An=1015,Sn=1016,cl=1017,hl=1018,Ss=1020,Ah=35902,Ch=1021,Rh=1022,Xe=1023,Ph=1024,Lh=1025,fs=1026,ws=1027,ul=1028,dl=1029,Dh=1030,fl=1031,pl=1033,jr=33776,Jr=33777,Qr=33778,ta=33779,_o=35840,xo=35841,yo=35842,Mo=35843,So=36196,wo=37492,bo=37496,Eo=37808,To=37809,Ao=37810,Co=37811,Ro=37812,Po=37813,Lo=37814,Do=37815,Io=37816,Uo=37817,No=37818,Fo=37819,Oo=37820,Bo=37821,ea=36492,zo=36494,ko=36495,Ih=36283,Go=36284,Ho=36285,Vo=36286,ed=3200,nd=3201,Uh=0,Nh=1,ni="",ze="srgb",As="srgb-linear",fa="linear",he="srgb",Bi=7680,Vl=519,id=512,sd=513,rd=514,Fh=515,ad=516,od=517,ld=518,cd=519,Wo=35044,Wl="300 es",zn=2e3,ra=2001;class Cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xa=Math.PI/180,aa=180/Math.PI;function Gn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function hd(i,t){return(i%t+t)%t}function ya(i,t,e){return(1-e)*i+e*t}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,s,r,a,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],v=s[0],g=s[3],p=s[6],y=s[1],x=s[4],_=s[7],R=s[2],A=s[5],T=s[8];return r[0]=a*v+o*y+l*R,r[3]=a*g+o*x+l*A,r[6]=a*p+o*_+l*T,r[1]=c*v+h*y+f*R,r[4]=c*g+h*x+f*A,r[7]=c*p+h*_+f*T,r[2]=d*v+u*y+m*R,r[5]=d*g+u*x+m*A,r[8]=d*p+u*_+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new Yt;function Oh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){const i=oa("canvas");return i.style.display="block",i}const Xl={};function Ys(i){i in Xl||(Xl[i]=!0,console.warn(i))}function dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function fd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:As,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ni?fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ql=[.64,.33,.3,.6,.15,.06],Yl=[.2126,.7152,.0722],$l=[.3127,.329],Zl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[As]:{primaries:ql,whitePoint:$l,transfer:fa,toXYZ:Zl,fromXYZ:Kl,luminanceCoefficients:Yl,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:ql,whitePoint:$l,transfer:he,toXYZ:Zl,fromXYZ:Kl,luminanceCoefficients:Yl,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});let zi;class md{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zi===void 0&&(zi=oa("canvas")),zi.width=t.width,zi.height=t.height;const n=zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gd=0;class Bh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sa(s[a].image)):r.push(Sa(s[a]))}else r=Sa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?md.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vd=0;class Ge extends Cs{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=wi,s=wi,r=$e,a=Tn,o=Xe,l=Vn,c=Ge.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Gn(),this.name="",this.source=new Bh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=bh;Ge.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,_=(u+1)/2,R=(p+1)/2,A=(h+d)/4,T=(f+v)/4,L=(m+g)/4;return x>_&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=T/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=T/r,s=L/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _d extends Cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Bh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends _d{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zh extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const d=r[a+0],u=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(f!==v||l!==d||c!==u||h!==m){let g=1-o;const p=l*d+c*u+h*m+f*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),A=Math.atan2(R,p*y);g=Math.sin(g*A)/R,o=Math.sin(o*A)/R}const _=o*y;if(l=l*g+d*_,c=c*g+u*_,h=h*g+m*_,f=f*g+v*_,g===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new D,jl=new Wn;class Di{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),dr.subVectors(this.max,Fs),ki.subVectors(t.a,Fs),Gi.subVectors(t.b,Fs),Hi.subVectors(t.c,Fs),Zn.subVectors(Gi,ki),Kn.subVectors(Hi,Gi),li.subVectors(ki,Hi);let e=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-li.z,li.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,li.z,0,-li.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-li.y,li.x,0];return!ba(e,ki,Gi,Hi,dr)||(e=[1,0,0,0,1,0,0,0,1],!ba(e,ki,Gi,Hi,dr))?!1:(fr.crossVectors(Zn,Kn),e=[fr.x,fr.y,fr.z],ba(e,ki,Gi,Hi,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Dn=[new D,new D,new D,new D,new D,new D,new D,new D],pn=new D,ur=new Di,ki=new D,Gi=new D,Hi=new D,Zn=new D,Kn=new D,li=new D,Fs=new D,dr=new D,fr=new D,ci=new D;function ba(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ci.fromArray(i,r);const o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const yd=new Di,Os=new D,Ea=new D;class Ii{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);const e=Os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(Ea)),this.expandByPoint(Os.copy(t.center).sub(Ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new D,Ta=new D,pr=new D,jn=new D,Aa=new D,mr=new D,Ca=new D;class ml{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ta.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Ta);const r=t.distanceTo(e)*.5,a=-this.direction.dot(pr),o=jn.dot(this.direction),l=-jn.dot(pr),c=jn.lengthSq(),h=Math.abs(1-a*a);let f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){const v=1/h;f*=v,d*=v,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ta).addScaledVector(pr,d),u}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){Aa.subVectors(e,t),mr.subVectors(n,t),Ca.crossVectors(Aa,mr);let a=this.direction.dot(Ca),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jn.subVectors(this.origin,t);const l=o*this.direction.dot(mr.crossVectors(jn,mr));if(l<0)return null;const c=o*this.direction.dot(Aa.cross(jn));if(c<0||l+c>a)return null;const h=-o*jn.dot(Ca);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,m,v,g){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,v,g)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),a=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=a*h,u=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,u=l*f,m=c*h,v=c*f;e[0]=d+v*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,u=l*f,m=c*h,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,u=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,u=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-v*f}else if(t.order==="XZY"){const d=a*l,u=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Md,t,Sd)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Jn.crossVectors(n,Je),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Jn.crossVectors(n,Je)),Jn.normalize(),gr.crossVectors(Je,Jn),s[0]=Jn.x,s[4]=gr.x,s[8]=Je.x,s[1]=Jn.y,s[5]=gr.y,s[9]=Je.y,s[2]=Jn.z,s[6]=gr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],x=n[7],_=n[11],R=n[15],A=s[0],T=s[4],L=s[8],b=s[12],M=s[1],P=s[5],O=s[9],z=s[13],q=s[2],Z=s[6],H=s[10],Q=s[14],V=s[3],ct=s[7],ft=s[11],Et=s[15];return r[0]=a*A+o*M+l*q+c*V,r[4]=a*T+o*P+l*Z+c*ct,r[8]=a*L+o*O+l*H+c*ft,r[12]=a*b+o*z+l*Q+c*Et,r[1]=h*A+f*M+d*q+u*V,r[5]=h*T+f*P+d*Z+u*ct,r[9]=h*L+f*O+d*H+u*ft,r[13]=h*b+f*z+d*Q+u*Et,r[2]=m*A+v*M+g*q+p*V,r[6]=m*T+v*P+g*Z+p*ct,r[10]=m*L+v*O+g*H+p*ft,r[14]=m*b+v*z+g*Q+p*Et,r[3]=y*A+x*M+_*q+R*V,r[7]=y*T+x*P+_*Z+R*ct,r[11]=y*L+x*O+_*H+R*ft,r[15]=y*b+x*z+_*Q+R*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*u-n*l*u)+v*(+e*l*u-e*c*d+r*a*d-s*a*u+s*c*h-r*l*h)+g*(+e*c*f-e*o*u-r*a*f+n*a*u+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*d+s*a*f-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=f*g*c-v*d*c+v*l*u-o*g*u-f*l*p+o*d*p,x=m*d*c-h*g*c-m*l*u+a*g*u+h*l*p-a*d*p,_=h*v*c-m*f*c+m*o*u-a*v*u-h*o*p+a*f*p,R=m*f*l-h*v*l-m*o*d+a*v*d+h*o*g-a*f*g,A=e*y+n*x+s*_+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=y*T,t[1]=(v*d*r-f*g*r-v*s*u+n*g*u+f*s*p-n*d*p)*T,t[2]=(o*g*r-v*l*r+v*s*c-n*g*c-o*s*p+n*l*p)*T,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*u-n*l*u)*T,t[4]=x*T,t[5]=(h*g*r-m*d*r+m*s*u-e*g*u-h*s*p+e*d*p)*T,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*u+e*l*u)*T,t[8]=_*T,t[9]=(m*f*r-h*v*r-m*n*u+e*v*u+h*n*p-e*f*p)*T,t[10]=(a*v*r-m*o*r+m*n*c-e*v*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*u-e*o*u)*T,t[12]=R*T,t[13]=(h*v*s-m*f*s+m*n*d-e*v*d-h*n*g+e*f*g)*T,t[14]=(m*o*s-a*v*s-m*n*l+e*v*l+a*n*g-e*o*g)*T,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*d+e*o*d)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,v=a*h,g=a*f,p=o*f,y=l*c,x=l*h,_=l*f,R=n.x,A=n.y,T=n.z;return s[0]=(1-(v+p))*R,s[1]=(u+_)*R,s[2]=(m-x)*R,s[3]=0,s[4]=(u-_)*A,s[5]=(1-(d+p))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(m+x)*T,s[9]=(g-y)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Vi.set(s[0],s[1],s[2]).length();const a=Vi.set(s[4],s[5],s[6]).length(),o=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const c=1/r,h=1/a,f=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=f,mn.elements[9]*=f,mn.elements[10]*=f,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=zn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let u,m;if(o===zn)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ra)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),d=(e+t)*c,u=(n+s)*h;let m,v;if(o===zn)m=(a+r)*f,v=-2*f;else if(o===ra)m=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Vi=new D,mn=new Jt,Md=new D(0,0,0),Sd=new D(1,1,1),Jn=new D,gr=new D,Je=new D,Jl=new Jt,Ql=new Wn;class rn{constructor(t=0,e=0,n=0,s=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class kh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wd=0;const tc=new D,Wi=new Wn,Un=new Jt,vr=new D,Bs=new D,bd=new D,Ed=new Wn,ec=new D(1,0,0),nc=new D(0,1,0),ic=new D(0,0,1),sc={type:"added"},Td={type:"removed"},Xi={type:"childadded",child:null},Ra={type:"childremoved",child:null};class we extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new D,e=new rn,n=new Wn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Yt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(ec,t)}rotateY(t){return this.rotateOnAxis(nc,t)}rotateZ(t){return this.rotateOnAxis(ic,t)}translateOnAxis(t,e){return tc.copy(t).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ec,t)}translateY(t){return this.translateOnAxis(nc,t)}translateZ(t){return this.translateOnAxis(ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vr.copy(t):vr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Bs,vr,this.up):Un.lookAt(vr,Bs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Un),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Td),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}we.DEFAULT_UP=new D(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new D,Nn=new D,Pa=new D,Fn=new D,qi=new D,Yi=new D,rc=new D,La=new D,Da=new D,Ia=new D,Ua=new Se,Na=new Se,Fa=new Se;class cn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Nn.subVectors(n,e),Pa.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(Nn),l=gn.dot(Pa),c=Nn.dot(Nn),h=Nn.dot(Pa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ua.setScalar(0),Na.setScalar(0),Fa.setScalar(0),Ua.fromBufferAttribute(t,e),Na.fromBufferAttribute(t,n),Fa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ua,r.x),a.addScaledVector(Na,r.y),a.addScaledVector(Fa,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Nn.subVectors(t,e),gn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),gn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,n),Yi.subVectors(r,n),La.subVectors(t,n);const l=qi.dot(La),c=Yi.dot(La);if(l<=0&&c<=0)return e.copy(n);Da.subVectors(t,s);const h=qi.dot(Da),f=Yi.dot(Da);if(h>=0&&f<=h)return e.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(qi,a);Ia.subVectors(t,r);const u=qi.dot(Ia),m=Yi.dot(Ia);if(m>=0&&u<=m)return e.copy(r);const v=u*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Yi,o);const g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return rc.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(rc,o);const p=1/(g+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=hd(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oa(a,r,t+1/3),this.g=Oa(a,r,t),this.b=Oa(a,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return te.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ie(Oe.r*255,0,255))*65536+Math.round(Ie(Oe.g*255,0,255))*256+Math.round(Ie(Oe.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=ze){te.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(_r);const n=ya(Qn.h,_r.h,e),s=ya(Qn.s,_r.s,e),r=ya(Qn.l,_r.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new It;It.NAMES=Gh;let Ad=0;class ri extends Cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Gn(),this.name="",this.blending=ds,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=ao,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ro&&(n.blendSrc=this.blendSrc),this.blendDst!==ao&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ci extends ri{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new D,xr=new st;class de{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wo,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=En(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=En(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=En(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=En(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wo&&(t.usage=this.usage),t}}class Hh extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vh extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Cd=0;const on=new Jt,Ba=new we,$i=new D,Qe=new Di,zs=new Di,Pe=new D;class pe extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oh(t)?Vh:Hh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Qe.min,zs.min),Qe.expandByPoint(Pe),Pe.addVectors(Qe.max,zs.max),Qe.expandByPoint(Pe)):(Qe.expandByPoint(zs.min),Qe.expandByPoint(zs.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&($i.fromBufferAttribute(t,c),Pe.add($i)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;const c=new D,h=new D,f=new D,d=new st,u=new st,m=new st,v=new D,g=new D;function p(L,b,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),u.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),f.sub(c),u.sub(d),m.sub(d);const P=1/(u.x*m.y-m.x*u.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(P),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(P),o[L].add(v),o[b].add(v),o[M].add(v),l[L].add(g),l[b].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,b=y.length;L<b;++L){const M=y[L],P=M.start,O=M.count;for(let z=P,q=P+O;z<q;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new D,_=new D,R=new D,A=new D;function T(L){R.fromBufferAttribute(s,L),A.copy(R);const b=o[L];x.copy(b),x.sub(R.multiplyScalar(R.dot(b))).normalize(),_.crossVectors(A,b);const P=_.dot(l[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,P)}for(let L=0,b=y.length;L<b;++L){const M=y[L],P=M.start,O=M.count;for(let z=P,q=P+O;z<q;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let d=0,u=t.count;d<u;d+=3){const m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let u=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new de(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ac=new Jt,hi=new ml,yr=new Ii,oc=new D,Mr=new D,Sr=new D,wr=new D,za=new D,br=new D,lc=new D,Er=new D;class ae extends we{constructor(t=new pe,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(za.fromBufferAttribute(f,t),a?br.addScaledVector(za,h):br.addScaledVector(za.sub(e),h))}e.add(br)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(yr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(yr,oc)===null||hi.origin.distanceToSquared(oc)>(t.far-t.near)**2))&&(ac.copy(r).invert(),hi.copy(t.ray).applyMatrix4(ac),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],y=Math.max(g.start,u.start),x=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let _=y,R=x;_<R;_+=3){const A=o.getX(_),T=o.getX(_+1),L=o.getX(_+2);s=Tr(this,p,t,n,c,h,f,A,T,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const y=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);s=Tr(this,a,t,n,c,h,f,y,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],y=Math.max(g.start,u.start),x=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let _=y,R=x;_<R;_+=3){const A=_,T=_+1,L=_+2;s=Tr(this,p,t,n,c,h,f,A,T,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const y=g,x=g+1,_=g+2;s=Tr(this,a,t,n,c,h,f,y,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Rd(i,t,e,n,s,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===si,o),l===null)return null;Er.copy(o),Er.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Er);return c<e.near||c>e.far?null:{distance:c,point:Er.clone(),object:i}}function Tr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Mr),i.getVertexPosition(l,Sr),i.getVertexPosition(c,wr);const h=Rd(i,t,e,n,Mr,Sr,wr,lc);if(h){const f=new D;cn.getBarycoord(lc,Mr,Sr,wr,f),s&&(h.uv=cn.getInterpolatedAttribute(s,o,l,c,f,new st)),r&&(h.uv1=cn.getInterpolatedAttribute(r,o,l,c,f,new st)),a&&(h.normal=cn.getInterpolatedAttribute(a,o,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};cn.getNormal(Mr,Sr,wr,d.normal),h.face=d,h.barycoord=f}return h}class Rs extends pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function m(v,g,p,y,x,_,R,A,T,L,b){const M=_/T,P=R/L,O=_/2,z=R/2,q=A/2,Z=T+1,H=L+1;let Q=0,V=0;const ct=new D;for(let ft=0;ft<H;ft++){const Et=ft*P-z;for(let B=0;B<Z;B++){const pt=B*M-O;ct[v]=pt*y,ct[g]=Et*x,ct[p]=q,c.push(ct.x,ct.y,ct.z),ct[v]=0,ct[g]=0,ct[p]=A>0?1:-1,h.push(ct.x,ct.y,ct.z),f.push(B/T),f.push(1-ft/L),Q+=1}}for(let ft=0;ft<L;ft++)for(let Et=0;Et<T;Et++){const B=d+Et+Z*ft,pt=d+Et+Z*(ft+1),G=d+(Et+1)+Z*(ft+1),J=d+(Et+1)+Z*ft;l.push(B,pt,J),l.push(pt,G,J),V+=6}o.addGroup(u,V,b),u+=V,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=bs(i[e]);for(const s in n)t[s]=n[s]}return t}function Pd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const ir={clone:bs,merge:Ve};var Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Te extends ri{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Xh extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new D,cc=new st,hc=new st;class We extends Xh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,cc,hc),e.subVectors(hc,cc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,Ki=1;class qh extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new We(Zi,Ki,t,e);s.layers=this.layers,this.add(s);const r=new We(Zi,Ki,t,e);r.layers=this.layers,this.add(r);const a=new We(Zi,Ki,t,e);a.layers=this.layers,this.add(a);const o=new We(Zi,Ki,t,e);o.layers=this.layers,this.add(o);const l=new We(Zi,Ki,t,e);l.layers=this.layers,this.add(l);const c=new We(Zi,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Yh extends Ge{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ys,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $h extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rs(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:kn});r.uniforms.tEquirect.value=e;const a=new ae(s,r),o=e.minFilter;return e.minFilter===Tn&&(e.minFilter=$e),new qh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const ka=new D,Id=new D,Ud=new Yt;class xi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ka.subVectors(n,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ud.getNormalMatrix(t),s=this.coplanarPoint(ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new Ii,Ar=new D;class gl{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],u=s[8],m=s[9],v=s[10],g=s[11],p=s[12],y=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,g-u,_-p).normalize(),n[1].setComponents(l+r,d+c,g+u,_+p).normalize(),n[2].setComponents(l+a,d+h,g+m,_+y).normalize(),n[3].setComponents(l-a,d-h,g-m,_-y).normalize(),n[4].setComponents(l-o,d-f,g-v,_-x).normalize(),e===zn)n[5].setComponents(l+o,d+f,g+v,_+x).normalize();else if(e===ra)n[5].setComponents(o,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Zh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nd(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){const m=f[d],v=f[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){const v=f[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class yn extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const y=p*d-a;for(let x=0;x<c;x++){const _=x*f-r;m.push(_,-y,0),v.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const x=y+c*p,_=y+c*(p+1),R=y+1+c*(p+1),A=y+1+c*p;u.push(x,_,A),u.push(_,R,A)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hd=`#ifdef USE_AOMAP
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
#endif`,Vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wd=`#ifdef USE_BATCHING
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
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zd=`#ifdef USE_IRIDESCENCE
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
#endif`,Kd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,af=`#define PI 3.141592653589793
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
} // validated`,of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lf=`vec3 transformedNormal = objectNormal;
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
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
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
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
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
#endif`,Nf=`struct PhysicalMaterial {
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
}`,Ff=`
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qf=`#if defined( USE_POINTS_UV )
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
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mp=`float getShadowMask() {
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
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,jp=`uniform vec3 diffuse;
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
}`,Jp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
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
}`,tm=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,sm=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,am=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,lm=`#define TOON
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
}`,cm=`#define TOON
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
}`,hm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Fd,alphahash_pars_fragment:Od,alphamap_fragment:Bd,alphamap_pars_fragment:zd,alphatest_fragment:kd,alphatest_pars_fragment:Gd,aomap_fragment:Hd,aomap_pars_fragment:Vd,batching_pars_vertex:Wd,batching_vertex:Xd,begin_vertex:qd,beginnormal_vertex:Yd,bsdfs:$d,iridescence_fragment:Zd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:tf,color_fragment:ef,color_pars_fragment:nf,color_pars_vertex:sf,color_vertex:rf,common:af,cube_uv_reflection_fragment:of,defaultnormal_vertex:lf,displacementmap_pars_vertex:cf,displacementmap_vertex:hf,emissivemap_fragment:uf,emissivemap_pars_fragment:df,colorspace_fragment:ff,colorspace_pars_fragment:pf,envmap_fragment:mf,envmap_common_pars_fragment:gf,envmap_pars_fragment:vf,envmap_pars_vertex:_f,envmap_physical_pars_fragment:Rf,envmap_vertex:xf,fog_vertex:yf,fog_pars_vertex:Mf,fog_fragment:Sf,fog_pars_fragment:wf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:Ef,lights_lambert_fragment:Tf,lights_lambert_pars_fragment:Af,lights_pars_begin:Cf,lights_toon_fragment:Pf,lights_toon_pars_fragment:Lf,lights_phong_fragment:Df,lights_phong_pars_fragment:If,lights_physical_fragment:Uf,lights_physical_pars_fragment:Nf,lights_fragment_begin:Ff,lights_fragment_maps:Of,lights_fragment_end:Bf,logdepthbuf_fragment:zf,logdepthbuf_pars_fragment:kf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:Hf,map_fragment:Vf,map_pars_fragment:Wf,map_particle_fragment:Xf,map_particle_pars_fragment:qf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:$f,morphinstance_vertex:Zf,morphcolor_vertex:Kf,morphnormal_vertex:jf,morphtarget_pars_vertex:Jf,morphtarget_vertex:Qf,normal_fragment_begin:tp,normal_fragment_maps:ep,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:lp,iridescence_pars_fragment:cp,opaque_fragment:hp,packing:up,premultiplied_alpha_fragment:dp,project_vertex:fp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:xp,shadowmap_vertex:yp,shadowmask_pars_fragment:Mp,skinbase_vertex:Sp,skinning_pars_vertex:wp,skinning_vertex:bp,skinnormal_vertex:Ep,specularmap_fragment:Tp,specularmap_pars_fragment:Ap,tonemapping_fragment:Cp,tonemapping_pars_fragment:Rp,transmission_fragment:Pp,transmission_pars_fragment:Lp,uv_pars_fragment:Dp,uv_pars_vertex:Ip,uv_vertex:Up,worldpos_vertex:Np,background_vert:Fp,background_frag:Op,backgroundCube_vert:Bp,backgroundCube_frag:zp,cube_vert:kp,cube_frag:Gp,depth_vert:Hp,depth_frag:Vp,distanceRGBA_vert:Wp,distanceRGBA_frag:Xp,equirect_vert:qp,equirect_frag:Yp,linedashed_vert:$p,linedashed_frag:Zp,meshbasic_vert:Kp,meshbasic_frag:jp,meshlambert_vert:Jp,meshlambert_frag:Qp,meshmatcap_vert:tm,meshmatcap_frag:em,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:sm,meshphong_frag:rm,meshphysical_vert:am,meshphysical_frag:om,meshtoon_vert:lm,meshtoon_frag:cm,points_vert:hm,points_frag:um,shadow_vert:dm,shadow_frag:fm,sprite_vert:pm,sprite_frag:mm},gt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},bn={basic:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new It(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ve([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ve([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new It(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ve([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ve([gt.points,gt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ve([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ve([gt.common,gt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ve([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ve([gt.sprite,gt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ve([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ve([gt.lights,gt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};bn.physical={uniforms:Ve([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Cr={r:0,b:0,g:0},di=new rn,gm=new Jt;function vm(i,t,e,n,s,r,a){const o=new It(0);let l=r===!0?0:1,c,h,f=null,d=0,u=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const _=m(y);_===null?p(o,l):_&&_.isColor&&(p(_,1),x=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){const _=m(x);_&&(_.isCubeTexture||_.mapping===da)?(h===void 0&&(h=new ae(new Rs(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:bs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),di.copy(x.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(di)),h.material.toneMapped=te.getTransfer(_.colorSpace)!==he,(f!==_||d!==_.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,d=_.version,u=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ae(new yn(2,2),new Te({name:"BackgroundMaterial",uniforms:bs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==he,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Cr,Wh(i)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:g}}function _m(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,P,O,z,q){let Z=!1;const H=f(z,O,P);r!==H&&(r=H,c(r.object)),Z=u(M,z,O,q),Z&&m(M,z,O,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(M,P,O,z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,P,O){const z=O.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let Z=q[P.id];Z===void 0&&(Z={},q[P.id]=Z);let H=Z[z];return H===void 0&&(H=d(l()),Z[z]=H),H}function d(M){const P=[],O=[],z=[];for(let q=0;q<e;q++)P[q]=0,O[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:z,object:M,attributes:{},index:null}}function u(M,P,O,z){const q=r.attributes,Z=P.attributes;let H=0;const Q=O.getAttributes();for(const V in Q)if(Q[V].location>=0){const ft=q[V];let Et=Z[V];if(Et===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Et=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Et=M.instanceColor)),ft===void 0||ft.attribute!==Et||Et&&ft.data!==Et.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function m(M,P,O,z){const q={},Z=P.attributes;let H=0;const Q=O.getAttributes();for(const V in Q)if(Q[V].location>=0){let ft=Z[V];ft===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));const Et={};Et.attribute=ft,ft&&ft.data&&(Et.data=ft.data),q[V]=Et,H++}r.attributes=q,r.attributesNum=H,r.index=z}function v(){const M=r.newAttributes;for(let P=0,O=M.length;P<O;P++)M[P]=0}function g(M){p(M,0)}function p(M,P){const O=r.newAttributes,z=r.enabledAttributes,q=r.attributeDivisors;O[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),q[M]!==P&&(i.vertexAttribDivisor(M,P),q[M]=P)}function y(){const M=r.newAttributes,P=r.enabledAttributes;for(let O=0,z=P.length;O<z;O++)P[O]!==M[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function x(M,P,O,z,q,Z,H){H===!0?i.vertexAttribIPointer(M,P,O,q,Z):i.vertexAttribPointer(M,P,O,z,q,Z)}function _(M,P,O,z){v();const q=z.attributes,Z=O.getAttributes(),H=P.defaultAttributeValues;for(const Q in Z){const V=Z[Q];if(V.location>=0){let ct=q[Q];if(ct===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){const ft=ct.normalized,Et=ct.itemSize,B=t.get(ct);if(B===void 0)continue;const pt=B.buffer,G=B.type,J=B.bytesPerElement,ht=G===i.INT||G===i.UNSIGNED_INT||ct.gpuType===ll;if(ct.isInterleavedBufferAttribute){const $=ct.data,at=$.stride,Rt=ct.offset;if($.isInstancedInterleavedBuffer){for(let At=0;At<V.locationSize;At++)p(V.location+At,$.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let At=0;At<V.locationSize;At++)g(V.location+At);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let At=0;At<V.locationSize;At++)x(V.location+At,Et/V.locationSize,G,ft,at*J,(Rt+Et/V.locationSize*At)*J,ht)}else{if(ct.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)p(V.location+$,ct.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let $=0;$<V.locationSize;$++)g(V.location+$);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let $=0;$<V.locationSize;$++)x(V.location+$,Et/V.locationSize,G,ft,Et*J,Et/V.locationSize*$*J,ht)}}else if(H!==void 0){const ft=H[Q];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(V.location,ft);break;case 3:i.vertexAttrib3fv(V.location,ft);break;case 4:i.vertexAttrib4fv(V.location,ft);break;default:i.vertexAttrib1fv(V.location,ft)}}}}y()}function R(){L();for(const M in n){const P=n[M];for(const O in P){const z=P[O];for(const q in z)h(z[q].object),delete z[q];delete P[O]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const O in P){const z=P[O];for(const q in z)h(z[q].object),delete z[q];delete P[O]}delete n[M.id]}function T(M){for(const P in n){const O=n[P];if(O[M.id]===void 0)continue;const z=O[M.id];for(const q in z)h(z[q].object),delete z[q];delete O[M.id]}}function L(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function xm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*d[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Xe&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const L=T===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Vn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==An&&!L)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function Mm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new xi,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,x=y*4;let _=p.clippingState||null;l.value=_,_=h(m,d,x,u);for(let R=0;R!==x;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=u+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=u;x!==v;++x,_+=4)a.copy(f[x]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Sm(i){let t=new WeakMap;function e(a,o){return o===mo?a.mapping=ys:o===go&&(a.mapping=Ms),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===mo||o===go)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new $h(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class vl extends Xh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ls=4,uc=[.125,.215,.35,.446,.526,.582],Si=20,Ga=new vl,dc=new It;let Ha=null,Va=0,Wa=0,Xa=!1;const yi=(1+Math.sqrt(5))/2,ji=1/yi,fc=[new D(-yi,ji,0),new D(yi,ji,0),new D(-ji,0,yi),new D(ji,0,yi),new D(0,yi,-ji),new D(0,yi,ji),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Xo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Va,Wa),this._renderer.xr.enabled=Xa,t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:Sn,format:Xe,colorSpace:As,depthBuffer:!1},s=pc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(r)),this._blurMaterial=bm(r,t,e)}return s}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Ga)}_sceneToCubeUV(t,e,n,s){const o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(dc),h.toneMapping=ii,h.autoClear=!1;const u=new Ci({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),m=new ae(new Rs,u);let v=!1;const g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,v=!0):(u.color.copy(dc),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const x=this._cubeSize;Rr(s,y*x,p>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ys||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Rr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ga)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fc[(s-r-1)%fc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ae(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Si-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Si;g>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Si}`);const p=[];let y=0;for(let T=0;T<Si;++T){const L=T/v,b=Math.exp(-L*L/2);p.push(b),T===0?y+=b:T<g&&(y+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;const _=this._sizeLods[s],R=3*_*(s>x-ls?s-x+ls:0),A=4*(this._cubeSize-_);Rr(e,R,A,3*_,2*_),l.setRenderTarget(e),l.render(f,Ga)}}function wm(i){const t=[],e=[],n=[];let s=i;const r=i-ls+1+uc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ls?l=uc[a-i+ls-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*u),x=new Float32Array(g*m*u),_=new Float32Array(p*m*u);for(let A=0;A<u;A++){const T=A%3*2/3-1,L=A>2?0:-1,b=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];y.set(b,v*m*A),x.set(d,g*m*A);const M=[A,A,A,A,A,A];_.set(M,p*m*A)}const R=new pe;R.setAttribute("position",new de(y,v)),R.setAttribute("uv",new de(x,g)),R.setAttribute("faceIndex",new de(_,p)),t.push(R),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pc(i,t,e){const n=new hn(i,t,e);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function bm(i,t,e){const n=new Float32Array(Si),s=new D(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_l(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function mc(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function gc(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function _l(){return`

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
	`}function Em(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===mo||l===go,h=l===ys||l===Ms;if(c||h){let f=t.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Xo(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Xo(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Tm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Am(i,t,e,n){const s={},r=new WeakMap;function a(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const v=d.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}d.removeEventListener("dispose",a),delete s[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const m in d)t.update(d[m],i.ARRAY_BUFFER);const u=f.morphAttributes;for(const m in u){const v=u[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(f){const d=[],u=f.index,m=f.attributes.position;let v=0;if(u!==null){const y=u.array;v=u.version;for(let x=0,_=y.length;x<_;x+=3){const R=y[x+0],A=y[x+1],T=y[x+2];d.push(R,A,A,T,T,R)}}else if(m!==void 0){const y=m.array;v=m.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const R=x+0,A=x+1,T=x+2;d.push(R,A,A,T,T,R)}}else return;const g=new(Oh(d)?Vh:Hh)(d,1);g.version=v;const p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Cm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function f(d,u,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,u[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=u[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Rm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pm(i,t,e){const n=new WeakMap,s=new Se;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let M=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var u=M;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let R=o.attributes.position.count*_,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const T=new Float32Array(R*A*4*f),L=new zh(T,R,A,f);L.type=An,L.needsUpdate=!0;const b=_*4;for(let P=0;P<f;P++){const O=p[P],z=y[P],q=x[P],Z=R*A*4*P;for(let H=0;H<O.count;H++){const Q=H*b;m===!0&&(s.fromBufferAttribute(O,H),T[Z+Q+0]=s.x,T[Z+Q+1]=s.y,T[Z+Q+2]=s.z,T[Z+Q+3]=0),v===!0&&(s.fromBufferAttribute(z,H),T[Z+Q+4]=s.x,T[Z+Q+5]=s.y,T[Z+Q+6]=s.z,T[Z+Q+7]=0),g===!0&&(s.fromBufferAttribute(q,H),T[Z+Q+8]=s.x,T[Z+Q+9]=s.y,T[Z+Q+10]=s.z,T[Z+Q+11]=q.itemSize===4?s.w:1)}}d={count:f,texture:L,size:new st(R,A)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Lm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Kh extends Ge{constructor(t,e,n,s,r,a,o,l,c,h=fs){if(h!==fs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fs&&(n=Ai),n===void 0&&h===ws&&(n=Ss),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const jh=new Ge,vc=new Kh(1,1),Jh=new zh,Qh=new xd,tu=new Yh,_c=[],xc=[],yc=new Float32Array(16),Mc=new Float32Array(9),Sc=new Float32Array(4);function Ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=_c[s];if(r===void 0&&(r=new Float32Array(s),_c[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pa(i,t){let e=xc[t];e===void 0&&(e=new Int32Array(t),xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Fm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Sc.set(n),i.uniformMatrix2fv(this.addr,!1,Sc),Ce(e,n)}}function Om(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Mc.set(n),i.uniformMatrix3fv(this.addr,!1,Mc),Ce(e,n)}}function Bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;yc.set(n),i.uniformMatrix4fv(this.addr,!1,yc),Ce(e,n)}}function zm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Ym(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vc.compareFunction=Fh,r=vc):r=jh,e.setTexture2D(t||r,s)}function $m(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qh,s)}function Zm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tu,s)}function Km(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jh,s)}function jm(i){switch(i){case 5126:return Dm;case 35664:return Im;case 35665:return Um;case 35666:return Nm;case 35674:return Fm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return km;case 35668:case 35672:return Gm;case 35669:case 35673:return Hm;case 5125:return Vm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Km}}function Jm(i,t){i.uniform1fv(this.addr,t)}function Qm(i,t){const e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function t0(i,t){const e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function e0(i,t){const e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function n0(i,t){const e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function i0(i,t){const e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function s0(i,t){const e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function r0(i,t){i.uniform1iv(this.addr,t)}function a0(i,t){i.uniform2iv(this.addr,t)}function o0(i,t){i.uniform3iv(this.addr,t)}function l0(i,t){i.uniform4iv(this.addr,t)}function c0(i,t){i.uniform1uiv(this.addr,t)}function h0(i,t){i.uniform2uiv(this.addr,t)}function u0(i,t){i.uniform3uiv(this.addr,t)}function d0(i,t){i.uniform4uiv(this.addr,t)}function f0(i,t,e){const n=this.cache,s=t.length,r=pa(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||jh,r[a])}function p0(i,t,e){const n=this.cache,s=t.length,r=pa(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qh,r[a])}function m0(i,t,e){const n=this.cache,s=t.length,r=pa(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||tu,r[a])}function g0(i,t,e){const n=this.cache,s=t.length,r=pa(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jh,r[a])}function v0(i){switch(i){case 5126:return Jm;case 35664:return Qm;case 35665:return t0;case 35666:return e0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return a0;case 35668:case 35672:return o0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}class _0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}}class x0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v0(e.type)}}class y0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const qa=/(\w+)(\])?(\[|\.)?/g;function wc(i,t){i.seq.push(t),i.map[t.id]=t}function M0(i,t,e){const n=i.name,s=n.length;for(qa.lastIndex=0;;){const r=qa.exec(n),a=qa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wc(e,c===void 0?new _0(o,i,t):new x0(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new y0(o),wc(e,f)),e=f}}}class na{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);M0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function bc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const S0=37297;let w0=0;function b0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ec=new Yt;function E0(i){te._getMatrix(Ec,te.workingColorSpace,i);const t=`mat3( ${Ec.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+b0(i.getShaderSource(t),a)}else return s}function T0(i,t){const e=E0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function A0(i,t){let e;switch(t){case xh:e="Linear";break;case yh:e="Reinhard";break;case Mh:e="Cineon";break;case ol:e="ACESFilmic";break;case Sh:e="AgX";break;case wh:e="Neutral";break;case Qu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Pr=new D;function C0(){te.getLuminanceCoefficients(Pr);const i=Pr.x.toFixed(4),t=Pr.y.toFixed(4),e=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function P0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function $s(i){return i!==""}function Ac(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const D0=/^[ \t]*#include +<([\w\d./]+)>/gm;function qo(i){return i.replace(D0,U0)}const I0=new Map;function U0(i,t){let e=Zt[t];if(e===void 0){const n=I0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qo(e)}const N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(i){return i.replace(N0,F0)}function F0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function O0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===al?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function B0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case Ms:t="ENVMAP_TYPE_CUBE";break;case da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ms:t="ENVMAP_MODE_REFRACTION";break}return t}function k0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _h:t="ENVMAP_BLENDING_MULTIPLY";break;case ju:t="ENVMAP_BLENDING_MIX";break;case Ju:t="ENVMAP_BLENDING_ADD";break}return t}function G0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function H0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=O0(e),c=B0(e),h=z0(e),f=k0(e),d=G0(e),u=R0(e),m=P0(r),v=s.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($s).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($s).join(`
`),p.length>0&&(p+=`
`)):(g=[Pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),p=[Pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ii?A0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,T0("linearToOutputTexel",e.outputColorSpace),C0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),a=qo(a),a=Ac(a,e),a=Cc(a,e),o=qo(o),o=Ac(o,e),o=Cc(o,e),a=Rc(a),o=Rc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+a,_=y+p+o,R=bc(s,s.VERTEX_SHADER,x),A=bc(s,s.FRAGMENT_SHADER,_);s.attachShader(v,R),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(P){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(R).trim(),q=s.getShaderInfoLog(A).trim();let Z=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,A);else{const Q=Tc(s,R,"vertex"),V=Tc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+Q+`
`+V)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||q==="")&&(H=!1);H&&(P.diagnostics={runnable:Z,programLog:O,vertexShader:{log:z,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(R),s.deleteShader(A),L=new na(s,v),b=L0(s,v)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,S0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}let V0=0;class W0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new X0(t),e.set(t,n)),n}}class X0{constructor(t){this.id=V0++,this.code=t,this.usedTimes=0}}function q0(i,t,e,n,s,r,a){const o=new kh,l=new W0,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,O,z){const q=O.fog,Z=z.geometry,H=b.isMeshStandardMaterial?O.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),V=Q&&Q.mapping===da?Q.image.height:null,ct=m[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Et=ft!==void 0?ft.length:0;let B=0;Z.morphAttributes.position!==void 0&&(B=1),Z.morphAttributes.normal!==void 0&&(B=2),Z.morphAttributes.color!==void 0&&(B=3);let pt,G,J,ht;if(ct){const se=bn[ct];pt=se.vertexShader,G=se.fragmentShader}else pt=b.vertexShader,G=b.fragmentShader,l.update(b),J=l.getVertexShaderID(b),ht=l.getFragmentShaderID(b);const $=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Rt=z.isInstancedMesh===!0,At=z.isBatchedMesh===!0,zt=!!b.map,tt=!!b.matcap,ot=!!Q,I=!!b.aoMap,Ct=!!b.lightMap,rt=!!b.bumpMap,St=!!b.normalMap,dt=!!b.displacementMap,kt=!!b.emissiveMap,yt=!!b.metalnessMap,C=!!b.roughnessMap,S=b.anisotropy>0,k=b.clearcoat>0,K=b.dispersion>0,it=b.iridescence>0,j=b.sheen>0,Pt=b.transmission>0,mt=S&&!!b.anisotropyMap,wt=k&&!!b.clearcoatMap,$t=k&&!!b.clearcoatNormalMap,lt=k&&!!b.clearcoatRoughnessMap,Tt=it&&!!b.iridescenceMap,Gt=it&&!!b.iridescenceThicknessMap,Ht=j&&!!b.sheenColorMap,bt=j&&!!b.sheenRoughnessMap,jt=!!b.specularMap,Vt=!!b.specularColorMap,ne=!!b.specularIntensityMap,U=Pt&&!!b.transmissionMap,vt=Pt&&!!b.thicknessMap,Y=!!b.gradientMap,et=!!b.alphaMap,_t=b.alphaTest>0,nt=!!b.alphaHash,Ut=!!b.extensions;let oe=ii;b.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(oe=i.toneMapping);const Re={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:pt,fragmentShader:G,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:ht,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:At,batchingColor:At&&z._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&z.instanceColor!==null,instancingMorph:Rt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:As,alphaToCoverage:!!b.alphaToCoverage,map:zt,matcap:tt,envMap:ot,envMapMode:ot&&Q.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:Ct,bumpMap:rt,normalMap:St,displacementMap:d&&dt,emissiveMap:kt,normalMapObjectSpace:St&&b.normalMapType===Nh,normalMapTangentSpace:St&&b.normalMapType===Uh,metalnessMap:yt,roughnessMap:C,anisotropy:S,anisotropyMap:mt,clearcoat:k,clearcoatMap:wt,clearcoatNormalMap:$t,clearcoatRoughnessMap:lt,dispersion:K,iridescence:it,iridescenceMap:Tt,iridescenceThicknessMap:Gt,sheen:j,sheenColorMap:Ht,sheenRoughnessMap:bt,specularMap:jt,specularColorMap:Vt,specularIntensityMap:ne,transmission:Pt,transmissionMap:U,thicknessMap:vt,gradientMap:Y,opaque:b.transparent===!1&&b.blending===ds&&b.alphaToCoverage===!1,alphaMap:et,alphaTest:_t,alphaHash:nt,combine:b.combine,mapUv:zt&&v(b.map.channel),aoMapUv:I&&v(b.aoMap.channel),lightMapUv:Ct&&v(b.lightMap.channel),bumpMapUv:rt&&v(b.bumpMap.channel),normalMapUv:St&&v(b.normalMap.channel),displacementMapUv:dt&&v(b.displacementMap.channel),emissiveMapUv:kt&&v(b.emissiveMap.channel),metalnessMapUv:yt&&v(b.metalnessMap.channel),roughnessMapUv:C&&v(b.roughnessMap.channel),anisotropyMapUv:mt&&v(b.anisotropyMap.channel),clearcoatMapUv:wt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:$t&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(b.sheenRoughnessMap.channel),specularMapUv:jt&&v(b.specularMap.channel),specularColorMapUv:Vt&&v(b.specularColorMap.channel),specularIntensityMapUv:ne&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:vt&&v(b.thicknessMap.channel),alphaMapUv:et&&v(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(St||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(zt||et),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:at,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:B,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:zt&&b.map.isVideoTexture===!0&&te.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:kt&&b.emissiveMap.isVideoTexture===!0&&te.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===De,flipSided:b.side===ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const M=m[b.type];let P;if(M){const O=bn[M];P=ir.clone(O.uniforms)}else P=b.uniforms;return P}function R(b,M){let P;for(let O=0,z=h.length;O<z;O++){const q=h[O];if(q.cacheKey===M){P=q,++P.usedTimes;break}}return P===void 0&&(P=new H0(i,M,b,r),h.push(P)),P}function A(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:L}}function Y0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,u,m,v,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),t++,p}function o(f,d,u,m,v,g){const p=a(f,d,u,m,v,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,m,v,g){const p=a(f,d,u,m,v,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||$0),n.length>1&&n.sort(d||Lc),s.length>1&&s.sort(d||Lc)}function h(){for(let f=t,d=i.length;f<d;f++){const u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Z0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Dc,i.set(n,[a])):s>=r.length?(a=new Dc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function K0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new It};break;case"SpotLight":e={position:new D,direction:new D,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function j0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let J0=0;function Q0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tg(i){const t=new K0,e=j0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new Jt,a=new Jt;function o(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,m=0,v=0,g=0,p=0,y=0,x=0,_=0,R=0,A=0,T=0;c.sort(Q0);for(let b=0,M=c.length;b<M;b++){const P=c[b],O=P.color,z=P.intensity,q=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*z,f+=O.g*z,d+=O.b*z;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],z);T++}else if(P.isDirectionalLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,V=e.get(P);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=Z,n.directionalShadowMatrix[u]=P.shadow.matrix,y++}n.directional[u]=H,u++}else if(P.isSpotLight){const H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(O).multiplyScalar(z),H.distance=q,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[v]=H;const Q=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,Q.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=Q.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=Z,_++}v++}else if(P.isRectAreaLight){const H=t.get(P);H.color.copy(O).multiplyScalar(z),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=H,g++}else if(P.isPointLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const Q=P.shadow,V=e.get(P);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=P.shadow.matrix,x++}n.point[m]=H,m++}else if(P.isHemisphereLight){const H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(z),H.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=H,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==u||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==x||L.numSpotShadows!==_||L.numSpotMaps!==R||L.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,L.directionalLength=u,L.pointLength=m,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=x,L.numSpotShadows=_,L.numSpotMaps=R,L.numLightProbes=T,n.version=J0++)}function l(c,h){let f=0,d=0,u=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(x.isSpotLight){const _=n.spot[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(x.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Ic(i){const t=new tg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function eg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ic(i),t.set(s,[o])):r>=a.length?(o=new Ic(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class ng extends ri{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ig extends ri{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rg=`uniform sampler2D shadow_pass;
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
}`;function ag(i,t,e){let n=new gl;const s=new st,r=new st,a=new Se,o=new ng({depthPacking:nd}),l=new ig,c={},h=e.maxTextureSize,f={[si]:ke,[ke]:si,[De]:De},d=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:sg,fragmentShader:rg}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const m=new pe;m.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ae(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=al;let p=this.type;this.render=function(A,T,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(kn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const z=p!==On&&this.type===On,q=p===On&&this.type!==On;for(let Z=0,H=A.length;Z<H;Z++){const Q=A[Z],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ct=V.getFrameExtents();if(s.multiply(ct),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,V.mapSize.y=r.y)),V.map===null||z===!0||q===!0){const Et=this.type!==On?{minFilter:sn,magFilter:sn}:{};V.map!==null&&V.map.dispose(),V.map=new hn(s.x,s.y,Et),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ft=V.getViewportCount();for(let Et=0;Et<ft;Et++){const B=V.getViewport(Et);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),O.viewport(a),V.updateMatrices(Q,Et),n=V.getFrustum(),_(T,L,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===On&&y(V,L),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,P)};function y(A,T){const L=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new hn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,L,d,v,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,L,u,v,null)}function x(A,T,L,b){let M=null;const P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=M.uuid,z=T.uuid;let q=c[O];q===void 0&&(q={},c[O]=q);let Z=q[z];Z===void 0&&(Z=M.clone(),q[z]=Z,T.addEventListener("dispose",R)),M=Z}if(M.visible=T.visible,M.wireframe=T.wireframe,b===On?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=i.properties.get(M);O.light=L}return M}function _(A,T,L,b,M){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===On)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const z=t.update(A),q=A.material;if(Array.isArray(q)){const Z=z.groups;for(let H=0,Q=Z.length;H<Q;H++){const V=Z[H],ct=q[V.materialIndex];if(ct&&ct.visible){const ft=x(A,ct,b,M);A.onBeforeShadow(i,A,T,L,z,ft,V),i.renderBufferDirect(L,null,z,ft,A,V),A.onAfterShadow(i,A,T,L,z,ft,V)}}}else if(q.visible){const Z=x(A,q,b,M);A.onBeforeShadow(i,A,T,L,z,Z,null),i.renderBufferDirect(L,null,z,Z,A,null),A.onAfterShadow(i,A,T,L,z,Z,null)}}const O=A.children;for(let z=0,q=O.length;z<q;z++)_(O[z],T,L,b,M)}function R(A){A.target.removeEventListener("dispose",R);for(const L in c){const b=c[L],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const og={[oo]:lo,[co]:fo,[ho]:po,[xs]:uo,[lo]:oo,[fo]:co,[po]:ho,[uo]:xs};function lg(i,t){function e(){let U=!1;const vt=new Se;let Y=null;const et=new Se(0,0,0,0);return{setMask:function(_t){Y!==_t&&!U&&(i.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){U=_t},setClear:function(_t,nt,Ut,oe,Re){Re===!0&&(_t*=oe,nt*=oe,Ut*=oe),vt.set(_t,nt,Ut,oe),et.equals(vt)===!1&&(i.clearColor(_t,nt,Ut,oe),et.copy(vt))},reset:function(){U=!1,Y=null,et.set(-1,0,0,0)}}}function n(){let U=!1,vt=!1,Y=null,et=null,_t=null;return{setReversed:function(nt){if(vt!==nt){const Ut=t.get("EXT_clip_control");vt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const oe=_t;_t=null,this.setClear(oe)}vt=nt},getReversed:function(){return vt},setTest:function(nt){nt?$(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(nt){Y!==nt&&!U&&(i.depthMask(nt),Y=nt)},setFunc:function(nt){if(vt&&(nt=og[nt]),et!==nt){switch(nt){case oo:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case co:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case ho:i.depthFunc(i.EQUAL);break;case uo:i.depthFunc(i.GEQUAL);break;case fo:i.depthFunc(i.GREATER);break;case po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=nt}},setLocked:function(nt){U=nt},setClear:function(nt){_t!==nt&&(vt&&(nt=1-nt),i.clearDepth(nt),_t=nt)},reset:function(){U=!1,Y=null,et=null,_t=null,vt=!1}}}function s(){let U=!1,vt=null,Y=null,et=null,_t=null,nt=null,Ut=null,oe=null,Re=null;return{setTest:function(se){U||(se?$(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(se){vt!==se&&!U&&(i.stencilMask(se),vt=se)},setFunc:function(se,Ze,Ue){(Y!==se||et!==Ze||_t!==Ue)&&(i.stencilFunc(se,Ze,Ue),Y=se,et=Ze,_t=Ue)},setOp:function(se,Ze,Ue){(nt!==se||Ut!==Ze||oe!==Ue)&&(i.stencilOp(se,Ze,Ue),nt=se,Ut=Ze,oe=Ue)},setLocked:function(se){U=se},setClear:function(se){Re!==se&&(i.clearStencil(se),Re=se)},reset:function(){U=!1,vt=null,Y=null,et=null,_t=null,nt=null,Ut=null,oe=null,Re=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,u=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,R=null,A=null,T=new It(0,0,0),L=0,b=!1,M=null,P=null,O=null,z=null,q=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Q=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Q>=2);let ct=null,ft={};const Et=i.getParameter(i.SCISSOR_BOX),B=i.getParameter(i.VIEWPORT),pt=new Se().fromArray(Et),G=new Se().fromArray(B);function J(U,vt,Y,et){const _t=new Uint8Array(4),nt=i.createTexture();i.bindTexture(U,nt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<Y;Ut++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(vt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return nt}const ht={};ht[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(xs),rt(!1),St(kl),$(i.CULL_FACE),I(kn);function $(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function at(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Rt(U,vt){return f[U]!==vt?(i.bindFramebuffer(U,vt),f[U]=vt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=vt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function At(U,vt){let Y=u,et=!1;if(U){Y=d.get(vt),Y===void 0&&(Y=[],d.set(vt,Y));const _t=U.textures;if(Y.length!==_t.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,Ut=_t.length;nt<Ut;nt++)Y[nt]=i.COLOR_ATTACHMENT0+nt;Y.length=_t.length,et=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,et=!0);et&&i.drawBuffers(Y)}function zt(U){return m!==U?(i.useProgram(U),m=U,!0):!1}const tt={[Mi]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Nu]:i.FUNC_REVERSE_SUBTRACT};tt[Fu]=i.MIN,tt[Ou]=i.MAX;const ot={[Bu]:i.ZERO,[zu]:i.ONE,[ku]:i.SRC_COLOR,[ro]:i.SRC_ALPHA,[qu]:i.SRC_ALPHA_SATURATE,[Wu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[ao]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Vu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function I(U,vt,Y,et,_t,nt,Ut,oe,Re,se){if(U===kn){v===!0&&(at(i.BLEND),v=!1);return}if(v===!1&&($(i.BLEND),v=!0),U!==Iu){if(U!==g||se!==b){if((p!==Mi||_!==Mi)&&(i.blendEquation(i.FUNC_ADD),p=Mi,_=Mi),se)switch(U){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,x=null,R=null,A=null,T.set(0,0,0),L=0,g=U,b=se}return}_t=_t||vt,nt=nt||Y,Ut=Ut||et,(vt!==p||_t!==_)&&(i.blendEquationSeparate(tt[vt],tt[_t]),p=vt,_=_t),(Y!==y||et!==x||nt!==R||Ut!==A)&&(i.blendFuncSeparate(ot[Y],ot[et],ot[nt],ot[Ut]),y=Y,x=et,R=nt,A=Ut),(oe.equals(T)===!1||Re!==L)&&(i.blendColor(oe.r,oe.g,oe.b,Re),T.copy(oe),L=Re),g=U,b=!1}function Ct(U,vt){U.side===De?at(i.CULL_FACE):$(i.CULL_FACE);let Y=U.side===ke;vt&&(Y=!Y),rt(Y),U.blending===ds&&U.transparent===!1?I(kn):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const et=U.stencilWrite;o.setTest(et),et&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function St(U){U!==Pu?($(i.CULL_FACE),U!==P&&(U===kl?i.cullFace(i.BACK):U===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),P=U}function dt(U){U!==O&&(H&&i.lineWidth(U),O=U)}function kt(U,vt,Y){U?($(i.POLYGON_OFFSET_FILL),(z!==vt||q!==Y)&&(i.polygonOffset(vt,Y),z=vt,q=Y)):at(i.POLYGON_OFFSET_FILL)}function yt(U){U?$(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function C(U){U===void 0&&(U=i.TEXTURE0+Z-1),ct!==U&&(i.activeTexture(U),ct=U)}function S(U,vt,Y){Y===void 0&&(ct===null?Y=i.TEXTURE0+Z-1:Y=ct);let et=ft[Y];et===void 0&&(et={type:void 0,texture:void 0},ft[Y]=et),(et.type!==U||et.texture!==vt)&&(ct!==Y&&(i.activeTexture(Y),ct=Y),i.bindTexture(U,vt||ht[U]),et.type=U,et.texture=vt)}function k(){const U=ft[ct];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){pt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),pt.copy(U))}function bt(U){G.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),G.copy(U))}function jt(U,vt){let Y=c.get(vt);Y===void 0&&(Y=new WeakMap,c.set(vt,Y));let et=Y.get(U);et===void 0&&(et=i.getUniformBlockIndex(vt,U.name),Y.set(U,et))}function Vt(U,vt){const et=c.get(vt).get(U);l.get(vt)!==et&&(i.uniformBlockBinding(vt,et,U.__bindingPointIndex),l.set(vt,et))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ct=null,ft={},f={},d=new WeakMap,u=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,R=null,A=null,T=new It(0,0,0),L=0,b=!1,M=null,P=null,O=null,z=null,q=null,pt.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:at,bindFramebuffer:Rt,drawBuffers:At,useProgram:zt,setBlending:I,setMaterial:Ct,setFlipSided:rt,setCullFace:St,setLineWidth:dt,setPolygonOffset:kt,setScissorTest:yt,activeTexture:C,bindTexture:S,unbindTexture:k,compressedTexImage2D:K,compressedTexImage3D:it,texImage2D:Tt,texImage3D:Gt,updateUBOMapping:jt,uniformBlockBinding:Vt,texStorage2D:$t,texStorage3D:lt,texSubImage2D:j,texSubImage3D:Pt,compressedTexSubImage2D:mt,compressedTexSubImage3D:wt,scissor:Ht,viewport:bt,reset:ne}}function Uc(i,t,e,n){const s=cg(n);switch(e){case Ch:return i*t;case Ph:return i*t;case Lh:return i*t*2;case ul:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case Dh:return i*t*2/s.components*s.byteLength;case fl:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case Xe:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case jr:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:case Mo:return Math.max(i,16)*Math.max(t,8)/4;case _o:case yo:return Math.max(i,8)*Math.max(t,8)/2;case So:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ea:case zo:case ko:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ih:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ho:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cg(i){switch(i){case Vn:case Eh:return{byteLength:1,components:1};case nr:case Th:case Sn:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case Ai:case ll:case An:return{byteLength:4,components:1};case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function hg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return u?new OffscreenCanvas(C,S):oa("canvas")}function v(C,S,k){let K=1;const it=yt(C);if((it.width>k||it.height>k)&&(K=k/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(K*it.width),Pt=Math.floor(K*it.height);f===void 0&&(f=m(j,Pt));const mt=S?m(j,Pt):f;return mt.width=j,mt.height=Pt,mt.getContext("2d").drawImage(C,0,0,j,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+Pt+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,S,k,K,it=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=S;if(S===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),S===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),S===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),S===i.RGBA){const Pt=it?fa:te.getTransfer(K);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=Pt===he?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(C,S){let k;return C?S===null||S===Ai||S===Ss?k=i.DEPTH24_STENCIL8:S===An?k=i.DEPTH32F_STENCIL8:S===nr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ai||S===Ss?k=i.DEPTH_COMPONENT24:S===An?k=i.DEPTH_COMPONENT32F:S===nr&&(k=i.DEPTH_COMPONENT16),k}function R(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==sn&&C.minFilter!==$e?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function A(C){const S=C.target;S.removeEventListener("dispose",A),L(S),S.isVideoTexture&&h.delete(S)}function T(C){const S=C.target;S.removeEventListener("dispose",T),M(S)}function L(C){const S=n.get(C);if(S.__webglInit===void 0)return;const k=C.source,K=d.get(k);if(K){const it=K[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(C),Object.keys(K).length===0&&d.delete(k)}n.remove(C)}function b(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const k=C.source,K=d.get(k);delete K[S.__cacheKey],a.memory.textures--}function M(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let it=0;it<S.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(S.__webglFramebuffer[K][it]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=C.textures;for(let K=0,it=k.length;K<it;K++){const j=n.get(k[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(k[K])}n.remove(C)}let P=0;function O(){P=0}function z(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function q(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Z(C,S){const k=n.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(k,C,S);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function H(C,S){const k=n.get(C);if(C.version>0&&k.__version!==C.version){G(k,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Q(C,S){const k=n.get(C);if(C.version>0&&k.__version!==C.version){G(k,C,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function V(C,S){const k=n.get(C);if(C.version>0&&k.__version!==C.version){J(k,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}const ct={[er]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},ft={[sn]:i.NEAREST,[td]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},Et={[id]:i.NEVER,[cd]:i.ALWAYS,[sd]:i.LESS,[Fh]:i.LEQUAL,[rd]:i.EQUAL,[ld]:i.GEQUAL,[ad]:i.GREATER,[od]:i.NOTEQUAL};function B(C,S){if(S.type===An&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===$e||S.magFilter===_a||S.magFilter===hr||S.magFilter===Tn||S.minFilter===$e||S.minFilter===_a||S.minFilter===hr||S.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ct[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ct[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ct[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ft[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ft[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==hr&&S.minFilter!==Tn||S.type===An&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function pt(C,S){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",A));const K=S.source;let it=d.get(K);it===void 0&&(it={},d.set(K,it));const j=q(S);if(j!==C.__cacheKey){it[j]===void 0&&(it[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),it[j].usedTimes++;const Pt=it[C.__cacheKey];Pt!==void 0&&(it[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&b(S)),C.__cacheKey=j,C.__webglTexture=it[j].texture}return k}function G(C,S,k){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);const it=pt(C,S),j=S.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+k);const Pt=n.get(j);if(j.version!==Pt.__version||it===!0){e.activeTexture(i.TEXTURE0+k);const mt=te.getPrimaries(te.workingColorSpace),wt=S.colorSpace===ni?null:te.getPrimaries(S.colorSpace),$t=S.colorSpace===ni||mt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let lt=v(S.image,!1,s.maxTextureSize);lt=kt(S,lt);const Tt=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type);let Ht=x(S.internalFormat,Tt,Gt,S.colorSpace,S.isVideoTexture);B(K,S);let bt;const jt=S.mipmaps,Vt=S.isVideoTexture!==!0,ne=Pt.__version===void 0||it===!0,U=j.dataReady,vt=R(S,lt);if(S.isDepthTexture)Ht=_(S.format===ws,S.type),ne&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Ht,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ht,lt.width,lt.height,0,Tt,Gt,null));else if(S.isDataTexture)if(jt.length>0){Vt&&ne&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,jt[0].width,jt[0].height);for(let Y=0,et=jt.length;Y<et;Y++)bt=jt[Y],Vt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,bt.width,bt.height,Tt,Gt,bt.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,bt.width,bt.height,0,Tt,Gt,bt.data);S.generateMipmaps=!1}else Vt?(ne&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,lt.width,lt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Tt,Gt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,lt.width,lt.height,0,Tt,Gt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Vt&&ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ht,jt[0].width,jt[0].height,lt.depth);for(let Y=0,et=jt.length;Y<et;Y++)if(bt=jt[Y],S.format!==Xe)if(Tt!==null)if(Vt){if(U)if(S.layerUpdates.size>0){const _t=Uc(bt.width,bt.height,S.format,S.type);for(const nt of S.layerUpdates){const Ut=bt.data.subarray(nt*_t/bt.data.BYTES_PER_ELEMENT,(nt+1)*_t/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,nt,bt.width,bt.height,1,Tt,Ut)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,bt.width,bt.height,lt.depth,Tt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,bt.width,bt.height,lt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,bt.width,bt.height,lt.depth,Tt,Gt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,bt.width,bt.height,lt.depth,0,Tt,Gt,bt.data)}else{Vt&&ne&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,jt[0].width,jt[0].height);for(let Y=0,et=jt.length;Y<et;Y++)bt=jt[Y],S.format!==Xe?Tt!==null?Vt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,bt.width,bt.height,Tt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ht,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,bt.width,bt.height,Tt,Gt,bt.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,bt.width,bt.height,0,Tt,Gt,bt.data)}else if(S.isDataArrayTexture)if(Vt){if(ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ht,lt.width,lt.height,lt.depth),U)if(S.layerUpdates.size>0){const Y=Uc(lt.width,lt.height,S.format,S.type);for(const et of S.layerUpdates){const _t=lt.data.subarray(et*Y/lt.data.BYTES_PER_ELEMENT,(et+1)*Y/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,lt.width,lt.height,1,Tt,Gt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Gt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,lt.width,lt.height,lt.depth,0,Tt,Gt,lt.data);else if(S.isData3DTexture)Vt?(ne&&e.texStorage3D(i.TEXTURE_3D,vt,Ht,lt.width,lt.height,lt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Gt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,lt.width,lt.height,lt.depth,0,Tt,Gt,lt.data);else if(S.isFramebufferTexture){if(ne)if(Vt)e.texStorage2D(i.TEXTURE_2D,vt,Ht,lt.width,lt.height);else{let Y=lt.width,et=lt.height;for(let _t=0;_t<vt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ht,Y,et,0,Tt,Gt,null),Y>>=1,et>>=1}}else if(jt.length>0){if(Vt&&ne){const Y=yt(jt[0]);e.texStorage2D(i.TEXTURE_2D,vt,Ht,Y.width,Y.height)}for(let Y=0,et=jt.length;Y<et;Y++)bt=jt[Y],Vt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Tt,Gt,bt):e.texImage2D(i.TEXTURE_2D,Y,Ht,Tt,Gt,bt);S.generateMipmaps=!1}else if(Vt){if(ne){const Y=yt(lt);e.texStorage2D(i.TEXTURE_2D,vt,Ht,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Gt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Tt,Gt,lt);g(S)&&p(K),Pt.__version=j.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function J(C,S,k){if(S.image.length!==6)return;const K=pt(C,S),it=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);const j=n.get(it);if(it.version!==j.__version||K===!0){e.activeTexture(i.TEXTURE0+k);const Pt=te.getPrimaries(te.workingColorSpace),mt=S.colorSpace===ni?null:te.getPrimaries(S.colorSpace),wt=S.colorSpace===ni||Pt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const $t=S.isCompressedTexture||S.image[0].isCompressedTexture,lt=S.image[0]&&S.image[0].isDataTexture,Tt=[];for(let et=0;et<6;et++)!$t&&!lt?Tt[et]=v(S.image[et],!0,s.maxCubemapSize):Tt[et]=lt?S.image[et].image:S.image[et],Tt[et]=kt(S,Tt[et]);const Gt=Tt[0],Ht=r.convert(S.format,S.colorSpace),bt=r.convert(S.type),jt=x(S.internalFormat,Ht,bt,S.colorSpace),Vt=S.isVideoTexture!==!0,ne=j.__version===void 0||K===!0,U=it.dataReady;let vt=R(S,Gt);B(i.TEXTURE_CUBE_MAP,S);let Y;if($t){Vt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,jt,Gt.width,Gt.height);for(let et=0;et<6;et++){Y=Tt[et].mipmaps;for(let _t=0;_t<Y.length;_t++){const nt=Y[_t];S.format!==Xe?Ht!==null?Vt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,nt.width,nt.height,Ht,nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,jt,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,nt.width,nt.height,Ht,bt,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,jt,nt.width,nt.height,0,Ht,bt,nt.data)}}}else{if(Y=S.mipmaps,Vt&&ne){Y.length>0&&vt++;const et=yt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,jt,et.width,et.height)}for(let et=0;et<6;et++)if(lt){Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Tt[et].width,Tt[et].height,Ht,bt,Tt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,Tt[et].width,Tt[et].height,0,Ht,bt,Tt[et].data);for(let _t=0;_t<Y.length;_t++){const Ut=Y[_t].image[et].image;Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,Ut.width,Ut.height,Ht,bt,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,jt,Ut.width,Ut.height,0,Ht,bt,Ut.data)}}else{Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ht,bt,Tt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,Ht,bt,Tt[et]);for(let _t=0;_t<Y.length;_t++){const nt=Y[_t];Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,Ht,bt,nt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,jt,Ht,bt,nt.image[et])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),j.__version=it.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ht(C,S,k,K,it,j){const Pt=r.convert(k.format,k.colorSpace),mt=r.convert(k.type),wt=x(k.internalFormat,Pt,mt,k.colorSpace),$t=n.get(S),lt=n.get(k);if(lt.__renderTarget=S,!$t.__hasExternalTextures){const Tt=Math.max(1,S.width>>j),Gt=Math.max(1,S.height>>j);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,j,wt,Tt,Gt,S.depth,0,Pt,mt,null):e.texImage2D(it,j,wt,Tt,Gt,0,Pt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,it,lt.__webglTexture,0,rt(S)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,it,lt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(C,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const K=S.depthTexture,it=K&&K.isDepthTexture?K.type:null,j=_(S.stencilBuffer,it),Pt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=rt(S);St(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,j,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,C)}else{const K=S.textures;for(let it=0;it<K.length;it++){const j=K[it],Pt=r.convert(j.format,j.colorSpace),mt=r.convert(j.type),wt=x(j.internalFormat,Pt,mt,j.colorSpace),$t=rt(S);k&&St(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,wt,S.width,S.height):St(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,wt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,wt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);const it=K.__webglTexture,j=rt(S);if(S.depthTexture.format===fs)St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(S.depthTexture.format===ws)St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Rt(C){const S=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=K}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");at(S.__webglFramebuffer,C)}else if(k){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),$(S.__webglDepthbuffer[K],C,!1);else{const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),$(S.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(C,S,k){const K=n.get(C);S!==void 0&&ht(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Rt(C)}function zt(C){const S=C.texture,k=n.get(C),K=n.get(S);C.addEventListener("dispose",T);const it=C.textures,j=C.isWebGLCubeRenderTarget===!0,Pt=it.length>1;if(Pt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,a.memory.textures++),j){k.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[mt]=[];for(let wt=0;wt<S.mipmaps.length;wt++)k.__webglFramebuffer[mt][wt]=i.createFramebuffer()}else k.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)k.__webglFramebuffer[mt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let mt=0,wt=it.length;mt<wt;mt++){const $t=n.get(it[mt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&St(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const wt=it[mt];k.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[mt]);const $t=r.convert(wt.format,wt.colorSpace),lt=r.convert(wt.type),Tt=x(wt.internalFormat,$t,lt,wt.colorSpace,C.isXRRenderTarget===!0),Gt=rt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,k.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),$(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),B(i.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)ht(k.__webglFramebuffer[mt][wt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,wt);else ht(k.__webglFramebuffer[mt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let mt=0,wt=it.length;mt<wt;mt++){const $t=it[mt],lt=n.get($t);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),B(i.TEXTURE_2D,$t),ht(k.__webglFramebuffer,C,$t,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),g($t)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,K.__webglTexture),B(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)ht(k.__webglFramebuffer[wt],C,S,i.COLOR_ATTACHMENT0,mt,wt);else ht(k.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,mt,0);g(S)&&p(mt),e.unbindTexture()}C.depthBuffer&&Rt(C)}function tt(C){const S=C.textures;for(let k=0,K=S.length;k<K;k++){const it=S[k];if(g(it)){const j=y(C),Pt=n.get(it).__webglTexture;e.bindTexture(j,Pt),p(j),e.unbindTexture()}}}const ot=[],I=[];function Ct(C){if(C.samples>0){if(St(C)===!1){const S=C.textures,k=C.width,K=C.height;let it=i.COLOR_BUFFER_BIT;const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(C),mt=S.length>1;if(mt)for(let wt=0;wt<S.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let wt=0;wt<S.length;wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[wt]);const $t=n.get(S[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,k,K,0,0,k,K,it,i.NEAREST),l===!0&&(ot.length=0,I.length=0,ot.push(i.COLOR_ATTACHMENT0+wt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ot.push(j),I.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let wt=0;wt<S.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[wt]);const $t=n.get(S[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function rt(C){return Math.min(s.maxSamples,C.samples)}function St(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function dt(C){const S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function kt(C,S){const k=C.colorSpace,K=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==As&&k!==ni&&(te.getTransfer(k)===he?(K!==Xe||it!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=At,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=St}function ug(i,t){function e(n,s=ni){let r;const a=te.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.BYTE;if(n===Th)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Rh)return i.RGB;if(n===Xe)return i.RGBA;if(n===Ph)return i.LUMINANCE;if(n===Lh)return i.LUMINANCE_ALPHA;if(n===fs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===Dh)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===jr||n===Jr||n===Qr||n===ta)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===xo||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===wo||n===bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===wo)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Po||n===Lo||n===Do||n===Io||n===Uo||n===No||n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Co)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ro)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ea||n===zo||n===ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ea)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ih||n===Go||n===Ho||n===Vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ea)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class dg extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ee extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fg={type:"move"};class Ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`;class gg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Te({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vg extends Cs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null;const v=new gg,g=e.getContextAttributes();let p=null,y=null;const x=[],_=[],R=new st;let A=null;const T=new We;T.viewport=new Se;const L=new We;L.viewport=new Se;const b=[T,L],M=new dg;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=x[G];return J===void 0&&(J=new Ya,x[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=x[G];return J===void 0&&(J=new Ya,x[G]=J),J.getGripSpace()},this.getHand=function(G){let J=x[G];return J===void 0&&(J=new Ya,x[G]=J),J.getHandSpace()};function z(G){const J=_.indexOf(G.inputSource);if(J===-1)return;const ht=x[J];ht!==void 0&&(ht.update(G.inputSource,G.frame,c||a),ht.dispatchEvent({type:G.type,data:G.inputSource}))}function q(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Z);for(let G=0;G<x.length;G++){const J=_[G];J!==null&&(_[G]=null,x[G].disconnect(J))}P=null,O=null,v.reset(),t.setRenderTarget(p),u=null,d=null,f=null,s=null,y=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new hn(u.framebufferWidth,u.framebufferHeight,{format:Xe,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,ht=null,$=null;g.depth&&($=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=g.stencil?ws:fs,ht=g.stencil?Ss:Ai);const at={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(at),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new hn(d.textureWidth,d.textureHeight,{format:Xe,type:Vn,depthTexture:new Kh(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(G){for(let J=0;J<G.removed.length;J++){const ht=G.removed[J],$=_.indexOf(ht);$>=0&&(_[$]=null,x[$].disconnect(ht))}for(let J=0;J<G.added.length;J++){const ht=G.added[J];let $=_.indexOf(ht);if($===-1){for(let Rt=0;Rt<x.length;Rt++)if(Rt>=_.length){_.push(ht),$=Rt;break}else if(_[Rt]===null){_[Rt]=ht,$=Rt;break}if($===-1)break}const at=x[$];at&&at.connect(ht)}}const H=new D,Q=new D;function V(G,J,ht){H.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(ht.matrixWorld);const $=H.distanceTo(Q),at=J.projectionMatrix.elements,Rt=ht.projectionMatrix.elements,At=at[14]/(at[10]-1),zt=at[14]/(at[10]+1),tt=(at[9]+1)/at[5],ot=(at[9]-1)/at[5],I=(at[8]-1)/at[0],Ct=(Rt[8]+1)/Rt[0],rt=At*I,St=At*Ct,dt=$/(-I+Ct),kt=dt*-I;if(J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(kt),G.translateZ(dt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),at[10]===-1)G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const yt=At+dt,C=zt+dt,S=rt-kt,k=St+($-kt),K=tt*zt/C*yt,it=ot*zt/C*yt;G.projectionMatrix.makePerspective(S,k,K,it,yt,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ct(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let J=G.near,ht=G.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),M.near=L.near=T.near=J,M.far=L.far=T.far=ht,(P!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,O=M.far),T.layers.mask=G.layers.mask|2,L.layers.mask=G.layers.mask|4,M.layers.mask=T.layers.mask|L.layers.mask;const $=G.parent,at=M.cameras;ct(M,$);for(let Rt=0;Rt<at.length;Rt++)ct(at[Rt],$);at.length===2?V(M,T,L):M.projectionMatrix.copy(T.projectionMatrix),ft(G,M,$)};function ft(G,J,ht){ht===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(ht.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=aa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Et=null;function B(G,J){if(h=J.getViewerPose(c||a),m=J,h!==null){const ht=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let $=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,$=!0);for(let Rt=0;Rt<ht.length;Rt++){const At=ht[Rt];let zt=null;if(u!==null)zt=u.getViewport(At);else{const ot=f.getViewSubImage(d,At);zt=ot.viewport,Rt===0&&(t.setRenderTargetTextures(y,ot.colorTexture,d.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(y))}let tt=b[Rt];tt===void 0&&(tt=new We,tt.layers.enable(Rt),tt.viewport=new Se,b[Rt]=tt),tt.matrix.fromArray(At.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(At.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(zt.x,zt.y,zt.width,zt.height),Rt===0&&(M.matrix.copy(tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),$===!0&&M.cameras.push(tt)}const at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){const Rt=f.getDepthInformation(ht[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,s.renderState)}}for(let ht=0;ht<x.length;ht++){const $=_[ht],at=x[ht];$!==null&&at!==void 0&&at.update($,J,c||a)}Et&&Et(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const pt=new Zh;pt.setAnimationLoop(B),this.setAnimationLoop=function(G){Et=G},this.dispose=function(){}}}const fi=new rn,_g=new Jt;function xg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Wh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ke&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ke&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,fi.copy(_),fi.x*=-1,fi.y*=-1,fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),g.envMapRotation.value.setFromMatrix4(_g.makeRotationFromEuler(fi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function c(y,x){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",g));const R=x.program;n.updateUBOMapping(y,R);const A=t.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){const x=f();y.__bindingPointIndex=x;const _=i.createBuffer(),R=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=s[y.id],_=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,T=_.length;A<T;A++){const L=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,M=L.length;b<M;b++){const P=L[b];if(u(P,A,b,R)===!0){const O=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let Z=0;Z<z.length;Z++){const H=z[Z],Q=v(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,O+q,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,q),q+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,x,_,R){const A=y.value,T=x+"_"+_;if(R[T]===void 0)return typeof A=="number"||typeof A=="boolean"?R[T]=A:R[T]=A.clone(),!0;{const L=R[T];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return R[T]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(y){const x=y.uniforms;let _=0;const R=16;for(let T=0,L=x.length;T<L;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,P=b.length;M<P;M++){const O=b[M],z=Array.isArray(O.value)?O.value:[O.value];for(let q=0,Z=z.length;q<Z;q++){const H=z[q],Q=v(H),V=_%R,ct=V%Q.boundary,ft=V+ct;_+=ct,ft!==0&&R-ft<Q.storage&&(_+=R-ft),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=Q.storage}}}const A=_%R;return A>0&&(_+=R-A),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Mg{constructor(t={}){const{canvas:e=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=ii,this.toneMappingExposure=1;const _=this;let R=!1,A=0,T=0,L=null,b=-1,M=null;const P=new Se,O=new Se;let z=null;const q=new It(0);let Z=0,H=e.width,Q=e.height,V=1,ct=null,ft=null;const Et=new Se(0,0,H,Q),B=new Se(0,0,H,Q);let pt=!1;const G=new gl;let J=!1,ht=!1;const $=new Jt,at=new Jt,Rt=new D,At=new Se,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function ot(){return L===null?V:1}let I=n;function Ct(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rl}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",nt,!1),I===null){const N="webgl2";if(I=Ct(N,E),I===null)throw Ct(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let rt,St,dt,kt,yt,C,S,k,K,it,j,Pt,mt,wt,$t,lt,Tt,Gt,Ht,bt,jt,Vt,ne,U;function vt(){rt=new Tm(I),rt.init(),Vt=new ug(I,rt),St=new ym(I,rt,t,Vt),dt=new lg(I,rt),St.reverseDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),kt=new Rm(I),yt=new Y0,C=new hg(I,rt,dt,yt,St,Vt,kt),S=new Sm(_),k=new Em(_),K=new Nd(I),ne=new _m(I,K),it=new Am(I,K,kt,ne),j=new Lm(I,it,K,kt),Ht=new Pm(I,St,C),lt=new Mm(yt),Pt=new q0(_,S,k,rt,St,ne,lt),mt=new xg(_,yt),wt=new Z0,$t=new eg(rt),Gt=new vm(_,S,k,dt,j,u,l),Tt=new ag(_,j,St),U=new yg(I,kt,St,dt),bt=new xm(I,rt,kt),jt=new Cm(I,rt,kt),kt.programs=Pt.programs,_.capabilities=St,_.extensions=rt,_.properties=yt,_.renderLists=wt,_.shadowMap=Tt,_.state=dt,_.info=kt}vt();const Y=new vg(_,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=rt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=rt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(H,Q,!1))},this.getSize=function(E){return E.set(H,Q)},this.setSize=function(E,N,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,Q=N,e.width=Math.floor(E*V),e.height=Math.floor(N*V),W===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(H*V,Q*V).floor()},this.setDrawingBufferSize=function(E,N,W){H=E,Q=N,V=W,e.width=Math.floor(E*W),e.height=Math.floor(N*W),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Et)},this.setViewport=function(E,N,W,X){E.isVector4?Et.set(E.x,E.y,E.z,E.w):Et.set(E,N,W,X),dt.viewport(P.copy(Et).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(B)},this.setScissor=function(E,N,W,X){E.isVector4?B.set(E.x,E.y,E.z,E.w):B.set(E,N,W,X),dt.scissor(O.copy(B).multiplyScalar(V).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(E){dt.setScissorTest(pt=E)},this.setOpaqueSort=function(E){ct=E},this.setTransparentSort=function(E){ft=E},this.getClearColor=function(E){return E.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(E=!0,N=!0,W=!0){let X=0;if(E){let F=!1;if(L!==null){const ut=L.texture.format;F=ut===pl||ut===fl||ut===dl}if(F){const ut=L.texture.type,Mt=ut===Vn||ut===Ai||ut===nr||ut===Ss||ut===cl||ut===hl,Nt=Gt.getClearColor(),Ft=Gt.getClearAlpha(),Xt=Nt.r,qt=Nt.g,Ot=Nt.b;Mt?(m[0]=Xt,m[1]=qt,m[2]=Ot,m[3]=Ft,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=Xt,v[1]=qt,v[2]=Ot,v[3]=Ft,I.clearBufferiv(I.COLOR,0,v))}else X|=I.COLOR_BUFFER_BIT}N&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),wt.dispose(),$t.dispose(),yt.dispose(),S.dispose(),k.dispose(),j.dispose(),ne.dispose(),U.dispose(),Pt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",qn),Y.removeEventListener("sessionend",Ds),Ke.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=kt.autoReset,N=Tt.enabled,W=Tt.autoUpdate,X=Tt.needsUpdate,F=Tt.type;vt(),kt.autoReset=E,Tt.enabled=N,Tt.autoUpdate=W,Tt.needsUpdate=X,Tt.type=F}function nt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ut(E){const N=E.target;N.removeEventListener("dispose",Ut),oe(N)}function oe(E){Re(E),yt.remove(E)}function Re(E){const N=yt.get(E).programs;N!==void 0&&(N.forEach(function(W){Pt.releaseProgram(W)}),E.isShaderMaterial&&Pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,W,X,F,ut){N===null&&(N=zt);const Mt=F.isMesh&&F.matrixWorld.determinant()<0,Nt=Eu(E,N,W,X,F);dt.setMaterial(X,Mt);let Ft=W.index,Xt=1;if(X.wireframe===!0){if(Ft=it.getWireframeAttribute(W),Ft===void 0)return;Xt=2}const qt=W.drawRange,Ot=W.attributes.position;let ie=qt.start*Xt,me=(qt.start+qt.count)*Xt;ut!==null&&(ie=Math.max(ie,ut.start*Xt),me=Math.min(me,(ut.start+ut.count)*Xt)),Ft!==null?(ie=Math.max(ie,0),me=Math.min(me,Ft.count)):Ot!=null&&(ie=Math.max(ie,0),me=Math.min(me,Ot.count));const ge=me-ie;if(ge<0||ge===1/0)return;ne.setup(F,X,Nt,W,Ft);let qe,le=bt;if(Ft!==null&&(qe=K.get(Ft),le=jt,le.setIndex(qe)),F.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*ot()),le.setMode(I.LINES)):le.setMode(I.TRIANGLES);else if(F.isLine){let Bt=X.linewidth;Bt===void 0&&(Bt=1),dt.setLineWidth(Bt*ot()),F.isLineSegments?le.setMode(I.LINES):F.isLineLoop?le.setMode(I.LINE_LOOP):le.setMode(I.LINE_STRIP)}else F.isPoints?le.setMode(I.POINTS):F.isSprite&&le.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)le.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))le.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Bt=F._multiDrawStarts,Ln=F._multiDrawCounts,ce=F._multiDrawCount,fn=Ft?K.get(Ft).bytesPerElement:1,Oi=yt.get(X).currentProgram.getUniforms();for(let je=0;je<ce;je++)Oi.setValue(I,"_gl_DrawID",je),le.render(Bt[je]/fn,Ln[je])}else if(F.isInstancedMesh)le.renderInstances(ie,ge,F.count);else if(W.isInstancedBufferGeometry){const Bt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ln=Math.min(W.instanceCount,Bt);le.renderInstances(ie,ge,Ln)}else le.render(ie,ge)};function se(E,N,W){E.transparent===!0&&E.side===De&&E.forceSinglePass===!1?(E.side=ke,E.needsUpdate=!0,oi(E,N,W),E.side=si,E.needsUpdate=!0,oi(E,N,W),E.side=De):oi(E,N,W)}this.compile=function(E,N,W=null){W===null&&(W=E),p=$t.get(W),p.init(N),x.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==W&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const X=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ut=F.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){const Nt=ut[Mt];se(Nt,W,F),X.add(Nt)}else se(ut,W,F),X.add(ut)}),x.pop(),p=null,X},this.compileAsync=function(E,N,W=null){const X=this.compile(E,N,W);return new Promise(F=>{function ut(){if(X.forEach(function(Mt){yt.get(Mt).currentProgram.isReady()&&X.delete(Mt)}),X.size===0){F(E);return}setTimeout(ut,10)}rt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Ze=null;function Ue(E){Ze&&Ze(E)}function qn(){Ke.stop()}function Ds(){Ke.start()}const Ke=new Zh;Ke.setAnimationLoop(Ue),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(E){Ze=E,Y.setAnimationLoop(E),E===null?Ke.stop():Ke.start()},Y.addEventListener("sessionstart",qn),Y.addEventListener("sessionend",Ds),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,N,L),p=$t.get(E,x.length),p.init(N),x.push(p),at.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G.setFromProjectionMatrix(at),ht=this.localClippingEnabled,J=lt.init(this.clippingPlanes,ht),g=wt.get(E,y.length),g.init(),y.push(g),Y.enabled===!0&&Y.isPresenting===!0){const ut=_.xr.getDepthSensingMesh();ut!==null&&Ui(ut,N,-1/0,_.sortObjects)}Ui(E,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ct,ft),tt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,tt&&Gt.addToRenderList(g,E),this.info.render.frame++,J===!0&&lt.beginShadows();const W=p.state.shadowsArray;Tt.render(W,E,N),J===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,F=g.transmissive;if(p.setupLights(),N.isArrayCamera){const ut=N.cameras;if(F.length>0)for(let Mt=0,Nt=ut.length;Mt<Nt;Mt++){const Ft=ut[Mt];Ni(X,F,E,Ft)}tt&&Gt.render(E);for(let Mt=0,Nt=ut.length;Mt<Nt;Mt++){const Ft=ut[Mt];ai(g,E,Ft,Ft.viewport)}}else F.length>0&&Ni(X,F,E,N),tt&&Gt.render(E),ai(g,E,N);L!==null&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(_,E,N),ne.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],J===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ui(E,N,W,X){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||G.intersectsSprite(E)){X&&At.setFromMatrixPosition(E.matrixWorld).applyMatrix4(at);const Mt=j.update(E),Nt=E.material;Nt.visible&&g.push(E,Mt,Nt,W,At.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||G.intersectsObject(E))){const Mt=j.update(E),Nt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),At.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),At.copy(Mt.boundingSphere.center)),At.applyMatrix4(E.matrixWorld).applyMatrix4(at)),Array.isArray(Nt)){const Ft=Mt.groups;for(let Xt=0,qt=Ft.length;Xt<qt;Xt++){const Ot=Ft[Xt],ie=Nt[Ot.materialIndex];ie&&ie.visible&&g.push(E,Mt,ie,W,At.z,Ot)}}else Nt.visible&&g.push(E,Mt,Nt,W,At.z,null)}}const ut=E.children;for(let Mt=0,Nt=ut.length;Mt<Nt;Mt++)Ui(ut[Mt],N,W,X)}function ai(E,N,W,X){const F=E.opaque,ut=E.transmissive,Mt=E.transparent;p.setupLightsView(W),J===!0&&lt.setGlobalState(_.clippingPlanes,W),X&&dt.viewport(P.copy(X)),F.length>0&&Fi(F,N,W),ut.length>0&&Fi(ut,N,W),Mt.length>0&&Fi(Mt,N,W),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Ni(E,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new hn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Sn:Vn,minFilter:Tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const ut=p.state.transmissionRenderTarget[X.id],Mt=X.viewport||P;ut.setSize(Mt.z,Mt.w);const Nt=_.getRenderTarget();_.setRenderTarget(ut),_.getClearColor(q),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),tt&&Gt.render(W);const Ft=_.toneMapping;_.toneMapping=ii;const Xt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),J===!0&&lt.setGlobalState(_.clippingPlanes,X),Fi(E,W,X),C.updateMultisampleRenderTarget(ut),C.updateRenderTargetMipmap(ut),rt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ot=0,ie=N.length;Ot<ie;Ot++){const me=N[Ot],ge=me.object,qe=me.geometry,le=me.material,Bt=me.group;if(le.side===De&&ge.layers.test(X.layers)){const Ln=le.side;le.side=ke,le.needsUpdate=!0,Is(ge,W,X,qe,le,Bt),le.side=Ln,le.needsUpdate=!0,qt=!0}}qt===!0&&(C.updateMultisampleRenderTarget(ut),C.updateRenderTargetMipmap(ut))}_.setRenderTarget(Nt),_.setClearColor(q,Z),Xt!==void 0&&(X.viewport=Xt),_.toneMapping=Ft}function Fi(E,N,W){const X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ut=E.length;F<ut;F++){const Mt=E[F],Nt=Mt.object,Ft=Mt.geometry,Xt=X===null?Mt.material:X,qt=Mt.group;Nt.layers.test(W.layers)&&Is(Nt,N,W,Ft,Xt,qt)}}function Is(E,N,W,X,F,ut){E.onBeforeRender(_,N,W,X,F,ut),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(_,N,W,X,E,ut),F.transparent===!0&&F.side===De&&F.forceSinglePass===!1?(F.side=ke,F.needsUpdate=!0,_.renderBufferDirect(W,N,X,F,E,ut),F.side=si,F.needsUpdate=!0,_.renderBufferDirect(W,N,X,F,E,ut),F.side=De):_.renderBufferDirect(W,N,X,F,E,ut),E.onAfterRender(_,N,W,X,F,ut)}function oi(E,N,W){N.isScene!==!0&&(N=zt);const X=yt.get(E),F=p.state.lights,ut=p.state.shadowsArray,Mt=F.state.version,Nt=Pt.getParameters(E,F.state,ut,N,W),Ft=Pt.getProgramCacheKey(Nt);let Xt=X.programs;X.environment=E.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(E.isMeshStandardMaterial?k:S).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Xt===void 0&&(E.addEventListener("dispose",Ut),Xt=new Map,X.programs=Xt);let qt=Xt.get(Ft);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===Mt)return Bl(E,Nt),qt}else Nt.uniforms=Pt.getUniforms(E),E.onBeforeCompile(Nt,_),qt=Pt.acquireProgram(Nt,Ft),Xt.set(Ft,qt),X.uniforms=Nt.uniforms;const Ot=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ot.clippingPlanes=lt.uniform),Bl(E,Nt),X.needsLights=Au(E),X.lightsStateVersion=Mt,X.needsLights&&(Ot.ambientLightColor.value=F.state.ambient,Ot.lightProbe.value=F.state.probe,Ot.directionalLights.value=F.state.directional,Ot.directionalLightShadows.value=F.state.directionalShadow,Ot.spotLights.value=F.state.spot,Ot.spotLightShadows.value=F.state.spotShadow,Ot.rectAreaLights.value=F.state.rectArea,Ot.ltc_1.value=F.state.rectAreaLTC1,Ot.ltc_2.value=F.state.rectAreaLTC2,Ot.pointLights.value=F.state.point,Ot.pointLightShadows.value=F.state.pointShadow,Ot.hemisphereLights.value=F.state.hemi,Ot.directionalShadowMap.value=F.state.directionalShadowMap,Ot.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ot.spotShadowMap.value=F.state.spotShadowMap,Ot.spotLightMatrix.value=F.state.spotLightMatrix,Ot.spotLightMap.value=F.state.spotLightMap,Ot.pointShadowMap.value=F.state.pointShadowMap,Ot.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=qt,X.uniformsList=null,qt}function Ol(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=na.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Bl(E,N){const W=yt.get(E);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Eu(E,N,W,X,F){N.isScene!==!0&&(N=zt),C.resetTextureUnits();const ut=N.fog,Mt=X.isMeshStandardMaterial?N.environment:null,Nt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:As,Ft=(X.isMeshStandardMaterial?k:S).get(X.envMap||Mt),Xt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,me=!!W.morphAttributes.color;let ge=ii;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ge=_.toneMapping);const qe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,le=qe!==void 0?qe.length:0,Bt=yt.get(X),Ln=p.state.lights;if(J===!0&&(ht===!0||E!==M)){const an=E===M&&X.id===b;lt.setState(X,E,an)}let ce=!1;X.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Ln.state.version||Bt.outputColorSpace!==Nt||F.isBatchedMesh&&Bt.batching===!1||!F.isBatchedMesh&&Bt.batching===!0||F.isBatchedMesh&&Bt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Bt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Bt.instancing===!1||!F.isInstancedMesh&&Bt.instancing===!0||F.isSkinnedMesh&&Bt.skinning===!1||!F.isSkinnedMesh&&Bt.skinning===!0||F.isInstancedMesh&&Bt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Bt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Bt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Bt.instancingMorph===!1&&F.morphTexture!==null||Bt.envMap!==Ft||X.fog===!0&&Bt.fog!==ut||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==lt.numPlanes||Bt.numIntersection!==lt.numIntersection)||Bt.vertexAlphas!==Xt||Bt.vertexTangents!==qt||Bt.morphTargets!==Ot||Bt.morphNormals!==ie||Bt.morphColors!==me||Bt.toneMapping!==ge||Bt.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Bt.__version=X.version);let fn=Bt.currentProgram;ce===!0&&(fn=oi(X,N,F));let Oi=!1,je=!1,Us=!1;const ve=fn.getUniforms(),wn=Bt.uniforms;if(dt.useProgram(fn.program)&&(Oi=!0,je=!0,Us=!0),X.id!==b&&(b=X.id,je=!0),Oi||M!==E){dt.buffers.depth.getReversed()?($.copy(E.projectionMatrix),fd($),pd($),ve.setValue(I,"projectionMatrix",$)):ve.setValue(I,"projectionMatrix",E.projectionMatrix),ve.setValue(I,"viewMatrix",E.matrixWorldInverse);const Yn=ve.map.cameraPosition;Yn!==void 0&&Yn.setValue(I,Rt.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&ve.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,je=!0,Us=!0)}if(F.isSkinnedMesh){ve.setOptional(I,F,"bindMatrix"),ve.setOptional(I,F,"bindMatrixInverse");const an=F.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ve.setValue(I,"boneTexture",an.boneTexture,C))}F.isBatchedMesh&&(ve.setOptional(I,F,"batchingTexture"),ve.setValue(I,"batchingTexture",F._matricesTexture,C),ve.setOptional(I,F,"batchingIdTexture"),ve.setValue(I,"batchingIdTexture",F._indirectTexture,C),ve.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&ve.setValue(I,"batchingColorTexture",F._colorsTexture,C));const Ns=W.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0)&&Ht.update(F,W,fn),(je||Bt.receiveShadow!==F.receiveShadow)&&(Bt.receiveShadow=F.receiveShadow,ve.setValue(I,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(wn.envMap.value=Ft,wn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(wn.envMapIntensity.value=N.environmentIntensity),je&&(ve.setValue(I,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&Tu(wn,Us),ut&&X.fog===!0&&mt.refreshFogUniforms(wn,ut),mt.refreshMaterialUniforms(wn,X,V,Q,p.state.transmissionRenderTarget[E.id]),na.upload(I,Ol(Bt),wn,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(na.upload(I,Ol(Bt),wn,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(I,"center",F.center),ve.setValue(I,"modelViewMatrix",F.modelViewMatrix),ve.setValue(I,"normalMatrix",F.normalMatrix),ve.setValue(I,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const an=X.uniformsGroups;for(let Yn=0,$n=an.length;Yn<$n;Yn++){const zl=an[Yn];U.update(zl,fn),U.bind(zl,fn)}}return fn}function Tu(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Au(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,N,W){yt.get(E.texture).__webglTexture=N,yt.get(E.depthTexture).__webglTexture=W;const X=yt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){const W=yt.get(E);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,W=0){L=E,A=N,T=W;let X=!0,F=null,ut=!1,Mt=!1;if(E){const Ft=yt.get(E);if(Ft.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Ft.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Ft.__hasExternalTextures)C.rebindTextures(E,yt.get(E.texture).__webglTexture,yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ot=E.depthTexture;if(Ft.__boundDepthTexture!==Ot){if(Ot!==null&&yt.has(Ot)&&(E.width!==Ot.image.width||E.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Xt=E.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Mt=!0);const qt=yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[N])?F=qt[N][W]:F=qt[N],ut=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?F=yt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?F=qt[W]:F=qt,P.copy(E.viewport),O.copy(E.scissor),z=E.scissorTest}else P.copy(Et).multiplyScalar(V).floor(),O.copy(B).multiplyScalar(V).floor(),z=pt;if(dt.bindFramebuffer(I.FRAMEBUFFER,F)&&X&&dt.drawBuffers(E,F),dt.viewport(P),dt.scissor(O),dt.setScissorTest(z),ut){const Ft=yt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ft.__webglTexture,W)}else if(Mt){const Ft=yt.get(E.texture),Xt=N||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.__webglTexture,W||0,Xt)}b=-1},this.readRenderTargetPixels=function(E,N,W,X,F,ut,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Nt=Nt[Mt]),Nt){dt.bindFramebuffer(I.FRAMEBUFFER,Nt);try{const Ft=E.texture,Xt=Ft.format,qt=Ft.type;if(!St.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-X&&W>=0&&W<=E.height-F&&I.readPixels(N,W,X,F,Vt.convert(Xt),Vt.convert(qt),ut)}finally{const Ft=L!==null?yt.get(L).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,N,W,X,F,ut,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Nt=Nt[Mt]),Nt){const Ft=E.texture,Xt=Ft.format,qt=Ft.type;if(!St.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-X&&W>=0&&W<=E.height-F){dt.bindFramebuffer(I.FRAMEBUFFER,Nt);const Ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.bufferData(I.PIXEL_PACK_BUFFER,ut.byteLength,I.STREAM_READ),I.readPixels(N,W,X,F,Vt.convert(Xt),Vt.convert(qt),0);const ie=L!==null?yt.get(L).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,ie);const me=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await dd(I,me,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ut),I.deleteBuffer(Ot),I.deleteSync(me),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,W=0){E.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),F=Math.floor(E.image.width*X),ut=Math.floor(E.image.height*X),Mt=N!==null?N.x:0,Nt=N!==null?N.y:0;C.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Mt,Nt,F,ut),dt.unbindTexture()},this.copyTextureToTexture=function(E,N,W=null,X=null,F=0){E.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],N=arguments[2],F=arguments[3]||0,W=null);let ut,Mt,Nt,Ft,Xt,qt,Ot,ie,me;const ge=E.isCompressedTexture?E.mipmaps[F]:E.image;W!==null?(ut=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Nt=W.isBox3?W.max.z-W.min.z:1,Ft=W.min.x,Xt=W.min.y,qt=W.isBox3?W.min.z:0):(ut=ge.width,Mt=ge.height,Nt=ge.depth||1,Ft=0,Xt=0,qt=0),X!==null?(Ot=X.x,ie=X.y,me=X.z):(Ot=0,ie=0,me=0);const qe=Vt.convert(N.format),le=Vt.convert(N.type);let Bt;N.isData3DTexture?(C.setTexture3D(N,0),Bt=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),Bt=I.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),Bt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const Ln=I.getParameter(I.UNPACK_ROW_LENGTH),ce=I.getParameter(I.UNPACK_IMAGE_HEIGHT),fn=I.getParameter(I.UNPACK_SKIP_PIXELS),Oi=I.getParameter(I.UNPACK_SKIP_ROWS),je=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ge.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ge.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ft),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qt);const Us=E.isDataArrayTexture||E.isData3DTexture,ve=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const wn=yt.get(E),Ns=yt.get(N),an=yt.get(wn.__renderTarget),Yn=yt.get(Ns.__renderTarget);dt.bindFramebuffer(I.READ_FRAMEBUFFER,an.__webglFramebuffer),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let $n=0;$n<Nt;$n++)Us&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(E).__webglTexture,F,qt+$n),E.isDepthTexture?(ve&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(N).__webglTexture,F,me+$n),I.blitFramebuffer(Ft,Xt,ut,Mt,Ot,ie,ut,Mt,I.DEPTH_BUFFER_BIT,I.NEAREST)):ve?I.copyTexSubImage3D(Bt,F,Ot,ie,me+$n,Ft,Xt,ut,Mt):I.copyTexSubImage2D(Bt,F,Ot,ie,me+$n,Ft,Xt,ut,Mt);dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ve?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Bt,F,Ot,ie,me,ut,Mt,Nt,qe,le,ge.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Bt,F,Ot,ie,me,ut,Mt,Nt,qe,ge.data):I.texSubImage3D(Bt,F,Ot,ie,me,ut,Mt,Nt,qe,le,ge):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,F,Ot,ie,ut,Mt,qe,le,ge.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,F,Ot,ie,ge.width,ge.height,qe,ge.data):I.texSubImage2D(I.TEXTURE_2D,F,Ot,ie,ut,Mt,qe,le,ge);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ln),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ce),I.pixelStorei(I.UNPACK_SKIP_PIXELS,fn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,je),F===0&&N.generateMipmaps&&I.generateMipmap(Bt),dt.unbindTexture()},this.copyTextureToTexture3D=function(E,N,W=null,X=null,F=0){return E.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],N=arguments[3],F=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,W,X,F)},this.initRenderTarget=function(E){yt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){A=0,T=0,L=null,dt.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class xl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new xl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Sg extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wo,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new D;class la{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=En(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=En(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=En(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=En(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new la(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yl extends ri{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ji;const ks=new D,Qi=new D,ts=new D,es=new st,Gs=new st,eu=new Jt,Lr=new D,Hs=new D,Dr=new D,Nc=new st,$a=new st,Fc=new st;class nu extends we{constructor(t=new yl){if(super(),this.isSprite=!0,this.type="Sprite",Ji===void 0){Ji=new pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wg(e,5);Ji.setIndex([0,1,2,0,2,3]),Ji.setAttribute("position",new la(n,3,0,!1)),Ji.setAttribute("uv",new la(n,2,3,!1))}this.geometry=Ji,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),eu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-ts.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ir(Lr.set(-.5,-.5,0),ts,a,Qi,s,r),Ir(Hs.set(.5,-.5,0),ts,a,Qi,s,r),Ir(Dr.set(.5,.5,0),ts,a,Qi,s,r),Nc.set(0,0),$a.set(1,0),Fc.set(1,1);let o=t.ray.intersectTriangle(Lr,Hs,Dr,!1,ks);if(o===null&&(Ir(Hs.set(-.5,.5,0),ts,a,Qi,s,r),$a.set(0,1),o=t.ray.intersectTriangle(Lr,Dr,Hs,!1,ks),o===null))return;const l=t.ray.origin.distanceTo(ks);l<t.near||l>t.far||e.push({distance:l,point:ks.clone(),uv:cn.getInterpolation(ks,Lr,Hs,Dr,Nc,$a,Fc,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ir(i,t,e,n,s,r){es.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Gs.x=r*es.x-s*es.y,Gs.y=s*es.x+r*es.y):Gs.copy(es),i.copy(t),i.x+=Gs.x,i.y+=Gs.y,i.applyMatrix4(eu)}class or extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,l,c=sn,h=sn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yo extends de{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ns=new Jt,Oc=new Jt,Ur=[],Bc=new Di,bg=new Jt,Vs=new ae,Ws=new Ii;class ms extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Bc.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(Bc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Ws.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),t.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),Oc.multiplyMatrices(n,ns),Vs.matrixWorld=Oc,Vs.raycast(t,Ur);for(let a=0,o=Ur.length;a<o;a++){const l=Ur[a];l.instanceId=r,l.object=this,e.push(l)}Ur.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(s*this.count),s,this.count,ul,An));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class iu extends ri{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ca=new D,ha=new D,zc=new Jt,Xs=new ml,Nr=new Ii,Za=new D,kc=new D;class Eg extends we{constructor(t=new pe,e=new iu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ca.fromBufferAttribute(e,s-1),ha.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ca.distanceTo(ha);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(s),Nr.radius+=r,t.ray.intersectsSphere(Nr)===!1)return;zc.copy(s).invert(),Xs.copy(t.ray).applyMatrix4(zc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=u,g=m-1;v<g;v+=c){const p=h.getX(v),y=h.getX(v+1),x=Fr(this,t,Xs,l,p,y);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(u),p=Fr(this,t,Xs,l,v,g);p&&e.push(p)}}else{const u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=u,g=m-1;v<g;v+=c){const p=Fr(this,t,Xs,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Fr(this,t,Xs,l,m-1,u);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Fr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(ca.fromBufferAttribute(a,s),ha.fromBufferAttribute(a,r),e.distanceSqToSegment(ca,ha,Za,kc)>n)return;Za.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Za);if(!(l<t.near||l>t.far))return{distance:l,point:kc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Gc=new D,Hc=new D;class Tg extends Eg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Gc.fromBufferAttribute(e,s),Hc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gc.distanceTo(Hc);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class su extends ri{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vc=new Jt,$o=new ml,Or=new Ii,Br=new D;class Ml extends we{constructor(t=new pe,e=new su){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,t.ray.intersectsSphere(Or)===!1)return;Vc.copy(s).invert(),$o.copy(t.ray).applyMatrix4(Vc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=d,v=u;m<v;m++){const g=c.getX(m);Br.fromBufferAttribute(f,g),Wc(Br,g,l,s,t,e,this)}}else{const d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=d,v=u;m<v;m++)Br.fromBufferAttribute(f,m),Wc(Br,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wc(i,t,e,n,s,r,a){const o=$o.distanceSqToPoint(i);if(o<e){const l=new D;$o.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ag extends Ge{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],a=[],o=new D,l=new Jt;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ie(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ie(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sl extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Cg extends Sl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function wl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const zr=new D,Ka=new wl,ja=new wl,Ja=new wl;class Rg extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zr.subVectors(s[0],s[1]).add(s[0]),c=zr);const f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Ka.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,v,g),ja.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,v,g),Ja.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),ja.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Ja.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Ka.calc(l),ja.calc(l),Ja.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Pg(i,t){const e=1-i;return e*e*t}function Lg(i,t){return 2*(1-i)*i*t}function Dg(i,t){return i*i*t}function Zs(i,t,e,n){return Pg(i,t)+Lg(i,e)+Dg(i,n)}function Ig(i,t){const e=1-i;return e*e*e*t}function Ug(i,t){const e=1-i;return 3*e*e*i*t}function Ng(i,t){return 3*(1-i)*i*i*t}function Fg(i,t){return i*i*i*t}function Ks(i,t,e,n,s){return Ig(i,t)+Ug(i,e)+Ng(i,n)+Fg(i,s)}class ru extends Pn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(t,s.x,r.x,a.x,o.x),Ks(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Og extends Pn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(t,s.x,r.x,a.x,o.x),Ks(t,s.y,r.y,a.y,o.y),Ks(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class au extends Pn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bg extends Pn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ou extends Pn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zs(t,s.x,r.x,a.x),Zs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zg extends Pn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zs(t,s.x,r.x,a.x),Zs(t,s.y,r.y,a.y),Zs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lu extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Xc(o,l.x,c.x,h.x,f.x),Xc(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new st().fromArray(s))}return this}}var Zo=Object.freeze({__proto__:null,ArcCurve:Cg,CatmullRomCurve3:Rg,CubicBezierCurve:ru,CubicBezierCurve3:Og,EllipseCurve:Sl,LineCurve:au,LineCurve3:Bg,QuadraticBezierCurve:ou,QuadraticBezierCurve3:zg,SplineCurve:lu});class kg extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Zo[s.type]().fromJSON(s))}return this}}class qc extends kg{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new au(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ou(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new ru(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new lu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Sl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ma extends pe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,f=new D,d=new st,u=new D,m=new D,v=new D;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-g,u.z=p*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(m)}for(let y=0;y<=e;y++){const x=n+y*h*s,_=Math.sin(x),R=Math.cos(x);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*_,f.y=t[A].y,f.z=t[A].x*R,a.push(f.x,f.y,f.z),d.x=y/e,d.y=A/(t.length-1),o.push(d.x,d.y);const T=l[3*A+0]*_,L=l[3*A+1],b=l[3*A+0]*R;c.push(T,L,b)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const _=x+y*t.length,R=_,A=_+t.length,T=_+t.length+1,L=_+1;r.push(R,A,L),r.push(T,L,A)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.points,t.segments,t.phiStart,t.phiLength)}}class Ri extends pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let m=0;const v=[],g=n/2;let p=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function y(){const _=new D,R=new D;let A=0;const T=(e-t)/n;for(let L=0;L<=r;L++){const b=[],M=L/r,P=M*(e-t)+t;for(let O=0;O<=s;O++){const z=O/s,q=z*l+o,Z=Math.sin(q),H=Math.cos(q);R.x=P*Z,R.y=-M*n+g,R.z=P*H,f.push(R.x,R.y,R.z),_.set(Z,T,H).normalize(),d.push(_.x,_.y,_.z),u.push(z,1-M),b.push(m++)}v.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){const M=v[b][L],P=v[b+1][L],O=v[b+1][L+1],z=v[b][L+1];(t>0||b!==0)&&(h.push(M,P,z),A+=3),(e>0||b!==r-1)&&(h.push(P,O,z),A+=3)}c.addGroup(p,A,0),p+=A}function x(_){const R=m,A=new st,T=new D;let L=0;const b=_===!0?t:e,M=_===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),m++;const P=m;for(let O=0;O<=s;O++){const q=O/s*l+o,Z=Math.cos(q),H=Math.sin(q);T.x=b*H,T.y=g*M,T.z=b*Z,f.push(T.x,T.y,T.z),d.push(0,M,0),A.x=Z*.5+.5,A.y=H*.5*M+.5,u.push(A.x,A.y),m++}for(let O=0;O<s;O++){const z=R+O,q=P+O;_===!0?h.push(q,q+1,z):h.push(q+1,q,z),L+=3}c.addGroup(p,L,_===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lr extends Ri{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new lr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bl extends pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new D,_=new D,R=new D;for(let A=0;A<e.length;A+=3)u(e[A+0],x),u(e[A+1],_),u(e[A+2],R),l(x,_,R,y)}function l(y,x,_,R){const A=R+1,T=[];for(let L=0;L<=A;L++){T[L]=[];const b=y.clone().lerp(_,L/A),M=x.clone().lerp(_,L/A),P=A-L;for(let O=0;O<=P;O++)O===0&&L===A?T[L][O]=b:T[L][O]=b.clone().lerp(M,O/P)}for(let L=0;L<A;L++)for(let b=0;b<2*(A-L)-1;b++){const M=Math.floor(b/2);b%2===0?(d(T[L][M+1]),d(T[L+1][M]),d(T[L][M])):(d(T[L][M+1]),d(T[L+1][M+1]),d(T[L+1][M]))}}function c(y){const x=new D;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const y=new D;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const _=g(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;a.push(_,1-R)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){const x=a[y+0],_=a[y+2],R=a[y+4],A=Math.max(x,_,R),T=Math.min(x,_,R);A>.9&&T<.1&&(x<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function m(){const y=new D,x=new D,_=new D,R=new D,A=new st,T=new st,L=new st;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),A.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),L.set(a[M+4],a[M+5]),R.copy(y).add(x).add(_).divideScalar(3);const P=g(R);v(A,M+0,y,P),v(T,M+2,x,P),v(L,M+4,_,P)}}function v(y,x,_,R){R<0&&y.x===1&&(a[x]=y.x-1),_.x===0&&_.z===0&&(a[x]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bl(t.vertices,t.indices,t.radius,t.details)}}class cu extends qc{constructor(t){super(t),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new qc().fromJSON(s))}return this}}const Gg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=hu(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,d,u;if(n&&(r=qg(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)f=i[m],d=i[m+1],f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);u=Math.max(c-o,h-l),u=u!==0?32767/u:0}return sr(r,a,e,o,l,u,0),a}};function hu(i,t,e,n,s){let r,a;if(s===iv(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Yc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Yc(r,i[r],i[r+1],a);return a&&ga(a,a.next)&&(ar(a),a=a.next),a}function Pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ga(e,e.next)||Me(e.prev,e,e.next)===0)){if(ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&jg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Vg(i,n,s,r):Hg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ar(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Wg(Pi(i),t,e),sr(i,t,e,n,s,r,2)):a===2&&Xg(i,t,e,n,s,r):sr(Pi(i),t,e,n,s,r,1);break}}}function Hg(i){const t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,u=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&cs(s,o,r,l,a,c,m.x,m.y)&&Me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vg(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Me(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=o<l?o<c?o:c:l<c?l:c,m=h<f?h<d?h:d:f<d?f:d,v=o>l?o>c?o:c:l>c?l:c,g=h>f?h>d?h:d:f>d?f:d,p=Ko(u,m,t,e,n),y=Ko(v,g,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&cs(o,h,l,f,c,d,x.x,x.y)&&Me(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=u&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&cs(o,h,l,f,c,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&cs(o,h,l,f,c,d,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=u&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&cs(o,h,l,f,c,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Wg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!ga(s,r)&&uu(s,n,n.next,r)&&rr(s,r)&&rr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ar(n),ar(n.next),n=i=r),n=n.next}while(n!==i);return Pi(n)}function Xg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tv(a,o)){let l=du(a,o);a=Pi(a,a.next),l=Pi(l,l.next),sr(a,t,e,n,s,r,0),sr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function qg(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=hu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Qg(c));for(s.sort(Yg),r=0;r<s.length;r++)e=$g(s[r],e);return e}function Yg(i,t){return i.x-t.x}function $g(i,t){const e=Zg(i,t);if(!e)return t;const n=du(e,i);return Pi(n,n.next),Pi(e,e.next)}function Zg(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&cs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),rr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Kg(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function Kg(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function jg(i,t,e,n){let s=i;do s.z===0&&(s.z=Ko(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jg(s)}function Jg(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Ko(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function tv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ev(i,t)&&(rr(i,t)&&rr(t,i)&&nv(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||ga(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ga(i,t){return i.x===t.x&&i.y===t.y}function uu(i,t,e,n){const s=Gr(Me(i,t,e)),r=Gr(Me(i,t,n)),a=Gr(Me(e,n,i)),o=Gr(Me(e,n,t));return!!(s!==r&&a!==o||s===0&&kr(i,e,t)||r===0&&kr(i,n,t)||a===0&&kr(e,i,n)||o===0&&kr(e,t,n))}function kr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Gr(i){return i>0?1:i<0?-1:0}function ev(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function rr(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function nv(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function du(i,t){const e=new jo(i.i,i.x,i.y),n=new jo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yc(i,t,e,n){const s=new jo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class js{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return js.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];$c(t),Zc(n,t);let a=t.length;e.forEach($c);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Zc(n,e[l]);const o=Gg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function $c(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class El extends pe{constructor(t=new cu([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:sv;let x,_=!1,R,A,T,L;p&&(x=p.getSpacedPoints(h),_=!0,d=!1,R=p.computeFrenetFrames(h,!1),A=new D,T=new D,L=new D),d||(g=0,u=0,m=0,v=0);const b=o.extractPoints(c);let M=b.shape;const P=b.holes;if(!js.isClockWise(M)){M=M.reverse();for(let tt=0,ot=P.length;tt<ot;tt++){const I=P[tt];js.isClockWise(I)&&(P[tt]=I.reverse())}}const z=js.triangulateShape(M,P),q=M;for(let tt=0,ot=P.length;tt<ot;tt++){const I=P[tt];M=M.concat(I)}function Z(tt,ot,I){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ot,I)}const H=M.length,Q=z.length;function V(tt,ot,I){let Ct,rt,St;const dt=tt.x-ot.x,kt=tt.y-ot.y,yt=I.x-tt.x,C=I.y-tt.y,S=dt*dt+kt*kt,k=dt*C-kt*yt;if(Math.abs(k)>Number.EPSILON){const K=Math.sqrt(S),it=Math.sqrt(yt*yt+C*C),j=ot.x-kt/K,Pt=ot.y+dt/K,mt=I.x-C/it,wt=I.y+yt/it,$t=((mt-j)*C-(wt-Pt)*yt)/(dt*C-kt*yt);Ct=j+dt*$t-tt.x,rt=Pt+kt*$t-tt.y;const lt=Ct*Ct+rt*rt;if(lt<=2)return new st(Ct,rt);St=Math.sqrt(lt/2)}else{let K=!1;dt>Number.EPSILON?yt>Number.EPSILON&&(K=!0):dt<-Number.EPSILON?yt<-Number.EPSILON&&(K=!0):Math.sign(kt)===Math.sign(C)&&(K=!0),K?(Ct=-kt,rt=dt,St=Math.sqrt(S)):(Ct=dt,rt=kt,St=Math.sqrt(S/2))}return new st(Ct/St,rt/St)}const ct=[];for(let tt=0,ot=q.length,I=ot-1,Ct=tt+1;tt<ot;tt++,I++,Ct++)I===ot&&(I=0),Ct===ot&&(Ct=0),ct[tt]=V(q[tt],q[I],q[Ct]);const ft=[];let Et,B=ct.concat();for(let tt=0,ot=P.length;tt<ot;tt++){const I=P[tt];Et=[];for(let Ct=0,rt=I.length,St=rt-1,dt=Ct+1;Ct<rt;Ct++,St++,dt++)St===rt&&(St=0),dt===rt&&(dt=0),Et[Ct]=V(I[Ct],I[St],I[dt]);ft.push(Et),B=B.concat(Et)}for(let tt=0;tt<g;tt++){const ot=tt/g,I=u*Math.cos(ot*Math.PI/2),Ct=m*Math.sin(ot*Math.PI/2)+v;for(let rt=0,St=q.length;rt<St;rt++){const dt=Z(q[rt],ct[rt],Ct);$(dt.x,dt.y,-I)}for(let rt=0,St=P.length;rt<St;rt++){const dt=P[rt];Et=ft[rt];for(let kt=0,yt=dt.length;kt<yt;kt++){const C=Z(dt[kt],Et[kt],Ct);$(C.x,C.y,-I)}}}const pt=m+v;for(let tt=0;tt<H;tt++){const ot=d?Z(M[tt],B[tt],pt):M[tt];_?(T.copy(R.normals[0]).multiplyScalar(ot.x),A.copy(R.binormals[0]).multiplyScalar(ot.y),L.copy(x[0]).add(T).add(A),$(L.x,L.y,L.z)):$(ot.x,ot.y,0)}for(let tt=1;tt<=h;tt++)for(let ot=0;ot<H;ot++){const I=d?Z(M[ot],B[ot],pt):M[ot];_?(T.copy(R.normals[tt]).multiplyScalar(I.x),A.copy(R.binormals[tt]).multiplyScalar(I.y),L.copy(x[tt]).add(T).add(A),$(L.x,L.y,L.z)):$(I.x,I.y,f/h*tt)}for(let tt=g-1;tt>=0;tt--){const ot=tt/g,I=u*Math.cos(ot*Math.PI/2),Ct=m*Math.sin(ot*Math.PI/2)+v;for(let rt=0,St=q.length;rt<St;rt++){const dt=Z(q[rt],ct[rt],Ct);$(dt.x,dt.y,f+I)}for(let rt=0,St=P.length;rt<St;rt++){const dt=P[rt];Et=ft[rt];for(let kt=0,yt=dt.length;kt<yt;kt++){const C=Z(dt[kt],Et[kt],Ct);_?$(C.x,C.y+x[h-1].y,x[h-1].x+I):$(C.x,C.y,f+I)}}}G(),J();function G(){const tt=s.length/3;if(d){let ot=0,I=H*ot;for(let Ct=0;Ct<Q;Ct++){const rt=z[Ct];at(rt[2]+I,rt[1]+I,rt[0]+I)}ot=h+g*2,I=H*ot;for(let Ct=0;Ct<Q;Ct++){const rt=z[Ct];at(rt[0]+I,rt[1]+I,rt[2]+I)}}else{for(let ot=0;ot<Q;ot++){const I=z[ot];at(I[2],I[1],I[0])}for(let ot=0;ot<Q;ot++){const I=z[ot];at(I[0]+H*h,I[1]+H*h,I[2]+H*h)}}n.addGroup(tt,s.length/3-tt,0)}function J(){const tt=s.length/3;let ot=0;ht(q,ot),ot+=q.length;for(let I=0,Ct=P.length;I<Ct;I++){const rt=P[I];ht(rt,ot),ot+=rt.length}n.addGroup(tt,s.length/3-tt,1)}function ht(tt,ot){let I=tt.length;for(;--I>=0;){const Ct=I;let rt=I-1;rt<0&&(rt=tt.length-1);for(let St=0,dt=h+g*2;St<dt;St++){const kt=H*St,yt=H*(St+1),C=ot+Ct+kt,S=ot+rt+kt,k=ot+rt+yt,K=ot+Ct+yt;Rt(C,S,k,K)}}}function $(tt,ot,I){l.push(tt),l.push(ot),l.push(I)}function at(tt,ot,I){At(tt),At(ot),At(I);const Ct=s.length/3,rt=y.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);zt(rt[0]),zt(rt[1]),zt(rt[2])}function Rt(tt,ot,I,Ct){At(tt),At(ot),At(Ct),At(ot),At(I),At(Ct);const rt=s.length/3,St=y.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);zt(St[0]),zt(St[1]),zt(St[3]),zt(St[1]),zt(St[2]),zt(St[3])}function At(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function zt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rv(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zo[s.type]().fromJSON(s)),new El(n,t.options)}}const sv={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-f),new st(d,1-m),new st(v,1-p)]:[new st(o,1-l),new st(h,1-f),new st(u,1-m),new st(g,1-p)]}};function rv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Tl extends bl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tl(t.radius,t.detail)}}class Es extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new D,d=new D,u=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const A=R/e;f.x=-t*Math.cos(s+A*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(s+A*r)*Math.sin(a+x*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),g.push(A+_,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=h[p][y+1],_=h[p][y],R=h[p+1][y],A=h[p+1][y+1];(p!==0||a>0)&&u.push(x,_,A),(p!==n-1||l<Math.PI)&&u.push(_,R,A)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Es(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class av extends Te{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Kt extends ri{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kc extends Kt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Al extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ov extends Al{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qa=new Jt,jc=new D,Jc=new D;class fu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;jc.setFromMatrixPosition(t.matrixWorld),e.position.copy(jc),Jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jc),e.updateMatrixWorld(),Qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class lv extends fu{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=aa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class cv extends Al{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new lv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class hv extends fu{constructor(){super(new vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uv extends Al{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new hv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class dv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Qc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Qc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rl);const pu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ls{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const fv=new vl(-1,1,1,-1,0,1);class pv extends pe{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}}const mv=new pv;class Cl{constructor(t){this._mesh=new ae(mv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,fv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class gv extends Ls{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ir.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Cl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class th extends Ls{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class vv extends Ls{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class _v{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gv(pu),this.copyPass.material.blending=kn,this.clock=new dv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}th!==void 0&&(a instanceof th?n=!0:a instanceof vv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const xv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class yv extends Ls{constructor(){super();const t=xv;this.uniforms=ir.clone(t.uniforms),this.material=new av({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Cl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===he&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ol?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Mv extends Ls{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const Sv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ts extends Ls{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new It(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new hn(r,a,{type:Sn});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new hn(r,a,{type:Sn});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=Sv;this.highPassUniforms=ir.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new st(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=pu;this.copyUniforms=ir.clone(h.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:_s,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new It,this.oldClearAlpha=1,this.basic=new Ci,this.fsQuad=new Cl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Te({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ts.BlurDirectionX=new st(1,0);Ts.BlurDirectionY=new st(0,1);const Dt=Math.PI/180,fe=.514444,Li=.3048,Rl=.00508,as=9.80665,eh=1.225,xt=(i,t,e)=>i<t?t:i>e?e:i,_e=(i,t,e)=>i+(t-i)*e,wv=i=>i*i;function xe(i,t,e){const n=xt((e-i)/(t-i),0,1);return n*n*(3-2*n)}const Jo=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function ua(i){for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i}function is(i,t){if(i<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(i<=t[e][0]){const[n,s]=t[e-1],[r,a]=t[e];return s+(a-s)*(i-n)/(r-n)}return t[t.length-1][1]}function Rn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function bv(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Hr(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function cr(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*r*(r*(r*6-15)+10),l=a*a*a*(a*(a*6-15)+10),c=Hr(n,s,e),h=Hr(n+1,s,e),f=Hr(n,s+1,e),d=Hr(n+1,s+1,e);return(c+(h-c)*o+(f-c)*l+(c-h-f+d)*o*l)*2-1}function _n(i,t,e,n=0){let s=.5,r=0,a=0;for(let o=0;o<e;o++)r+=s*cr(i,t,n+o*17),a+=s,i=i*2.03+11.7,t=t*2.03-5.3,s*=.5;return r/a}function nh(i,t,e,n=0){let s=.5,r=0,a=0,o=1;for(let l=0;l<e;l++){let c=1-Math.abs(cr(i,t,n+l*31));c*=c,r+=c*s*o,a+=s,o=xt(c*1.6,0,1),i=i*2.07+3.1,t=t*2.07+7.9,s*=.5}return r/a}const Be=(i,t=0)=>cr(i,t*.37+.5,t);function Pl(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new pe;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0;const f=[];for(let d=0;d<i.length;++d){const u=i[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(const h in r){const f=ih(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let v=0;v<a[h].length;++v)u.push(a[h][v][d]);const m=ih(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function ih(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new de(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<e;m++){const v=h.getComponent(d,m);o.setComponent(d+f,m,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Ei(i,t={}){const e=t.closed!==!1,n=i.length,s=i[0].length,r=e?s+1:s,a=new Float32Array(n*r*3),o=new Float32Array(n*r*2);for(let d=0;d<n;d++)for(let u=0;u<r;u++){const m=i[d][u%s],v=d*r+u;a[v*3]=m.x,a[v*3+1]=m.y,a[v*3+2]=m.z;const g=t.uv?t.uv(d,u,m):[d/(n-1),u/(r-1)];o[v*2]=g[0],o[v*2+1]=g[1]}const l=[];for(let d=0;d<n-1;d++)for(let u=0;u<r-1;u++){const m=d*r+u,v=m+1,g=m+r,p=g+1;l.push(m,g,v,v,g,p)}let c=new pe;if(c.setAttribute("position",new de(a,3)),c.setAttribute("uv",new de(o,2)),c.setIndex(l),c.computeVertexNormals(),e){const d=c.getAttribute("normal");for(let u=0;u<n;u++){const m=u*r,v=m+r-1,g=d.getX(m)+d.getX(v),p=d.getY(m)+d.getY(v),y=d.getZ(m)+d.getZ(v),x=Math.hypot(g,p,y)||1;d.setXYZ(m,g/x,p/x,y/x),d.setXYZ(v,g/x,p/x,y/x)}}const h=[c.toNonIndexed()],f=(d,u)=>{const m=new D;d.forEach(y=>m.add(y)),m.multiplyScalar(1/s);const v=[],g=[];for(let y=0;y<s;y++){const x=d[y],_=d[(y+1)%s];v.push(m.x,m.y,m.z,x.x,x.y,x.z,_.x,_.y,_.z);for(const R of[m,x,_]){const A=t.uv?t.uv(u,0,R):[0,0];g.push(A[0],A[1])}}const p=new pe;p.setAttribute("position",new ee(v,3)),p.setAttribute("uv",new ee(g,2)),p.computeVertexNormals(),h.push(p)};return t.capStart&&f(i[0],0),t.capEnd&&f(i[n-1],n-1),h.length>1?c=Pl(h):c=h[0],c}function Lt(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=1,l=1){return new Jt().compose(new D(i,t,e),new Wn().setFromEuler(new rn(n,s,r)),new D(a,o,l))}class dn{constructor(){w(this,"map",new Map)}add(t,e,n){let s=t.index?t.toNonIndexed():t.clone();n&&s.applyMatrix4(n);for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&s.deleteAttribute(r);return s.getAttribute("uv")||s.setAttribute("uv",new de(new Float32Array(s.getAttribute("position").count*2),2)),s.getAttribute("normal")||s.computeVertexNormals(),this.map.has(e)||this.map.set(e,[]),this.map.get(e).push(s),this}build(t,e={}){const n=[];for(const[s,r]of this.map){const a=new ae(Pl(r),s);r.forEach(o=>o.dispose()),a.castShadow=!!e.cast,a.receiveShadow=!!e.receive,e.name&&(a.name=e.name),t.add(a),n.push(a)}return this.map.clear(),n}}function Wt(i,t,e){return new Rs(i,t,e)}function ye(i,t,e,n=16){return new Ri(i,t,e,n)}function ei(i,t=40){const e=new ma(i.map(([n,s])=>new st(n,s)),t);return e.rotateX(Math.PI/2),e}function Xn(i,t,e,n=!0){const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);const r=new Ag(s);return n&&(r.colorSpace=ze),r.anisotropy=8,r}const xn=37.6,Ll="#0a1c38",va="#f26a1b",Dl="#f3f4f5";function Ev(i,t,e,n){const s=d=>d/xn*t,r=d=>(1-d)*e,a=e/(Math.PI*1.98);i.fillStyle=n?"#808080":Dl,i.fillRect(0,0,t,e);const o=d=>.37+.2*Math.pow(Math.max(0,(d-22)/15.6),1.6);if(!n){i.fillStyle=Ll,i.beginPath(),i.moveTo(0,e);for(let u=0;u<=xn;u+=.4)i.lineTo(s(u),r(o(u)*Math.min(1,.25+u/4)));i.lineTo(t,e),i.fill(),i.strokeStyle=va,i.lineWidth=e*.012,i.beginPath();for(let u=0;u<=xn;u+=.4){const m=r(o(u)*Math.min(1,.25+u/4))-e*.016;u===0?i.moveTo(s(u),m):i.lineTo(s(u),m)}i.stroke();const d=i.createLinearGradient(0,r(.3),0,e);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,0.28)"),i.fillStyle=d,i.fillRect(0,r(.3),t,e)}i.strokeStyle=n?"#5a5a5a":"rgba(40,50,70,0.13)",i.lineWidth=n?2:1.5;for(let d=1.2;d<xn-.5;d+=1.28)i.beginPath(),i.moveTo(s(d),0),i.lineTo(s(d),e),i.stroke();for(const d of[.2,.47,.66,.9])i.beginPath(),i.moveTo(s(2.5),r(d)),i.lineTo(s(35),r(d)),i.stroke();if(n){i.fillStyle="#8c8c8c";for(let d=1.2;d<xn-.5;d+=1.28)for(let u=4;u<e;u+=9)i.fillRect(s(d)+4,u,2,2)}const l=(d,u,m,v,g)=>{i.beginPath(),i.moveTo(d+g,u),i.arcTo(d+m,u,d+m,u+v,g),i.arcTo(d+m,u+v,d,u+v,g),i.arcTo(d,u+v,d,u,g),i.arcTo(d,u,d+m,u,g),i.closePath()},c=[3.9,32.3],h=[15.4,16.35];i.lineWidth=n?3:2.5,i.strokeStyle=n?"#4a4a4a":"rgba(60,70,90,0.55)";for(const d of c)l(s(d)-s(.43),r(.53)-a*.95,s(.86),a*1.9,8),i.stroke();for(const d of h)l(s(d)-s(.26),r(.56)-a*.55,s(.52),a*1.05,6),i.stroke();for(let d=5.3;d<31.2;d+=.535){if(c.some(v=>Math.abs(v-d)<.75))continue;const u=s(.25),m=a*.34;l(s(d)-u/2,r(.565)-m/2,u,m,u*.45),i.fillStyle=n?"#3c3c3c":"#0e141c",i.fill(),n||(i.strokeStyle="rgba(150,158,170,0.9)",i.lineWidth=1.5,i.stroke())}for(const d of c)l(s(d)-s(.1),r(.585)-a*.13,s(.2),a*.26,4),i.fillStyle=n?"#3c3c3c":"#0e141c",i.fill();const f=d=>{i.beginPath(),d.forEach(([u,m],v)=>v?i.lineTo(s(u),r(m)):i.moveTo(s(u),r(m))),i.closePath(),i.fillStyle=n?"#3c3c3c":"#0b1017",i.fill(),n||(i.strokeStyle="#8f96a2",i.lineWidth=2,i.stroke())};f([[1.55,.86],[2.45,.9],[2.5,.985],[1.75,.985]]),f([[2.05,.73],[2.95,.74],[2.95,.88],[1.75,.84]]),f([[3.05,.74],[3.65,.75],[3.6,.86],[3.05,.88]])}function Tv(){const e=n=>Xn(2048,1024,s=>{const r=document.createElement("canvas");if(r.width=2048,r.height=512,Ev(r.getContext("2d"),2048,512,n),s.drawImage(r,0,512),s.save(),s.translate(0,512),s.scale(1,-1),s.drawImage(r,0,0),s.restore(),!n){const a=o=>{s.save();const l=7.4/xn*2048,c=.755;o?(s.translate(l+198,c*512),s.rotate(Math.PI)):s.translate(l,512+(1-c)*512),s.scale(.66,1),s.font='italic 800 74px "Helvetica Neue", Arial, sans-serif',s.fillStyle=Ll,s.textBaseline="middle",s.fillText("FLARE",0,0),s.fillStyle=va,s.fillRect(0,44,300,7),s.restore()};a(!1),a(!0)}},!n);return{map:e(!1),bump:e(!0)}}function Av(){return Xn(512,512,(i,t,e)=>{i.fillStyle=va,i.fillRect(0,0,t,e);const n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,170,90,0.25)"),n.addColorStop(1,"rgba(120,30,0,0.2)"),i.fillStyle=n,i.fillRect(0,0,t,e),i.fillStyle=Dl,i.beginPath(),i.moveTo(t*.02,e*.98),i.lineTo(t*.24,e*.98),i.lineTo(t*.86,e*.02),i.lineTo(t*.64,e*.02),i.fill()})}function Cv(){return Xn(128,128,(i,t,e)=>{i.fillStyle="#1b1d21",i.fillRect(0,0,t,e),i.strokeStyle="#e8e8e8",i.lineWidth=14,i.beginPath(),i.moveTo(0,e),i.lineTo(t,0),i.stroke()})}function Rv(){return Xn(64,64,(i,t)=>{const e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.75)"),e.addColorStop(.5,"rgba(255,255,255,0.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)})}new It(Ll),new It(va),new It(Dl);function Pv(i,t){return 5*t*(.2969*Math.sqrt(i)-.126*i-.3516*i*i+.2843*i*i*i-.1036*i*i*i*i)}function Qo(i,t){return i<.4?t/(.4*.4)*(2*.4*i-i*i):t/((1-.4)*(1-.4))*(1-2*.4+2*.4*i-i*i)}function Cn(i,t,e){return new D(i.le.x,i.le.y,i.le.z+t*i.chord).addScaledVector(i.thick,e*i.chord)}function Ti(i,t,e){return Qo(t,i.camber)+(e?1:-1)*Pv(t,i.tc)}function Js(i,t,e=1){const n=[];for(let s=0;s<=t;s++){const r=e*.5*(1+Math.cos(Math.PI*s/t));n.push(Cn(i,r,Ti(i,r,!0)))}for(let s=1;s<=t;s++){const r=e*.5*(1-Math.cos(Math.PI*s/t));n.push(Cn(i,r,Ti(i,r,!1)))}return n}function Lv(i,t,e){const n=t.clone().sub(i).normalize(),s=e.clone().addScaledVector(n,-e.dot(n)).normalize(),r=new D().crossVectors(n,s);return new Jt().makeBasis(n,s,r).setPosition(i)}function Qs(i,t,e,n,s){const r=d=>{const u=[];for(let v=0;v<=5;v++){const g=e+(1-e)*v/5;u.push(Cn(d,g,Ti(d,g,!0)))}for(let v=4;v>=0;v--){const g=e+(1-e)*v/5;u.push(Cn(d,g,Ti(d,g,!1)))}return u.push(Cn(d,e-.022,Qo(e,d.camber))),u},a=[r(i),r(t)],o=Ei(a,{capStart:!0,capEnd:!0,uv:s?(d,u,m)=>s(m):void 0}),l=d=>Cn(d,e+.02,Qo(e,d.camber)),c=Lv(l(i),l(t),i.thick);o.applyMatrix4(c.clone().invert());const h=new Ee;h.applyMatrix4(c);const f=new ae(o,n);return f.castShadow=!0,f.receiveShadow=!0,h.add(f),{pivot:h,surface:f}}function Dv(i,t,e,n,s){const a=Cn(i,e,Ti(i,e,!0)+.012/i.chord),o=Cn(t,e,Ti(t,e,!0)+.012/t.chord),l=Cn(i,n,Ti(i,n,!0)+.012/i.chord),c=o.clone().sub(a),h=c.length();c.normalize();const f=l.clone().sub(a),d=f.length(),u=f.addScaledVector(c,-f.dot(c)).normalize(),m=new D().crossVectors(u,c),v=Wt(h,.03,d);v.translate(h/2,.015,d/2);const g=new Ee;g.applyMatrix4(new Jt().makeBasis(c,m,u).setPosition(a));const p=new ae(v,s);return p.castShadow=!0,g.add(p),{pivot:g,surface:p}}const tl={id:"fl220",name:"FL-220",mass:62e3,wingArea:122.6,span:35.8,cl0:1.1,clAlpha:5.5,alphaStall:16.5*Dt,cd0:.085,kInduced:.042,cySide:.9,maxThrust:24e4,idleThrust:.06,spoolTime:1.3,rollOmega:2.3,rollZeta:.95,pitchOmega:1.9,pitchZeta:1,yawTau:.55,trimPitch:3*Dt,maxPitchUp:12*Dt,maxPitchDown:-10*Dt,vApp:135*fe,vRef:131*fe,brakeMu:.42,turbulenceGain:1,main:{x:3.8,y:-3.73,z:1.6,k:127e4,c:15e4,travel:.45,wheelR:.57},nose:{x:0,y:-3.73,z:-11.6,k:32e4,c:5e4,travel:.4,wheelR:.38},strikes:[["wing",17.6,.9,5.2],["wing",-17.6,.9,5.2],["engine",5.75,-2.95,-4.2],["engine",-5.75,-2.95,-4.2],["tail",0,-.35,15.6],["belly",0,-2.15,0],["nose",0,-2.1,-14.5]]},Iv={fl220:tl},mu={beginner:{label:"Beginner",maxBank:25*Dt,autoThrottle:!0,stallProtection:!0,decrab:1,windScale:.75,turbScale:.4,shear:0,guidance:!0,sensitivity:.9},advanced:{label:"Advanced",maxBank:32*Dt,autoThrottle:!0,stallProtection:!1,decrab:.8,windScale:1,turbScale:.85,shear:0,guidance:!0,sensitivity:1},expert:{label:"Expert",maxBank:40*Dt,autoThrottle:!0,stallProtection:!1,decrab:.6,windScale:1.3,turbScale:1.25,shear:1,guidance:!1,sensitivity:1.1}},re={name:"ALPINE BAY",ident:"27",headingDeg:270,length:2800,width:45,aimDistance:300,glideDeg:3},pi={deadZoneDeg:1.5,rollRangeDeg:16,pitchRangeDeg:13,smoothingTau:.055,spikeDeg:24},Bn={smoothness:[[0,35],[60,35],[100,33.5],[180,31],[250,27],[350,20],[500,10],[700,3],[1e3,0]],centreline:[[0,25],[.5,25],[1,24],[2,22],[4,18],[7,12],[12,5],[18,0]],zone:[[0,0],[60,4],[150,11],[230,15],[450,15],[560,12],[720,7],[900,3],[1100,0]],heading:[[0,10],[1,10],[2,9],[4,6],[7,2],[10,0]],speed:[[0,10],[3,9],[8,5],[15,1],[20,0]],speedWindowKt:8,bank:[[0,3],[1,3],[3,2],[6,.5],[8,0]],crashFpm:1e3,ratings:[[98,"LEGENDARY"],[95,"BUTTER LANDING"],[90,"EXCELLENT LANDING"],[80,"SMOOTH LANDING"],[70,"SAFE LANDING"],[50,"FIRM LANDING"],[0,"ROUGH LANDING"]]},Uv={low:{maxPixelRatio:1,shadowSize:1024,trees:5e3,terrainGrid:769,clouds:14,bloom:!1,reflections:128},medium:{maxPixelRatio:1.5,shadowSize:1024,trees:1e4,terrainGrid:769,clouds:22,bloom:!1,reflections:256},high:{maxPixelRatio:2,shadowSize:2048,trees:18e3,terrainGrid:1153,clouds:30,bloom:!0,reflections:256},ultra:{maxPixelRatio:2.5,shadowSize:2048,trees:28e3,terrainGrid:1153,clouds:38,bloom:!0,reflections:512}},Nv=1/120;function Fv(i,t,e){const n=new Ee,s=[[.55,-.5],[.86,-.52],[.97,-.34],[1,0],[.97,.34],[.86,.52],[.55,.5]].map(([l,c])=>new st(l*i,c*t)),r=new ma(s,28);r.rotateZ(Math.PI/2);const a=new ae(r,e.tire);a.castShadow=!0;const o=new dn;o.add(ye(i*.56,i*.56,t*.86,20),e.hub,Lt(0,0,0,0,0,Math.PI/2)),o.add(ye(i*.2,i*.24,t*1.08,12),e.hub,Lt(0,0,0,0,0,Math.PI/2));for(let l=0;l<6;l++){const c=l/6*Math.PI*2;o.add(ye(i*.07,i*.07,t*.9,6),e.dark,Lt(0,Math.cos(c)*i*.38,Math.sin(c)*i*.38,0,0,Math.PI/2))}return n.add(a),o.build(n),n}function to(i,t,e){const n=i==="main"?tl.main:tl.nose,s=i==="main",r=new Ee,a=s?-1.12:-1.82;r.position.set(s?t*n.x:0,a,n.z);const o=n.y+n.wheelR-a,l=s?.15:.1,c=s?.088:.06,h=s?1.25:.95,f=new dn;f.add(ye(l,l,h,16),e.strut,Lt(0,-h/2,0)),f.add(ye(l*1.18,l*1.18,.09,16),e.hub,Lt(0,-h,0)),f.add(ye(.018,.018,h*.9,6),e.dark,Lt(l*.9,-h/2,l*.6)),s?(f.add(ye(.05,.05,1.25,8),e.strut,Lt(-t*.5,-.45,.05,0,0,-t*1)),f.add(ye(.04,.04,.9,8),e.strut,Lt(0,-.5,.36,.75,0,0)),f.add(Wt(.04,1.35,.95),e.white,Lt(t*.27,-.72,0))):(f.add(Wt(.03,.62,1.7),e.white,Lt(.36,-.28,.25,0,0,.16)),f.add(Wt(.03,.62,1.7),e.white,Lt(-.36,-.28,.25,0,0,-.16)),f.add(ye(.035,.035,.9,8),e.strut,Lt(0,-.4,.33,.8,0,0)),f.add(Wt(.2,.12,.1),e.dark,Lt(0,-.85,-.14))),f.build(r,{cast:!0});const d=new Ee;r.add(d);const u=new dn,m=-h+.55;u.add(ye(c,c,m-o,14),e.chrome,Lt(0,(m+o)/2,0));const v=s?.47:.25;u.add(ye(c*.85,c*.85,v*2,12),e.hub,Lt(0,o,0,0,0,Math.PI/2)),u.add(Wt(c*2.6,c*2.4,c*2.6),e.hub,Lt(0,o+c*.4,0)),u.build(d,{cast:!0});const g=[];for(const R of[-1,1]){const A=Fv(n.wheelR,s?.42:.22,e);A.position.set(R*v,o,0),d.add(A),g.push(A)}const p=Wt(s?.09:.06,1,s?.05:.04),y=new ae(p,e.strut),x=new ae(p,e.strut);r.add(y,x);const _={group:r,lower:d,wheels:g,linkUpper:y,linkLower:x,axleY:o};return gu(_,0,i),_}const Vr=new D,Wr=new D,eo=new D;function sh(i,t,e){i.position.copy(t).add(e).multiplyScalar(.5);const n=e.y-t.y,s=e.z-t.z;i.scale.y=Math.hypot(n,s),i.rotation.x=Math.atan2(s,n)}function gu(i,t,e){i.lower.position.y=t;const n=e==="main",s=n?.52:.4,r=-(n?.17:.12);Vr.set(0,-(n?1.25:.95)+.05,r),Wr.set(0,i.axleY+.2+t,r);const a=Math.min(Vr.y-Wr.y,2*s-.01),o=Math.sqrt(Math.max(4e-4,s*s-a*a/4));eo.set(0,(Vr.y+Wr.y)/2,r-o),sh(i.linkUpper,Vr,eo),sh(i.linkLower,eo,Wr)}const el=-16.6,Xr=1.98;let qr=null,rh=null;function Ov(){if(qr)return qr;const i=Tv(),t=(e,n={})=>new Kc({color:e,roughness:.34,metalness:.05,clearcoat:1,clearcoatRoughness:.07,side:De,...n});return qr={fuselage:t(16777215,{map:i.map,bumpMap:i.bump,bumpScale:.6}),white:t(15856372),navy:t(662584),orange:t(15886875),tail:t(16777215,{map:Av()}),wing:new Kc({color:13225684,roughness:.36,metalness:.55,clearcoat:.5,clearcoatRoughness:.2,side:De}),chrome:new Kt({color:15330802,roughness:.13,metalness:1,side:De}),dark:new Kt({color:1316378,roughness:.7,metalness:.4,side:De}),tire:new Kt({color:1513498,roughness:.93,metalness:0}),hub:new Kt({color:12172740,roughness:.38,metalness:.9}),strut:new Kt({color:14146270,roughness:.45,metalness:.5}),fan:new Kt({color:5659750,roughness:.32,metalness:.95,side:De}),exhaust:new Kt({color:7168600,roughness:.42,metalness:.9,side:De}),spinner:new Kt({map:Cv(),roughness:.4,metalness:.5}),nacelle:t(15330286,{roughness:.4})},qr}function Bv(){const i=[],e=xn-13.2;for(let r=0;r<=18;r++){const a=Math.pow(r/18,1.6),o=Xr*Math.pow(1-Math.pow(1-a,2.1),.6);i.push([a*5.4,Math.max(o,.02),-.5*Math.pow(1-a,2)])}for(let r=1;r<=14;r++)i.push([5.4+(e-5.4)*r/14,Xr,0]);for(let r=1;r<=20;r++){const a=r/20,o=Xr*(1-.87*Math.pow(a,1.55));i.push([e+(xn-e)*a,o,(Xr-o)*.8])}const n=44,s=i.map(([r,a,o])=>{const l=[];for(let c=0;c<n;c++){const h=c/n*Math.PI*2;l.push(new D(-a*Math.sin(h),o-a*Math.cos(h)*1.03,el+r))}return l});return Ei(s,{capStart:!0,capEnd:!0,uv:(r,a)=>[i[r][0]/xn,a/n]})}function en(i){const t=-1.2+(i-1.2)*.091;let e,n;return i<=6.2?(e=-4.9+(i-1.2)/5*3.35,n=2.45-e):(e=-1.55+(i-6.2)*.5095,n=4+(i-6.2)/10.8*(1.6-4)),{le:new D(i,t,e),chord:n,tc:.15-(i-1.2)/15.8*.045,thick:new D(0,1,0),camber:.02}}const tn=.72;function ah(i,t){const e=new Ee;e.scale.x=i;const n=new dn,s=[[1.2,1],[2.099,1],[2.1,tn],[3.4,tn],[4.8,tn],[6.2,tn],[8,tn],[10,tn],[12.5,tn],[14.2,tn],[15.8,tn],[15.801,1],[17,1]];n.add(Ei(s.map(([u,m])=>Js(en(u),14,m)),{capStart:!0}),t.wing);const r=en(17),a=[r],o=.9;for(let u=1;u<=6;u++){const m=Math.min(u,4)*(19.5*Math.PI)/180,v=u>4?(u-4)*.85:0,g=17+o*Math.sin(m)+Math.cos(m)*v,p=r.le.y+o*(1-Math.cos(m))+Math.sin(m)*v,y=o*m+v;a.push({le:new D(g,p,r.le.z+y*.62),chord:1.6-y*.36,tc:.09,thick:new D(-Math.sin(m),Math.cos(m),0),camber:0})}n.add(Ei(a.map(u=>Js(u,14,1)),{capEnd:!0}),t.orange);const l=[];for(const u of[2.6,4.4,6.2,9,12,15,16.8]){const m=en(u),v=Js(m,14,1),g=Cn(m,.04,0);l.push(v.slice(11,18).map(p=>p.clone().sub(g).multiplyScalar(1.035).add(g)))}n.add(Ei(l,{closed:!1}),t.chrome);for(const u of[3.7,7.6,10.7]){const m=en(u),v=new Es(1,12,8);n.add(v,t.wing,Lt(u,m.le.y-.07*m.chord-.1,m.le.z+.78*m.chord,0,0,0,.2,.3,m.chord*.3))}n.build(e,{cast:!0,receive:!0});const c=Qs(en(2.1),en(6.2),tn,t.wing),h=Qs(en(6.2),en(12.5),tn,t.wing),f=Qs(en(12.5),en(15.8),tn,t.wing);e.add(c.pivot,h.pivot,f.pivot);const d=[];for(let u=0;u<5;u++){const m=Dv(en(6.7+u*1.12),en(6.7+u*1.12+1.06),.57,tn-.005,t.wing);e.add(m.pivot),d.push(m.surface)}return{group:e,flaps:[c.surface,h.surface],aileron:f.surface,spoilers:d}}function zv(i,t,e,n){const s=new D(n,-1.95,-6.5),r=(d=0)=>Lt(s.x,s.y,s.z+d);t.add(ei([[.96,1],[.95,.5],[.955,.16],[.985,.03],[1.03,0],[1.08,.04],[1.12,.2],[1.15,.7],[1.16,1.4],[1.15,2.1]]),i.nacelle,r()),t.add(ei([[.953,.17],[.984,.028],[1.032,-.004],[1.084,.04],[1.124,.2]],40),i.chrome,r()),t.add(ei([[1.06,1.9],[1.06,2.9]],32),i.dark,r()),t.add(ei([[0,1.22],[.97,1.22]],32),i.dark,r()),t.add(ei([[.62,2.3],[.6,3.7],[.5,4.4],[.42,4.75]],28),i.exhaust,r()),t.add(ei([[.3,4.6],[.16,5],[0,5.35]],20),i.exhaust,r()),t.add(ei([[0,4.55],[.41,4.6]],20),i.dark,r());const a=new cu;[[.7,1],[3.3,1.12],[6.6,1.02],[6.8,.78],[4.7,.6],[4.2,.25],[2,.85]].forEach(([d,u],m)=>m?a.lineTo(d,u):a.moveTo(d,u));const o=new El(a,{depth:.34,bevelEnabled:!1});o.translate(0,0,-.17),o.rotateY(-Math.PI/2),t.add(o,i.nacelle,r());const l=new Ee;l.position.set(s.x,s.y,s.z+1);const c=new dn;for(let d=0;d<22;d++){const u=Wt(.035,.64,.27);u.translate(0,.635,0),u.rotateY(.6),u.rotateZ(d/22*Math.PI*2),c.add(u,i.fan)}const h=new lr(.33,.62,24);h.rotateX(-Math.PI/2),c.add(h,i.spinner,Lt(0,0,-.26)),c.build(l),e.add(l);const f=new ae(ei([[1.15,2.1],[1.11,2.8],[1,3.5],[.9,3.95],[.86,3.95],[.9,3],[.96,2.1]],40),i.nacelle);return f.position.copy(s),f.castShadow=!0,e.add(f),{fan:l,sleeve:f}}function vu(){const i=Ov();rh??(rh=Rv());const t=new Ee,e=new dn;e.add(Bv(),i.fuselage),e.add(new Es(1,24,14),i.navy,Lt(0,-1.38,-.9,0,0,0,2.15,.95,6.6)),e.add(ye(.2,.24,.5,14),i.dark,Lt(0,1.38,el+xn-.15,Math.PI/2)),e.add(Wt(.04,.42,.5),i.white,Lt(0,2.22,-7)),e.add(Wt(.04,.36,.42),i.white,Lt(0,2.2,3.5)),e.add(Wt(.04,.3,.4),i.navy,Lt(0,-2.2,-9));const n=p=>({le:new D(p,.95+(p-.5)*.1,15.9+(p-.5)*.6),chord:3.7-(p-.5)/5.9*2.25,tc:.1,thick:new D(0,1,0),camber:0}),s=[];for(const p of[1,-1]){const y=new Ee;y.scale.x=p;const x=new dn;x.add(Ei([[.5,1],[.899,1],[.9,.68],[3.5,.68],[6.1,.68],[6.101,1],[6.4,1]].map(([R,A])=>Js(n(R),10,A)),{capStart:!0,capEnd:!0}),i.white),x.build(y,{cast:!0,receive:!0});const _=Qs(n(.9),n(6.1),.68,i.white);y.add(_.pivot),s.push(_.surface),t.add(y)}const r=p=>({le:new D(0,p,12.4+(p-1.5)*.93),chord:6.4-(p-1.5)/6.4*3.95,tc:.1,thick:new D(1,0,0),camber:0}),a=p=>[(p.z-12.4)/8.6,(p.y-1.5)/6.4],o=[[1.5,1],[2.199,1],[2.2,.68],[5,.68],[7.6,.68],[7.601,1],[7.9,1]].map(([p,y])=>Js(r(p),10,y));e.add(Ei(o,{capEnd:!0,uv:(p,y)=>a(o[p][y%o[p].length])}),i.tail);const l=Qs(r(2.2),r(7.6),.68,i.tail,a);t.add(l.pivot);const c=[],h=[];for(const p of[-5.75,5.75]){const y=zv(i,e,t,p);c.push(y.fan),h.push(y.sleeve)}e.build(t,{cast:!0,receive:!0});const f=ah(1,i),d=ah(-1,i);t.add(f.group,d.group);const u=[to("main",-1,i),to("main",1,i),to("nose",1,i)];u.forEach(p=>t.add(p.group));const m=[],v=(p,y,x,_,R,A)=>{const T=new nu(new yl({map:rh,color:y,blending:_s,depthWrite:!1,transparent:!0,fog:!1}));T.position.set(_,R,A),T.scale.setScalar(x),t.add(T),m.push({sprite:T,kind:p,size:x})},g=en(17).le.y+1.9;return v("nav",16722458,.55,-18.3,g,6.4),v("nav",2293589,.55,18.3,g,6.4),v("nav",16777215,.5,0,1.4,el+xn+.2),v("strobe",16777215,1.5,-18.2,g-.3,6.9),v("strobe",16777215,1.5,18.2,g-.3,6.9),v("beacon",16720920,1.1,0,2.25,-2),v("beacon",16720920,1.1,0,-2.5,1.5),v("landing",16774365,1.5,-2.6,-1.35,-4.6),v("landing",16774365,1.5,2.6,-1.35,-4.6),v("landing",16774365,1.1,0,-2.75,-11.85),{root:t,wingL:d.group,wingR:f.group,aileronL:d.aileron,aileronR:f.aileron,elevatorL:s[1],elevatorR:s[0],rudder:l.surface,flaps:[...f.flaps,...d.flaps],spoilersL:d.spoilers,spoilersR:f.spoilers,fans:c,reversers:h,gear:u,lights:m}}function kv(i){const t=new Ee,e=new dn;return i.root.updateMatrixWorld(!0),i.root.traverse(n=>{const s=n;if(!s.isMesh)return;const r=s.geometry.clone();if(s.matrixWorld.determinant()<0){const a=r.index?r.toNonIndexed():r,o=a.getAttribute("position").array;for(let l=0;l<o.length;l+=9)for(let c=0;c<3;c++){const h=o[l+3+c];o[l+3+c]=o[l+6+c],o[l+6+c]=h}a.deleteAttribute("normal"),e.add(a,s.material,s.matrixWorld)}else e.add(r,s.material,s.matrixWorld)}),e.build(t,{cast:!1,receive:!0}),t}class Gv{constructor(){w(this,"parts");w(this,"root");w(this,"flex",0);w(this,"prevVs",0);w(this,"nSmooth",1);w(this,"time",0);w(this,"lightBoost",0);this.parts=vu(),this.root=this.parts.root,this.root.rotation.order="YXZ"}apply(t,e){e=Math.max(0,e);const n=this.parts;this.time+=e,this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(t.pitch,-t.heading,-t.roll),n.aileronR.rotation.x=-t.aileron*22*Dt,n.aileronL.rotation.x=t.aileron*22*Dt,n.elevatorL.rotation.x=n.elevatorR.rotation.x=-t.elevator*24*Dt,n.rudder.rotation.x=t.rudder*18*Dt;for(const u of n.flaps)u.rotation.x=t.flaps*33*Dt,u.position.set(0,-.14*t.flaps,.5*t.flaps);const s=t.onGround?0:xt(Math.abs(t.aileron)-.45,0,1)*.35,r=Math.max(t.spoilers,t.aileron>0?s:0),a=Math.max(t.spoilers,t.aileron<0?s:0);n.spoilersR.forEach(u=>u.rotation.x=-r*46*Dt),n.spoilersL.forEach(u=>u.rotation.x=-a*46*Dt),n.reversers.forEach(u=>u.position.z=-6.5+t.reverser*.62);const o=9+62*t.n1;n.fans.forEach(u=>u.rotation.z-=o*e);for(let u=0;u<3;u++){const m=n.gear[u];gu(m,t.gear[u],u===2?"nose":"main");for(const v of m.wheels)v.rotation.x-=t.wheelSpin[u]*e}if(e>0){const u=1+(t.vs-this.prevVs)/e/as;this.prevVs=t.vs,this.nSmooth=Jo(this.nSmooth,xt(u,0,2.5),6,e)}const l=t.onGround?-.9*Dt*(.4+.6*t.spoilers):(this.nSmooth-1)*2.2*Dt+.3*Dt;this.flex=Jo(this.flex,xt(l,-1.2*Dt,1.8*Dt),5,e),n.wingR.rotation.z=this.flex,n.wingL.rotation.z=-this.flex;const c=this.time,h=c%1.3<.06||c%1.3>.16&&c%1.3<.22?1:0,f=(c+.5)%1.05<.12?1:0,d=1+this.lightBoost*1.4;for(const u of n.lights){const m=u.kind==="strobe"?h:u.kind==="beacon"?f:1;u.sprite.visible=m>0,u.sprite.scale.setScalar(u.size*(u.kind==="landing"?1+this.lightBoost*2.2:d))}}wheelWorld(t,e){const n=this.parts.gear[t];return e.set(0,n.axleY-.5,0),n.lower.localToWorld(e)}}const Yr=[[500,"Five hundred"],[400,"Four hundred"],[300,"Three hundred"],[200,"Two hundred"],[100,"One hundred"],[50,"Fifty"],[40,"Forty"],[30,"Thirty"],[20,"Twenty"],[10,"Ten"],[5,"Five"]];class Hv{constructor(){w(this,"armed",Yr.map(()=>!0));w(this,"prevFt",1/0)}reset(t){this.prevFt=t/Li,this.armed=Yr.map(([e])=>this.prevFt>e)}update(t){const e=t/Li;let n=null;for(let s=0;s<Yr.length;s++){const[r,a]=Yr[s];this.armed[s]&&this.prevFt>r&&e<=r?(this.armed[s]=!1,n=a):!this.armed[s]&&e>r+60&&(this.armed[s]=!0)}return this.prevFt=e,n}}class Vv{constructor(){w(this,"ctx",null);w(this,"failed",!1);w(this,"master");w(this,"bus",{});w(this,"noise");w(this,"eng");w(this,"wind");w(this,"roll");w(this,"rain");w(this,"stall");w(this,"volumes",{master:.9,engines:.7,environment:.7,callouts:1,music:.5,ui:.7});w(this,"muted",!1);w(this,"voice",null);w(this,"voices",[]);w(this,"speechUnlocked",!1)}init(){if(!this.speechUnlocked&&"speechSynthesis"in window)try{const t=new SpeechSynthesisUtterance(" ");t.volume=0,speechSynthesis.speak(t),this.speechUnlocked=!0}catch{}if(this.ctx||this.failed){this.resume();return}try{const t=window.AudioContext||window.webkitAudioContext,e=this.ctx=new t;this.master=e.createGain();const n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination);for(const M of["engines","environment","callouts","music","ui"])this.bus[M]=e.createGain(),this.bus[M].connect(this.master);this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const s=this.noise.getChannelData(0);let r=0;for(let M=0;M<s.length;M++){const P=Math.random()*2-1;r=(r+.02*P)/1.02,s[M]=P*.5+r*6}const a=M=>{const P=e.createBufferSource();return P.buffer=this.noise,P.loop=!0,P.playbackRate.value=.9+Math.random()*.2,P.connect(M),P.start(),P},o=(M,P,O=.7)=>{const z=e.createBiquadFilter();return z.type=M,z.frequency.value=P,z.Q.value=O,z},l=(M,P)=>{const O=e.createGain();return O.gain.value=M,O.connect(P),O},c=l(0,this.bus.engines),h=o("lowpass",180);a(h),h.connect(c);const f=l(0,this.bus.engines),d=e.createOscillator(),u=e.createOscillator();d.type="sawtooth",u.type="triangle";const m=o("bandpass",1800,2.5);d.connect(m),u.connect(m),m.connect(f),d.start(),u.start();const v=l(0,this.bus.engines),g=o("bandpass",2400,.5);a(g),g.connect(v),this.eng={rumble:c,rumbleLp:h,whine:d,whine2:u,whineGain:f,hiss:v,hissBp:g};const p=l(0,this.bus.environment),y=o("bandpass",600,.4);a(y),y.connect(p),this.wind={gain:p,bp:y};const x=l(0,this.bus.environment),_=o("lowpass",140);a(_),_.connect(x),this.roll={gain:x,lp:_},this.rain=l(0,this.bus.environment);const R=o("highpass",3500);a(R),R.connect(this.rain),this.stall=l(0,this.bus.ui);const A=e.createOscillator();A.type="square",A.frequency.value=520;const T=e.createOscillator();T.type="square",T.frequency.value=5;const L=e.createGain();L.gain.value=.5;const b=e.createGain();if(b.gain.value=.5,T.connect(L).connect(b.gain),A.connect(b).connect(o("lowpass",1800)).connect(this.stall),A.start(),T.start(),this.applyVolumes(),"speechSynthesis"in window){const M=()=>{const P=speechSynthesis.getVoices();this.voices=P.filter(O=>/^en/i.test(O.lang)).slice(0,6),this.voice=P.find(O=>/en[-_]US/i.test(O.lang)&&/Samantha|Google US|Aria|Alex|Daniel/i.test(O.name))??P.find(O=>/^en/i.test(O.lang))??null};M(),speechSynthesis.addEventListener?.("voiceschanged",M)}}catch{this.failed=!0,this.ctx=null}}setVolumes(t,e){this.volumes=t,this.muted=e,this.applyVolumes()}applyVolumes(){if(this.ctx){this.master.gain.value=this.muted?0:this.volumes.master;for(const t of Object.keys(this.bus))this.bus[t].gain.value=this.volumes[t]}}resume(){this.ctx?.resume().catch(()=>{})}suspend(){this.ctx?.suspend().catch(()=>{});try{speechSynthesis?.cancel()}catch{}}update(t,e){const n=this.ctx;if(!n)return;const s=n.currentTime,r=.08,a=e.active?1:0,o=xt(t.n1,0,1),l=t.reverser,c=(d,u)=>d.setTargetAtTime(u,s,r);c(this.eng.rumble.gain,a*(.1+.5*o+.25*l*o)),c(this.eng.rumbleLp.frequency,120+420*o+300*l),c(this.eng.whine.frequency,380+1500*o),c(this.eng.whine2.frequency,(380+1500*o)*1.503),c(this.eng.whineGain.gain,a*(.012+.035*o)),c(this.eng.hiss.gain,a*(.03+.2*o+.3*l*o)),c(this.eng.hissBp.frequency,1600+1600*o-700*l);const h=xt(t.ias/80,0,1.3);c(this.wind.gain.gain,a*.34*h*h*(t.onGround?.7:1)*(1+.5*t.spoilers)),c(this.wind.bp.frequency,300+500*h);const f=t.onGround?xt(t.gs/70,0,1):0;c(this.roll.gain.gain,a*(.75*f+xt(t.slip/30,0,.3))),c(this.roll.lp.frequency,70+150*f),c(this.rain.gain,a*.1*e.rain),c(this.stall.gain,a&&e.stall?.12:0)}burst(t,e,n,s,r,a,o=1){const l=this.ctx;if(!l)return;const c=l.createBufferSource();c.buffer=this.noise;const h=l.createBiquadFilter();h.type=e,h.Q.value=o,h.frequency.setValueAtTime(n,l.currentTime),h.frequency.exponentialRampToValueAtTime(Math.max(20,s),l.currentTime+r);const f=l.createGain();f.gain.setValueAtTime(a,l.currentTime),f.gain.exponentialRampToValueAtTime(8e-4,l.currentTime+r),c.connect(h).connect(f).connect(this.bus[t]),c.start(0,Math.random()),c.stop(l.currentTime+r+.05)}tone(t,e,n,s,r,a="sine"){const o=this.ctx;if(!o)return;const l=o.createOscillator();l.type=a,l.frequency.setValueAtTime(e,o.currentTime),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),o.currentTime+s);const c=o.createGain();c.gain.setValueAtTime(r,o.currentTime),c.gain.exponentialRampToValueAtTime(8e-4,o.currentTime+s),l.connect(c).connect(this.bus[t]),l.start(),l.stop(o.currentTime+s+.05)}touchdown(t){const e=xt(Math.abs(t)/700,.08,1.2);this.burst("environment","bandpass",2600,1500,.16+.12*e,.25+.5*e,4),this.tone("environment",95,38,.25+.25*e,.35+.9*e),this.burst("environment","lowpass",380,60,.3+.3*e,.3+.9*e)}noseTouch(){this.tone("environment",80,40,.2,.3),this.burst("environment","bandpass",2200,1400,.1,.15,4)}spoilers(){this.burst("environment","bandpass",900,500,.5,.16,1.5),this.tone("environment",220,160,.35,.05,"sawtooth")}reverse(){this.burst("engines","lowpass",300,900,1.6,.5)}crash(){this.burst("environment","lowpass",900,50,1.4,1.6),this.tone("environment",70,25,.9,1.2)}alarm(){for(let t=0;t<4;t++)setTimeout(()=>this.tone("ui",1250,950,.16,.3,"square"),t*230)}click(){this.tone("ui",880,660,.07,.12,"triangle")}success(){[660,880,1320].forEach((t,e)=>setTimeout(()=>this.tone("ui",t,t,.35,.1,"triangle"),e*110))}radio(t,e="tower"){this.burst("callouts","bandpass",1800,1800,.1,.22,2);const n=this.muted?0:this.volumes.master*this.volumes.callouts;if(!(n<=0))try{if("speechSynthesis"in window){const s=new SpeechSynthesisUtterance(t.replace(/\b(\d)(\d)(\d)\b/g,"$1 $2 $3")),r=this.voices,a=e==="tower"?0:e==="you"?1:2+e.length%2;if(r.length&&(s.voice=r[a%r.length]),s.rate=e==="tower"?1.15:1.22,s.pitch=e==="tower"?1:e==="you"?1.25:e==="kestrel"?.7:.85,s.volume=xt(n*(e==="tower"||e==="you"?1:.75),0,1),speechSynthesis.pending&&e!=="tower")return;speechSynthesis.speak(s)}}catch{}}callout(t){const e=this.muted?0:this.volumes.master*this.volumes.callouts;if(!(e<=0)){try{if("speechSynthesis"in window){const n=new SpeechSynthesisUtterance(t);n.rate=1.25,n.pitch=.8,n.volume=xt(e,0,1),this.voice&&(n.voice=this.voice),speechSynthesis.cancel(),speechSynthesis.speak(n);return}}catch{}this.tone("callouts",1e3,1e3,.12,.2,"square")}}}const oh={cockpit:{dist:1,height:14,lookAhead:150,lookUp:-21,fov:40},chase:{dist:1,height:14,lookAhead:150,lookUp:-21,fov:40},low:{dist:.85,height:7,lookAhead:170,lookUp:-3,fov:44},high:{dist:1.4,height:30,lookAhead:140,lookUp:-26,fov:40}};class Wv{constructor(){w(this,"mode","chase");w(this,"yaw",0);w(this,"pos",new D);w(this,"look",new D);w(this,"roll",0);w(this,"cfg",{...oh.chase});w(this,"shake",0);w(this,"init",!1);w(this,"orbit",0);w(this,"eul",new rn(0,0,0,"YXZ"));w(this,"q",new Wn)}nextMode(){const t=["chase","cockpit","low","high"];return this.mode=t[(t.indexOf(this.mode)+1)%t.length],this.mode}reset(){this.init=!1,this.shake=0}addShake(t){this.shake=Math.max(this.shake,t)}cockpit(t,e,n,s,r){const a=t.aspect<1?78:58;(Math.abs(t.fov-a)>.01||t.near!==.5)&&(t.fov=a,t.near=.5,t.updateProjectionMatrix()),this.eul.set(e.pitch-.05,-e.heading,-e.roll),this.q.setFromEuler(this.eul),this.init?t.quaternion.slerp(this.q,1-Math.exp(-n*14)):t.quaternion.copy(this.q);const o=Math.sin(e.heading)*Math.cos(e.pitch),l=Math.sin(e.pitch),c=-Math.cos(e.heading)*Math.cos(e.pitch);this.shake=Math.max(0,this.shake-n*1.8);const h=this.shake*.12+(e.onGround?xt(e.gs/70,0,1)*.02:0)+r*.02;t.position.set(e.x+o*14.6+h*Be(s*17,1),e.y+l*14.6+1+h*Be(s*21,2),e.z+c*14.6),this.pos.copy(t.position),this.yaw=e.heading,this.init=!0}update(t,e,n,s,r,a){if(this.mode==="cockpit"){this.cockpit(t,e,n,s,r);return}const o=oh[this.mode],l=this.init?1-Math.exp(-n*3):1;for(const O of["dist","height","lookAhead","lookUp","fov"])this.cfg[O]+=(o[O]-this.cfg[O])*l;const c=t.aspect<1,h=c?62:this.cfg.fov,f=Math.tan(h*Math.PI/360)*t.aspect,u=xt(18/(f*(c?.8:.58))*this.cfg.dist,30,95);(Math.abs(t.fov-h)>.01||t.near!==2)&&(t.near=2,t.fov=h,t.updateProjectionMatrix());const m=e.heading+this.orbit;this.init||(this.yaw=m,this.roll=0),this.yaw+=ua(m-this.yaw)*(1-Math.exp(-n*2.4)),this.roll=Jo(this.roll,e.roll*.07,2.5,n);const v=Math.sin(this.yaw),g=-Math.cos(this.yaw),p=c?2.4*this.cfg.height*(u/80):this.cfg.height*(u/46),y=e.x-v*u,x=e.y+p,_=e.z-g*u;this.init||this.pos.set(y,x,_);const R=1-Math.exp(-n*7);this.pos.x+=(y-this.pos.x)*R,this.pos.z+=(_-this.pos.z)*R,this.pos.y+=(x-this.pos.y)*(1-Math.exp(-n*3.2));const A=a(this.pos.x,this.pos.z)+2.2;this.pos.y<A&&(this.pos.y=A);const T=e.x+v*this.cfg.lookAhead,L=e.y+this.cfg.lookUp+(c?3:0),b=e.z+g*this.cfg.lookAhead;this.init||this.look.set(T,L,b),this.look.lerp(new D(T,L,b),1-Math.exp(-n*5)),this.init=!0,this.shake=Math.max(0,this.shake-n*1.8);const M=e.onGround?xt(e.gs/70,0,1)*.05:0,P=this.shake*.5+M+r*.05;t.position.set(this.pos.x+P*Be(s*17,1),this.pos.y+P*Be(s*21,2)+r*.25*Be(s*.9,3),this.pos.z+P*.5*Be(s*19,4)),t.up.set(Math.sin(this.roll)*Math.cos(this.yaw),Math.cos(this.roll),Math.sin(this.roll)*Math.sin(this.yaw)),t.lookAt(this.look)}}const Xv=["Chase","Runway side","Tower","Runway front","Landing gear","Wing","Overhead","Tracking"],qv=new D;class Yv{constructor(){w(this,"view","Runway side");w(this,"pos",new D);w(this,"look",new D);w(this,"init",!1);w(this,"spotZ",-420)}reset(){this.init=!1}update(t,e,n,s){const r=Math.sin(e.heading),a=-Math.cos(e.heading),o=Math.cos(e.heading),l=Math.sin(e.heading),c=this.pos,h=this.look,f=Math.min(1,t.aspect);let d=38,u=!1,m=1;const v=qv.set(e.x,e.y,e.z);switch(this.view){case"Chase":c.set(e.x-r*52,e.y+11,e.z-a*52),h.set(e.x+r*140,e.y+5,e.z+a*140);break;case"Runway side":{c.set(-70,2.1,this.spotZ),h.copy(v),h.y-=1;const g=c.distanceTo(v);d=xt(2*Math.atan(21/g/f)*180/Math.PI,3,70),u=!0;break}case"Tower":{c.set(-340,40.5,-640),h.copy(v),d=xt(2*Math.atan(26/c.distanceTo(v)/f)*180/Math.PI,2.5,40),u=!0;break}case"Runway front":{c.set(.6,1.6,Math.min(-650,e.z-420)),h.copy(v),d=xt(2*Math.atan(30/c.distanceTo(v)/f)*180/Math.PI,4,40),u=!0;break}case"Landing gear":c.set(e.x+o*8.5-r*3.5,e.y-2.3,e.z+l*8.5-a*3.5),h.set(e.x+o*1.5-r*1.5,e.y-3.2,e.z+l*1.5-a*1.5),d=44,m=.3,u=!0;break;case"Wing":c.set(e.x+o*2.6+r*3.5,e.y+1.1-e.roll*2.6,e.z+l*2.6+a*3.5),h.set(e.x+o*16-r*30,e.y-4-e.roll*16,e.z+l*16-a*30),d=62,m=.3,u=!0;break;case"Overhead":c.set(e.x-r*8,e.y+85,e.z-a*8),h.set(e.x+r*10,e.y,e.z+a*10),d=36;break;case"Tracking":{const g=s*.12+.6;c.set(e.x+Math.cos(g)*58,Math.max(e.y+6+5*Math.sin(s*.2),3),e.z+Math.sin(g)*58),h.copy(v),d=34;break}}u||!this.init?(t.position.copy(c),this.init=!0):t.position.lerp(c,1-Math.exp(-n*6)),t.position.y<1.2&&(t.position.y=1.2),(Math.abs(t.fov-d)>.01||t.near!==m)&&(t.fov=d,t.near=m,t.updateProjectionMatrix()),t.up.set(0,1,0),t.lookAt(h)}}class $v{constructor(t){w(this,"calibrated",!1);w(this,"needsRecalibration",!1);this.motion=t;const e=()=>{this.calibrated&&(this.needsRecalibration=!0)};window.addEventListener("orientationchange",e),screen.orientation?.addEventListener?.("change",e)}async calibrate(){const t=await this.motion.requestPermission();return t==="active"&&(this.motion.calibrate(),this.calibrated=!0,this.needsRecalibration=!1),t}recalibrate(){return this.motion.status!=="active"?!1:(this.motion.calibrate(),this.calibrated=!0,this.needsRecalibration=!1,!0)}}class Zv{constructor(){w(this,"roll",0);w(this,"pitch",0);w(this,"active",!1);w(this,"keys",new Set);w(this,"onAction",()=>{});window.addEventListener("keydown",t=>{if(t.target?.tagName==="INPUT")return;const e=t.key.length===1?t.key.toLowerCase():t.key;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e)&&t.preventDefault(),!t.repeat&&(this.keys.add(e),e==="r"?this.onAction("restart"):e==="p"||e==="Escape"?this.onAction("pause"):e==="c"?this.onAction("camera"):e==="`"&&this.onAction("dev"),["a","d","w","s","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&(this.active=!0))}),window.addEventListener("keyup",t=>this.keys.delete(t.key.length===1?t.key.toLowerCase():t.key)),window.addEventListener("blur",()=>this.keys.clear())}update(t){const e=(...a)=>a.some(o=>this.keys.has(o)),n=(e("d","ArrowRight")?1:0)-(e("a","ArrowLeft")?1:0),s=(e("s","ArrowUp")?1:0)-(e("w","ArrowDown")?1:0),r=(a,o)=>{const l=o===0?3.2:1.7;return xt(a+xt(o-a,-l*t,l*t),-1,1)};this.roll=r(this.roll,n),this.pitch=r(this.pitch,s*.8)}}function nl(i,t){return[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]]}function Kv(i,t,e,n){const s=t*Dt,r=i*Dt,a=-e*Dt,o=Math.cos(s/2),l=Math.cos(r/2),c=Math.cos(a/2),h=Math.sin(s/2),f=Math.sin(r/2),d=Math.sin(a/2);let u=[h*l*c+o*f*d,o*f*c-h*l*d,o*l*d-h*f*c,o*l*c+h*f*d];u=nl(u,[-Math.SQRT1_2,0,0,Math.SQRT1_2]);const m=-n*Dt/2;return nl(u,[0,0,Math.sin(m),Math.cos(m)])}function jv(i){const t=-i[0],e=-i[1],n=-i[2],s=i[3];return[2*(t*e-s*n),1-2*(t*t+n*n),2*(e*n+s*t)]}function Jv(i){return{roll:-Math.asin(Math.max(-1,Math.min(1,i[0]))),pitch:-Math.atan2(i[2],i[1])}}function Qv(i,t){return nl([-i[0],-i[1],-i[2],i[3]],t)}function lh(i,t,e,n){const s=Math.abs(i);if(s<=t)return 0;const r=Math.min(1,(s-t)/(e-t)*n);return Math.sign(i)*(.6*r+.4*r*r*r)}function t_(){const i=screen.orientation;if(i&&typeof i.angle=="number")return i.angle;const t=window.orientation;return typeof t=="number"?(t+360)%360:0}class e_{constructor(){w(this,"status","unknown");w(this,"sensitivity",1);w(this,"invertPitch",!1);w(this,"rollDeg",0);w(this,"pitchDeg",0);w(this,"samples",0);w(this,"q",[0,0,0,1]);w(this,"neutralQ",[0,0,0,1]);w(this,"rawRoll",0);w(this,"rawPitch",0);w(this,"fRoll",0);w(this,"fPitch",0);w(this,"nRoll",0);w(this,"nPitch",0);w(this,"lastT",0);w(this,"rejected",0);w(this,"listening",!1);w(this,"simulated",!1);w(this,"onEvent",t=>{this.simulated||t.beta===null||t.gamma===null||this.ingest(t.alpha??0,t.beta,t.gamma,t_(),performance.now()/1e3)})}get supported(){return typeof window<"u"&&"DeviceOrientationEvent"in window}async requestPermission(){if(!this.supported)return this.status="unsupported";const t=DeviceOrientationEvent;try{if(typeof t.requestPermission=="function"&&await t.requestPermission()!=="granted")return this.status="denied"}catch{return this.status="denied"}this.listening||(window.addEventListener("deviceorientation",this.onEvent,!0),this.listening=!0),this.status!=="active"&&(this.status="waiting");const e=this.samples;return await new Promise(n=>setTimeout(n,900)),this.samples===e&&!this.simulated?this.status="unsupported":this.status="active"}ingest(t,e,n,s,r){this.q=Kv(t,e,n,s);const a=Jv(jv(this.q)),o=a.roll/Dt,l=a.pitch/Dt;if(this.samples>0&&this.rejected<3&&(Math.abs(o-this.rawRoll)>pi.spikeDeg||Math.abs(l-this.rawPitch)>pi.spikeDeg)){this.rejected++;return}this.rejected=0,this.rawRoll=o,this.rawPitch=l;const c=this.samples?Math.min(.1,Math.max(.001,r-this.lastT)):1;this.lastT=r;const h=this.samples?1-Math.exp(-c/pi.smoothingTau):1;this.fRoll+=(o-this.fRoll)*h,this.fPitch+=(l-this.fPitch)*h,this.samples++,this.status==="waiting"&&(this.status="active"),this.rollDeg=this.fRoll-this.nRoll,this.pitchDeg=n_(this.fPitch-this.nPitch)}calibrate(){this.neutralQ=[...this.q],this.fRoll=this.rawRoll,this.fPitch=this.rawPitch,this.nRoll=this.fRoll,this.nPitch=this.fPitch,this.rollDeg=this.pitchDeg=0}relative(){return Qv(this.neutralQ,this.q)}read(){const t=lh(this.pitchDeg,pi.deadZoneDeg,pi.pitchRangeDeg,this.sensitivity);return{roll:lh(this.rollDeg,pi.deadZoneDeg,pi.rollRangeDeg,this.sensitivity),pitch:this.invertPitch?-t:t}}simulate(t){this.simulated=t,t&&(this.status="active")}dispose(){this.listening&&window.removeEventListener("deviceorientation",this.onEvent,!0),this.listening=!1}}function n_(i){return((i+180)%360+360)%360-180}class i_{constructor(t){w(this,"roll",0);w(this,"pitch",0);w(this,"invertPitch",!1);w(this,"el");w(this,"knob");w(this,"id",null);w(this,"ox",0);w(this,"oy",0);w(this,"radius",70);w(this,"enabled",!1);w(this,"down",t=>{!this.enabled||this.id!==null||t.target.closest("button, .panel, input, select")||(this.id=t.pointerId,this.ox=t.clientX,this.oy=t.clientY,this.el.style.left=this.ox+"px",this.el.style.top=this.oy+"px",this.el.style.display="block",this.el.classList.remove("idle"),t.preventDefault())});w(this,"move",t=>{if(t.pointerId!==this.id)return;let e=t.clientX-this.ox,n=t.clientY-this.oy;const s=Math.hypot(e,n);s>this.radius&&(e*=this.radius/s,n*=this.radius/s),this.knob.style.transform=`translate(calc(-50% + ${e}px), calc(-50% + ${n}px))`;const r=o=>Math.sign(o)*Math.pow(Math.abs(o),1.4);this.roll=xt(r(e/this.radius),-1,1);const a=xt(r(n/this.radius),-1,1);this.pitch=this.invertPitch?-a:a});w(this,"up",t=>{t.pointerId===this.id&&this.release()});this.host=t,this.el=document.createElement("div"),this.el.className="joystick",this.knob=document.createElement("div"),this.knob.className="joystick-knob",this.el.appendChild(this.knob),t.appendChild(this.el),t.addEventListener("pointerdown",this.down),window.addEventListener("pointermove",this.move),window.addEventListener("pointerup",this.up),window.addEventListener("pointercancel",this.up)}setEnabled(t){this.enabled=t,t||this.release(),this.el.classList.toggle("idle",t),t&&this.id===null&&this.park()}park(){this.el.style.left=`calc(100% - ${this.radius+46}px - env(safe-area-inset-right))`,this.el.style.top=`calc(100% - ${this.radius+40}px - env(safe-area-inset-bottom))`,this.el.style.display=this.enabled?"block":"none",this.knob.style.transform="translate(-50%, -50%)"}release(){this.id=null,this.roll=this.pitch=0,this.el.classList.add("idle"),this.park()}dispose(){this.host.removeEventListener("pointerdown",this.down),window.removeEventListener("pointermove",this.move),window.removeEventListener("pointerup",this.up),window.removeEventListener("pointercancel",this.up),this.el.remove()}}class s_{constructor(t){w(this,"motion",new e_);w(this,"keyboard",new Zv);w(this,"touch");w(this,"calibration");w(this,"mode","touch");this.touch=new i_(t),this.calibration=new $v(this.motion)}setMode(t){this.mode=t}setFlying(t){this.touch.setEnabled(t&&this.mode!=="motion")}setOptions(t){this.motion.sensitivity=t.sensitivity,this.motion.invertPitch=t.invertPitch,this.touch.invertPitch=t.invertPitch}read(t){this.keyboard.update(t);let e=this.keyboard.pitch,n=this.keyboard.roll;if(this.mode==="motion"&&this.motion.status==="active"){const s=this.motion.read();e+=s.pitch,n+=s.roll}else e+=this.touch.pitch,n+=this.touch.roll;return{pitch:Math.max(-1,Math.min(1,e)),roll:Math.max(-1,Math.min(1,n)),throttle:null}}}function bi(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function il(i,t,e,n){const s=Math.floor(i),r=Math.floor(t),a=i-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=v=>(v%e+e)%e,f=bi(h(s),h(r),n),d=bi(h(s+1),h(r),n),u=bi(h(s),h(r+1),n),m=bi(h(s+1),h(r+1),n);return f+(d-f)*l+(u-f)*c+(f-d-u+m)*l*c}function gs(i,t,e,n,s){let r=0,a=.5,o=0;for(let l=0;l<n;l++)r+=a*il(i,t,e,s+l),o+=a,a*=.5,i*=2,t*=2,e*=2;return r/o}function Il(i,t,e){const n=new Uint8Array(i*i*4);for(let r=0;r<i;r++)for(let a=0;a<i;a++)t(a,r,n,(r*i+a)*4);const s=new or(n,i,i,Xe);return s.wrapS=s.wrapT=er,s.magFilter=$e,s.minFilter=Tn,s.generateMipmaps=!0,s.anisotropy=8,e&&(s.colorSpace=ze),s.needsUpdate=!0,s}function r_(){return Il(256,(t,e,n,s)=>{const r=gs(t/256*16,e/256*16,16,4,11),a=bi(t,e,5)*.25;n[s]=Math.min(255,(r*.85+a)*255),n[s+1]=gs(t/256*4,e/256*4,4,4,23)*255,n[s+2]=gs(t/256*32,e/256*32,32,2,31)*255,n[s+3]=255},!1)}function a_(){const t=new Float32Array(65536);for(let e=0;e<256;e++)for(let n=0;n<256;n++){const s=n/256,r=e/256;let a=gs(s*8,r*8,8,5,41);a+=.45*(1-Math.abs(2*il(s*16+a*1.5,r*16,16,7)-1)),a+=.2*(1-Math.abs(2*il(s*32,r*32+a,32,9)-1)),t[e*256+n]=a}return Il(256,(e,n,s,r)=>{const a=t[n*256+(e+1)%256]-t[n*256+(e+256-1)%256],o=t[(n+1)%256*256+e]-t[(n+256-1)%256*256+e],l=-a*9,c=-o*9,h=Math.hypot(l,c,1);s[r]=l/h*127+128,s[r+1]=c/h*127+128,s[r+2]=1/h*127+128,s[r+3]=255},!1)}function tr(i,t,e){return Il(512,(s,r,a,o)=>{const l=gs(s/512*4,r/512*4,4,4,e),c=bi(s,r,e+3),h=bi(s>>1,r>>1,e+9)>.93?26:0,f=s%128<2?-10:0,d=i+(l-.5)*t*2.2+(c-.5)*t+h+f;a[o]=d*.98,a[o+1]=d,a[o+2]=d*1.03,a[o+3]=255},!0)}function o_(){return Xn(256,1024,(i,t,e)=>{i.clearRect(0,0,t,e);const n=Rn(77);for(let s=0;s<520;s++){const r=n()<.5?-1:1,a=t/2+r*(t*.11+(n()-.5)*t*.09)+(n()-.5)*t*.22*n(),o=Math.pow(n(),1.6)*e*.85,l=40+n()*240,c=i.createLinearGradient(0,e-o,0,e-o-l),h=.05+n()*.12;c.addColorStop(0,"rgba(8,8,9,0)"),c.addColorStop(.15,`rgba(8,8,9,${h})`),c.addColorStop(1,"rgba(8,8,9,0)"),i.fillStyle=c,i.fillRect(a-1.6,e-o-l,2.2+n()*2.4,l)}})}function l_(){const t=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){const r=s/128-.5,a=n/128-.5,o=Math.hypot(r,a)*2,l=gs(s/128*4,n/128*4,4,4,53);let c=1-o-(.5-l)*1.1;c=Math.max(0,Math.min(1,c*3.2));const h=(n*128+s)*4;t[h]=t[h+1]=t[h+2]=255,t[h+3]=c*c*(3-2*c)*255}const e=new or(t,128,128,Xe);return e.magFilter=$e,e.minFilter=Tn,e.generateMipmaps=!0,e.needsUpdate=!0,e}function _u(){return Xn(64,64,(i,t)=>{const e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)},!1)}function c_(){return Xn(256,128,(i,t,e)=>{i.fillStyle="#31506b",i.fillRect(0,0,t,e);const n=Rn(5);for(let s=0;s<16;s++)for(let r=0;r<4;r++){const a=30+n()*26;i.fillStyle=`hsl(${205+n()*12},${32+n()*14}%,${a}%)`,i.fillRect(s*16+1,r*32+2,14,28)}i.fillStyle="#c9ced4";for(let s=0;s<=4;s++)i.fillRect(0,s*32-1,t,2.5)})}function no(i,t,e){return Xn(128,64,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.fillStyle=t,n.font="bold 46px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,s/2,r/2+3)})}function h_(i){return Xn(512,512,(t,e,n)=>{t.clearRect(0,0,e,n),t.fillStyle="#eceae4",t.font='900 440px "Arial Narrow", "Helvetica Neue", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.save(),t.translate(e/2,n/2+20),t.scale(.86,1.12),t.fillText(i,0,0),t.restore();const s=Rn(i.length*31+7);t.globalCompositeOperation="destination-out";for(let r=0;r<900;r++)t.fillStyle=`rgba(0,0,0,${s()*.35})`,t.fillRect(s()*e,s()*n,2+s()*7,1+s()*3)})}const mi=160;class u_{constructor(){w(this,"points");w(this,"pos",new Float32Array(mi*3));w(this,"vel",new Float32Array(mi*3));w(this,"data",new Float32Array(mi*3));w(this,"life",new Float32Array(mi));w(this,"maxLife",new Float32Array(mi));w(this,"next",0);w(this,"uniforms",{uMap:{value:_u()},uScale:{value:600},uColor:{value:new It(14211286)}});const t=new pe;t.setAttribute("position",new de(this.pos,3)),t.setAttribute("aData",new de(this.data,3)),this.points=new Ml(t,new Te({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aData; uniform float uScale; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = min(aData.x * uScale / max(-mv.z, 1.0), 420.0); vA = aData.y; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uMap; uniform vec3 uColor; varying float vA;
        void main(){ float a = texture2D(uMap, gl_PointCoord).a * vA; if (a < 0.004) discard; gl_FragColor = vec4(uColor * 1.6, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.points.frustumCulled=!1,this.points.renderOrder=6}burst(t,e,n,s,r=!1){const a=Math.round(5+16*s);for(let o=0;o<a;o++){const l=this.next;this.next=(this.next+1)%mi,this.pos.set([t.x+(Math.random()-.5)*.8,t.y+Math.random()*.3,t.z+(Math.random()-.5)*1.2],l*3),this.vel.set([e*.25+(Math.random()-.5)*2.5,.6+Math.random()*(r?3.5:1.6),n*.25+(Math.random()-.5)*2.5],l*3),this.maxLife[l]=this.life[l]=(r?.7:1.6)+Math.random()*(.8+s),this.data[l*3]=(r?.7:1.1)+s*1.6}}update(t,e,n){this.uniforms.uScale.value=e,this.uniforms.uColor.value.set(n?13161176:14342356);for(let s=0;s<mi;s++){if(this.life[s]<=0){this.data[s*3+1]=0;continue}this.life[s]-=t;const r=1-this.life[s]/this.maxLife[s],a=Math.exp(-t*2.2);this.vel[s*3]*=a,this.vel[s*3+2]*=a,this.vel[s*3+1]*=Math.exp(-t*.8);for(let o=0;o<3;o++)this.pos[s*3+o]+=this.vel[s*3+o]*t;this.data[s*3]+=t*2.6,this.data[s*3+1]=.42*Math.min(1,r*9)*(1-r)*(1-r)}this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("aData").needsUpdate=!0}}const $r=1400;class d_{constructor(){w(this,"lines");w(this,"seeds",new Float32Array($r*3));w(this,"arr",new Float32Array($r*6));for(let e=0;e<$r*3;e++)this.seeds[e]=Math.random();const t=new pe;t.setAttribute("position",new de(this.arr,3)),this.lines=new Tg(t,new iu({color:13622246,transparent:!0,opacity:.26,depthWrite:!1})),this.lines.frustumCulled=!1,this.lines.visible=!1,this.lines.renderOrder=7}update(t,e,n,s,r,a){if(this.lines.visible=a>0,!this.lines.visible)return;const o=46,l=-n*.6,c=-9-s,h=-r*.6,f=1/Math.hypot(l,c,h),d=.7+Math.hypot(l,h)*.014;for(let u=0;u<$r;u++){const m=this.seeds,v=x=>(x%o+o)%o-o/2,g=v(m[u*3]*o+l*t-e.x)+e.x,p=v(m[u*3+1]*o+c*t-e.y)+e.y,y=v(m[u*3+2]*o+h*t-e.z)+e.z;this.arr.set([g,p,y,g-l*f*d,p-c*f*d,y-h*f*d],u*6)}this.lines.geometry.getAttribute("position").needsUpdate=!0}}function f_(i){for(const[t,e]of Bn.ratings)if(i>=t)return e;return"ROUGH LANDING"}function p_(i,t,e){if(t.failure||!i)return{total:0,rating:t.failure??"NO LANDING",failed:!0,categories:[],penalties:[],feedback:[t.failureDetail??"The aircraft did not land on the runway."],touchdown:i,flags:t};const n=Math.abs(i.vsFpm),s=Math.abs(i.offsetM),r=e.vRef/fe,a=Math.max(r-i.speedKt,i.speedKt-(r+Bn.speedWindowKt),0),o=i.pitchDeg>=1.5&&i.pitchDeg<=7.5?2:Math.max(0,2-.6*Math.min(Math.abs(i.pitchDeg-1.5),Math.abs(i.pitchDeg-7.5))),l=[{key:"smooth",label:"Landing smoothness",points:is(n,Bn.smoothness),max:35},{key:"centre",label:"Centreline accuracy",points:is(s,Bn.centreline),max:25},{key:"zone",label:"Touchdown zone",points:is(i.distanceM,Bn.zone),max:15},{key:"heading",label:"Heading alignment",points:is(Math.abs(i.headingErrDeg),Bn.heading),max:10},{key:"speed",label:"Landing speed",points:is(a,Bn.speed),max:10},{key:"attitude",label:"Wings level and pitch",points:is(Math.abs(i.bankDeg),Bn.bank)+o,max:5}],c=[];t.bounces>0&&c.push({label:t.bounces>1?"Multiple bounces":"Bounced landing",points:Math.min(16,8*t.bounces)}),n>400&&c.push({label:"Hard touchdown",points:Math.min(15,(n-400)/15)}),t.noseFirst&&c.push({label:"Nose wheel touched first",points:15}),t.tailStrike&&c.push({label:"Tail strike",points:25}),t.excursion&&c.push({label:"Left the runway",points:20}),t.heldUpTraffic&&c.push({label:"Flight behind had to go around",points:10}),i.distanceM>900&&c.push({label:"Long landing",points:Math.min(15,5+(i.distanceM-900)/50)}),Math.abs(i.bankDeg)>6&&c.push({label:"Excessive bank",points:Math.min(10,(Math.abs(i.bankDeg)-6)*2)}),i.pitchDeg>9&&c.push({label:"Excessive pitch",points:Math.min(8,(i.pitchDeg-9)*3)});let h=l.reduce((f,d)=>f+d.points,0)-c.reduce((f,d)=>f+d.points,0);return h=Math.max(0,Math.min(100,Math.round(h))),{total:h,rating:f_(h),failed:!1,categories:l,penalties:c,feedback:m_(i,t,l,a,r),touchdown:i,flags:t}}function m_(i,t,e,n,s){const r=[],a=Math.abs(i.vsFpm),o=i.offsetM>0?"right":"left",l=c=>{const h=e.find(f=>f.key===c);return h.max-h.points};return t.bounces&&r.push("The aircraft bounced. Hold a steady nose-up attitude instead of pulling harder after touchdown."),t.noseFirst&&r.push("The nose wheel touched first. Raise the nose a little more in the flare so the main wheels land first."),t.tailStrike&&r.push("The tail touched the runway. Flare more gently."),t.heldUpTraffic&&r.push("You landed long with Summit 185 close behind, so it had to go around. Touch down near the white blocks or go around yourself."),t.excursion&&r.push("The aircraft left the runway during rollout. Keep steering along the centreline."),a<=180&&l("smooth")<5?r.push(a<=100?"Your main wheels touched down beautifully.":"Excellent flare."):a>500?r.push("That was a hard touchdown. Start tilting back at about 30 feet to slow the descent."):a>250&&r.push("Firm touchdown. Flare a little earlier and hold it."),i.distanceM>560?r.push(i.speedKt>s+10?"You carried too much speed and floated past the target.":"You raised the nose too early and floated past the target."):i.distanceM<150&&r.push(`You touched down only ${Math.round(i.distanceM)} m past the threshold. Aim for the large white blocks.`),Math.abs(i.offsetM)>2&&r.push(`Your approach was stable, but you touched down ${Math.abs(i.offsetM).toFixed(1)} m ${o} of the centreline.`),Math.abs(i.headingErrDeg)>3&&r.push("The nose was not lined up with the runway. Correct the crosswind slightly earlier."),Math.abs(i.bankDeg)>3&&r.push("Try to keep the wings level through touchdown."),n>5&&r.push(i.speedKt<s?"You were slow at touchdown. Avoid holding the nose up for too long.":"You were fast at touchdown. Avoid diving at the runway."),r.length===0&&r.push("A clean, well-judged landing."),r.slice(0,3)}function xu(i){const t=re.glideDeg;return i>t+.5?4:i>t+.17?3:i>t-.17?2:i>t-.5?1:0}const Ye=-1.6,nn=4107;function Ul(i,t){const e=1-xe(820,1350,Math.abs(i-90)),n=xe(-4100,-3600,t)*(1-xe(40,120,t));return e*n}function ch(i){return 118+46*_n(i/340,3.3,3,nn+5)+26*cr(i/90,9.1,nn+6)}function g_(i,t){const e=_n(t/900,i/900,3,nn+9),n=1-xe(2150+420*e,3150+420*e,Math.abs(i)),s=xe(ch(i),ch(i)+85,t),r=1-xe(6300,7100,t+500*e);return s*n*r}function Mn(i,t){const e=Ul(i,t),n=g_(i,t);if(e>=.9999&&n<=0)return 0;const s=Math.abs(i)+Math.max(0,-t-5200)*.5+Math.max(0,t-6400)*.7,r=xe(1400,4800,s),a=i+900*_n(i/4200,t/4200,2,nn+1),o=t+900*_n(i/4200+5.2,t/4200+1.3,2,nn+2),l=nh(a/5200,o/5200,6,nn+3),c=.72+.28*_n(i/9e3,t/9e3,2,nn+4);let h=6+26*xe(700,2300,s)+13*_n(i/650,t/650,4,nn+7);h+=xe(1100,2700,s)*(80+130*(.5+.5*_n(i/1300,t/1300,4,nn+8)));const f=Math.pow(r,1.25);return h+=f*(480+3e3*l)*c,h+=f*(300*(nh(a/1300,o/1300,4,nn+11)-.42)+55*_n(i/240,t/240,3,nn+12)),h=_e(h,0,e),n>0&&(h=_e(h,-26-10*_n(i/500,t/500,2,nn+10),n)),h}function yu(i,t,e,n){if(e<Ye+1.6||e>1180||n>.5||Math.abs(i-90)<760&&t>-3550&&t<60||Math.abs(i)<95&&t>=60&&t<400)return 0;const s=_n(i/520,t/520,3,nn+20);let r=xe(-.42,-.02,s);r*=1-xe(880,1180,e),r*=1-xe(.3,.5,n);const a=1-xe(1200,3200,Math.hypot(i,t+1200));return xt(r*(.8+.2*a)+.25*a*xe(-.6,0,s),0,1)}const io=re.width/2;function v_(i,t){if(t<=0&&t>=-2800&&Math.abs(i)<=io)return{h:0,surface:"runway"};if(t<=60&&t>=-2860&&Math.abs(i)<=io+7.5)return{h:0,surface:"paved"};if(i>io&&i<180&&(Math.abs(t+62)<20||Math.abs(t+950)<20||Math.abs(t+1400)<20||Math.abs(t+1850)<20||Math.abs(t+2738)<20))return{h:0,surface:"paved"};const e=Mn(i,t);return e<Ye?{h:Ye,surface:"water"}:Ul(i,t)>.98?Math.abs(i-180)<11.5&&t<-40&&t>-2760?{h:0,surface:"paved"}:i>230&&i<430&&t<-520&&t>-1280?{h:0,surface:"paved"}:{h:e,surface:"grass"}:{h:e,surface:e>40?"terrain":"grass"}}const ln=re.length,vn=re.width/2;function Le(i,t,e,n,s,r=1){const a=new pe,o=Math.min(i,e),l=Math.max(i,e),c=Math.min(t,n),h=Math.max(t,n);return a.setAttribute("position",new ee([o,s,h,l,s,h,o,s,c,l,s,h,l,s,c,o,s,c],3)),a.setAttribute("uv",new ee([o/r,h/r,l/r,h/r,o/r,c/r,l/r,h/r,l/r,c/r,o/r,c/r],2)),a.setAttribute("normal",new ee([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),a}class __{constructor(t){w(this,"group",new Ee);w(this,"asphalt");w(this,"papi",[]);w(this,"papiState",-1);w(this,"lights");this.lights=t;const e=_=>({polygonOffset:!0,polygonOffsetFactor:_,polygonOffsetUnits:_*2});this.asphalt=new Kt({map:tr(52,20,3),roughness:.88,metalness:0,envMapIntensity:.6,...e(-1)});const n=new Kt({map:tr(74,16,8),roughness:.92,...e(-.5)}),s=new Kt({color:15131868,map:tr(215,26,12),roughness:.78,...e(-2)}),r=new dn;r.add(Le(-vn-7.5,60,vn+7.5,-ln-60,0,24),n),r.add(Le(-vn,0,vn,-ln,0,22),this.asphalt);const a=(_,R,A,T)=>r.add(Le(_,R,A,T,0,6),s);for(const _ of[0,1]){const R=T=>_===0?-T:-ln+T;for(let T=0;T<6;T++)for(const L of[-1,1])a(L*(2.2+T*3.4),R(6),L*(2.2+T*3.4+1.8),R(36));for(const T of[-1,1])a(T*9,R(re.aimDistance),T*17,R(re.aimDistance+45));const A=[[150,3],[450,2],[600,2],[750,1],[900,1]];for(const[T,L]of A)for(let b=0;b<L;b++)for(const M of[-1,1])a(M*(9+b*3),R(T),M*(9+b*3+1.8),R(T+22.5))}for(let _=-95;_>-ln+95;_-=50)a(-.45,_,.45,_-30);for(const _ of[-1,1])a(_*(vn-1.4),0,_*(vn-.5),-ln);r.build(this.group,{receive:!0});const o=_=>new Kt({map:h_(_),transparent:!0,alphaTest:.35,roughness:.8,...e(-3)}),l=new ae(new yn(21,21),o(re.ident));l.rotation.x=-Math.PI/2,l.position.set(0,0,-58);const c=new ae(new yn(21,21),o("09"));c.rotation.set(-Math.PI/2,0,Math.PI),c.position.set(0,0,-ln+58);const h=new Ci({map:o_(),transparent:!0,depthWrite:!1,...e(-4)}),f=new ae(new yn(34,760),h);f.rotation.x=-Math.PI/2,f.position.set(0,0,-470);const d=new ae(new yn(34,760),h);d.rotation.set(-Math.PI/2,0,Math.PI),d.position.set(0,0,-ln+470);for(const _ of[l,c,f,d])_.receiveShadow=!0,this.group.add(_);const u=16774880,m=3211114,v=16724e3,g=16756768;for(let _=0;_<=ln;_+=60)for(const R of[-1,1])t.add(R*(vn+1.5),.4,-_,_>ln-600?g:u,1.25);for(let _=15;_<ln;_+=30)t.add(0,.12,-_,_>ln-300?v:u,.75);for(let _=-vn;_<=vn;_+=3)t.add(_,.3,1.5,m,1.3),t.add(_,.3,-ln-1.5,v,1.3);const p=new Kt({color:14263572,roughness:.6,metalness:.3}),y=new dn;for(let _=60;_<=720;_+=60){const R=2.6+_*.004,A=_===300,T=A?15:3.2;for(let M=-T;M<=T+.01;M+=A?2.5:1.6)t.add(M,R+.25,_,u,1.5);_>300&&t.add(0,R+.6,_,16777215,2.4,.08+(720-_)/60*.11);const L=_<100?0:Ye-3,b=R-L;for(const M of[-.55,.55])for(const P of[-.55,.55])y.add(Wt(.1,b,.1),p,Lt(M,L+b/2,_+P));for(let M=L+3.2;M<R;M+=1.6)y.add(Wt(1.2,.07,.07),p,Lt(0,M,_-.55)),y.add(Wt(1.2,.07,.07),p,Lt(0,M,_+.55)),y.add(Wt(.07,.07,1.2),p,Lt(-.55,M,_)),y.add(Wt(.07,.07,1.2),p,Lt(.55,M,_)),y.add(Wt(1.55,.05,.05),p,Lt(0,M-.8,_-.55,0,0,.8));if(y.add(Wt(T*2+.8,.12,.14),p,Lt(0,R,_)),y.add(Wt(T*1.2+.6,.1,.12),p,Lt(0,R-1.5,_)),A)for(const M of[-13,13])y.add(Wt(.16,b,.16),p,Lt(M,L+b/2,_))}const x=new Kt({color:14729754,roughness:.7});for(let _=0;_<4;_++){const R=-(vn+15+_*9);y.add(Wt(1.1,.5,1.3),x,Lt(R,.55,-300)),y.add(Wt(.12,.5,.12),x,Lt(R,.25,-300)),this.papi.push(t.add(R,.75,-300+.8,16777215,3.2))}y.build(this.group,{cast:!1,receive:!0})}updatePapi(t,e,n){const s=Math.hypot(n+re.aimDistance,t+vn+28),r=xu(Math.atan2(e-.75,Math.max(1,s))/Dt);if(r!==this.papiState){this.papiState=r;for(let a=0;a<4;a++)this.lights.setColor(this.papi[a],a>=4-r?16777215:16718352)}}setWet(t){this.asphalt.roughness=.88-.68*t,this.asphalt.color.setScalar(1-.35*t),this.asphalt.envMapIntensity=.6+1.2*t}}const qs=re.width/2;class x_{constructor(t){w(this,"group",new Ee);w(this,"blocks",[]);w(this,"shadowMesh");w(this,"sock",new Ee);w(this,"movers",[]);w(this,"glass");w(this,"template");const e=B=>({polygonOffset:!0,polygonOffsetFactor:B,polygonOffsetUnits:B*2}),n={taxi:new Kt({map:tr(88,16,21),roughness:.9,...e(-.6)}),apron:new Kt({map:tr(128,14,33),roughness:.9,...e(-.6)}),yellow:new Kt({color:14726165,roughness:.8,...e(-2)}),road:new Kt({color:5000786,roughness:.95,...e(-.6)}),concrete:new Kt({color:13223613,roughness:.85}),white:new Kt({color:15527664,roughness:.6}),grey:new Kt({color:9409948,roughness:.7,metalness:.2}),dark:new Kt({color:2895926,roughness:.7}),glass:new Kt({map:c_(),roughness:.12,metalness:.75,envMapIntensity:1.4,emissive:16762496,emissiveIntensity:0}),cab:new Kt({color:1913922,roughness:.08,metalness:.9,envMapIntensity:1.5}),hangar:new Kt({color:11975874,roughness:.55,metalness:.45}),orange:new Kt({color:15886875,roughness:.6}),red:new Kt({color:13121068,roughness:.6}),blue:new Kt({color:2776476,roughness:.6}),tyre:new Kt({color:1513498,roughness:.95})};n.glass.map.wrapS=n.glass.map.wrapT=er,this.glass=n.glass;const s=new dn,r=(B,pt,G,J,ht,$,at=0)=>{s.add(Wt(J,$,ht),B,Lt(pt,at+$/2,G)),at===0&&this.blocks.push({x:pt,z:G,w:J,d:ht,h:$})},a=180;s.add(Le(a-11.5,-40,a+11.5,-2760,0,20),n.taxi);for(const B of[-62,-950,-1400,-1850,-2738])s.add(Le(qs+7.5,B-14,a-11.5,B+14,0,20),n.taxi),s.add(Le(qs+7.5,B-.15,a,B+.15,0),n.yellow);s.add(Le(a-.15,-40,a+.15,-2760,0),n.yellow),s.add(Le(230,-520,470,-1280,0,26),n.apron);for(const B of[-700,-1100])s.add(Le(a+11.5,B-14,230,B+14,0,20),n.taxi),s.add(Le(a,B-.15,300,B+.15,0),n.yellow);for(const B of[-835,-975])s.add(Le(300,B-.15,440,B+.15,0),n.yellow);s.add(Le(299.85,-700,300.15,-1100,0),n.yellow),s.add(Le(-470,-840,-230,-1090,0,26),n.apron),s.add(Le(-230,-946,-qs-7.5,-974,0,20),n.taxi),s.add(Le(-230,-960.15,-qs-7.5,-959.85,0),n.yellow),s.add(Le(585,-300,597,-1500,0),n.road),s.add(Le(597,-1488,880,-1500,0),n.road),s.add(Le(-250,-560,-238,-840,0),n.road),n.glass.map.repeat.set(4,1),r(n.glass,515,-900,90,280,16),s.add(Wt(104,1.4,296),n.white,Lt(513,17.1,-900,0,0,.045)),s.add(Wt(8,3,296),n.white,Lt(563,19.2,-900)),r(n.concrete,575,-900,30,200,9),r(n.concrete,520,-1075,70,50,11);for(const B of[-800,-870,-940,-1010])s.add(Wt(40,2.9,3.2),n.white,Lt(450,5.2,B)),s.add(ye(2.6,2.6,3.3,12),n.white,Lt(430,5.2,B)),s.add(Wt(9,2.7,3),n.white,Lt(424,5,B+5,0,.9,0)),s.add(Wt(.6,3.8,.6),n.grey,Lt(430,1.9,B)),s.add(Wt(.6,3.8,.6),n.grey,Lt(452,1.9,B));for(const B of[-560,-720,-900,-1080,-1240])s.add(ye(.28,.4,26,8),n.grey,Lt(474,13,B)),s.add(Wt(1.2,1.6,5),n.dark,Lt(473.4,26.4,B)),t.add(473,26,B,16773590,5);const l=-340,c=-640;s.add(ye(3.6,5.2,34,10),n.concrete,Lt(l,17,c)),s.add(ye(7.4,4.2,3.4,12),n.concrete,Lt(l,35.6,c)),s.add(ye(7.2,6.6,4.2,12),n.cab,Lt(l,39.4,c)),s.add(ye(8.2,8.2,.7,12),n.white,Lt(l,41.8,c)),s.add(ye(.12,.12,9,6),n.grey,Lt(l,46.5,c)),s.add(ye(.08,.08,5,6),n.grey,Lt(l+2.5,44.5,c+1)),s.add(Wt(3.4,.5,.9),n.white,Lt(l-2,43.2,c-2)),this.blocks.push({x:l,z:c,w:9,d:9,h:41}),t.add(l,51.2,c,16722458,2.2),r(n.concrete,-330,-715,62,34,9),r(n.white,-292,-770,36,24,6),r(n.concrete,-390,-770,44,22,7);for(const B of[-900,-1020]){r(n.hangar,-435,B,62,78,13);const pt=new Ri(130,130,62,16,1,!0,Math.PI/2-.305,.61);pt.rotateZ(Math.PI/2),s.add(pt,n.hangar,Lt(-435,-111,B)),s.add(Wt(.4,11,60),n.dark,Lt(-403.8,5.5,B))}const h=(B,pt,G,J,ht)=>{const $=(Rt,At,zt)=>new Jt().makeRotationY(J).setPosition(pt,0,G).multiply(Lt(Rt,At,zt)),at=(Rt,At)=>{for(const zt of[-1,1])for(const tt of[-1,1])B.add(ye(.45,.45,.35,10),n.tyre,$(zt*At/2,.45,tt*Rt/2.6).multiply(Lt(0,0,0,0,0,Math.PI/2)))};if(ht==="fuel"){B.add(Wt(2.5,2.4,2.4),n.white,$(0,1.9,-3.6));const Rt=ye(1.25,1.25,6.4,12);Rt.rotateX(Math.PI/2),B.add(Rt,n.orange,$(0,2.1,1)),B.add(Wt(2.4,.4,9.4),n.dark,$(0,.75,-.2)),at(9,2.5)}else ht==="tug"?(B.add(Wt(2.2,1,4.2),n.white,$(0,.95,0)),B.add(Wt(1.6,.9,1.4),n.dark,$(0,1.8,.8)),at(3.6,2.2)):ht==="van"?(B.add(Wt(2,1.9,4.8),n.white,$(0,1.35,0)),B.add(Wt(1.9,.7,1.4),n.dark,$(0,1.85,-1.4)),B.add(Wt(1.2,.25,.5),n.orange,$(0,2.4,0)),at(4,2)):ht==="cart"?(B.add(Wt(1.6,.25,2.8),n.grey,$(0,.6,0)),B.add(Wt(1.5,1.1,2.6),n.blue,$(0,1.3,0)),at(2.4,1.6)):(B.add(Wt(2.2,1.2,5.6),n.white,$(0,1,0)),B.add(Wt(1.8,.3,6.6),n.grey,$(0,3.1,-.6).multiply(Lt(0,0,0,.5,0,0))),at(5,2.2))};h(s,392,-812,.3,"fuel"),h(s,388,-998,-.2,"fuel"),h(s,372,-835,Math.PI/2,"tug"),h(s,418,-858,1.2,"stairs"),h(s,404,-952,.6,"van");for(let B=0;B<4;B++)h(s,398+B*3.4,-988+B%2*.4,Math.PI/2,B===0?"tug":"cart");for(let B=0;B<5;B++)h(s,455,-620-B*6,Math.PI/2,B%2?"van":"cart");h(s,-300,-880,.4,"van");const f=new Map,d=(B,pt,G,J,ht="#111",$="#f2c21a")=>{const at=B+$;f.has(at)||f.set(at,new Kt({map:no(B,ht,$),roughness:.6,emissive:16777215,emissiveMap:no(B,ht,$),emissiveIntensity:.25})),s.add(Wt(J,J*.5,.25),f.get(at),Lt(pt,J*.25+.35,G)),s.add(Wt(.1,.4,.1),n.dark,Lt(pt-J*.3,.2,G)),s.add(Wt(.1,.4,.1),n.dark,Lt(pt+J*.3,.2,G))};["A1","A2","A3","A4"].forEach((B,pt)=>d(B,qs+16,[-62,-950,-1850,-2738][pt]+20,2.4)),d("27-09",a-22,-40,3.2,"#fff","#c22");for(let B=1;B<=8;B++)d(String(9-B),-36.5,-B*300,1.7,"#fff","#111");const u=-560,m=720,v=28,g=-3480,p=new Ci({color:10133670,transparent:!0,opacity:.3,side:De,depthWrite:!1}),y=[],x=(B,pt,G,J)=>{const ht=Math.hypot(G-B,J-pt),$=new yn(ht,2.4),at=new ae($,p);at.position.set((B+G)/2,1.2,(pt+J)/2),at.rotation.y=Math.atan2(pt-J,G-B),this.group.add(at);for(let Rt=0;Rt<=ht;Rt+=30)y.push(B+(G-B)*Rt/ht,pt+(J-pt)*Rt/ht)};x(u,v,-90,v),x(90,v,m,v),x(m,v,m,g),x(m,g,u,g),x(u,g,u,v);const _=new ms(Wt(.12,2.6,.12),n.grey,y.length/2),R=new Jt;for(let B=0;B<y.length/2;B++)_.setMatrixAt(B,R.makeTranslation(y[B*2],1.3,y[B*2+1]));this.group.add(_),s.build(this.group,{cast:!1,receive:!0});const A=new ae(ye(.09,.12,6.5,8),n.white);A.position.set(-78,3.25,-255),this.group.add(A);const T=new Ri(.2,.5,3.4,12,4,!0);T.rotateX(Math.PI/2),T.translate(0,0,1.75);const L=no("","#fff","#f26a1b"),M=L.image.getContext("2d");M.fillStyle="#fff";for(let B=0;B<3;B++)M.fillRect(0,8+B*22,128,10);const P=new ae(T,new Kt({map:L,side:De,roughness:.8}));this.sock.add(P),this.sock.position.set(-78,6.3,-255),this.group.add(this.sock);const O=kv(vu());this.template=O,O.position.set(408,3.53,-835),O.rotation.y=-Math.PI/2;const z=O.clone();z.position.set(408,3.53,-975);const q=O.clone();q.rotation.y=Math.PI,this.group.add(O,z,q),this.movers.push({obj:q,update:B=>q.position.set(a,3.53,-2600+B*7%2300)});for(const[B,pt]of[[0,9],[140,6]]){const G=new Ee,J=new dn;h(J,0,0,0,B?"tug":"van"),J.build(G),this.group.add(G),this.movers.push({obj:G,update:ht=>{const $=(ht*pt+B)%1400,at=$<700;G.position.set(at?250:262,0,at?-560-$:-1260+($-700)),G.rotation.y=at?0:Math.PI}})}const Z=Rn(606),H=[];for(const[B,pt,G,J]of[[1650,-1900,70,420],[-1750,-2700,50,380],[1250,-4300,40,350]])for(let ht=0;ht<G;ht++){const $=B+(Z()-.5)*2*J,at=pt+(Z()-.5)*2*J;H.push($,Mn($,at),at,Z()),Z()<.6&&t.add($,Mn($,at)+5,at,16760944,1.6)}const Q=Wt(1,1,1);Q.translate(0,.5,0);const V=new ms(Q,new Kt({roughness:.8}),H.length/4),ct=new lr(.75,.55,4);ct.rotateY(Math.PI/4),ct.translate(0,1.27,0);const ft=new ms(ct,new Kt({color:6962736,roughness:.85}),H.length/4),Et=new It;for(let B=0;B<H.length/4;B++){const pt=H[B*4+3];R.compose(new D(H[B*4],H[B*4+1]-.3,H[B*4+2]),new Wn().setFromAxisAngle(new D(0,1,0),pt*3),new D(9+pt*6,5+pt*2.5,8+pt*4)),V.setMatrixAt(B,R),ft.setMatrixAt(B,R),V.setColorAt(B,Et.setHSL(.09,.2,.72+.2*pt))}this.group.add(V,ft),this.shadowMesh=new ae(new pe,new Ci({color:659488,transparent:!0,opacity:.42,depthWrite:!1,...e(-5)})),this.group.add(this.shadowMesh);for(let B=-1030;B<=-770;B+=20)t.add(469.5,6+B*7%5,B,16767392,1.5)}makeTraffic(){const t=this.template.clone();return t.rotation.order="YXZ",t}setSun(t,e){const n=[];if(t.y>.05){const s=Math.min(9,1/Math.tan(Math.asin(t.y))),r=-t.x/Math.hypot(t.x,t.z)*s,a=-t.z/Math.hypot(t.x,t.z)*s;for(const o of this.blocks){const l=[];for(const h of[-1,1])for(const f of[-1,1]){const d=o.x+h*o.w/2,u=o.z+f*o.d/2;l.push([d,u],[d+r*o.h,u+a*o.h])}const c=y_(l);for(let h=1;h<c.length-1;h++)n.push(c[0][0],0,c[0][1],c[h+1][0],0,c[h+1][1],c[h][0],0,c[h][1])}}this.shadowMesh.geometry.dispose(),this.shadowMesh.geometry=new pe,this.shadowMesh.geometry.setAttribute("position",new ee(n,3)),this.shadowMesh.visible=n.length>0&&e<.5,this.glass.emissiveIntensity=e?.9:t.y<.2?.35:0}update(t,e,n){for(const r of this.movers)r.update(t);const s=Math.hypot(e,n);this.sock.rotation.set(0,Math.atan2(e,n)+.08*Math.sin(t*2.3),0),this.sock.children[0].rotation.x=Math.max(.06,1.25-s*.2)+.04*Math.sin(t*5.1)}}function y_(i){i=i.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);const t=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]),e=[],n=[];for(const s of i){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=0;)e.pop();e.push(s)}for(const s of i.slice().reverse()){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],s)<=0;)n.pop();n.push(s)}return e.slice(0,-1).concat(n.slice(0,-1))}class M_{constructor(){w(this,"points");w(this,"pos",[]);w(this,"col",[]);w(this,"size",[]);w(this,"uniforms",{uIntensity:{value:1},uScale:{value:600},uFog:{value:0},uTime:{value:0}});w(this,"colorAttr",null);this.points=new Ml(new pe)}add(t,e,n,s,r=1,a=0){const o=new It(s);return this.pos.push(t,e,n),this.col.push(o.r,o.g,o.b),this.size.push(r,a),this.pos.length/3-1}build(){const t=this.points.geometry;t.setAttribute("position",new ee(this.pos,3)),this.colorAttr=new ee(this.col,3),t.setAttribute("color",this.colorAttr),t.setAttribute("aSize",new ee(this.size,2)),t.computeBoundingSphere(),this.points.material=new Te({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:_s,vertexShader:`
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
        }`}),this.points.frustumCulled=!1,this.points.renderOrder=5}setColor(t,e){const n=new It(e);this.colorAttr.setXYZ(t,n.r,n.g,n.b),this.colorAttr.needsUpdate=!0}update(t,e,n,s){this.uniforms.uIntensity.value=t,this.uniforms.uFog.value=e,this.uniforms.uScale.value=n,this.uniforms.uTime.value=s}}class S_{constructor(t,e){w(this,"sun",new uv(16777215,3));w(this,"hemi",new ov(16777215,4473924,1));w(this,"landing",new cv(16773848,0,900,.32,.6,1.2));w(this,"dir",new D(0,1,0));w(this,"envTarget",null);this.scene=t;const n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(e,e),n.camera.near=10,n.camera.far=900;const s=46;n.camera.left=-s,n.camera.right=s,n.camera.top=s,n.camera.bottom=-s,n.bias=-4e-4,n.normalBias=.06,t.add(this.sun,this.sun.target,this.hemi,this.landing,this.landing.target)}apply(t,e){this.dir.copy(e),this.sun.color.set(t.sunColor),this.sun.intensity=t.sunIntensity,this.hemi.color.set(t.hemiSky),this.hemi.groundColor.set(t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.scene.environmentIntensity=t.envIntensity,this.landing.intensity=t.night?26e3:t.rain||t.fogDensity>3e-4?5e3:0}follow(t,e,n){this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(this.dir,420),this.sun.shadow.radius=xt(1+n*.09,1,9);const s=Math.sin(e),r=-Math.cos(e);this.landing.position.set(t.x+s*4,t.y-1.5,t.z+r*4),this.landing.target.position.set(t.x+s*260,t.y-34,t.z+r*260)}captureEnvironment(t,e,n,s){const r=new $h(n,{type:Sn,generateMipmaps:!1}),a=new qh(5,6e4,r);a.position.copy(e);const o=s.map(f=>f.visible);s.forEach(f=>f.visible=!1);const l=this.scene.environment;this.scene.environment=null,a.update(t,this.scene),s.forEach((f,d)=>f.visible=o[d]);const c=new Xo(t),h=c.fromCubemap(r.texture);c.dispose(),r.dispose(),l?.dispose(),this.envTarget?.dispose(),this.envTarget=h,this.scene.environment=h.texture}}class w_{constructor(t){w(this,"group",new Ee);w(this,"sunDir",new D);w(this,"sky");w(this,"skyUniforms",{uZenith:{value:new It},uHorizon:{value:new It},uSun:{value:new D(0,1,0)},uSunColor:{value:new It},uGain:{value:2}});w(this,"veil");w(this,"sun");w(this,"stars");w(this,"clouds");w(this,"cloudUniforms",{uMap:{value:null},uLit:{value:new It},uDark:{value:new It},uFog:{value:new It},uOpacity:{value:1},uSun:{value:new D},uGain:{value:2}});this.sky=new ae(new Es(5e4,32,16),new Te({uniforms:this.skyUniforms,side:ke,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunColor; uniform float uGain; varying vec3 vDir;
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
        }`})),this.group.add(this.sky),this.veil=new ae(new Es(49e3,24,12),new Ci({side:ke,transparent:!0,depthWrite:!1,fog:!1})),this.veil.renderOrder=1,this.group.add(this.veil),this.sun=new nu(new yl({map:_u(),color:16773840,blending:_s,depthWrite:!1,fog:!1,transparent:!0})),this.sun.renderOrder=2,this.group.add(this.sun);const e=Rn(99),n=new Float32Array(700*3);for(let r=0;r<700;r++){const a=e()*Math.PI*2,o=Math.asin(.06+e()*.94);n.set([Math.cos(a)*Math.cos(o)*46e3,Math.sin(o)*46e3,Math.sin(a)*Math.cos(o)*46e3],r*3)}const s=new pe;s.setAttribute("position",new de(n,3)),this.stars=new Ml(s,new su({color:14674175,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1})),this.stars.renderOrder=2,this.group.add(this.stars),this.clouds=this.buildClouds(t),this.group.add(this.clouds)}buildClouds(t){const e=Rn(2027),n=[];for(let h=0;h<t;h++){const f=(e()*1.5-.75)*Math.PI+(e()<.2?Math.PI:0),d=8e3+e()*13e3,u=Math.sin(f)*d,m=-Math.cos(f)*d+500,v=1900+e()*900,g=1100+e()*1900,p=420+e()*520,y=26+Math.floor(e()*22);for(let x=0;x<y;x++){const _=e()*2-1,R=e()*2-1,A=Math.pow(e(),1.5)*(1-.6*(_*_+R*R)/2);n.push({p:new D(u+_*g,v+A*p,m+R*g*.6),s:(360+e()*420)*(1-.35*A),shade:A})}}const s=new D(0,150,2500);n.sort((h,f)=>f.p.distanceToSquared(s)-h.p.distanceToSquared(s));const r=new yn(1,1),a=new Float32Array(n.length);this.cloudUniforms.uMap.value=l_();const o=new Te({uniforms:this.cloudUniforms,transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}),l=new ms(r,o,n.length),c=new Jt;return n.forEach((h,f)=>{c.makeScale(h.s,h.s,h.s).setPosition(h.p),l.setMatrixAt(f,c),a[f]=h.shade}),r.setAttribute("aShade",new Yo(a,1)),l.frustumCulled=!1,l.renderOrder=3,l}apply(t){const e=t.sunElev*Dt,n=t.sunAzim*Dt;this.sunDir.set(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)).normalize();const s=this.skyUniforms;s.uZenith.value.set(t.skyZenith),s.uHorizon.value.set(t.skyHorizon),s.uSun.value.copy(this.sunDir),s.uSunColor.value.set(t.sunColor).multiplyScalar(t.night?.05:1),s.uGain.value=1/t.exposure;const r=this.veil.material;r.color.set(t.veilColor).multiplyScalar(.9/t.exposure),r.opacity=t.overcast,this.veil.visible=t.overcast>.01,this.sun.visible=t.overcast<.5,this.sun.position.copy(this.sunDir).multiplyScalar(44e3),this.sun.scale.setScalar(t.sunElev<12?9e3:6500),this.sun.material.color.set(t.sunColor).multiplyScalar(1.6),this.stars.visible=t.night>.5,this.cloudUniforms.uLit.value.set(t.cloudLit),this.cloudUniforms.uDark.value.set(t.cloudDark),this.cloudUniforms.uFog.value.set(t.fogColor),this.cloudUniforms.uOpacity.value=t.cloudOpacity,this.cloudUniforms.uSun.value.copy(this.sunDir),this.cloudUniforms.uGain.value=1.15/t.exposure,this.clouds.visible=t.cloudOpacity>.01}update(t,e){this.sky.position.set(e.position.x,0,e.position.z),this.veil.position.copy(this.sky.position),this.stars.position.copy(this.sky.position),this.sun.position.copy(this.sunDir).multiplyScalar(44e3).add(this.sky.position),this.clouds.position.x+=2.2*t,this.clouds.position.x>3e3&&(this.clouds.position.x=-3e3)}}const Mu=24e3,hs=.2,b_=i=>Mu*(hs*i+(1-hs)*i*i*i);function hh(i){const t=i/Mu;let e=Math.max(-1,Math.min(1,t));for(let n=0;n<5;n++)e-=(hs*e+(1-hs)*e*e*e-t)/(hs+3*(1-hs)*e*e);return e}const uh=()=>new Promise(i=>setTimeout(i,0));class E_{constructor(){w(this,"mesh");w(this,"n",0);w(this,"h");w(this,"step",3)}sample(t,e){const n=this.n,s=Math.max(0,Math.min(n-1.001,(hh(t)+1)/2*(n-1))),r=Math.max(0,Math.min(n-1.001,(hh(e)+1)/2*(n-1))),a=s|0,o=r|0,l=s-a,c=r-o,h=this.h,f=o*n+a;return(h[f]*(1-l)+h[f+1]*l)*(1-c)+(h[f+n]*(1-l)+h[f+n+1]*l)*c}async build(t,e){this.n=t;const n=this.h=new Float32Array(t*t),s=new Float32Array(t);for(let x=0;x<t;x++)s[x]=b_(x/(t-1)*2-1);let r=performance.now();for(let x=0;x<t;x++){const _=s[x];for(let R=0;R<t;R++)n[x*t+R]=Mn(s[R],_);performance.now()-r>40&&(e(x/t*.55),await uh(),r=performance.now())}const a=new Uint8Array(t*t*4),o=new Uint8Array(t*t*4);for(let x=0;x<t;x++){const _=s[x],R=Math.max(0,x-1),A=Math.min(t-1,x+1);for(let T=0;T<t;T++){const L=s[T],b=Math.max(0,T-1),M=Math.min(t-1,T+1),P=n[x*t+T],O=(n[x*t+M]-n[x*t+b])/(s[M]-s[b]),z=(n[A*t+T]-n[R*t+T])/(s[A]-s[R]),q=1/Math.hypot(O,1,z),Z=-O*q,H=q,Q=-z*q,V=(x*t+T)*4;o[V]=Z*127+128,o[V+1]=H*127+128,o[V+2]=Q*127+128,o[V+3]=255;const ct=1-H,ft=.5+.5*_n(L/95,_/95,3,61),Et=.5+.5*cr(L/21,_/21,62);let B=86+30*ft,pt=118+22*ft,G=56+14*ft;Ul(L,_)>.5&&(B=104+22*ft,pt=132+16*ft,G=66+10*ft);const ht=yu(L,_,P,ct);if(ht>0){const At=Math.min(1,ht*1.1);B+=(26-B)*At,pt+=(48-pt)*At,G+=(30-G)*At}const $=Math.min(1,xe(.2,.4,ct)+.9*xe(900,1250,P));if($>0){const At=84+46*ft;B+=(At*1.04-B)*$,pt+=(At-pt)*$,G+=(At*.95-G)*$}const at=xe(1e3,1420,P+320*(ft-.5))*(1-.8*xe(.36,.62,ct));if(at>0&&(B+=(240-B)*at,pt+=(244-pt)*at,G+=(250-G)*at),P<Ye+2.4){const At=1-xe(Ye+.4,Ye+2.4,P);if(B+=(150-B)*At,pt+=(140-pt)*At,G+=(118-G)*At,P<Ye){const zt=xe(0,6,Ye-P);B+=(20-B)*zt,pt+=(78-pt)*zt,G+=(84-G)*zt}}const Rt=.88+.16*Et;a[V]=Math.min(255,B*Rt),a[V+1]=Math.min(255,pt*Rt),a[V+2]=Math.min(255,G*Rt),a[V+3]=255}performance.now()-r>40&&(e(.55+x/t*.4),await uh(),r=performance.now())}const l=(x,_)=>{const R=new or(x,t,t,Xe);return R.magFilter=$e,R.minFilter=Tn,R.generateMipmaps=!0,R.anisotropy=8,_&&(R.colorSpace=ze),R.needsUpdate=!0,R},c=this.step,h=(t-1)/c+1,f=new Float32Array(h*h*3),d=new Float32Array(h*h*2),u=new Float32Array(h*h*3);for(let x=0;x<h;x++)for(let _=0;_<h;_++){const R=x*h+_,A=x*c*t+_*c;f[R*3]=s[_*c],f[R*3+1]=n[A],f[R*3+2]=s[x*c],d[R*2]=(_*c+.5)/t,d[R*2+1]=(x*c+.5)/t,u[R*3]=(o[A*4]-128)/127,u[R*3+1]=(o[A*4+1]-128)/127,u[R*3+2]=(o[A*4+2]-128)/127}const m=new Uint32Array((h-1)*(h-1)*6);let v=0;for(let x=0;x<h-1;x++)for(let _=0;_<h-1;_++){const R=x*h+_,A=R+1,T=R+h,L=T+1;m[v++]=R,m[v++]=T,m[v++]=A,m[v++]=A,m[v++]=T,m[v++]=L}const g=new pe;g.setAttribute("position",new de(f,3)),g.setAttribute("uv",new de(d,2)),g.setAttribute("normal",new de(u,3)),g.setAttribute("color",new de(new Float32Array(h*h*3).fill(1),3)),g.setIndex(new de(m,1)),g.computeBoundingSphere();const p=new Kt({map:l(a,!0),normalMap:l(o,!1),normalMapType:Nh,vertexColors:!0,roughness:.94,metalness:0,envMapIntensity:.55,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),y=r_();p.onBeforeCompile=x=>{x.uniforms.detailMap={value:y},x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D detailMap;
varying vec3 vWPos;`).replace("#include <map_fragment>",`#include <map_fragment>
          vec3 dA = texture2D(detailMap, vWPos.xz * 0.043).rgb;
          vec3 dB = texture2D(detailMap, vWPos.xz * 0.0037).rgb;
          float dC = texture2D(detailMap, vWPos.xz * 0.31).b;
          diffuseColor.rgb *= (0.5 + 0.75 * dA.r) * (0.74 + 0.52 * dB.g) * (0.78 + 0.44 * dC);`)},this.mesh=new ae(g,p),this.mesh.receiveShadow=!0,this.mesh.name="terrain",e(1)}applySun(t){const e=this.mesh.geometry,n=e.getAttribute("position"),s=e.getAttribute("color"),r=s.array,a=n.array;if(t.y<=.02){r.fill(1),s.needsUpdate=!0;return}for(let o=0;o<n.count;o++){const l=a[o*3],c=a[o*3+1],h=a[o*3+2];let f=1;for(let u=45;u<11e3;u*=1.27){const m=c+t.y*u;if(m>3300)break;const v=(m-this.sample(l+t.x*u,h+t.z*u))/u;if(v<f&&(f=v,v<-.04))break}const d=xe(-.025,.035,f);r[o*3]=.4+.6*d,r[o*3+1]=.43+.57*d,r[o*3+2]=.5+.5*d}s.needsUpdate=!0}}function T_(){const i=[],t=(n,s,r,a)=>{const o=new lr(n,s,6,1,!0).toNonIndexed();o.translate(0,r+s/2,0);const l=o.getAttribute("position").count,c=new Float32Array(l*3),h=o.getAttribute("position");for(let f=0;f<l;f++){const d=(h.getY(f)-r)/s,u=a*(.55+.45*d);c.set([u,u,u],f*3)}o.setAttribute("color",new de(c,3)),i.push(o)};t(.34,.62,.12,.85),t(.25,.52,.42,1),t(.15,.36,.7,1.1);const e=new Ri(.035,.05,.2,5,1,!0).toNonIndexed();return e.translate(0,.1,0),e.setAttribute("color",new de(new Float32Array(e.getAttribute("position").count*3).fill(.5),3)),i.push(e),Pl(i)}function A_(i){const t=new Ee;t.name="vegetation";const e=Rn(8123),n=1500,s=new Map;let r=0;for(let y=0;y<i*14&&r<i;y++){const x=e()<.72,_=(e()*2-1)*(x?2600:5200),R=x?900-e()*5200:7500-e()*15500,A=Mn(_,R);if(A<Ye+1.6)continue;const T=Math.hypot(Mn(_+8,R)-A,Mn(_,R+8)-A)/8,L=1-1/Math.sqrt(1+T*T);if(e()>yu(_,R,A,L))continue;const b=Math.floor(_/n)+","+Math.floor(R/n);s.has(b)||s.set(b,[]),s.get(b).push(_,A-.4,R,15+e()*13,e()),r++}const a=T_(),o=new Kt({vertexColors:!0,roughness:.95,metalness:0,side:De,envMapIntensity:.4}),l=new Jt,c=new Wn,h=new D,f=new D,d=new It,u=new D(0,1,0);for(const y of s.values()){const x=y.length/5,_=new ms(a,o,x);for(let R=0;R<x;R++){const A=y[R*5+3],T=y[R*5+4];f.set(y[R*5],y[R*5+1],y[R*5+2]),c.setFromAxisAngle(u,T*6.28),h.set(A*(.85+.4*T),A,A*(.85+.4*T)),_.setMatrixAt(R,l.compose(f,c,h)),_.setColorAt(R,d.setHSL(.3+.05*T,.36+.12*T,.085+.05*(T*7%1)))}_.computeBoundingSphere(),_.receiveShadow=!1,t.add(_)}const m=new Tl(1,1),v=m.getAttribute("position");for(let y=0;y<v.count;y++){const x=.78+.44*(Math.abs(Math.sin(v.getX(y)*12.9+v.getY(y)*78.2+v.getZ(y)*37.7)*43758.5)%1);v.setXYZ(y,v.getX(y)*x,v.getY(y)*x*.7,v.getZ(y)*x)}m.computeVertexNormals();const g=[];for(let y=0;y<26e3&&g.length<1100*5;y++){const x=(e()*2-1)*2300,_=40+e()*260;if(Math.abs(x)<70&&_<140)continue;const R=Mn(x,_);R<Ye-.9||R>Ye+3.2||g.push(x,R,_,1.2+e()*e()*5.5,e())}const p=new ms(m,new Kt({color:10721932,roughness:.92,flatShading:!0}),g.length/5);for(let y=0;y<g.length/5;y++){const x=g[y*5+4],_=g[y*5+3];f.set(g[y*5],g[y*5+1]-_*.15,g[y*5+2]),c.setFromEuler(new rn(x*.6,x*6.28,x*.4)),h.set(_*(.8+x*.7),_*(.5+x*.5),_),p.setMatrixAt(y,l.compose(f,c,h)),p.setColorAt(y,d.setHSL(.09,.08+.08*x,.42+.2*x))}return p.receiveShadow=!0,t.add(p),t}class C_{constructor(){w(this,"mesh");w(this,"uniforms",{uTime:{value:0},uShallow:{value:new It(3122074)},uDeep:{value:new It(741219)},uNormalMap:{value:null},uDepthMap:{value:null},uRipple:{value:1}});w(this,"material");const a=new Uint8Array(262144);for(let f=0;f<256;f++)for(let d=0;d<256;d++){const u=-4200+(d+.5)/256*8400,m=-200+(f+.5)/256*8400,v=Ye-Mn(u,m),g=(f*256+d)*4;a[g]=Math.max(0,Math.min(255,v/14*255)),a[g+3]=255}const o=new or(a,256,256,Xe);o.magFilter=o.minFilter=$e,o.needsUpdate=!0,this.uniforms.uDepthMap.value=o,this.uniforms.uNormalMap.value=a_();const l=new yn(8400,8400,1,1);l.rotateX(-Math.PI/2),l.translate(0/2,Ye,8e3/2);const c=this.material=new Kt({color:16777215,roughness:.09,metalness:0,envMapIntensity:1.25}),h=this.uniforms;c.onBeforeCompile=f=>{Object.assign(f.uniforms,h),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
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
          normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness + 0.1 * smoothstep(300.0, 6000.0, length(cameraPosition - vWPos));")},this.mesh=new ae(l,c),this.mesh.receiveShadow=!0,this.mesh.name="water"}setColors(t,e,n){this.uniforms.uShallow.value.set(t),this.uniforms.uDeep.value.set(e),this.uniforms.uRipple.value=n}update(t){this.uniforms.uTime.value=t}}const gi={sunElev:36,sunAzim:42,skyZenith:2056132,skyHorizon:11719662,exposure:.43,sunIntensity:9.5,sunColor:16773596,hemiSky:11127039,hemiGround:5661503,hemiIntensity:1.25,envIntensity:1,fogColor:10929898,fogDensity:46e-6,overcast:0,veilColor:10134702,cloudLit:16777215,cloudDark:10465478,cloudOpacity:.95,lights:.55,rain:0,wet:0,night:0,waterShallow:3126182,waterDeep:745332,ripple:1},dh={clear:gi,sunset:{...gi,sunElev:6.5,sunAzim:24,skyZenith:3758236,skyHorizon:16234112,exposure:.6,sunIntensity:7.5,sunColor:16756848,hemiSky:13213864,hemiGround:4866104,hemiIntensity:1.1,fogColor:14725260,fogDensity:5e-5,cloudLit:16765600,cloudDark:9074832,lights:1,waterShallow:4886410,waterDeep:1326933},sunrise:{...gi,sunElev:8,sunAzim:-128,skyZenith:4876968,skyHorizon:15975596,exposure:.6,sunIntensity:7,sunColor:16762010,hemiSky:12628176,hemiGround:4472892,hemiIntensity:1.2,fogColor:14205120,fogDensity:7e-5,cloudLit:16767168,cloudDark:8423592,lights:1},overcast:{...gi,sunElev:42,sunIntensity:2.2,sunColor:15265525,hemiSky:13620958,hemiGround:5659730,hemiIntensity:3,envIntensity:.6,exposure:.55,fogColor:11121339,fogDensity:9e-5,overcast:.93,veilColor:10792374,cloudLit:12896977,cloudDark:8226190,lights:.9,waterShallow:5146246,waterDeep:1853524,ripple:1.1},rain:{...gi,sunElev:40,sunIntensity:1.2,sunColor:14673646,hemiSky:11186876,hemiGround:4738632,hemiIntensity:2.6,envIntensity:.55,exposure:.5,fogColor:9081756,fogDensity:22e-5,overcast:1,veilColor:8358033,cloudLit:10133929,cloudDark:6054763,lights:1.5,rain:1,wet:1,waterShallow:3959404,waterDeep:1587780,ripple:1.5},fog:{...gi,sunElev:30,sunIntensity:2,sunColor:15790318,hemiSky:13949148,hemiGround:6317148,hemiIntensity:2.8,envIntensity:.5,exposure:.55,fogColor:12830924,fogDensity:75e-5,overcast:1,veilColor:12830924,cloudOpacity:0,lights:1.8,wet:.3,waterShallow:6064778,waterDeep:2774368,ripple:.6},night:{...gi,sunElev:24,sunAzim:-60,skyZenith:264470,skyHorizon:726832,sunIntensity:.9,sunColor:10336511,hemiSky:2900596,hemiGround:791068,hemiIntensity:1.7,envIntensity:.4,exposure:1.05,fogColor:660002,fogDensity:5e-5,overcast:.97,veilColor:462108,cloudLit:2766160,cloudDark:791072,cloudOpacity:.7,lights:4.2,night:1,waterShallow:797242,waterDeep:266010,ripple:.9}},Zr=3.53,R_=6,Nl=104,vs=[-950,-1400,-1850],fh=27,P_=39,L_=40,ss=66,ph=13,mh=27;function D_(i,t,e){const s=-300-(t+45);if(i<s){e.x=0,e.z=-300-i,e.heading=0;return}const r=Math.PI/2*45,a=i-s;if(a<r){const o=a/45;e.x=45-45*Math.cos(o),e.z=t+45-45*Math.sin(o),e.heading=o;return}e.x=Math.min(150,45+(a-r)),e.z=t,e.heading=Math.PI/2}class I_{constructor(t,e=0){w(this,"followerAbortAt",1/0);w(this,"tmp",{x:0,y:0,z:0,heading:0,pitch:0,visible:!1,onRunway:!1});this.kind=t,this.approachNo=e}get secondApproach(){return this.approachNo>0}lander(t,e){if(this.kind==="disabled"){this.landing(t,fh,!1,!0,e);const n=t-fh;if(n>0){const s=ss/4.6,r=n<s?ss*n-2.3*n*n:ss*s-2.3*s*s;e.x=Math.min(9,n*.9)*(n<s?Math.sin(n*1.7)*.4+.6:1),e.z=-300-r,e.heading=Math.min(.2,n*.02),e.pitch=0,e.onRunway=!0}return e}return this.landing(t,R_,this.kind==="slowVacate",!this.secondApproach,e)}follower(t,e){if(this.landing(Math.min(t,this.followerAbortAt),Nl,!1,!this.secondApproach,e),t>this.followerAbortAt){const n=t-this.followerAbortAt;e.z-=72*n,e.y+=Math.min(n*n*1.5,8*n),e.pitch=Math.min(10,n*4)*Dt,e.onRunway=!1}return e}landing(t,e,n,s,r){if(r.visible=s,r.pitch=0,r.y=Zr,r.onRunway=!1,!r.visible)return r;if(t<e){const f=-300+69*(e-t);return r.x=0,r.z=f,r.heading=0,r.y=Zr+(f+300)*Math.tan(3*Dt)*Math.min(1,(e-t)/1.5+.3),r.pitch=4.5*Dt,r}const a=n?1.9:3.4,o=n?-1850:-950,l=t-e,c=(ss-ph)/a,h=l<c?ss*l-.5*a*l*l:ss*c-.5*a*c*c+ph*(l-c);return D_(h,o,r),r.pitch=l<2.5?4.5*Dt*(1-l/2.5):0,r.onRunway=Math.abs(r.x)<42,r}holder(t,e){e.visible=!0,e.y=Zr,e.pitch=0,e.x=100,e.z=-62,e.heading=-Math.PI/2,e.onRunway=!1;const n=this.kind==="departure";if(!(this.kind==="lineUp"||n||this.kind==="incursion"))return e;const r=n?4:this.kind==="incursion"?L_:20,a=this.kind==="incursion"?10:8,o=30,l=Math.max(0,t-r)*a,c=100-o;if(l<c)e.x=100-l;else{const h=Math.min(Math.PI/2,(l-c)/o);e.x=o-o*Math.sin(h),e.z=-62-o+o*Math.cos(h),e.heading=-Math.PI/2+h;const f=l-c-Math.PI/2*o;f>0&&(e.z=-92-Math.min(18,f))}if(e.onRunway=e.x<42,n&&t>mh){const h=t-mh,f=3,d=70/f,u=h<d?.5*f*h*h:.5*f*d*d+72*(h-d);e.x=0,e.heading=0,e.z=-110-u;const m=Math.max(0,h-d);e.pitch=Math.min(12,Math.max(0,h-d+2.5)*4)*Dt,e.y=Zr+m*m*1.2+Math.max(0,m-3)*9,e.onRunway=m<.6}return e}shouldCall(t,e){return this.kind==="incursion"?this.holder(t,this.tmp).onRunway:this.kind==="disabled"?t>=P_:this.occupiedAt(e)||this.occupiedAt(e+8)}get sudden(){return this.kind==="incursion"||this.kind==="disabled"}occupiedAt(t){return this.lander(t,this.tmp).onRunway||this.holder(t,this.tmp).onRunway}}const ia={flareHeight:9.5,flareSink:.35,lateralTarget:0,holdBank:0,pitchBias:0,goAroundBelow:0};class U_{constructor(t,e,n={...ia}){w(this,"integ",0);w(this,"going",!1);w(this,"exit",null);this.spec=t,this.maxBank=e,this.opt=n}update(t,e){const n=this.opt,s=t.onGround[0]||t.onGround[1],r=t.x-n.lateralTarget;let a;if(s&&t.vacate){(this.exit===null||t.z-this.exit>260)&&(this.exit=vs.find(p=>t.z-p>(t.gs*t.gs-100)/(2*3.2)+25)??vs[vs.length-1]);const d=this.exit,u=t.z-d,m=u<60?10:Math.sqrt(100+2*2.9*(u-60)),v=u<52||t.x>12,g=xt(v?2.2*(Math.PI/2-t.heading)-(t.heading>.8?.04*u:0):-(.06*t.x+.3*t.vx)-1.5*t.heading,-1,1);return{pitch:t.gs>m?1:0,roll:g,throttle:null}}if(s)a=xt(-(.06*r+.3*t.vx)-1.5*t.heading,-1,1);else{const d=t.agl<25?1.6:1;let u=xt(-(.0032*d*r+.05*d*t.vx),-18*Dt,18*Dt);n.holdBank&&t.agl<12&&(u=n.holdBank),a=xt(u/this.maxBank,-1,1)}if(s)return{pitch:0,roll:a,throttle:null};if(n.goAroundBelow&&(t.agl<n.goAroundBelow||this.going))return this.going=!0,{pitch:.55,roll:a,throttle:null};const o=Math.tan(re.glideDeg*Dt),l=(t.z+re.aimDistance)*o;let c=-t.gs*o+xt(.22*(l-t.agl),-2.5,2.5),h=0;n.flareHeight>0&&t.agl<n.flareHeight&&(c=Math.max(c,-(n.flareSink+(3.3-n.flareSink)*(t.agl/n.flareHeight))),h=n.pitchBias);const f=c-t.vy;return this.integ=xt(this.integ+.1*f*e,-.6,.6),{pitch:xt(.28*f+this.integ+h,-1,1),roll:a,throttle:null}}}const N_={clear:"Clear skies",sunrise:"Sunrise",sunset:"Golden sunset",overcast:"Overcast",rain:"Rain",fog:"Fog",night:"Night"};function os(i=new Date){return i.toISOString().slice(0,10)}function F_(i=new Date){return Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate()+1)-i.getTime()}function Kr(i=os()){const t=bv("flare-daily-"+i),e=Rn(t),n=h=>{let f=e()*h.reduce((d,u)=>d+u[1],0);for(const[d,u]of h)if((f-=u)<=0)return d;return h[0][0]},s=n([["beginner",3],["advanced",3],["expert",1.5]]),r=n([["clear",5],["sunset",2],["sunrise",1],["overcast",1.5],["rain",1.2],["fog",.8],["night",1.2]]),a=s==="beginner"?0:s==="advanced"?1:2,o=e()<.5?-1:1,l=(25+e()*60)*o,c=4+e()*6+a*(2+e()*5)+(r==="rain"?3:0);return{id:"daily-"+i,ranked:!0,airport:"alpine-bay",aircraft:"fl220",runway:re.ident,weather:r,difficulty:s,startAlt:(640+e()*60)*Li,startDist:3600,startOffset:(18+e()*22)*(e()<.5?-1:1),startHeading:0,airspeed:135*fe,wind:{dirDeg:(re.headingDeg+l+360)%360,speed:c*fe,gust:(1+e()*2+a*1.5)*fe,turbulence:.25+.2*a+(r==="rain"?.2:0),shear:0,seed:t},surprise:n(s==="beginner"?[["none",1.5],["gust",2],["departure",1.5],["pressure",1.5],["slowVacate",1],["lineUp",1],["incursion",1],["disabled",1]]:[["none",1],["gust",1.5],["shear",1.5],["departure",1.5],["pressure",1.5],["slowVacate",1],["lineUp",1],["incursion",2],["disabled",1.5]]),seed:t}}function so(i={}){const t={id:"practice",ranked:!1,airport:"alpine-bay",aircraft:"fl220",runway:re.ident,weather:"clear",difficulty:"beginner",startAlt:668*Li,startDist:3600,startOffset:24,startHeading:0,airspeed:135*fe,wind:{dirDeg:200,speed:8*fe,gust:2*fe,turbulence:.25,shear:0,seed:20261},surprise:"none",seed:20261},e={...t,...i,wind:{...t.wind,...i.wind??{}}};return i.windKt!==void 0&&(e.wind.speed=i.windKt*fe),i.windDir!==void 0&&(e.wind.dirDeg=i.windDir),e}const rs={cl:0,cd:0,cy:0,stalled:!1,groundEffect:0};function O_(i,t,e,n,s){const r=wv(xt(1-n/i.span,0,1)),a=i.cl0+i.clAlpha*i.alphaStall,o=t>i.alphaStall;let l=o?Math.max(.7,a-3.2*(t-i.alphaStall)):i.cl0+i.clAlpha*t;l=Math.max(l,-.5),l*=(1+.09*r)*(1-.6*s);let c=i.cd0+i.kInduced*(1-.4*r)*l*l+.07*s+.6*e*e;return o&&(c+=1.4*(t-i.alphaStall)),rs.cl=l,rs.cd=c,rs.cy=-i.cySide*e,rs.stalled=o,rs.groundEffect=r,rs}function B_(i){const t=i.cl0+i.clAlpha*i.alphaStall;return Math.sqrt(2*i.mass*9.80665/(1.225*i.wingArea*t))}const z_={runway:{roll:.018,brake:1,side:.7},paved:{roll:.02,brake:1,side:.7},grass:{roll:.09,brake:.45,side:.3},water:{roll:.6,brake:0,side:.2},terrain:{roll:.3,brake:.4,side:.4}};function k_(i,t,e,n,s){if(t<=0)return 0;const r=Math.min(t,i.travel),a=n>0?(r-e)/n:0;let o=i.k*r+i.c*(a<0?.3:1)*a;return t>i.travel&&(o+=i.k*12*(t-i.travel)+i.c*4*Math.max(0,-s)),Math.max(0,o)}class gh{constructor(){w(this,"t",0);w(this,"x",0);w(this,"y",0);w(this,"z",0);w(this,"vx",0);w(this,"vy",0);w(this,"vz",0);w(this,"heading",0);w(this,"pitch",0);w(this,"roll",0);w(this,"p",0);w(this,"q",0);w(this,"r",0);w(this,"throttle",0);w(this,"n1",0);w(this,"flaps",1);w(this,"spoilers",0);w(this,"reverser",0);w(this,"brake",0);w(this,"aileron",0);w(this,"elevator",0);w(this,"rudder",0);w(this,"gearComp",[0,0,0]);w(this,"gearLoad",[0,0,0]);w(this,"onGround",[!1,!1,!1]);w(this,"gearSurface",["runway","runway","runway"]);w(this,"wheelSpin",[0,0,0]);w(this,"wheelSlip",[0,0,0]);w(this,"ias",0);w(this,"gs",0);w(this,"alpha",0);w(this,"beta",0);w(this,"agl",0);w(this,"loadFactor",1);w(this,"stalled",!1);w(this,"stallWarn",!1);w(this,"groundEffect",0);w(this,"crashed",!1);w(this,"goAround",!1);w(this,"vacate",!1)}}const vi=[0,0,0];class G_{constructor(t,e,n){w(this,"s",new gh);w(this,"events",[]);w(this,"atInt",0);w(this,"trimThr",.2);w(this,"prevV",0);w(this,"wowTime",0);w(this,"airTime",0);w(this,"noseTime",0);w(this,"vStall");this.spec=t,this.assist=e,this.env=n,this.vStall=B_(t)}reset(t){const e=this.s=new gh,n=this.spec;e.x=t.x,e.z=t.z,e.y=t.alt-n.main.y,e.heading=t.headingOffset,e.pitch=n.trimPitch,this.env.windAt(e.x,e.y,e.z,0,vi);const s=t.glideDeg*Dt;e.vx=Math.sin(e.heading)*Math.cos(s)*t.airspeed+vi[0],e.vy=-Math.sin(s)*t.airspeed,e.vz=-Math.cos(e.heading)*Math.cos(s)*t.airspeed+vi[2];const r=.5*eh*t.airspeed*t.airspeed*n.wingArea,a=n.mass*as/r,l=(r*(n.cd0+n.kInduced*a*a)-n.mass*as*Math.sin(s))/n.maxThrust;e.n1=e.throttle=xt((l-n.idleThrust)/(1-n.idleThrust),0,1),this.trimThr=e.throttle,this.atInt=0,this.prevV=t.airspeed,this.wowTime=this.airTime=this.noseTime=0,this.events.length=0,this.step(0,{pitch:0,roll:0,throttle:null})}step(t,e){const n=this.s,s=this.spec,r=this.env,a=this.assist,o=xt(e.pitch,-1,1),l=xt(e.roll,-1,1);this.events.length=0;const c=Math.cos(n.heading),h=Math.sin(n.heading),f=Math.cos(n.pitch),d=Math.sin(n.pitch),u=Math.cos(n.roll),m=Math.sin(n.roll),v=h*f,g=d,p=-c*f,y=c,x=h,_=-h*d,R=f,A=c*d,T=y*u-_*m,L=-R*m,b=x*u-A*m,M=_*u+y*m,P=R*u,O=A*u+x*m;r.windAt(n.x,n.y,n.z,n.t,vi);const z=n.vx-vi[0],q=n.vy-vi[1],Z=n.vz-vi[2],H=Math.max(1,Math.hypot(z,q,Z)),Q=z/H,V=q/H,ct=Z/H,ft=Q*v+V*g+ct*p,Et=Q*M+V*P+ct*O,B=Q*T+V*L+ct*b,pt=Math.atan2(-Et,ft),G=Math.asin(xt(B,-1,1)),J=n.onGround[0]||n.onGround[1],ht=n.onGround[0]&&n.onGround[1],$=J||n.onGround[2];J?this.wowTime+=t:this.wowTime=0,$?this.airTime=0:this.airTime+=t,n.onGround[2]&&J?this.noseTime+=t:this.noseTime=0;const at=Math.hypot(n.vx,n.vz),Rt=this.wowTime>.55||n.spoilers>0&&this.airTime<.35?1:0;n.spoilers=xt(n.spoilers+(Rt?2.4:-3)*t,0,1);const At=this.noseTime>.3&&at>25&&!n.crashed;if(n.reverser=xt(n.reverser+(At?.8:-.8)*t,0,1),n.vacate&&!n.crashed){const nt=this.noseTime>.5?o>.15?.62+.38*o:at>26?.62:0:0;n.brake=xt(n.brake+xt(nt-n.brake,-2.5*t,1.6*t),0,1)}else n.brake=xt(n.brake+(this.noseTime>.8||J&&n.crashed?.7:-2)*t,0,.62);let zt=n.throttle;if(n.crashed)zt=0;else if(J)zt=n.reverser>.85&&at>31?.72:n.vacate&&n.reverser<.1&&o<.15&&at<24?xt((24-at)*.05,0,.3):0;else if(e.throttle!==null)zt=xt(e.throttle,0,1);else if(n.goAround)zt=Math.min(.92,zt+.7*t);else if(a.autoThrottle)if(n.agl<8&&n.t>1)zt=Math.max(0,zt-.55*t);else{const nt=s.vApp-H,Ut=t>0?(H-this.prevV)/t:0;this.atInt=xt(this.atInt+.006*nt*t,-.25,.25);const oe=xt(this.trimThr+.03*nt-.05*Ut+this.atInt,0,1);zt+=xt(oe-zt,-.5*t,.5*t)}this.prevV=H,n.throttle=zt,t>0&&(n.n1+=(zt-n.n1)*(1-Math.exp(-t/s.spoolTime)));let tt=s.maxThrust*(s.idleThrust+(1-s.idleThrust)*n.n1);n.reverser>.85?tt=-.45*s.maxThrust*n.n1:n.reverser>.05&&(tt=s.maxThrust*s.idleThrust*.3);const ot=O_(s,pt,G,n.agl+2.6,n.spoilers),I=.5*eh*H*H*s.wingArea;let Ct=I*ot.cl,rt=I*ot.cd;const St=I*ot.cy;n.crashed&&(Ct*=.2,rt*=3,tt=0);let dt=L*ct-b*V,kt=b*Q-T*ct,yt=T*V-L*Q;const C=Math.hypot(dt,kt,yt)||1;dt/=C,kt/=C,yt/=C;const S=s.mass;let k=Ct*dt-rt*Q+St*T+tt*v,K=Ct*kt-rt*V+St*L+tt*g-S*as,it=Ct*yt-rt*ct+St*b+tt*p;const j=h,Pt=-c,mt=c,wt=h,$t=n.vx*j+n.vz*Pt,lt=n.vx*mt+n.vz*wt;let Tt=1e9;for(let nt=0;nt<3;nt++){const Ut=nt===2?s.nose:s.main,oe=nt===0?-Ut.x:nt===1?Ut.x:0,Re=n.x+T*oe+M*Ut.y-v*Ut.z,se=n.y+L*oe+P*Ut.y-g*Ut.z,Ze=n.z+b*oe+O*Ut.y-p*Ut.z,Ue=r.groundAt(Re,Ze),qn=se-Ue.h;nt<2&&qn<Tt&&(Tt=qn);const Ds=n.onGround[nt],Ke=k_(Ut,-qn,n.gearComp[nt],t,n.vy);n.gearComp[nt]=xt(-qn,0,Ut.travel),n.gearLoad[nt]=Ke,n.onGround[nt]=qn<0,n.gearSurface[nt]=Ue.surface,n.onGround[nt]&&!Ds&&this.events.push({type:"gearTouch",gear:nt,vs:n.vy,surface:Ue.surface,load:Ke}),!n.onGround[nt]&&Ds&&this.events.push({type:"gearLift",gear:nt,vs:n.vy,surface:Ue.surface,load:0});const Ui=$t/Ut.wheelR;if(n.onGround[nt]){K+=Ke;const ai=z_[Ue.surface],Ni=Ue.surface==="runway"||Ue.surface==="paved"?r.friction:1,Fi=nt<2?n.brake*s.brakeMu*ai.brake*Ni:0,Is=-xt($t/.4,-1,1)*Ke*(ai.roll+Fi),oi=-Ke*xt(lt*.6,-ai.side*Ni,ai.side*Ni);k+=Is*j+oi*mt,it+=Is*Pt+oi*wt,n.wheelSlip[nt]=Math.abs(Ui-n.wheelSpin[nt])*Ut.wheelR,n.wheelSpin[nt]+=(Ui-n.wheelSpin[nt])*Math.min(1,t*13)}else n.wheelSlip[nt]=0,n.wheelSpin[nt]*=Math.exp(-t*.12)}if(n.crashed){const nt=Math.exp(-t*(n.gearSurface[0]==="water"?2.2:.9));n.vx*=nt,n.vz*=nt}const Gt=xt(H/s.vRef,.25,1.15);let Ht=l*a.maxBank,bt=s.rollOmega*Gt;ht?(Ht=0,bt=5):J&&(Ht*=.3,bt=3.5);const jt=bt*bt*(Ht-n.roll)-2*s.rollZeta*bt*n.p+($?0:r.turbRoll(n.t)*s.turbulenceGain);let Vt=o>=0?s.trimPitch+o*(s.maxPitchUp-s.trimPitch):s.trimPitch+o*(s.trimPitch-s.maxPitchDown),ne=s.pitchOmega*Gt;const U=Math.asin(xt(V,-1,1));a.stallProtection?Vt=Math.min(Vt,U+s.alphaStall-2.5*Dt):ot.stalled&&(Vt-=3*Dt+2*(pt-s.alphaStall)),J&&(Vt=n.vacate?0:Math.max(0,o)*4.5*Dt*xt((H-40)/25,0,1),ne=1.15),n.crashed&&(Vt=0,ne=1.5);const vt=ne*ne*(Vt-n.pitch)-2*s.pitchZeta*ne*n.q+($?0:r.turbPitch(n.t)*s.turbulenceGain);let Y;if(J){const nt=Math.atan2(lt,Math.max(5,$t)),Ut=(at<18?15:9-6*xt(at/60,0,1))*Dt,oe=n.gearSurface[0]==="grass"||n.gearSurface[1]==="grass";Y=l*Ut+(at>8?1.4*nt:0)+(oe?.05*Math.sin(n.t*7.3)*xt(at/30,0,1):0)}else{const nt=a.decrab*xe(18,5,n.agl)*(n.t>1?1:0);Y=as/H*Math.tan(n.roll)*f+(1-nt)*1.6*G+nt*1.2*ua(-n.heading)}const et=(Y-n.r)/s.yawTau;n.vx+=k/S*t,n.vy+=K/S*t,n.vz+=it/S*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.p+=jt*t,n.q+=vt*t,n.r+=et*t,n.roll=xt(n.roll+n.p*t,-1.2,1.2),n.pitch=xt(n.pitch+n.q*t,-.5,.5),n.heading=ua(n.heading+n.r*t),n.t+=t,n.ias=H,n.gs=Math.hypot(n.vx,n.vz),n.alpha=pt,n.beta=G,n.agl=Tt,n.loadFactor=Ct/(S*as),n.stalled=ot.stalled&&!$,n.stallWarn=!$&&(pt>s.alphaStall-3*Dt||H<this.vStall*1.07),n.groundEffect=ot.groundEffect;const _t=1-Math.exp(-t*14);n.aileron+=(xt((Ht-n.roll)*2.6-n.p*.7,-1,1)-n.aileron)*_t,n.elevator+=(xt((Vt-n.pitch)*7-n.q*1.2+.12,-1,1)-n.elevator)*_t,n.rudder+=(xt((Y-n.r)*2.5,-1,1)-n.rudder)*_t}}class H_{constructor(t){this.cfg=t}components(){const t=(this.cfg.dirDeg-re.headingDeg)*Dt;return{head:this.cfg.speed*Math.cos(t),cross:this.cfg.speed*Math.sin(t)}}windAt(t,e,n,s,r){const a=this.cfg,o=a.seed,l=.65*Be(s*.23,o+1)+.35*Be(s*.71,o+2),c=Math.max(0,a.speed+a.gust*l),h=9*Be(s*.17,o+3)*xt(a.gust/4+.3,0,1.5)*Dt,f=(a.dirDeg-re.headingDeg)*Dt+h,d=.78+.22*xt(e/110,0,1.3),u=c*d;if(r[0]=-u*Math.sin(f),r[2]=u*Math.cos(f),r[1]=a.turbulence*1.3*Be(s*.9,o+4),a.shear>0&&(r[2]-=a.shear*5.5*xe(130,35,e)*(.6+.4*Be(s*.3,o+5))),a.pulse&&s>a.pulse.t0&&s<a.pulse.t0+a.pulse.dur){const v=Math.sin(Math.PI*(s-a.pulse.t0)/a.pulse.dur);r[0]-=a.pulse.cross*v*v,r[2]+=a.pulse.head*v*v}const m=a.turbulence;r[0]+=m*1.1*Be(s*1.4,o+6),r[2]+=m*.9*Be(s*1.1,o+7)}turbRoll(t){const e=this.cfg.pulse;let n=0;if(e&&e.cross&&t>e.t0&&t<e.t0+e.dur){const s=Math.sin(Math.PI*(t-e.t0)/e.dur);n=-Math.sign(e.cross)*.4*s*s*Math.min(1,Math.abs(e.cross)/7)}return n+this.cfg.turbulence*.3*(Be(t*1.6,this.cfg.seed+8)+.5*Be(t*3.7,this.cfg.seed+9))}turbPitch(t){return this.cfg.turbulence*.08*Be(t*1.9,this.cfg.seed+10)}}function V_(i,t={}){const e={...mu[i]};return t.guidance===!1&&(e.guidance=!1),e}function W_(i,t,e){const n=Math.cos(i.heading),s=Math.sin(i.heading),r=Math.cos(i.pitch),a=Math.sin(i.pitch),o=Math.cos(i.roll),l=Math.sin(i.roll),c=s*r,h=a,f=-n*r,d=-s*a,u=r,m=n*a,v=n*o-d*l,g=-u*l,p=s*o-m*l,y=d*o+n*l,x=u*o,_=m*o+s*l;for(const[R,A,T,L]of t.strikes){const b=i.y+g*A+x*T-h*L,M=i.x+v*A+y*T-c*L,P=i.z+p*A+_*T-f*L,O=e.groundAt(M,P);if(b<O.h)return{part:R,surface:O.surface}}return null}class X_{constructor(t){w(this,"phase","approach");w(this,"touchdown",null);w(this,"touchdownTime",-1);w(this,"failTime",-1);w(this,"flags",{bounces:0,noseFirst:!1,tailStrike:!1,excursion:!1,failure:null,failureDetail:null});w(this,"events",[]);w(this,"maxImpactFpm",0);w(this,"towerCalled",!1);w(this,"mustVacate",!1);w(this,"vacated",!1);w(this,"goAround",!1);w(this,"goAroundDone",!1);w(this,"airborneAfterTd",!1);w(this,"spoilersSeen",!1);w(this,"reverseSeen",!1);w(this,"minAglSeen",1e9);w(this,"maxIasNearRunway",0);w(this,"phys",null);w(this,"resultAt",-1);this.spec=t}get complete(){return this.resultAt>=0&&(this.phys?this.phys.s.t>=this.resultAt:!0)}update(t,e,n={occupied:!1,occupiedOnArrival:!1}){const s=t.s;if(this.phys=t,this.events.length=0,this.phase==="failed"){this.resultAt<0&&s.t>this.failTime+2.4&&(this.resultAt=s.t);return}const r=s.onGround[0]||s.onGround[1];this.minAglSeen=Math.min(this.minAglSeen,s.agl),s.z<300&&(this.maxIasNearRunway=Math.max(this.maxIasNearRunway,s.ias));for(const o of e){if(o.type!=="gearTouch")continue;const l=o.vs/Rl;if(this.maxImpactFpm=Math.max(this.maxImpactFpm,-l),o.surface==="water")return this.fail(s.t,"LANDED IN THE LAKE","You touched down in the water short of the runway. Keep the two white and two red lights beside the runway.");if(o.gear===2){if(!this.touchdown&&!q_(e,o)&&(this.flags.noseFirst=!0,-l>420))return this.fail(s.t,"NOSE GEAR COLLAPSE","The nose wheel hit the runway first and hard. Tilt back to raise the nose before touchdown.");this.events.push({type:"noseTouch",t:s.t,gear:2,vsFpm:l,surface:o.surface});continue}if(!this.touchdown&&(n.occupied||this.towerCalled))return this.fail(s.t,"RUNWAY OCCUPIED","The tower told you to go around because another aircraft was on the runway. Pull back and climb away, then you get a fresh approach.");if(-l>Bn.crashFpm)return this.fail(s.t,"CRASH LANDING",`The aircraft hit the ground at ${Math.round(-l)} ft/min. Reduce the descent before touchdown.`);if(o.surface!=="runway"){if(s.z>0)return this.fail(s.t,"LANDED SHORT","You touched down before the runway. Hold the glide path a little longer.");if(!this.touchdown)return this.fail(s.t,"MISSED THE RUNWAY","You touched down beside the runway. Line up with the centreline earlier.")}this.touchdown?this.airborneAfterTd&&(this.airborneAfterTd=!1):(this.touchdown={vsFpm:l,offsetM:s.x,distanceM:-(s.z+this.spec.main.z),speedKt:s.ias/fe,bankDeg:s.roll/Dt,pitchDeg:s.pitch/Dt,headingErrDeg:s.heading/Dt},this.touchdownTime=s.t,this.phase="rollout",n.vacateBy!==void 0&&(this.mustVacate=!0,s.vacate=!0)),this.events.push({type:"mainTouch",t:s.t,gear:o.gear,vsFpm:l,surface:o.surface})}const a=W_(s,this.spec,t.env);if(a){if(a.surface==="water")return this.fail(s.t,"DITCHED IN THE LAKE","The aircraft hit the water. Reduce your descent rate earlier.");if(a.part==="wing")return this.fail(s.t,"WING STRIKE","A wingtip hit the ground. Level the wings before touchdown.");if(a.part==="engine")return this.fail(s.t,"ENGINE STRIKE","An engine pod hit the ground. Keep the bank angle small near the runway.");if(a.part==="tail"){if(!this.flags.tailStrike&&(this.flags.tailStrike=!0,s.vy<-1.8||s.pitch>11.5*Dt))return this.fail(s.t,"TAIL STRIKE","The tail hit the runway hard. Flare gently, only a few degrees.")}else return this.fail(s.t,"CRASH",a.surface==="terrain"?"The aircraft hit terrain.":"The fuselage hit the ground.")}if(this.touchdown)!r&&s.agl>.3&&!this.airborneAfterTd&&(this.airborneAfterTd=!0,this.flags.bounces++,this.events.push({type:"bounce",t:s.t})),r&&(s.gearSurface[0]==="grass"||s.gearSurface[1]==="grass")&&!this.flags.excursion&&(this.flags.excursion=!0),s.spoilers>.05&&!this.spoilersSeen&&(this.spoilersSeen=!0,this.events.push({type:"spoilers",t:s.t})),s.reverser>.85&&!this.reverseSeen&&(this.reverseSeen=!0,this.events.push({type:"reverse",t:s.t})),this.mustVacate&&this.resultAt<0?!this.vacated&&Math.abs(s.x)>50&&s.gearSurface[0]!=="runway"&&s.gearSurface[1]!=="runway"?(this.vacated=!0,this.resultAt=s.t+2.2,this.events.push({type:"radio",t:s.t,who:"tower",detail:"Flare 220, runway vacated, thank you. Summit 185, cleared to land."})):n.vacateBy!==void 0&&s.t>n.vacateBy&&(this.flags.heldUpTraffic=!0,this.resultAt=s.t+3.5,this.events.push({type:"tower",t:s.t,detail:"Summit 185, go around. Runway still occupied."})):(this.resultAt<0&&s.t>this.touchdownTime+5&&r&&(this.resultAt=s.t),this.resultAt<0&&s.t>this.touchdownTime+14&&(this.resultAt=s.t)),this.resultAt>=0&&s.t>=this.resultAt&&(s.vacate=!1),s.gs<.5&&this.phase!=="stopped"&&(this.phase="stopped",this.events.push({type:"stopped",t:s.t})),s.z<-2855&&r&&(this.flags.excursion=!0);else{if(this.phase=s.agl<15?"flare":"approach",!this.towerCalled&&n.occupiedOnArrival&&(s.agl<95||n.sudden)&&s.agl>10&&(this.towerCalled=!0,this.events.push({type:"tower",t:s.t,banner:!!n.sudden,detail:n.sudden?"Flare 220, go around! I say again, go around! Aircraft on the runway!":"Flare 220, go around. Traffic on the runway."})),!this.goAround&&this.minAglSeen<115&&s.agl>8&&(s.vy>1.5&&s.agl>this.minAglSeen+22||s.vy>.6&&s.pitch>6.5*Dt&&s.agl>this.minAglSeen+5)&&(this.goAround=!0,s.goAround=!0,this.events.push({type:"goAround",t:s.t})),this.goAround&&!this.goAroundDone&&s.agl>125&&s.vy>0&&(this.goAroundDone=!0,this.events.push({type:"goAroundDone",t:s.t})),this.goAround)return;if(s.z<-2800*.62){const o=this.maxIasNearRunway>this.spec.vApp+8*fe;return this.fail(s.t,"OVERSHOOT",o?"You approached too fast and floated past the landing zone.":this.minAglSeen<12?"You flared too early and floated past the landing zone.":"You stayed too high and flew past the landing zone.")}if(s.t>150||s.y>900||Math.abs(s.x)>4e3)return this.fail(s.t,"APPROACH ABANDONED","The aircraft left the approach area.")}}pilotGoAround(t){this.goAround||this.touchdown||this.phase==="failed"||(this.goAround=!0,t.s.goAround=!0,this.minAglSeen=Math.min(this.minAglSeen,110),this.events.push({type:"goAround",t:t.s.t}))}fail(t,e,n){this.phase="failed",this.phys&&(this.phys.s.crashed=!0),this.failTime=t,this.flags.failure=e,this.flags.failureDetail=n,this.events.push({type:"fail",t,detail:e})}}function q_(i,t){for(const e of i){if(e===t)return!1;if(e.type==="gearTouch"&&e.gear<2)return!0}return!1}function Y_(i,t=0,e=0){return{t:i.t,x:i.x,y:i.y,z:i.z,heading:i.heading,pitch:i.pitch,roll:i.roll,aileron:i.aileron,elevator:i.elevator,rudder:i.rudder,flaps:i.flaps,spoilers:i.spoilers,reverser:i.reverser,gear:[i.gearComp[0],i.gearComp[1],i.gearComp[2]],wheelSpin:[i.wheelSpin[0],i.wheelSpin[1],i.wheelSpin[2]],slip:Math.max(i.wheelSlip[0],i.wheelSlip[1]),n1:i.n1,ias:i.ias,gs:i.gs,vs:i.vy,agl:i.agl,onGround:i.onGround[0]||i.onGround[1],windX:t,windZ:e}}function sa(i,t,e,n){const s=n??{};s.gear??(s.gear=[0,0,0]),s.wheelSpin??(s.wheelSpin=[0,0,0]),s.t=_e(i.t,t.t,e),s.x=_e(i.x,t.x,e),s.y=_e(i.y,t.y,e),s.z=_e(i.z,t.z,e),s.heading=i.heading+ua(t.heading-i.heading)*e,s.pitch=_e(i.pitch,t.pitch,e),s.roll=_e(i.roll,t.roll,e),s.aileron=_e(i.aileron,t.aileron,e),s.elevator=_e(i.elevator,t.elevator,e),s.rudder=_e(i.rudder,t.rudder,e),s.flaps=_e(i.flaps,t.flaps,e),s.spoilers=_e(i.spoilers,t.spoilers,e),s.reverser=_e(i.reverser,t.reverser,e);for(let r=0;r<3;r++)s.gear[r]=_e(i.gear[r],t.gear[r],e),s.wheelSpin[r]=_e(i.wheelSpin[r],t.wheelSpin[r],e);return s.slip=_e(i.slip,t.slip,e),s.n1=_e(i.n1,t.n1,e),s.ias=_e(i.ias,t.ias,e),s.gs=_e(i.gs,t.gs,e),s.vs=_e(i.vs,t.vs,e),s.agl=_e(i.agl,t.agl,e),s.onGround=e<.5?i.onGround:t.onGround,s.windX=_e(i.windX,t.windX,e),s.windZ=_e(i.windZ,t.windZ,e),s}class $_{constructor(t=30){w(this,"frames",[]);w(this,"events",[]);w(this,"nextT",0);this.rate=t}record(t){t.t+1e-9<this.nextT||(this.frames.push({...t,gear:[...t.gear],wheelSpin:[...t.wheelSpin]}),this.nextT=t.t+1/this.rate)}addEvents(t){for(const e of t)this.events.push({...e})}get duration(){return this.frames.length?this.frames[this.frames.length-1].t:0}sample(t,e){const n=this.frames;if(t<=n[0].t)return sa(n[0],n[0],0,e);const s=n.length-1;if(t>=n[s].t)return sa(n[s],n[s],0,e);let r=0,a=s;for(;a-r>1;){const o=r+a>>1;n[o].t<=t?r=o:a=o}return sa(n[r],n[a],(t-n[r].t)/(n[a].t-n[r].t),e)}}const Z_={tower:"TOWER",you:"YOU",kestrel:"KESTREL 414",lakeair:"LAKEAIR 731",summit:"SUMMIT 185"};function K_(i,t,e){const s=`wind ${String(Math.round(i.wind.dirDeg/10)*10||360).padStart(3,"0")} at ${Math.round(i.wind.speed/fe)}`;if(e>0){const l=[{t:2,who:"tower",text:`Flare 220, the runway is clear. ${s}. Cleared to land.`,banner:!0},{t:7,who:"you",text:"Cleared to land, Flare 220."}];return t==="incursion"&&l.push({t:41.5,who:"kestrel",text:"Kestrel 414, taxiing onto the runway."}),l}const r=[{t:1.2,who:"you",text:"Alpine Tower, Flare 220, on final, runway 27."},{t:5,who:"tower",text:t==="disabled"?"Flare 220, Alpine Tower. Number two behind Lakeair on short final. Continue approach.":"Flare 220, Alpine Tower. Number two. Traffic ahead is touching down. Continue approach."}],a=t,o=l=>{r.push({t:18.5,who:"summit",text:"Alpine Tower, Summit 185, on final behind the Flare."}),r.push(l?{t:23,who:"tower",text:"Summit 185, cleared to land, number two behind the Flare. Flare 220, keep coming and land short, or turn around. Your decision.",banner:!0,decide:!0}:{t:22.5,who:"tower",text:"Summit 185, number two behind the Flare. Continue approach.",look:!0})};return a==="departure"?(r.push({t:10,who:"tower",text:"Kestrel 414, behind the landing traffic, line up and wait."}),r.push({t:14,who:"kestrel",text:"Line up and wait, Kestrel 414."}),o(!1),r.push({t:26,who:"tower",text:`Kestrel 414, ${s}. Cleared for take-off. Traffic on short final.`}),r.push({t:29.5,who:"kestrel",text:"Rolling, Kestrel 414."}),r.push({t:33,who:"tower",text:"Flare 220, traffic is departing ahead of you. Continue. Expect late landing clearance.",banner:!0}),r.push({t:47,who:"tower",text:"Flare 220, departing traffic is airborne. Cleared to land.",banner:!0}),r):(r.push({t:11,who:"kestrel",text:"Tower, Kestrel 414, holding short runway 27, ready for departure."}),a==="lineUp"?(r.push({t:15,who:"tower",text:"Kestrel 414, line up and wait runway 27."}),o(!1),r):(r.push({t:14.5,who:"tower",text:"Kestrel 414, hold short. Traffic on final."}),a==="slowVacate"?(o(!1),r.push({t:26,who:"tower",text:"Lakeair 731, expedite vacating. Traffic on final."}),r.push({t:29.5,who:"lakeair",text:"Lakeair 731, we missed the exit. Taking the next one."}),r):a==="disabled"?(o(!1),r.push({t:30,who:"lakeair",text:"Mayday, Lakeair 731, burst tyre, we are stopping on the runway!"}),r.push({t:34,who:"tower",text:"Lakeair 731, roger, emergency vehicles are rolling."}),r):(o(a==="pressure"),a==="pressure"?(r.push({t:38,who:"tower",text:`Flare 220, ${s}. Cleared to land.`}),r):(r.push({t:29,who:"tower",text:`Flare 220, ${s}. Runway 27, cleared to land.`,banner:!0}),r.push({t:34,who:"you",text:"Cleared to land, Flare 220."}),a==="incursion"&&r.push({t:41.5,who:"kestrel",text:"Kestrel 414, taxiing onto the runway."}),r))))}const j_={clear:1,sunrise:1,sunset:1,overcast:1,rain:.62,fog:.9,night:1};class J_{constructor(t,e={}){w(this,"spec");w(this,"tuning");w(this,"wind");w(this,"physics");w(this,"landing");w(this,"recorder",new $_);w(this,"events",[]);w(this,"distanceFlown",0);w(this,"traffic");w(this,"pulseAnnounced",!1);w(this,"radio");w(this,"radioIdx",0);w(this,"welcomed",!1);w(this,"second",!1);w(this,"kind","none");w(this,"approachNo",0);w(this,"w",[0,0,0]);this.challenge=t,this.spec=Iv[t.aircraft],this.tuning=V_(t.difficulty,e);const n=this.tuning,s=e.approachNo??(e.secondApproach?2:0);this.approachNo=s;const r=Rn(t.seed+991)();this.kind=s===0?t.surprise:s===1?r<.5?"none":r<.75?"gust":"incursion":"none",this.traffic=new I_(this.kind,s),this.radio=K_(t,this.kind,s),this.second=s>0;const a=Rn(t.seed+77)()<.5?-1:1,o=t.difficulty==="beginner"?.65:1,l=(t.startDist-1250)/t.airspeed,c=this.kind==="gust"?{t0:l,dur:5.5,cross:a*15*fe*o,head:0}:this.kind==="shear"?{t0:l+7,dur:6.5,cross:0,head:-14*fe*o}:void 0;this.wind=new H_({pulse:c,...t.wind,speed:t.wind.speed*(t.ranked?1:n.windScale),turbulence:t.wind.turbulence*n.turbScale,shear:Math.max(t.wind.shear,n.shear)});const h={groundAt:v_,windAt:(f,d,u,m,v)=>this.wind.windAt(f,d,u,m,v),turbRoll:f=>this.wind.turbRoll(f),turbPitch:f=>this.wind.turbPitch(f),friction:j_[t.weather]};this.physics=new G_(this.spec,n,h),this.landing=new X_(this.spec),this.physics.reset({x:t.startOffset,z:t.startDist,alt:t.startAlt,headingOffset:t.startHeading,airspeed:t.airspeed,glideDeg:3}),this.recorder.record(this.frame())}get state(){return this.physics.s}step(t,e){const n=this.physics.s;this.physics.step(t,this.landing.phase==="failed"?{pitch:0,roll:0,throttle:0}:e);const s=n.t+Math.max(0,n.z)/Math.max(30,n.gs);this.landing.update(this.physics,this.physics.events,{occupied:this.traffic.occupiedAt(n.t),occupiedOnArrival:this.traffic.shouldCall(n.t,s),pressure:this.kind==="pressure",sudden:this.traffic.sudden,vacateBy:this.approachNo===0?Nl-9:void 0}),this.landing.flags.heldUpTraffic&&this.traffic.followerAbortAt===1/0&&(this.traffic.followerAbortAt=n.t),this.events=this.landing.events;const r=this.wind.cfg.pulse;r&&!this.pulseAnnounced&&n.t>=r.t0&&!this.landing.touchdown&&(this.pulseAnnounced=!0,this.events.push({type:"tower",t:n.t,detail:r.head?"Caution, wind shear on final.":`Wind gust from the ${r.cross>0?"right":"left"}.`}));const a=this.landing;for(;this.radioIdx<this.radio.length&&this.radio[this.radioIdx].t<=n.t;){const o=this.radio[this.radioIdx++];a.towerCalled||a.goAround||a.touchdown||a.phase==="failed"||this.events.push({type:"radio",t:n.t,who:o.who,detail:o.text,banner:o.banner,decide:o.decide,look:o.look})}a.touchdown&&!this.welcomed&&n.t>a.touchdownTime+2.6&&a.phase!=="failed"&&(this.welcomed=!0,this.events.push(a.mustVacate?{type:"radio",t:n.t,who:"tower",banner:!0,detail:"Flare 220, vacate right at the first exit. Summit 185 is on final behind you."}:{type:"radio",t:n.t,who:"tower",detail:"Flare 220, welcome to Alpine Bay. Vacate right when able."})),this.events.length&&this.recorder.addEvents(this.events),this.distanceFlown+=n.gs*t,this.recorder.record(this.frame())}frame(){const t=this.physics.s;return this.wind.windAt(t.x,t.y,t.z,t.t,this.w),Y_(t,this.w[0],this.w[2])}score(){return p_(this.landing.touchdown,this.landing.flags,this.spec)}}function Q_(i,t,e,n=!1){if(i.onGround[0]||i.onGround[1]){if(!i.vacate)return null;const l=vs.find(f=>i.z>f+25)??vs[vs.length-1],c=i.z-l;return i.x>6||i.heading>.3?{text:"Keep turning · clear the runway",urgent:!1}:c<75?i.gs>15?{text:"BRAKE · TILT BACK",urgent:!0}:{text:"EXIT NOW · TILT RIGHT",urgent:!0}:(i.gs*i.gs-144)/(2*3.2)>c-90&&i.gs>14?{text:"BRAKE · TILT BACK",urgent:!1}:{text:`Exit right in ${Math.round(c/10)*10} m`,urgent:!1}}if(i.goAround)return{text:"Climb away",urgent:!1};if(n)return{text:"TURN AROUND · PULL BACK",urgent:!0};const s=i.agl/.3048;if(i.stallWarn)return{text:"Lower the nose",urgent:!0};if(s<34&&s>6&&i.vy<-1.7)return{text:"FLARE NOW",urgent:!0};if(s<34)return i.vy>-.5&&s>12?{text:"Hold steady",urgent:!1}:null;if(Math.abs(i.roll)>14*Dt&&s<200)return{text:"Level your wings",urgent:!0};const r=i.z+re.aimDistance;if(r>150){const l=Math.atan2(i.agl,r)/Dt;if(l>re.glideDeg+.75)return{text:i.pitch>t.trimPitch+1*Dt?"Lower the nose":"Too high",urgent:!1};if(l<re.glideDeg-.75)return{text:"Reduce descent",urgent:l<re.glideDeg-1.3}}const a=i.x+i.vx*4,o=Math.max(6,Math.min(30,i.z*.012+6));return a>o?{text:"Steer slightly left",urgent:!1}:a<-o?{text:"Steer slightly right",urgent:!1}:Math.abs(i.ias-t.vApp)>9*fe?{text:"Watch your speed",urgent:!1}:i.t<5&&Math.abs(e)>2.5*fe?{text:e>0?"Crosswind from the right":"Crosswind from the left",urgent:!1}:null}const Su=[{id:"first",name:"FIRST TOUCHDOWN",text:"Complete your first successful landing."},{id:"butter",name:"BUTTER PILOT",text:"Achieve a score of 95 or higher."},{id:"centre",name:"DEAD CENTRE",text:"Land within 0.5 metres of the centreline."},{id:"crosswind",name:"CROSSWIND MASTER",text:"Land safely with a crosswind of 12 knots or more."},{id:"night",name:"NIGHT OWL",text:"Complete a night landing."},{id:"week",name:"PERFECT WEEK",text:"Complete seven consecutive daily challenges."},{id:"captain",name:"CAPTAIN",text:"Complete 100 successful landings."},{id:"legend",name:"LEGEND",text:"Achieve a perfect score of 100."}];function tx(i,t,e,n,s){const r=i.stats;r.flights++,r.distance+=s;let a=!1;const o=!t.failed&&t.touchdown;if(o){const h=t.touchdown;r.landings++,r.totalScore+=t.total,a=t.total>r.best&&r.best>0,r.best=Math.max(r.best,t.total),r.smoothestFpm=r.smoothestFpm===null?Math.abs(h.vsFpm):Math.min(r.smoothestFpm,Math.abs(h.vsFpm)),r.closestCentre=r.closestCentre===null?Math.abs(h.offsetM):Math.min(r.closestCentre,Math.abs(h.offsetM)),e.weather==="night"&&r.nightLandings++,Math.abs(n)>=12*fe&&r.crosswindLandings++}else r.failures++;const l=[],c=(h,f)=>{f&&!i.achievements[h]&&(i.achievements[h]=new Date().toISOString(),l.push(Su.find(d=>d.id===h).name))};if(o){const h=t.touchdown;c("first",!0),c("butter",t.total>=95),c("centre",Math.abs(h.offsetM)<=.5),c("crosswind",Math.abs(n)>=12*fe&&t.total>=70),c("night",e.weather==="night"),c("captain",r.landings>=100),c("legend",t.total>=100)}return c("week",i.streak.current>=7),{unlocked:l,personalBest:a}}class ex{constructor(){w(this,"available",!1)}async submit(){return null}async top(){return null}}class nx{constructor(){w(this,"hapticsEnabled",!0)}haptic(t){if(this.hapticsEnabled)try{navigator.vibrate?.(t)}catch{}}get hapticsSupported(){return typeof navigator<"u"&&"vibrate"in navigator}async share(t,e,n){try{if(n&&navigator.canShare){const s=new File([n],"flare-landing.png",{type:"image/png"});if(navigator.canShare({files:[s]}))return await navigator.share({title:t,text:e,files:[s]}),"shared"}if(navigator.share)return await navigator.share({title:t,text:e}),"shared"}catch(s){if(s.name==="AbortError")return"failed"}if(n){const s=document.createElement("a");return s.href=URL.createObjectURL(n),s.download="flare-landing.png",s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),2e3),"downloaded"}try{return await navigator.clipboard.writeText(e),"copied"}catch{return"failed"}}onPause(t){document.addEventListener("visibilitychange",()=>{document.hidden&&t()}),window.addEventListener("pagehide",t),window.addEventListener("blur",t)}onResume(t){document.addEventListener("visibilitychange",()=>{document.hidden||t()})}async tryPortrait(){try{await screen.orientation?.lock?.("portrait")}catch{}}get isTouch(){return matchMedia("(pointer: coarse)").matches}}const vh="flare.save.v1",ix=()=>({settings:{control:"auto",sensitivity:1,invertPitch:!1,guidance:!0,quality:"auto",practiceDifficulty:"beginner",practiceWeather:"clear",haptics:!0,volume:{master:.9,engines:.7,environment:.7,callouts:1,music:.5,ui:.7},muted:!1},stats:{flights:0,landings:0,failures:0,best:0,totalScore:0,smoothestFpm:null,closestCentre:null,distance:0,nightLandings:0,crosswindLandings:0},daily:{},achievements:{},streak:{current:0,longest:0,lastDate:null}}),sx=3;class rx{constructor(){w(this,"data");const t=ix();try{const e=localStorage.getItem(vh);if(e){const n=JSON.parse(e);t.settings={...t.settings,...n.settings,volume:{...t.settings.volume,...n.settings?.volume??{}}},t.stats={...t.stats,...n.stats},t.daily=n.daily??{},t.achievements=n.achievements??{},t.streak={...t.streak,...n.streak}}}catch{}this.data=t}save(){try{localStorage.setItem(vh,JSON.stringify(this.data))}catch{}}attemptsLeft(t){return Math.max(0,sx-(this.data.daily[t]?.attempts.length??0))}beginDaily(t){var n;const e=(n=this.data.daily)[t]??(n[t]={attempts:[],best:0});return e.attempts.push(0),this.save(),e.attempts.length-1}finishDaily(t,e,n){var o;const s=(o=this.data.daily)[t]??(o[t]={attempts:[0],best:0});s.attempts[e]=n;const r=n>s.best;s.best=Math.max(s.best,n);const a=this.data.streak;if(a.lastDate!==t){const l=new Date(t+"T00:00:00Z");l.setUTCDate(l.getUTCDate()-1),a.current=a.lastDate===l.toISOString().slice(0,10)?a.current+1:1,a.longest=Math.max(a.longest,a.current),a.lastDate=t}return this.save(),r}}function un(i){const t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild}const Qt=(i,t)=>i.querySelector(t),wu='<svg viewBox="0 0 76 52" fill="none"><path d="M4 40 L50 8 L72 6 L40 30 Z" fill="#ff6b1a"/><path d="M4 40 L40 30 L58 42 Z" fill="#f5f7fa"/><path d="M8 48 Q38 50 70 34" stroke="#f5f7fa" stroke-width="3" stroke-linecap="round"/></svg>',Ne={stats:'<svg viewBox="0 0 24 24"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>',sound:'<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',mute:'<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4zM17 9l5 6M22 9l-5 6"/></svg>',settings:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',help:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17h.01"/></svg>',camera:'<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',recal:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/></svg>',wind:'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"><path d="M12 20V5M6 11l6-6 6 6"/></svg>'};function _i(i,t,e=2200){const n=un(`<div class="toast">${t}</div>`);i.appendChild(n),requestAnimationFrame(()=>n.classList.add("on")),setTimeout(()=>{n.classList.remove("on"),setTimeout(()=>n.remove(),400)},e)}class ax{constructor(t,e,n){w(this,"root");w(this,"raf",0);w(this,"done",()=>{});w(this,"cancelCb",()=>{});this.input=e,this.onGesture=n,this.root=un(`<div id="calibrate" class="screen modal"><div class="panel">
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
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",s=>{const r=s.target.closest("[data-a]")?.dataset.a;r&&(this.onGesture(),r==="cal"?this.calibrate():r==="fly"?this.finish("motion"):r==="touch"?this.finish("touch"):r==="back"&&(this.hide(),this.cancelCb()))})}show(t,e){this.done=t,this.cancelCb=e,this.set("Hold your phone comfortably","Your current position will become your neutral flight position.","",!1),this.stage(!1);const n=Qt(this.root,'[data-a="cal"]');n.textContent="CALIBRATE",n.className="btn primary",this.root.classList.add("on")}hide(){this.root.classList.remove("on"),cancelAnimationFrame(this.raf)}set(t,e,n,s){Qt(this.root,'[data-f="l1"]').textContent=t,Qt(this.root,'[data-f="l2"]').textContent=e;const r=Qt(this.root,'[data-f="status"]');r.textContent=n,r.classList.toggle("warn",s)}stage(t){Qt(this.root,'[data-f="phone"]').style.display=t?"none":"",Qt(this.root,'[data-f="pad"]').style.display=t?"":"none",Qt(this.root,'[data-a="fly"]').style.display=t?"":"none"}async calibrate(){this.set("Calibrating…","Keep the phone still for a moment.","",!1);const t=await this.input.calibration.calibrate();if(t==="active"){this.input.setMode("motion"),this.set("Sensors responding","Tilt left and right, forward and back. The aircraft behind follows your phone.","Neutral position set",!1);const e=Qt(this.root,'[data-a="cal"]');e.textContent="RECALIBRATE",e.className="btn ghost",this.stage(!0);const n=Qt(this.root,'[data-f="pad"] i'),s=()=>{const r=this.input.motion.read(),a=n.parentElement.offsetWidth*.4;n.style.transform=`translate(${r.roll*a}px, ${r.pitch*a}px)`,this.raf=requestAnimationFrame(s)};cancelAnimationFrame(this.raf),s()}else t==="denied"?this.set("Motion access was denied","You can fly with the on-screen stick instead. To use tilt controls, allow Motion & Orientation access for this site and try again.","Touch controls available",!0):this.set("No motion sensors found","This device is not reporting its orientation. You can fly with the on-screen stick, the mouse or the keyboard.","Touch and keyboard controls available",!0)}finish(t){t==="motion"&&this.input.calibration.recalibrate(),this.input.setMode(t),this.hide(),this.done(t)}}class ox{constructor(t,e){w(this,"root");w(this,"out");const n=(r,a,o,l,c,h=1)=>`<label>${a}<input type="range" data-k="${r}" min="${o}" max="${l}" step="${h}" value="${c}"><span data-o="${r}">${c}</span></label>`;this.root=un(`<div id="dev">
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
ias ${(r.ias/fe).toFixed(1)} kt  gs ${(r.gs/fe).toFixed(1)}
vs ${(r.vy/Rl).toFixed(0)} fpm  agl ${(r.agl/Li).toFixed(0)} ft
pitch ${(r.pitch*57.3).toFixed(1)} roll ${(r.roll*57.3).toFixed(1)} hdg ${(r.heading*57.3).toFixed(1)}
aoa ${(r.alpha*57.3).toFixed(1)} beta ${(r.beta*57.3).toFixed(1)} n ${r.loadFactor.toFixed(2)}
thr ${r.throttle.toFixed(2)} n1 ${r.n1.toFixed(2)} ge ${r.groundEffect.toFixed(2)}
x ${r.x.toFixed(1)} z ${r.z.toFixed(0)}
gear ${r.gearComp.map(l=>l.toFixed(2)).join(" ")} spl ${r.spoilers.toFixed(1)} rev ${r.reverser.toFixed(1)}`),this.out.textContent=o}}class lx{constructor(t,e){w(this,"root");w(this,"f",{});w(this,"hintShown",0);w(this,"hintText","");w(this,"lastText",0);w(this,"radioUntil",0);w(this,"decideUntil",0);w(this,"decideDur",7);w(this,"towerUntil",0);this.root=un(`<div id="hud" class="screen">
      <div class="hud-top">
        <div class="t1">${re.name} · RWY ${re.ident}</div>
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
    </div>`),t.appendChild(this.root),this.root.querySelectorAll("[data-f]").forEach(n=>this.f[n.dataset.f]=n),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]");if(!s)return;const r=s.dataset.a;if(r==="sound"){const a=e.sound();s.innerHTML=a?Ne.mute:Ne.sound,s.classList.toggle("off",a)}else e[r]()})}setMuted(t){const e=Qt(this.root,'[data-a="sound"]');e.innerHTML=t?Ne.mute:Ne.sound,e.classList.toggle("off",t)}radio(t,e,n){this.f.radioWho.textContent=t+":",this.f.radioText.textContent=e,this.f.radio.classList.add("on"),this.radioUntil=n+Math.min(7,2.5+e.length*.05)}decide(t,e=0,n=7){this.f.decide.classList.toggle("on",t),this.decideDur=n,this.decideUntil=t?e+n:0}setView(t){this.f.cockpit.classList.toggle("on",t)}tower(t,e,n=!1){this.f.towerText.textContent=t,this.f.tower.classList.add("on"),this.f.tower.classList.toggle("urgent",n),this.root.classList.toggle("alarm",n),this.towerUntil=e+5.5}show(t){this.f.yoke.style.display=t?"":"none",this.f.tower.classList.remove("on"),this.root.classList.remove("alarm"),this.f.radio.classList.remove("on"),this.decide(!1),Qt(this.root,'[data-a="recalibrate"]').style.display=t?"":"none",this.root.classList.add("on"),this.f.hint.classList.remove("on"),this.hintText="",this.hintShown=-10}hide(){this.root.classList.remove("on")}update(t,e,n,s,r={pitch:0,roll:0},a=null){const o=this.f;o.yoke.style.transform=`translateY(${r.pitch*12}px) rotate(${r.roll*55}deg) scale(${1-r.pitch*.06})`,this.towerUntil&&s>this.towerUntil&&(o.tower.classList.remove("on"),this.root.classList.remove("alarm"),this.towerUntil=0),this.radioUntil&&s>this.radioUntil&&(o.radio.classList.remove("on"),this.radioUntil=0),this.decideUntil&&(o.dbar.style.width=`${Math.max(0,(this.decideUntil-s)/this.decideDur)*100}%`,s>this.decideUntil&&this.decide(!1));const l=t.ias/fe,c=Math.max(0,t.agl/Li),h=t.vs/Rl;o.iasTicks.style.transform=`translateY(${l%10*2}px)`,o.altTicks.style.transform=`translateY(${c%20*1}px)`;const f=e.vRef/fe-4,d=e.vApp/fe+8;o.band.style.top=`calc(50% - ${(d-l)*2}px)`,o.band.style.height=`${(d-f)*2}px`;const u=t.z+re.aimDistance,m=xt(-t.x/Math.max(12,Math.min(60,12+t.z*.02)),-1,1);o.loc.style.transform=`translateX(${m*120}px) rotate(45deg)`;const v=Math.atan2(t.agl,Math.max(30,u))/Dt,g=t.onGround||u<60?0:xt((re.glideDeg-v)/1,-1,1);if(o.gs.style.transform=`translateY(${g*34}px) rotate(45deg)`,o.vsDot.style.left=`${50+xt(h/1200,-1,1)*50}%`,o.stall.classList.toggle("on",n),s-this.lastText<.08)return;this.lastText=s,o.ias.textContent=String(Math.round(l)),o.alt.textContent=String(c>50?Math.round(c/10)*10:Math.round(c)),o.vs.textContent=(h>0?"+":"")+String(Math.round(h/10)*10),o.dist.style.color=a!==null?"#ff6a5c":"",o.dist.style.fontWeight=a!==null?"700":"",a!==null?o.dist.textContent=a>0?`SUMMIT 185 LANDS IN ${Math.ceil(a)} s`:"SUMMIT 185 GOING AROUND":o.dist.textContent=t.z>0?`${(t.z/1e3).toFixed(1)} km`:t.onGround?`${Math.round(-t.z)} m`:"OVER RWY";const p=Math.hypot(t.windX,t.windZ),y=(Math.atan2(-t.windX,t.windZ)/Dt+re.headingDeg+720)%360;o.wind.textContent=`${String(Math.round(y/10)*10||360).padStart(3,"0")}° / ${Math.round(p/fe)} KT`,o.windArrow.style.transform=`rotate(${Math.atan2(t.windX,-t.windZ)/Dt}deg)`,o.hdg.textContent=`HDG ${String(Math.round((t.heading/Dt+re.headingDeg+360)%360)||360).padStart(3,"0")}°`;const x=xu(Math.atan2(t.y,Math.max(1,u))/Dt);o.papi.querySelectorAll("i").forEach((_,R)=>_.classList.toggle("w",R>=4-x)),o.papi.style.visibility=t.onGround||u<0?"hidden":"visible"}setHint(t,e){const n=this.f.hint;if(!t){e-this.hintShown>1.2&&(n.classList.remove("on"),this.hintText="");return}t.text!==this.hintText&&(e-this.hintShown>1||t.urgent)?(this.hintText=t.text,this.hintShown=e,n.textContent=t.text,n.classList.toggle("urgent",t.urgent),n.classList.add("on")):t.text===this.hintText&&(this.hintShown=Math.max(this.hintShown,e-.6))}}class cx{constructor(t,e){w(this,"root");w(this,"timer",0);this.root=un(`<div id="menu" class="screen">
      <div class="top">
        <div class="logo">${wu}<span>FLARE</span></div>
        <div class="icons">
          <button class="icon-btn" data-a="stats" aria-label="Statistics">${Ne.stats}</button>
          <button class="icon-btn" data-a="sound" aria-label="Sound">${Ne.sound}</button>
          <button class="icon-btn" data-a="settings" aria-label="Settings">${Ne.settings}</button>
          <button class="icon-btn" data-a="help" aria-label="How to play">${Ne.help}</button>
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
    </div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]");if(!s)return;const r=s.dataset.a;if(r==="sound"){const a=e.sound();s.innerHTML=a?Ne.mute:Ne.sound,s.classList.toggle("off",a)}else e[r]()})}setMuted(t){const e=Qt(this.root,'[data-a="sound"]');e.innerHTML=t?Ne.mute:Ne.sound,e.classList.toggle("off",t)}show(t,e,n,s){Qt(this.root,'[data-f="wind"]').innerHTML=`Wind <b>${Math.round(t.wind.speed/fe)} KT</b>`,Qt(this.root,'[data-f="wx"]').textContent=N_[t.weather],Qt(this.root,'[data-f="diff"]').textContent=mu[t.difficulty].label,Qt(this.root,'[data-f="left"]').textContent=e>0?`${e} ranked attempt${e===1?"":"s"} left`:`Today's best ${n??0}`,Qt(this.root,'[data-a="start"]').textContent=e>0?"START LANDING":"FLY AGAIN (UNRANKED)",Qt(this.root,'[data-f="howto"]').textContent=s?"Tilt your phone to fly":"Arrow keys or drag to fly";const r=()=>{const a=F_(),o=Math.floor(a/36e5),l=Math.floor(a%36e5/6e4);Qt(this.root,'[data-f="next"]').textContent=`Next in ${o}h ${String(l).padStart(2,"0")}m`};r(),clearInterval(this.timer),this.timer=window.setInterval(r,3e4),this.root.classList.add("on")}hide(){this.root.classList.remove("on"),clearInterval(this.timer)}}class hx{constructor(t){w(this,"root");this.root=un(`<div id="loading" class="screen on"><div>
      <div class="logo">${wu}<span>FLARE</span></div>
      <div class="bar"><i></i></div><div class="label" data-f="msg">Preparing</div><div data-f="err"></div></div></div>`),t.appendChild(this.root)}progress(t,e){Qt(this.root,".bar i").style.width=`${Math.round(t*100)}%`,Qt(this.root,'[data-f="msg"]').textContent=`${e} · ${Math.round(t*100)}%`}error(t,e,n){const s=un(`<div class="error-box"><b>${t}</b><p style="color:var(--dim);font-size:14px;line-height:1.5">${e}</p><div class="actions"></div></div>`);for(const[a,o]of n){const l=un(`<button class="btn ghost small">${a}</button>`);l.onclick=o,Qt(s,".actions").appendChild(l)}const r=Qt(this.root,'[data-f="err"]');r.innerHTML="",r.appendChild(s),this.root.classList.add("on")}hide(){this.root.classList.remove("on")}}class ux{constructor(t,e){w(this,"root");this.root=un(`<div class="screen modal" id="pause"><div class="panel" style="text-align:center;max-width:400px">
      <h2 data-f="title">PAUSED</h2><p data-f="msg">Your flight is frozen exactly where you left it.</p>
      <div class="actions"><button class="btn primary" data-a="resume">RESUME</button></div>
      <div class="actions" style="margin-top:10px"><button class="btn ghost small" data-a="recalibrate">RECALIBRATE</button><button class="btn ghost small" data-a="restart">RESTART</button><button class="btn ghost small" data-a="menu">MAIN MENU</button></div>
    </div></div>`),t.appendChild(this.root),this.root.addEventListener("click",n=>{const s=n.target.closest("[data-a]")?.dataset.a;s&&e[s]()})}show(t,e,n){Qt(this.root,'[data-f="title"]').textContent=t,Qt(this.root,'[data-f="msg"]').textContent=e,Qt(this.root,'[data-a="recalibrate"]').style.display=n?"":"none",this.root.classList.add("on")}hide(){this.root.classList.remove("on")}get open(){return this.root.classList.contains("on")}}class dx{constructor(t,e){w(this,"root");w(this,"slider");w(this,"dragging",!1);this.root=un(`<div id="replay" class="screen">
      <div class="tag chip">REPLAY · YOUR ACTUAL FLIGHT</div>
      <div class="bar">
        <button class="btn ghost small" data-a="toggle">PAUSE</button>
        <input type="range" min="0" max="1" step="0.001" value="0">
        <div class="seg" data-f="speeds">${[.25,.5,1,2].map(r=>`<button data-s="${r}" class="${r===1?"on":""}">${r}x</button>`).join("")}</div>
        <select data-f="view">${Xv.map(r=>`<option>${r}</option>`).join("")}</select>
        <button class="btn ghost small on" data-a="slowmo">SLOW-MO TOUCHDOWN: ON</button>
        <button class="btn primary small" data-a="exit">DONE</button>
      </div></div>`),t.appendChild(this.root),this.slider=Qt(this.root,'input[type="range"]'),this.slider.addEventListener("input",()=>{this.dragging=!0,e.seek(parseFloat(this.slider.value))}),this.slider.addEventListener("change",()=>this.dragging=!1);const n=Qt(this.root,'[data-f="view"]');n.style.cssText="background:rgba(255,255,255,.08);color:#fff;border:1px solid var(--line);border-radius:10px;padding:7px 10px;font:inherit;font-size:13px",n.addEventListener("change",()=>e.view(n.value));let s=!0;this.root.addEventListener("click",r=>{const a=r.target,o=a.closest("[data-s]");if(o){e.speed(parseFloat(o.dataset.s)),this.root.querySelectorAll("[data-s]").forEach(c=>c.classList.toggle("on",c===o));return}const l=a.closest("[data-a]")?.dataset.a;l==="toggle"?a.closest("[data-a]").textContent=e.toggle()?"PAUSE":"PLAY":l==="slowmo"?(s=!s,e.slowmo(s),a.closest("[data-a]").textContent=`SLOW-MO TOUCHDOWN: ${s?"ON":"OFF"}`):l==="exit"&&e.exit()})}show(t){Qt(this.root,'[data-f="view"]').value=t,Qt(this.root,'[data-a="toggle"]').textContent="PAUSE",this.root.classList.add("on")}setProgress(t){this.dragging||(this.slider.value=String(t))}hide(){this.root.classList.remove("on")}}class fx{constructor(t,e){w(this,"root");w(this,"raf",0);this.root=un(`<div id="results" class="screen"><div class="panel">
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
        <div>Bank angle <b>${Math.abs(s.bankDeg).toFixed(1)}°</b></div><div>Heading error <b>${Math.abs(s.headingErrDeg).toFixed(1)}°</b></div></div>`,r+=t.categories.map(c=>`<div class="cat"><div class="h"><span>${c.label}</span><b>${c.points.toFixed(c.points%1?1:0)} / ${c.max}</b></div><div class="track"><i data-w="${c.points/c.max*100}"></i></div></div>`).join(""),r+=t.penalties.map(c=>`<div class="penalty"><span>${c.label}</span><span>−${c.points.toFixed(0)}</span></div>`).join("")),r+=t.feedback.map(c=>`<div class="feedback">${c}</div>`).join(""),e.unlocked.length&&(r+=`<div class="feedback" style="border-color:var(--good)">Achievement unlocked: ${e.unlocked.join(", ")}</div>`),Qt(this.root,'[data-f="body"]').innerHTML=r,this.root.classList.add("on");const a=Qt(this.root,'[data-f="score"]'),o=performance.now();cancelAnimationFrame(this.raf);const l=()=>{const c=Math.min(1,(performance.now()-o)/1300);a.textContent=String(Math.round(t.total*(1-Math.pow(1-c,3)))),c<1&&(this.raf=requestAnimationFrame(l))};l(),setTimeout(()=>this.root.querySelectorAll(".track i").forEach(c=>c.style.width=c.dataset.w+"%"),60)}hide(){this.root.classList.remove("on"),cancelAnimationFrame(this.raf)}}function px(i,t){const s=document.createElement("canvas");s.width=1080,s.height=1350;const r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,1350);a.addColorStop(0,"#12305a"),a.addColorStop(1,"#071426"),r.fillStyle=a,r.fillRect(0,0,1080,1350),r.save(),r.translate(1080/2-150,120),r.scale(4,4),r.fillStyle="#ff6b1a",r.beginPath(),r.moveTo(4,40),r.lineTo(50,8),r.lineTo(72,6),r.lineTo(40,30),r.fill(),r.fillStyle="#f5f7fa",r.beginPath(),r.moveTo(4,40),r.lineTo(40,30),r.lineTo(58,42),r.fill(),r.restore(),r.textAlign="center",r.fillStyle="#f5f7fa";const o=(l,c,h,f="#f5f7fa",d=0)=>{r.font=h,r.fillStyle=f,r.letterSpacing=d+"px",r.fillText(l,1080/2,c)};return o("FLARE",420,"italic 800 110px Helvetica, Arial, sans-serif","#f5f7fa",26),o(t?"DAILY LANDING CHALLENGE":"PRACTICE LANDING",500,"600 34px Helvetica, Arial, sans-serif","rgba(245,247,250,0.7)",8),o(re.name,600,"800 64px Helvetica, Arial, sans-serif","#f5f7fa",10),o(`${i.total}/100`,810,"800 210px Helvetica, Arial, sans-serif"),o(i.rating,900,"800 58px Helvetica, Arial, sans-serif","#ff8a3d",8),i.touchdown&&!i.failed&&(o(`Vertical speed: ${Math.round(i.touchdown.vsFpm)} ft/min`,1010,"500 38px Helvetica, Arial, sans-serif","rgba(245,247,250,0.85)"),o(`Centreline offset: ${Math.abs(i.touchdown.offsetM).toFixed(1)} m`,1064,"500 38px Helvetica, Arial, sans-serif","rgba(245,247,250,0.85)")),o("“Can you beat my landing?”",1230,"italic 600 44px Helvetica, Arial, sans-serif"),new Promise(l=>s.toBlob(c=>l(c),"image/png"))}class mx{constructor(t,e,n){w(this,"root");this.store=e,this.onChange=n,this.root=un('<div class="screen modal" id="panels"></div>'),t.appendChild(this.root),this.root.addEventListener("click",s=>{const r=s.target;(r===this.root||r.closest('[data-a="close"]'))&&this.hide();const a=r.closest("[data-set]");a&&(this.apply(a.dataset.set,a.dataset.v),this.settings())}),this.root.addEventListener("input",s=>{const r=s.target;r.dataset.set&&this.apply(r.dataset.set,r.type==="checkbox"?String(r.checked):r.value)})}get open(){return this.root.classList.contains("on")}hide(){this.root.classList.remove("on")}show(t){this.root.innerHTML=`<div class="panel">${t}<div class="actions"><button class="btn primary small" data-a="close">DONE</button></div></div>`,this.root.classList.add("on")}apply(t,e){const n=this.store.data.settings;t.startsWith("vol.")?n.volume[t.slice(4)]=parseFloat(e):t==="sensitivity"?n.sensitivity=parseFloat(e):e==="true"||e==="false"?n[t]=e==="true":n[t]=e,this.store.save(),this.onChange()}settings(){const t=this.store.data.settings,e=(r,a,o)=>`<div class="seg">${o.map(([l,c])=>`<button class="${a===l?"on":""}" data-set="${r}" data-v="${l}">${c}</button>`).join("")}</div>`,n=(r,a,o=0,l=1)=>`<input type="range" min="${o}" max="${l}" step="0.05" value="${a}" data-set="${r}">`,s=(r,a)=>`<input type="checkbox" ${a?"checked":""} data-set="${r}" style="width:20px;height:20px;accent-color:var(--orange)">`;this.show(`<h2>SETTINGS</h2>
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
      ${Su.map(a=>`<div class="row" style="opacity:${t.achievements[a.id]?1:.45}"><span><b>${a.name}</b><br><span style="color:var(--dim);font-size:12px">${a.text}</span></span><span class="v">${t.achievements[a.id]?"✓":""}</span></div>`).join("")}
      <p>Global leaderboards are not connected in this build, so no rankings are shown.</p>`)}help(){this.show(`<h2>HOW TO PLAY</h2>
      <p><b style="color:#fff">Tilt left or right</b> to bank and steer toward the runway centreline.</p>
      <p><b style="color:#fff">Tilt the top edge away</b> to lower the nose and descend faster. <b style="color:#fff">Tilt it toward you</b> to raise the nose.</p>
      <p>Follow the lights beside the runway: two white and two red means you are on the correct glide path.</p>
      <p>At about 30 feet, <b style="color:#fff">gently tilt back</b> to flare. Touch down softly on the main wheels, on the centreline, near the large white blocks.</p>
      <p>Small, smooth corrections score best. You get three ranked attempts each day and unlimited practice.</p>`)}}class gx{constructor(){w(this,"stages",[])}add(t,e,n){return this.stages.push({name:t,weight:e,run:n}),this}async load(t){const e=this.stages.reduce((s,r)=>s+r.weight,0);let n=0;for(const s of this.stages){t(n/e,s.name),await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));try{await s.run(r=>t((n+s.weight*r)/e,s.name))}catch(r){throw new Error(`${s.name} failed: ${r.message}`)}n+=s.weight}t(1,"Ready"),this.stages=[]}}class vx{constructor(t,e,n){w(this,"acc",0);w(this,"last",0);w(this,"raf",0);w(this,"running",!1);w(this,"maxFps",0);w(this,"lastRender",0);this.step=t,this.fixed=e,this.render=n}start(){if(this.running)return;this.running=!0,this.last=performance.now();const t=e=>{if(!this.running||(this.raf=requestAnimationFrame(t),this.maxFps&&e-this.lastRender<1e3/this.maxFps-1))return;const n=Math.max(0,Math.min(.1,(e-this.last)/1e3));this.last=e,this.lastRender=e,this.acc+=n;let s=0;for(;this.acc>=this.step&&s++<16;)this.fixed(this.step),this.acc-=this.step;this.acc>this.step&&(this.acc=0),this.render(this.acc/this.step,n)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}resync(){this.last=performance.now(),this.acc=0}}class Fl{constructor(t){w(this,"fps",60);w(this,"frameMs",16.7);w(this,"pixelRatio",1);w(this,"level");w(this,"preset");w(this,"slow",0);w(this,"fast",0);w(this,"minRatio",.6);w(this,"onResize",()=>{});this.level=t==="auto"?Fl.detect():t,this.preset=Uv[this.level],this.pixelRatio=Math.min(window.devicePixelRatio||1,this.preset.maxPixelRatio)}static detect(){const t=matchMedia("(pointer: coarse)").matches,e=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||4;return t?e>=6&&n>=4&&(window.devicePixelRatio||1)>=3?"high":e>=4?"medium":"low":e>=8?"high":"medium"}frame(t){this.frameMs+=(t*1e3-this.frameMs)*.05,this.fps=1e3/this.frameMs,this.frameMs>21?(this.slow+=t,this.fast=0):this.frameMs<14?(this.fast+=t,this.slow=0):this.slow=this.fast=0;const e=Math.min(window.devicePixelRatio||1,this.preset.maxPixelRatio);this.slow>1.5&&this.pixelRatio>this.minRatio?(this.pixelRatio=Math.max(this.minRatio,this.pixelRatio*.85),this.slow=0,this.onResize()):this.fast>6&&this.pixelRatio<e&&(this.pixelRatio=Math.min(e,this.pixelRatio*1.1),this.fast=0,this.onResize())}}const us=class us{constructor(t,e,n){w(this,"renderer");w(this,"scene",new Sg);w(this,"camera",new We(40,1,2,7e4));w(this,"camA",new We);w(this,"camB",new We);w(this,"composer",null);w(this,"perf");w(this,"store",new rx);w(this,"platform",new nx);w(this,"leaderboard",new ex);w(this,"audio",new Vv);w(this,"input");w(this,"terrain",new E_);w(this,"water");w(this,"sky");w(this,"lighting");w(this,"lights",new M_);w(this,"runway");w(this,"airport");w(this,"smoke",new u_);w(this,"rain",new d_);w(this,"aircraft");w(this,"weather",dh.clear);w(this,"weatherKind",null);w(this,"mode","loading");w(this,"paused",!1);w(this,"session");w(this,"challenge");w(this,"autopilot",null);w(this,"prev");w(this,"cur");w(this,"view",{});w(this,"chase",new Wv);w(this,"replayCam",new Yv);w(this,"cineBlend",0);w(this,"callouts",new Hv);w(this,"time",0);w(this,"lastInput",{pitch:0,roll:0});w(this,"pendingFx",[]);w(this,"score",null);w(this,"dailyIndex",-1);w(this,"dailyKey","");w(this,"replay",{t:0,speed:1,playing:!0,slowmo:!0,evIndex:0});w(this,"sprayAcc",0);w(this,"trafficMesh",[]);w(this,"ts",{x:0,y:0,z:0,heading:0,pitch:0,visible:!1,onRunway:!1});w(this,"goArounds",0);w(this,"lastSurprise",null);w(this,"cutUntil",0);w(this,"real",0);w(this,"inCut",!1);w(this,"loop");w(this,"ui");w(this,"loading");w(this,"menu");w(this,"calib");w(this,"hud");w(this,"results");w(this,"panels");w(this,"pauseUi");w(this,"replayBar");w(this,"dev");w(this,"handsOff",!1);w(this,"pendingChallenge");w(this,"tmp",new D);this.canvas=t,this.params=n,this.ui=e,this.loading=new hx(e);const s=n.get("q");this.perf=new Fl(s&&["low","medium","high","ultra"].includes(s)?s:this.store.data.settings.quality),this.input=new s_(e),this.loop=new vx(Nv,r=>this.fixedUpdate(r),(r,a)=>this.render(r,a))}async start(){try{if(this.renderer=new Mg({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",stencil:!1}),!this.renderer.capabilities.isWebGL2)throw new Error("WebGL 2 is not available")}catch{this.loading.error("3D graphics are not available","FLARE needs WebGL 2. Try updating your browser, enabling hardware acceleration, or opening the game on a newer device. A simplified 2D fallback is not included in this build.",[["Try again",()=>location.reload()]]);return}const t=this.renderer;t.outputColorSpace=ze,t.toneMapping=ol,t.shadowMap.enabled=!0,t.shadowMap.type=al,this.canvas.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.loop.stop(),this.audio.suspend(),this.loading.error("Graphics were interrupted","The device reclaimed the graphics context. Your statistics are saved.",[["Reload",()=>location.reload()]])}),t.debug.onShaderError=(s,r,a,o)=>{console.error("Shader failed to compile"),this.loading.error("A shader failed to compile","This graphics driver rejected one of the game shaders. Try the Low graphics setting.",[["Use low graphics",()=>{location.search="?q=low"}],["Reload",()=>location.reload()]])};const e=this.perf.preset,n=new gx;n.add("Assembling aircraft",2,()=>{this.aircraft=new Gv,this.scene.add(this.aircraft.root)}).add("Shaping mountains",6,s=>this.terrain.build(e.terrainGrid,s).then(()=>{this.scene.add(this.terrain.mesh)})).add("Planting forests",2,()=>{this.scene.add(A_(e.trees))}).add("Building airport",3,()=>{this.runway=new __(this.lights),this.airport=new x_(this.lights),this.lights.build(),this.scene.add(this.runway.group,this.airport.group,this.lights.points),this.trafficMesh=[this.airport.makeTraffic(),this.airport.makeTraffic(),this.airport.makeTraffic()],this.scene.add(...this.trafficMesh)}).add("Filling the lake",1,()=>{this.water=new C_,this.scene.add(this.water.mesh)}).add("Lighting the scene",2,()=>{this.sky=new w_(e.clouds),this.scene.add(this.sky.group,this.smoke.points,this.rain.lines),this.lighting=new S_(this.scene,e.shadowSize),this.scene.fog=new xl(16777215,3e-5),this.setupPipeline(),this.buildUi(),this.newAttract(),this.applyWeather(this.challenge.weather),this.resize(),this.renderer.compile(this.scene,this.camera)});try{await n.load((s,r)=>this.loading.progress(s,r))}catch(s){console.error(s),this.loading.error("Loading failed",String(s.message),[["Try again",()=>location.reload()],["Use low graphics",()=>{location.search="?q=low"}]]);return}window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),250)),this.perf.onResize=()=>this.resize(),this.platform.onPause(()=>this.pause("PAUSED","Your flight is frozen exactly where you left it.")),this.applySettings(),this.loading.hide(),this.showMenu(),this.loop.start(),this.params.get("dev")&&this.dev.toggle()}setupPipeline(){if(!this.perf.preset.bloom)return;const t=this.renderer.getDrawingBufferSize(new st),e=new hn(t.x,t.y,{type:Sn,samples:4});this.composer=new _v(this.renderer,e),this.composer.addPass(new Mv(this.scene,this.camera)),this.composer.addPass(new Ts(new st(t.x/2,t.y/2),.2,.5,1.15)),this.composer.addPass(new yv)}resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(this.perf.pixelRatio),this.renderer.setSize(t,e,!1),this.composer?.setPixelRatio(this.perf.pixelRatio),this.composer?.setSize(t,e);for(const n of[this.camera,this.camA,this.camB])n.aspect=t/e,n.updateProjectionMatrix()}buildUi(){const t=this.ui,e=()=>{this.audio.init(),this.audio.click()};this.menu=new cx(t,{start:()=>{e(),this.beginFlight(!0)},practice:()=>{e(),this.beginFlight(!1)},stats:()=>{e(),this.panels.stats()},settings:()=>{e(),this.panels.settings()},help:()=>{e(),this.panels.help()},sound:()=>this.toggleMute()}),this.calib=new ax(t,this.input,()=>this.audio.init()),this.hud=new lx(t,{pause:()=>this.pause("PAUSED","Your flight is frozen exactly where you left it."),recalibrate:()=>{this.input.calibration.recalibrate()&&_i(t,"Neutral position reset")},sound:()=>this.toggleMute(),camera:()=>{const n=this.chase.nextMode();_i(t,`View: ${n==="chase"?"behind":n}`,900)},commit:()=>{this.cutUntil=Math.min(this.cutUntil,this.real+.5),this.hud.decide(!1),this.audio.radio("Committed to land, Flare 220.","you"),this.hud.radio("YOU","Committed to land, Flare 220.",this.time)},goAround:()=>{this.cutUntil=Math.min(this.cutUntil,this.real+.5),this.hud.decide(!1),this.session.landing.pilotGoAround(this.session.physics),this.audio.radio("Going around, Flare 220.","you"),this.hud.tower("Going around. Pull back and climb.",this.time)}}),this.results=new fx(t,{again:()=>{this.audio.click(),this.results.hide(),this.beginFlight(this.challenge.id.startsWith("daily"),!0)},replay:()=>{this.audio.click(),this.startReplay()},share:()=>this.share(),menu:()=>{this.audio.click(),this.results.hide(),this.showMenu()}}),this.panels=new mx(t,this.store,()=>this.applySettings()),this.pauseUi=new ux(t,{resume:()=>this.resume(),recalibrate:()=>{this.input.calibration.recalibrate(),this.resume(),_i(t,"Neutral position reset")},restart:()=>{this.pauseUi.hide(),this.paused=!1,this.audio.resume(),this.startSession(this.challenge),this.enterFlight()},menu:()=>{this.pauseUi.hide(),this.paused=!1,this.audio.resume(),this.showMenu()}}),this.replayBar=new dx(t,{seek:n=>{this.replay.t=n*this.session.recorder.duration,this.replay.evIndex=this.session.recorder.events.findIndex(s=>s.t>this.replay.t),this.replay.evIndex<0&&(this.replay.evIndex=1e9)},speed:n=>this.replay.speed=n,view:n=>{this.replayCam.view=n,this.replayCam.reset()},toggle:()=>this.replay.playing=!this.replay.playing,slowmo:n=>this.replay.slowmo=n,exit:()=>{this.replayBar.hide(),this.mode="results",this.replayCam.view="Runway side",this.results.show(this.score,{ranked:this.challenge.ranked,personalBest:!1,attemptsLeft:this.store.attemptsLeft(os()),unlocked:[]})}}),this.dev=new ox(t,{restart:n=>this.devFlight(so({windKt:n.windKt,windDir:n.windDir,startAlt:n.altFt*Li,airspeed:n.speedKt*fe,startDist:n.dist,weather:n.weather,difficulty:n.difficulty}),null),scenario:n=>{const s={autoland:{},"no flare":{flareHeight:0},"early flare":{flareHeight:30,flareSink:.15},"late flare":{flareHeight:2.2},"offset 60 m":{lateralTarget:60},"bank at touchdown":{holdBank:20*Dt}};this.devFlight(so({startOffset:20}),n==="hands off"?"off":{...ia,...s[n]})},simulate:(n,s,r)=>{this.input.motion.simulate(n),n&&(this.input.motion.ingest(0,s,r,0,performance.now()/1e3),this.input.calibration.calibrated||this.input.calibration.recalibrate(),this.input.setMode("motion"))}}),this.input.keyboard.onAction=n=>{n==="dev"?this.dev.toggle():n==="pause"?this.paused?this.resume():this.mode==="flight"&&this.pause("PAUSED","Your flight is frozen exactly where you left it."):n==="camera"&&(this.mode==="flight"||this.mode==="menu")?_i(t,`Camera: ${this.chase.nextMode()}`,900):n==="restart"&&(this.mode==="results"?(this.results.hide(),this.beginFlight(!1,!0)):this.mode==="flight"&&(this.input.mode==="motion"&&this.input.calibration.recalibrate()?_i(t,"Neutral position reset"):(this.startSession(this.challenge),this.enterFlight())))}}applySettings(){const t=this.store.data.settings;this.input.setOptions({sensitivity:t.sensitivity,invertPitch:t.invertPitch}),this.platform.hapticsEnabled=t.haptics,this.audio.setVolumes(t.volume,t.muted),this.menu?.setMuted(t.muted),this.hud?.setMuted(t.muted)}toggleMute(){const t=this.store.data.settings;return t.muted=!t.muted,this.store.save(),this.audio.init(),this.applySettings(),t.muted}applyWeather(t){if(t===this.weatherKind)return;this.weatherKind=t;const e=this.weather=dh[t];this.sky.apply(e),this.lighting.apply(e,this.sky.sunDir);const n=this.scene.fog;n.color.set(e.fogColor),n.density=e.fogDensity,this.renderer.toneMappingExposure=e.exposure,this.terrain.applySun(e.night?new D(0,-1,0):this.sky.sunDir),this.airport.setSun(this.sky.sunDir,e.night),this.water.setColors(e.waterShallow,e.waterDeep,e.ripple),this.runway.setWet(e.wet),this.aircraft.lightBoost=e.night?1:e.lights>1?.4:0,this.sky.update(0,this.camera),this.lighting.captureEnvironment(this.renderer,new D(0,30,900),this.perf.preset.reflections,[this.water.mesh,this.aircraft.root,this.lights.points,this.smoke.points,this.rain.lines])}startSession(t,e=null,n=!1){this.challenge=t,this.session=new J_(t,{guidance:this.store.data.settings.guidance,approachNo:n?this.goArounds:0}),this.autopilot=e&&e!=="off"?new U_(this.session.spec,this.session.tuning.maxBank,e):null,this.handsOff=e==="off",this.prev=this.session.frame(),this.cur=this.session.frame(),this.callouts.reset(this.session.state.agl),this.chase.reset(),this.replayCam.reset(),this.cineBlend=0,this.cutUntil=0,this.score=null,this.pendingFx.length=0,this.applyWeather(t.weather)}newAttract(){const t=Kr();this.startSession({...t,ranked:!1,startOffset:0,surprise:"none",wind:{...t.wind,turbulence:.12,gust:.5}},{...ia}),this.challenge=t}showMenu(){this.mode="menu",this.hud.hide(),this.replayBar.hide(),this.input.setFlying(!1),this.newAttract();const t=os();this.menu.show(Kr(),this.store.attemptsLeft(t),this.store.data.daily[t]?.best??null,this.platform.isTouch)}beginFlight(t,e=!1){const n=os(),s=this.store.data.settings;let r;if(t)r=this.store.attemptsLeft(n)>0?Kr(n):{...Kr(n),ranked:!1,id:"daily-unranked"};else{const o=Math.random(),l=["none","gust",s.practiceDifficulty==="beginner"?"gust":"shear","departure","pressure","incursion","slowVacate","disabled","lineUp","incursion","pressure"];let c=l[Math.floor(o*l.length)];c===this.lastSurprise&&(c=l[(l.indexOf(c)+3)%l.length]),this.lastSurprise=c,r=so({difficulty:s.practiceDifficulty,weather:s.practiceWeather,surprise:c})}this.pendingChallenge=r;const a=s.control==="motion"||s.control==="auto"&&this.platform.isTouch;this.menu.hide(),a&&!(e&&this.input.mode==="motion"&&this.input.motion.status==="active")?(this.mode="calibrate",this.calib.show(()=>this.launch(),()=>this.showMenu())):(a?this.input.calibration.recalibrate():this.input.setMode("touch"),this.launch())}launch(){const t=this.pendingChallenge;this.dailyIndex=-1,this.goArounds=0,t.ranked&&(this.dailyKey=os(),this.dailyIndex=this.store.beginDaily(this.dailyKey)),this.startSession(t),this.enterFlight(),this.platform.tryPortrait()}enterFlight(){this.mode="flight",this.results.hide(),this.menu.hide(),this.hud.show(this.input.mode==="motion"),this.input.setFlying(!this.autopilot&&!this.handsOff),this.audio.init(),this.loop.resync()}devFlight(t,e){this.menu.hide(),this.results.hide(),this.calib.hide(),this.replayBar.hide(),this.startSession(t,e),this.enterFlight()}pause(t,e){if(this.paused||this.mode!=="flight"){document.hidden&&this.audio.suspend();return}this.paused=!0,this.audio.suspend(),this.pauseUi.show(t,e,this.input.mode==="motion")}resume(){this.paused&&(this.input.mode==="motion"&&this.input.calibration.needsRecalibration&&this.input.calibration.recalibrate(),this.paused=!1,this.pauseUi.hide(),this.audio.resume(),this.loop.resync())}finishFlight(){const t=this.session,e=this.score=t.score();this.mode="results",this.hud.hide(),this.input.setFlying(!1);let n=!1,s=[];if(!this.autopilot&&!this.handsOff){this.dailyIndex>=0&&this.store.finishDaily(this.dailyKey,this.dailyIndex,e.total);const r=tx(this.store.data,e,this.challenge,t.wind.components().cross,t.distanceFlown);n=r.personalBest,s=r.unlocked,this.store.save(),this.challenge.ranked&&this.leaderboard.available&&this.leaderboard.submit({challengeId:this.challenge.id,score:e.total,touchdown:e.touchdown,replay:t.recorder.frames})}!e.failed&&e.total>=90&&this.audio.success(),this.results.show(e,{ranked:this.challenge.ranked,personalBest:n,attemptsLeft:this.store.attemptsLeft(os()),unlocked:s})}startReplay(){this.results.hide(),this.mode="replay",this.replay.t=0,this.replay.evIndex=0,this.replay.playing=!0,this.replayCam.view="Runway side";const t=this.session.landing.touchdown;this.replayCam.spotZ=t?-t.distanceM-60:-300,this.replayCam.reset(),this.replayBar.show(this.replayCam.view)}async share(){if(!this.score)return;const t=this.score,e=await px(t,this.challenge.ranked),n=`FLARE · ${this.challenge.ranked?"Daily Landing Challenge":"Practice"} · Alpine Bay · ${t.total}/100 ${t.rating}. Can you beat my landing?`,s=await this.platform.share("FLARE",n,e);s==="downloaded"?_i(this.ui,"Result card saved"):s==="copied"&&_i(this.ui,"Result copied")}fixedUpdate(t){if(this.paused||this.mode==="loading"||this.mode==="replay")return;const e=this.session;let n=this.input.read(t);if(this.mode==="menu"||this.mode==="calibrate"){const s=this.autopilot.update(e.state,t);this.mode==="calibrate"?n={pitch:xt(s.pitch+n.pitch*.8,-1,1),roll:xt(s.roll*.4+n.roll,-1,1),throttle:null}:n=s,e.step(t,n),(e.state.agl<55||e.landing.phase==="failed"||Math.abs(e.state.x)>300)&&this.newAttract()}else if(this.mode==="flight"){if(this.autopilot?n=this.autopilot.update(e.state,t):this.handsOff&&(n={pitch:0,roll:0,throttle:null}),this.input.mode==="motion"&&this.input.calibration.needsRecalibration&&!this.autopilot){this.pause("SCREEN ROTATED","Hold your phone comfortably, then resume. Your new position becomes neutral.");return}if(e.step(this.real<this.cutUntil?t*.2:t,n),this.handleEvents(e.events),e.landing.goAroundDone){this.reapproach();return}const s=this.callouts.update(e.state.agl);s&&!e.landing.touchdown&&this.audio.callout(s),e.landing.complete&&this.finishFlight()}else this.mode==="results"&&(e.step(t,{pitch:0,roll:0,throttle:null}),this.handleEvents(e.events));this.lastInput=n,this.prev=this.cur,this.cur=e.frame()}reapproach(){this.goArounds++;const t=this.autopilot?{...ia}:this.handsOff?"off":null;this.startSession(this.challenge,t,!0),this.enterFlight(),this.hud.radio("TOWER","Good go-around, Flare 220. Turning you back onto final.",this.time)}handleEvents(t){for(const e of t){this.pendingFx.push({...e});const n=xt(Math.abs(e.vsFpm??0)/600,0,1.3);if(e.type==="mainTouch")this.audio.touchdown(e.vsFpm??0),this.chase.addShake(.25+n*1.6),this.platform.haptic(n<.3?18:n<.7?45:[90,40,60]);else if(e.type==="noseTouch")this.audio.noseTouch(),this.chase.addShake(.3),this.platform.haptic(12);else if(e.type==="radio"){if(this.mode!=="flight"&&this.mode!=="results")continue;const s=e.who??"tower";this.audio.radio(e.detail??"",s),e.banner&&this.mode==="flight"?(this.hud.tower(e.detail??"",this.time),this.platform.haptic(25)):this.hud.radio(Z_[s],e.detail??"",this.time),e.look&&this.mode==="flight"&&!this.autopilot&&(this.cutUntil=this.real+3.2),e.decide&&this.mode==="flight"&&!this.autopilot&&(this.cutUntil=this.real+us.CUT_SECONDS,this.hud.decide(!0,this.time,us.CUT_SECONDS))}else e.type==="tower"&&this.mode==="flight"?(this.cutUntil=Math.min(this.cutUntil,this.real),this.hud.decide(!1),this.hud.tower(e.banner?"GO AROUND! DON'T LAND. Aircraft on the runway.":e.detail??"",this.time,!!e.banner),e.banner&&(this.audio.alarm(),this.chase.addShake(.4)),this.audio.radio(e.detail??""),this.platform.haptic(e.banner?[120,60,120,60,200]:[40,60,40])):e.type==="goAround"&&this.mode==="flight"?this.hud.tower("Going around. Keep climbing.",this.time):e.type==="spoilers"?this.audio.spoilers():e.type==="reverse"?this.audio.reverse():e.type==="fail"&&(this.audio.crash(),this.chase.addShake(2.2),this.platform.haptic([120,60,120]))}}render(t,e){if(this.mode==="loading")return;const n=this.paused?0:e;this.time+=n,this.real+=n;const s=this.session;let r,a=n;if(this.mode==="replay"){const u=this.replay,m=s.recorder;let v=u.speed;const g=s.landing.touchdownTime;for(u.slowmo&&g>0&&u.t>g-1.2&&u.t<g+1.6&&(v*=.3),a=u.playing?e*v:0,u.t+=a,u.t>=m.duration&&(u.t=0,u.evIndex=0,this.replayCam.reset()),r=m.sample(u.t,this.view);u.evIndex<m.events.length&&m.events[u.evIndex].t<=u.t;)this.pendingFx.push(m.events[u.evIndex++]);this.replayBar.setProgress(u.t/m.duration)}else r=sa(this.prev,this.cur,this.paused?1:t,this.view);for(let u=0;u<3;u++){const m=u===0?s.traffic.lander(r.t,this.ts):u===1?s.traffic.holder(r.t,this.ts):s.traffic.follower(r.t,this.ts),v=this.trafficMesh[u];v.visible=m.visible,v.position.set(m.x,m.y,m.z),v.rotation.set(m.pitch,-m.heading,0)}this.aircraft.apply(r,a),this.aircraft.root.updateMatrixWorld(!0);const o=this.weather.wet>.5;for(const u of this.pendingFx)if(u.type==="mainTouch"||u.type==="noseTouch"){const m=Math.sin(r.heading)*r.gs,v=-Math.cos(r.heading)*r.gs;this.smoke.burst(this.aircraft.wheelWorld(u.gear??0,this.tmp),m,v,xt(Math.abs(u.vsFpm??100)/500,.15,1),o)}if(this.pendingFx.length=0,r.onGround&&a>0){this.sprayAcc+=a;const u=Math.sin(r.heading)*r.gs,m=-Math.cos(r.heading)*r.gs;if((r.slip>6||o&&r.gs>18)&&this.sprayAcc>.045){this.sprayAcc=0;for(const v of[0,1])this.smoke.burst(this.aircraft.wheelWorld(v,this.tmp),u,m,o?.25:xt(r.slip/60,.05,.6),o)}}this.updateCamera(r,e);const l=this.camera,c=this.renderer.domElement.height/(2*Math.tan(l.fov*Dt/2));this.sky.update(n,l),this.water.update(this.time),this.lighting.follow(this.aircraft.root.position,r.heading,Math.max(0,r.agl)),this.airport.update(this.time,r.windX,r.windZ),this.runway.updatePapi(l.position.x,r.y,r.z),this.lights.update(this.weather.lights,this.weather.fogDensity,c,this.time),this.smoke.update(a,c,o);const h=Math.sin(r.heading)*r.gs,f=-Math.cos(r.heading)*r.gs;this.rain.update(this.time,l.position,h,r.vs,f,this.weather.rain),this.mode==="flight"&&(this.hud.update(r,s.spec,s.state.stallWarn,this.time,this.lastInput,s.landing.mustVacate?Nl-9-r.t:null),this.hud.setHint((s.tuning.guidance||s.landing.towerCalled||s.state.vacate)&&!this.autopilot?Q_(s.state,s.spec,s.wind.components().cross,s.landing.towerCalled):null,this.time)),this.audio.update(r,{rain:this.weather.rain,stall:this.mode==="flight"&&s.state.stallWarn,active:!this.paused}),this.perf.frame(e),this.dev.open&&this.dev.update(this.perf.fps,this.perf.pixelRatio,this.renderer.info.render.calls,this.renderer.info.render.triangles,s.state,this.lastInput);const d=this.chase.mode==="cockpit"&&this.cineBlend<=0&&!this.inCut&&(this.mode==="flight"||this.mode==="menu");this.aircraft.root.visible=!d,this.hud.setView(d&&this.mode==="flight"),this.composer?this.composer.render(e):this.renderer.render(this.scene,l),this.aircraft.root.visible=!0}updateCamera(t,e){const n=this.camera,s=this.session.landing,r=(this.mode==="flight"?this.session.wind.cfg.turbulence:.1)*(t.onGround?0:1);if(this.mode==="replay"){this.replayCam.update(n,t,e,this.time);return}if(this.mode==="flight"&&this.real<this.cutUntil){const c=this.session.traffic.follower(t.t,this.ts),h=Math.sin(t.heading),f=-Math.cos(t.heading),d=xt(1-(this.cutUntil-this.real)/us.CUT_SECONDS,0,1);n.position.set(t.x+h*430+Math.cos(t.heading)*(14-10*d),t.y-15+3*d,t.z+f*430+Math.sin(t.heading)*(14-10*d)),n.up.set(0,1,0),n.lookAt(t.x*.75+c.x*.25,t.y+5+(c.y-t.y)*.08,t.z*.75+c.z*.25);const u=n.aspect<1?15-2*d:7.5-d;n.fov=u,n.near=5,n.updateProjectionMatrix(),this.inCut=!0;return}this.inCut&&(this.inCut=!1,this.chase.reset()),this.chase.orbit=this.mode==="menu"||this.mode==="calibrate"?.16*Math.sin(this.time*.11)+.1:0;const o=this.mode==="results"&&s.touchdownTime>=0||(this.mode==="flight"||this.mode==="results")&&s.failTime>=0&&t.t>s.failTime+.9;if(o&&this.cineBlend===0&&(this.replayCam.view=s.failTime>=0?"Tracking":"Runway side",this.replayCam.spotZ=t.z-240,this.replayCam.reset()),this.cineBlend=xt(this.cineBlend+(o?e/1.4:-e*4),0,1),this.cineBlend<=0){this.chase.update(n,t,e,this.time,r,Mn);return}this.replayCam.view==="Runway side"&&t.z<this.replayCam.spotZ-420&&(this.replayCam.spotZ=t.z-260),this.chase.update(this.camA,t,e,this.time,r,Mn),this.replayCam.update(this.camB,t,e,this.time);const l=xe(0,1,this.cineBlend);n.position.lerpVectors(this.camA.position,this.camB.position,l),n.quaternion.slerpQuaternions(this.camA.quaternion,this.camB.quaternion,l),n.fov=this.camA.fov+(this.camB.fov-this.camA.fov)*l,n.near=1,n.updateProjectionMatrix()}};w(us,"CUT_SECONDS",7);let sl=us;const _x=document.getElementById("game"),xx=document.getElementById("ui"),bu=new sl(_x,xx,new URLSearchParams(location.search));window.flare=bu;bu.start();document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("contextmenu",i=>i.preventDefault());

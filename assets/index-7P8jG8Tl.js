(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cc="174",u0=0,hh=1,f0=2,Qd=1,jd=2,$n=3,ps=0,zi=1,bi=2,Jn=0,Ls=1,Ri=2,dh=3,uh=4,p0=5,Rs=100,m0=101,g0=102,v0=103,x0=104,y0=200,M0=201,S0=202,_0=203,Ll=204,Il=205,b0=206,w0=207,T0=208,E0=209,A0=210,C0=211,R0=212,P0=213,D0=214,zl=0,Nl=1,Fl=2,la=3,Ul=4,Bl=5,Ol=6,Vl=7,Jd=0,k0=1,L0=2,fs=0,eu=1,tu=2,iu=3,Rc=4,nu=5,su=6,au=7,ou=300,ca=301,ha=302,Gl=303,Hl=304,mr=306,Tn=1e3,ki=1001,Wl=1002,nn=1003,I0=1004,co=1005,Ln=1006,zr=1007,Ds=1008,ts=1009,ru=1010,lu=1011,Ka=1012,Pc=1013,Is=1014,In=1015,zn=1016,Dc=1017,kc=1018,da=1020,cu=35902,hu=1021,du=1022,wn=1023,uu=1024,fu=1025,oa=1026,ua=1027,Lc=1028,Ic=1029,pu=1030,zc=1031,Nc=1033,$o=33776,Qo=33777,jo=33778,Jo=33779,Xl=35840,ql=35841,Yl=35842,Kl=35843,Zl=36196,$l=37492,Ql=37496,jl=37808,Jl=37809,ec=37810,tc=37811,ic=37812,nc=37813,sc=37814,ac=37815,oc=37816,rc=37817,lc=37818,cc=37819,hc=37820,dc=37821,er=36492,uc=36494,fc=36495,mu=36283,pc=36284,mc=36285,gc=36286,z0=3200,N0=3201,gu=0,F0=1,_n="",Lt="srgb",fa="srgb-linear",nr="linear",Xt="srgb",Fs=7680,fh=519,U0=512,B0=513,O0=514,vu=515,V0=516,G0=517,H0=518,W0=519,vc=35044,ph=35048,mh="300 es",jn=2e3,sr=2001;class va{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,e);e.target=null}}}const Fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gh=1234567;const Ha=Math.PI/180,pa=180/Math.PI;function Nn(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fi[a&255]+Fi[a>>8&255]+Fi[a>>16&255]+Fi[a>>24&255]+"-"+Fi[e&255]+Fi[e>>8&255]+"-"+Fi[e>>16&15|64]+Fi[e>>24&255]+"-"+Fi[t&63|128]+Fi[t>>8&255]+"-"+Fi[t>>16&255]+Fi[t>>24&255]+Fi[i&255]+Fi[i>>8&255]+Fi[i>>16&255]+Fi[i>>24&255]).toLowerCase()}function Tt(a,e,t){return Math.max(e,Math.min(t,a))}function Fc(a,e){return(a%e+e)%e}function X0(a,e,t,i,n){return i+(a-e)*(n-i)/(t-e)}function q0(a,e,t){return a!==e?(t-a)/(e-a):0}function Wa(a,e,t){return(1-t)*a+t*e}function Y0(a,e,t,i){return Wa(a,e,1-Math.exp(-t*i))}function K0(a,e=1){return e-Math.abs(Fc(a,e*2)-e)}function Z0(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function $0(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function Q0(a,e){return a+Math.floor(Math.random()*(e-a+1))}function j0(a,e){return a+Math.random()*(e-a)}function J0(a){return a*(.5-Math.random())}function ef(a){a!==void 0&&(gh=a);let e=gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tf(a){return a*Ha}function nf(a){return a*pa}function sf(a){return(a&a-1)===0&&a!==0}function af(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function of(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function rf(a,e,t,i,n){const s=Math.cos,o=Math.sin,r=s(t/2),l=o(t/2),c=s((e+i)/2),d=o((e+i)/2),h=s((e-i)/2),u=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(n){case"XYX":a.set(r*d,l*h,l*u,r*c);break;case"YZY":a.set(l*u,r*d,l*h,r*c);break;case"ZXZ":a.set(l*h,l*u,r*d,r*c);break;case"XZX":a.set(r*d,l*g,l*f,r*c);break;case"YXY":a.set(l*f,r*d,l*g,r*c);break;case"ZYZ":a.set(l*g,l*f,r*d,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function bn(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function qt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const pi={DEG2RAD:Ha,RAD2DEG:pa,generateUUID:Nn,clamp:Tt,euclideanModulo:Fc,mapLinear:X0,inverseLerp:q0,lerp:Wa,damp:Y0,pingpong:K0,smoothstep:Z0,smootherstep:$0,randInt:Q0,randFloat:j0,randFloatSpread:J0,seededRandom:ef,degToRad:tf,radToDeg:nf,isPowerOfTwo:sf,ceilPowerOfTwo:af,floorPowerOfTwo:of,setQuaternionFromProperEuler:rf,normalize:qt,denormalize:bn};class ie{constructor(e=0,t=0){ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*n+e.x,this.y=s*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yt{constructor(e,t,i,n,s,o,r,l,c){yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,r,l,c)}set(e,t,i,n,s,o,r,l,c){const d=this.elements;return d[0]=e,d[1]=n,d[2]=r,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],M=n[1],x=n[4],y=n[7],E=n[2],b=n[5],w=n[8];return s[0]=o*v+r*M+l*E,s[3]=o*m+r*x+l*b,s[6]=o*p+r*y+l*w,s[1]=c*v+d*M+h*E,s[4]=c*m+d*x+h*b,s[7]=c*p+d*y+h*w,s[2]=u*v+f*M+g*E,s[5]=u*m+f*x+g*b,s[8]=u*p+f*y+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*r*c-i*s*d+i*r*l+n*s*c-n*o*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],d=e[8],h=d*o-r*c,u=r*l-d*s,f=c*s-o*l,g=t*h+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(n*c-d*i)*v,e[2]=(r*i-n*o)*v,e[3]=u*v,e[4]=(d*t-n*l)*v,e[5]=(n*s-r*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+e,-n*c,n*l,-n*(-c*o+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(Nr.makeScale(e,t)),this}rotate(e){return this.premultiply(Nr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Nr=new yt;function xu(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function ar(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function lf(){const a=ar("canvas");return a.style.display="block",a}const vh={};function Es(a){a in vh||(vh[a]=!0,console.warn(a))}function cf(a,e,t){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function hf(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function df(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const xh=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uf(){const a={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Xt&&(n.r=es(n.r),n.g=es(n.g),n.b=es(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xt&&(n.r=ra(n.r),n.g=ra(n.g),n.b=ra(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_n?nr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[fa]:{primaries:e,whitePoint:i,transfer:nr,toXYZ:xh,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:Xt,toXYZ:xh,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),a}const Ut=uf();function es(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function ra(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Us;class ff{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Us===void 0&&(Us=ar("canvas")),Us.width=e.width,Us.height=e.height;const i=Us.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Us}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ar("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=es(s[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(es(t[i]/255)*255):t[i]=es(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pf=0;class Uc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?s.push(Fr(n[o].image)):s.push(Fr(n[o]))}else s=Fr(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function Fr(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?ff.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mf=0;class Oi extends va{constructor(e=Oi.DEFAULT_IMAGE,t=Oi.DEFAULT_MAPPING,i=ki,n=ki,s=Ln,o=Ds,r=wn,l=ts,c=Oi.DEFAULT_ANISOTROPY,d=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Nn(),this.name="",this.source=new Uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case Wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case Wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Oi.DEFAULT_IMAGE=null;Oi.DEFAULT_MAPPING=ou;Oi.DEFAULT_ANISOTROPY=1;class Zt{constructor(e=0,t=0,i=0,n=1){Zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(f+1)/2,E=(p+1)/2,b=(d+u)/4,w=(h+v)/4,P=(g+m)/4;return x>y&&x>E?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=b/i,s=w/i):y>E?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=b/n,s=P/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=w/s,n=P/s),this.set(i,n,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(u-d)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gf extends va{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Oi(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Uc(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends gf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class yu extends Oi{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=nn,this.minFilter=nn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vf extends Oi{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=nn,this.minFilter=nn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Li{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,o,r){let l=i[n+0],c=i[n+1],d=i[n+2],h=i[n+3];const u=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(r===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==u||c!==f||d!==g){let m=1-r;const p=l*u+c*f+d*g+h*v,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const E=Math.sqrt(x),b=Math.atan2(E,p*M);m=Math.sin(m*b)/E,r=Math.sin(r*b)/E}const y=r*M;if(l=l*m+u*y,c=c*m+f*y,d=d*m+g*y,h=h*m+v*y,m===1-r){const E=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=E,c*=E,d*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,s,o){const r=i[n],l=i[n+1],c=i[n+2],d=i[n+3],h=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return e[t]=r*g+d*h+l*f-c*u,e[t+1]=l*g+d*u+c*h-r*f,e[t+2]=c*g+d*f+r*u-l*h,e[t+3]=d*g-r*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,o=e._order,r=Math.cos,l=Math.sin,c=r(i/2),d=r(n/2),h=r(s/2),u=l(i/2),f=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],o=t[1],r=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=i+r+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>r&&i>h){const f=2*Math.sqrt(1+i-r-h);this._w=(d-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(r>h){const f=2*Math.sqrt(1+r-i-h);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-i-r);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,o=e._w,r=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*r+n*c-s*l,this._y=n*d+o*l+s*r-i*c,this._z=s*d+o*c+i*l-n*r,this._w=o*d-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,s=this._z,o=this._w;let r=o*e._w+i*e._x+n*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,r),h=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=n*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(e=0,t=0,i=0){T.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,o=e.y,r=e.z,l=e.w,c=2*(o*n-r*i),d=2*(r*t-s*n),h=2*(s*i-o*t);return this.x=t+l*c+o*h-r*d,this.y=i+l*d+r*c-s*h,this.z=n+l*h+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,o=t.x,r=t.y,l=t.z;return this.x=n*l-s*r,this.y=s*o-i*l,this.z=i*r-n*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ur.copy(this).projectOnVector(e),this.sub(Ur)}reflect(e){return this.sub(Ur.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ur=new T,Mh=new Li;class Fn{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,yn):yn.fromBufferAttribute(s,o),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}const n=e.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ca),uo.subVectors(this.max,Ca),Bs.subVectors(e.a,Ca),Os.subVectors(e.b,Ca),Vs.subVectors(e.c,Ca),os.subVectors(Os,Bs),rs.subVectors(Vs,Os),ys.subVectors(Bs,Vs);let t=[0,-os.z,os.y,0,-rs.z,rs.y,0,-ys.z,ys.y,os.z,0,-os.x,rs.z,0,-rs.x,ys.z,0,-ys.x,-os.y,os.x,0,-rs.y,rs.x,0,-ys.y,ys.x,0];return!Br(t,Bs,Os,Vs,uo)||(t=[1,0,0,0,1,0,0,0,1],!Br(t,Bs,Os,Vs,uo))?!1:(fo.crossVectors(os,rs),t=[fo.x,fo.y,fo.z],Br(t,Bs,Os,Vs,uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Wn=[new T,new T,new T,new T,new T,new T,new T,new T],yn=new T,ho=new Fn,Bs=new T,Os=new T,Vs=new T,os=new T,rs=new T,ys=new T,Ca=new T,uo=new T,fo=new T,Ms=new T;function Br(a,e,t,i,n){for(let s=0,o=a.length-3;s<=o;s+=3){Ms.fromArray(a,s);const r=n.x*Math.abs(Ms.x)+n.y*Math.abs(Ms.y)+n.z*Math.abs(Ms.z),l=e.dot(Ms),c=t.dot(Ms),d=i.dot(Ms);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>r)return!1}return!0}const xf=new Fn,Ra=new T,Or=new T;class Ns{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xf.setFromPoints(e).getCenter(i);let n=0;for(let s=0,o=e.length;s<o;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);const t=Ra.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ra,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Or.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(Or)),this.expandByPoint(Ra.copy(e.center).sub(Or))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xn=new T,Vr=new T,po=new T,ls=new T,Gr=new T,mo=new T,Hr=new T;class gr{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Vr.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(Vr);const s=e.distanceTo(t)*.5,o=-this.direction.dot(po),r=ls.dot(this.direction),l=-ls.dot(po),c=ls.lengthSq(),d=Math.abs(1-o*o);let h,u,f,g;if(d>0)if(h=o*l-r,u=o*r-l,g=s*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,f=h*(h+o*u+2*r)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*s+r)),u=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(h=Math.max(0,-(o*s+r)),u=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Vr).addScaledVector(po,u),f}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);const i=Xn.dot(this.direction),n=Xn.dot(Xn)-i*i,s=e.radius*e.radius;if(n>s)return null;const o=Math.sqrt(s-n),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,o,r,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),d>=0?(s=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),h>=0?(r=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(r=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,i,n,s){Gr.subVectors(t,e),mo.subVectors(i,e),Hr.crossVectors(Gr,mo);let o=this.direction.dot(Hr),r;if(o>0){if(n)return null;r=1}else if(o<0)r=-1,o=-o;else return null;ls.subVectors(this.origin,e);const l=r*this.direction.dot(mo.crossVectors(ls,mo));if(l<0)return null;const c=r*this.direction.dot(Gr.cross(ls));if(c<0||l+c>o)return null;const d=-r*ls.dot(Hr);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt{constructor(e,t,i,n,s,o,r,l,c,d,h,u,f,g,v,m){Nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,r,l,c,d,h,u,f,g,v,m)}set(e,t,i,n,s,o,r,l,c,d,h,u,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/Gs.setFromMatrixColumn(e,0).length(),s=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=o*d,f=o*h,g=r*d,v=r*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=u-v*c,t[9]=-r*l,t[2]=v-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*d,f=l*h,g=c*d,v=c*h;t[0]=u+v*r,t[4]=g*r-f,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-r,t[2]=f*r-g,t[6]=v+u*r,t[10]=o*l}else if(e.order==="ZXY"){const u=l*d,f=l*h,g=c*d,v=c*h;t[0]=u-v*r,t[4]=-o*h,t[8]=g+f*r,t[1]=f+g*r,t[5]=o*d,t[9]=v-u*r,t[2]=-o*c,t[6]=r,t[10]=o*l}else if(e.order==="ZYX"){const u=o*d,f=o*h,g=r*d,v=r*h;t[0]=l*d,t[4]=g*c-f,t[8]=u*c+v,t[1]=l*h,t[5]=v*c+u,t[9]=f*c-g,t[2]=-c,t[6]=r*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,f=o*c,g=r*l,v=r*c;t[0]=l*d,t[4]=v-u*h,t[8]=g*h+f,t[1]=h,t[5]=o*d,t[9]=-r*d,t[2]=-c*d,t[6]=f*h+g,t[10]=u-v*h}else if(e.order==="XZY"){const u=o*l,f=o*c,g=r*l,v=r*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+v,t[5]=o*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=r*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yf,e,Mf)}lookAt(e,t,i){const n=this.elements;return Ji.subVectors(e,t),Ji.lengthSq()===0&&(Ji.z=1),Ji.normalize(),cs.crossVectors(i,Ji),cs.lengthSq()===0&&(Math.abs(i.z)===1?Ji.x+=1e-4:Ji.z+=1e-4,Ji.normalize(),cs.crossVectors(i,Ji)),cs.normalize(),go.crossVectors(Ji,cs),n[0]=cs.x,n[4]=go.x,n[8]=Ji.x,n[1]=cs.y,n[5]=go.y,n[9]=Ji.y,n[2]=cs.z,n[6]=go.z,n[10]=Ji.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],x=i[7],y=i[11],E=i[15],b=n[0],w=n[4],P=n[8],_=n[12],S=n[1],C=n[5],L=n[9],I=n[13],U=n[2],N=n[6],O=n[10],G=n[14],B=n[3],j=n[7],re=n[11],oe=n[15];return s[0]=o*b+r*S+l*U+c*B,s[4]=o*w+r*C+l*N+c*j,s[8]=o*P+r*L+l*O+c*re,s[12]=o*_+r*I+l*G+c*oe,s[1]=d*b+h*S+u*U+f*B,s[5]=d*w+h*C+u*N+f*j,s[9]=d*P+h*L+u*O+f*re,s[13]=d*_+h*I+u*G+f*oe,s[2]=g*b+v*S+m*U+p*B,s[6]=g*w+v*C+m*N+p*j,s[10]=g*P+v*L+m*O+p*re,s[14]=g*_+v*I+m*G+p*oe,s[3]=M*b+x*S+y*U+E*B,s[7]=M*w+x*C+y*N+E*j,s[11]=M*P+x*L+y*O+E*re,s[15]=M*_+x*I+y*G+E*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],o=e[1],r=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*l*h-n*c*h-s*r*u+i*c*u+n*r*f-i*l*f)+v*(+t*l*f-t*c*u+s*o*u-n*o*f+n*c*d-s*l*d)+m*(+t*c*h-t*r*f-s*o*h+i*o*f+s*r*d-i*c*d)+p*(-n*r*d-t*l*h+t*r*u+n*o*h-i*o*u+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=h*m*c-v*u*c+v*l*f-r*m*f-h*l*p+r*u*p,x=g*u*c-d*m*c-g*l*f+o*m*f+d*l*p-o*u*p,y=d*v*c-g*h*c+g*r*f-o*v*f-d*r*p+o*h*p,E=g*h*l-d*v*l-g*r*u+o*v*u+d*r*m-o*h*m,b=t*M+i*x+n*y+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=M*w,e[1]=(v*u*s-h*m*s-v*n*f+i*m*f+h*n*p-i*u*p)*w,e[2]=(r*m*s-v*l*s+v*n*c-i*m*c-r*n*p+i*l*p)*w,e[3]=(h*l*s-r*u*s-h*n*c+i*u*c+r*n*f-i*l*f)*w,e[4]=x*w,e[5]=(d*m*s-g*u*s+g*n*f-t*m*f-d*n*p+t*u*p)*w,e[6]=(g*l*s-o*m*s-g*n*c+t*m*c+o*n*p-t*l*p)*w,e[7]=(o*u*s-d*l*s+d*n*c-t*u*c-o*n*f+t*l*f)*w,e[8]=y*w,e[9]=(g*h*s-d*v*s-g*i*f+t*v*f+d*i*p-t*h*p)*w,e[10]=(o*v*s-g*r*s+g*i*c-t*v*c-o*i*p+t*r*p)*w,e[11]=(d*r*s-o*h*s-d*i*c+t*h*c+o*i*f-t*r*f)*w,e[12]=E*w,e[13]=(d*v*n-g*h*n+g*i*u-t*v*u-d*i*m+t*h*m)*w,e[14]=(g*r*n-o*v*n-g*i*l+t*v*l+o*i*m-t*r*m)*w,e[15]=(o*h*n-d*r*n+d*i*l-t*h*l-o*i*u+t*r*u)*w,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,o=e.x,r=e.y,l=e.z,c=s*o,d=s*r;return this.set(c*o+i,c*r-n*l,c*l+n*r,0,c*r+n*l,d*r+i,d*l-n*o,0,c*l-n*r,d*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,o){return this.set(1,i,s,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,o=t._y,r=t._z,l=t._w,c=s+s,d=o+o,h=r+r,u=s*c,f=s*d,g=s*h,v=o*d,m=o*h,p=r*h,M=l*c,x=l*d,y=l*h,E=i.x,b=i.y,w=i.z;return n[0]=(1-(v+p))*E,n[1]=(f+y)*E,n[2]=(g-x)*E,n[3]=0,n[4]=(f-y)*b,n[5]=(1-(u+p))*b,n[6]=(m+M)*b,n[7]=0,n[8]=(g+x)*w,n[9]=(m-M)*w,n[10]=(1-(u+v))*w,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let s=Gs.set(n[0],n[1],n[2]).length();const o=Gs.set(n[4],n[5],n[6]).length(),r=Gs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Mn.copy(this);const c=1/s,d=1/o,h=1/r;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=d,Mn.elements[5]*=d,Mn.elements[6]*=d,Mn.elements[8]*=h,Mn.elements[9]*=h,Mn.elements[10]*=h,t.setFromRotationMatrix(Mn),i.x=s,i.y=o,i.z=r,this}makePerspective(e,t,i,n,s,o,r=jn){const l=this.elements,c=2*s/(t-e),d=2*s/(i-n),h=(t+e)/(t-e),u=(i+n)/(i-n);let f,g;if(r===jn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(r===sr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,o,r=jn){const l=this.elements,c=1/(t-e),d=1/(i-n),h=1/(o-s),u=(t+e)*c,f=(i+n)*d;let g,v;if(r===jn)g=(o+s)*h,v=-2*h;else if(r===sr)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Gs=new T,Mn=new Nt,yf=new T(0,0,0),Mf=new T(1,1,1),cs=new T,go=new T,Ji=new T,Sh=new Nt,_h=new Li;class Ii{constructor(e=0,t=0,i=0,n=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],o=n[4],r=n[8],l=n[1],c=n[5],d=n[9],h=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Tt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Bc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sf=0;const bh=new T,Hs=new Li,qn=new Nt,vo=new T,Pa=new T,_f=new T,bf=new Li,wh=new T(1,0,0),Th=new T(0,1,0),Eh=new T(0,0,1),Ah={type:"added"},wf={type:"removed"},Ws={type:"childadded",child:null},Wr={type:"childremoved",child:null};class Bt extends va{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new T,t=new Ii,i=new Li,n=new T(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Nt},normalMatrix:{value:new yt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(wh,e)}rotateY(e){return this.rotateOnAxis(Th,e)}rotateZ(e){return this.rotateOnAxis(Eh,e)}translateOnAxis(e,t){return bh.copy(e).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wh,e)}translateY(e){return this.translateOnAxis(Th,e)}translateZ(e){return this.translateOnAxis(Eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vo.copy(e):vo.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Pa,vo,this.up):qn.lookAt(vo,Pa,this.up),this.quaternion.setFromRotationMatrix(qn),n&&(qn.extractRotation(n.matrixWorld),Hs.setFromRotationMatrix(qn),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ah),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wf),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ah),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,_f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,bf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(e.materials,this.material[l]));n.material=r}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(e.animations,l))}}if(t){const r=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(r){const l=[];for(const c in r){const d=r[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}Bt.DEFAULT_UP=new T(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new T,Yn=new T,Xr=new T,Kn=new T,Xs=new T,qs=new T,Ch=new T,qr=new T,Yr=new T,Kr=new T,Zr=new Zt,$r=new Zt,Qr=new Zt;class un{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Sn.subVectors(e,t),n.cross(Sn);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Sn.subVectors(n,t),Yn.subVectors(i,t),Xr.subVectors(e,t);const o=Sn.dot(Sn),r=Sn.dot(Yn),l=Sn.dot(Xr),c=Yn.dot(Yn),d=Yn.dot(Xr),h=o*c-r*r;if(h===0)return s.set(0,0,0),null;const u=1/h,f=(c*l-r*d)*u,g=(o*d-r*l)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,i,n,s,o,r,l){return this.getBarycoord(e,t,i,n,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(r,Kn.z),l)}static getInterpolatedAttribute(e,t,i,n,s,o){return Zr.setScalar(0),$r.setScalar(0),Qr.setScalar(0),Zr.fromBufferAttribute(e,t),$r.fromBufferAttribute(e,i),Qr.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Zr,s.x),o.addScaledVector($r,s.y),o.addScaledVector(Qr,s.z),o}static isFrontFacing(e,t,i,n){return Sn.subVectors(i,t),Yn.subVectors(e,t),Sn.cross(Yn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Sn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return un.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let o,r;Xs.subVectors(n,i),qs.subVectors(s,i),qr.subVectors(e,i);const l=Xs.dot(qr),c=qs.dot(qr);if(l<=0&&c<=0)return t.copy(i);Yr.subVectors(e,n);const d=Xs.dot(Yr),h=qs.dot(Yr);if(d>=0&&h<=d)return t.copy(n);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(Xs,o);Kr.subVectors(e,s);const f=Xs.dot(Kr),g=qs.dot(Kr);if(g>=0&&f<=g)return t.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),t.copy(i).addScaledVector(qs,r);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return Ch.subVectors(s,n),r=(h-d)/(h-d+(f-g)),t.copy(n).addScaledVector(Ch,r);const p=1/(m+v+u);return o=v*p,r=u*p,t.copy(i).addScaledVector(Xs,o).addScaledVector(qs,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},xo={h:0,s:0,l:0};function jr(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ut.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ut.workingColorSpace){if(e=Fc(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=jr(o,s,e+1/3),this.g=jr(o,s,e),this.b=jr(o,s,e-1/3)}return Ut.toWorkingColorSpace(this,n),this}setStyle(e,t=Lt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const i=Mu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Ut.fromWorkingColorSpace(Ui.copy(this),e),Math.round(Tt(Ui.r*255,0,255))*65536+Math.round(Tt(Ui.g*255,0,255))*256+Math.round(Tt(Ui.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.fromWorkingColorSpace(Ui.copy(this),t);const i=Ui.r,n=Ui.g,s=Ui.b,o=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const d=(r+o)/2;if(r===o)l=0,c=0;else{const h=o-r;switch(c=d<=.5?h/(o+r):h/(2-o-r),o){case i:l=(n-s)/h+(n<s?6:0);break;case n:l=(s-i)/h+2;break;case s:l=(i-n)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(Ui.copy(this),t),e.r=Ui.r,e.g=Ui.g,e.b=Ui.b,e}getStyle(e=Lt){Ut.fromWorkingColorSpace(Ui.copy(this),e);const t=Ui.r,i=Ui.g,n=Ui.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(xo);const i=Wa(hs.h,xo.h,t),n=Wa(hs.s,xo.s,t),s=Wa(hs.l,xo.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ui=new Ke;Ke.NAMES=Mu;let Tf=0;class ms extends va{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Ls,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Il,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(i.blending=this.blending),this.side!==ps&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Il&&(i.blendDst=this.blendDst),this.blendEquation!==Rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==la&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(t){const s=n(e.textures),o=n(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class hi extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Jd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xi=new T,yo=new ie;let Ef=0;class Bi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ef++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix3(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=bn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),n=qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vc&&(e.usage=this.usage),e}}class Su extends Bi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class _u extends Bi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Dt extends Bi{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Af=0;const on=new Nt,Jr=new Bt,Ys=new T,en=new Fn,Da=new Fn,Ci=new T;class ui extends va{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xu(e)?_u:Su)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new yt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,i){return on.makeTranslation(e,t,i),this.applyMatrix4(on),this}scale(e,t,i){return on.makeScale(e,t,i),this.applyMatrix4(on),this}lookAt(e){return Jr.lookAt(e),Jr.updateMatrix(),this.applyMatrix4(Jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];en.setFromBufferAttribute(s),this.morphTargetsRelative?(Ci.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ci),Ci.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ci)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const r=t[s];Da.setFromBufferAttribute(r),this.morphTargetsRelative?(Ci.addVectors(en.min,Da.min),en.expandByPoint(Ci),Ci.addVectors(en.max,Da.max),en.expandByPoint(Ci)):(en.expandByPoint(Da.min),en.expandByPoint(Da.max))}en.getCenter(i);let n=0;for(let s=0,o=e.count;s<o;s++)Ci.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Ci));if(t)for(let s=0,o=t.length;s<o;s++){const r=t[s],l=this.morphTargetsRelative;for(let c=0,d=r.count;c<d;c++)Ci.fromBufferAttribute(r,c),l&&(Ys.fromBufferAttribute(e,c),Ci.add(Ys)),n=Math.max(n,i.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bi(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let P=0;P<i.count;P++)r[P]=new T,l[P]=new T;const c=new T,d=new T,h=new T,u=new ie,f=new ie,g=new ie,v=new T,m=new T;function p(P,_,S){c.fromBufferAttribute(i,P),d.fromBufferAttribute(i,_),h.fromBufferAttribute(i,S),u.fromBufferAttribute(s,P),f.fromBufferAttribute(s,_),g.fromBufferAttribute(s,S),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(C),r[P].add(v),r[_].add(v),r[S].add(v),l[P].add(m),l[_].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,_=M.length;P<_;++P){const S=M[P],C=S.start,L=S.count;for(let I=C,U=C+L;I<U;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const x=new T,y=new T,E=new T,b=new T;function w(P){E.fromBufferAttribute(n,P),b.copy(E);const _=r[P];x.copy(_),x.sub(E.multiplyScalar(E.dot(_))).normalize(),y.crossVectors(b,_);const C=y.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,C)}for(let P=0,_=M.length;P<_;++P){const S=M[P],C=S.start,L=S.count;for(let I=C,U=C+L;I<U;I+=3)w(e.getX(I+0)),w(e.getX(I+1)),w(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new T,s=new T,o=new T,r=new T,l=new T,c=new T,d=new T,h=new T;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),d.subVectors(o,s),h.subVectors(n,s),d.cross(h),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(d),l.add(d),c.add(d),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,s),h.subVectors(n,s),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ci.fromBufferAttribute(e,t),Ci.normalize(),e.setXYZ(t,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function e(r,l){const c=r.array,d=r.itemSize,h=r.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*d;for(let p=0;p<d;p++)u[g++]=c[f++]}return new Bi(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ui,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=e(l,i);t.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=e(u,i);l.push(f)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(n[l]=d,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const d=n[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],h=s[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rh=new Nt,Ss=new gr,Mo=new Ns,Ph=new T,So=new T,_o=new T,bo=new T,el=new T,wo=new T,Dh=new T,To=new T;class z extends Bt{constructor(e=new ui,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const r=this.morphTargetInfluences;if(s&&r){wo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=r[l],h=s[l];d!==0&&(el.fromBufferAttribute(h,e),o?wo.addScaledVector(el,d):wo.addScaledVector(el.sub(t),d))}t.add(wo)}return t}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(s),Ss.copy(e.ray).recast(e.near),!(Mo.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Mo,Ph)===null||Ss.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Rh.copy(s).invert(),Ss.copy(e.ray).applyMatrix4(Rh),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,i){let n;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,E=x;y<E;y+=3){const b=r.getX(y),w=r.getX(y+1),P=r.getX(y+2);n=Eo(this,p,e,i,c,d,h,b,w,P),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=r.getX(m),x=r.getX(m+1),y=r.getX(m+2);n=Eo(this,o,e,i,c,d,h,M,x,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,E=x;y<E;y+=3){const b=y,w=y+1,P=y+2;n=Eo(this,p,e,i,c,d,h,b,w,P),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,x=m+1,y=m+2;n=Eo(this,o,e,i,c,d,h,M,x,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function Cf(a,e,t,i,n,s,o,r){let l;if(e.side===zi?l=i.intersectTriangle(o,s,n,!0,r):l=i.intersectTriangle(n,s,o,e.side===ps,r),l===null)return null;To.copy(r),To.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(To);return c<t.near||c>t.far?null:{distance:c,point:To.clone(),object:a}}function Eo(a,e,t,i,n,s,o,r,l,c){a.getVertexPosition(r,So),a.getVertexPosition(l,_o),a.getVertexPosition(c,bo);const d=Cf(a,e,t,i,So,_o,bo,Dh);if(d){const h=new T;un.getBarycoord(Dh,So,_o,bo,h),n&&(d.uv=un.getInterpolatedAttribute(n,r,l,c,h,new ie)),s&&(d.uv1=un.getInterpolatedAttribute(s,r,l,c,h,new ie)),o&&(d.normal=un.getInterpolatedAttribute(o,r,l,c,h,new T),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new T,materialIndex:0};un.getNormal(So,_o,bo,u.normal),d.face=u,d.barycoord=h}return d}class Xe extends ui{constructor(e=1,t=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const r=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,n,o,2),g("x","z","y",1,-1,e,i,-t,n,o,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(h,2));function g(v,m,p,M,x,y,E,b,w,P,_){const S=y/w,C=E/P,L=y/2,I=E/2,U=b/2,N=w+1,O=P+1;let G=0,B=0;const j=new T;for(let re=0;re<O;re++){const oe=re*C-I;for(let we=0;we<N;we++){const Fe=we*S-L;j[v]=Fe*M,j[m]=oe*x,j[p]=U,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[p]=b>0?1:-1,d.push(j.x,j.y,j.z),h.push(we/w),h.push(1-re/P),G+=1}}for(let re=0;re<P;re++)for(let oe=0;oe<w;oe++){const we=u+oe+N*re,Fe=u+oe+N*(re+1),Y=u+(oe+1)+N*(re+1),se=u+(oe+1)+N*re;l.push(we,Fe,se),l.push(Fe,Y,se),B+=6}r.addGroup(f,B,_),f+=B,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ma(a){const e={};for(const t in a){e[t]={};for(const i in a[t]){const n=a[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Wi(a){const e={};for(let t=0;t<a.length;t++){const i=ma(a[t]);for(const n in i)e[n]=i[n]}return e}function Rf(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function bu(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}const Za={clone:ma,merge:Wi};var Pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pi extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pf,this.fragmentShader=Df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ma(e.uniforms),this.uniformsGroups=Rf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class wu extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new T,kh=new ie,Lh=new ie;class Zi extends wu{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,kh,Lh),t.subVectors(Lh,kh)}setViewOffset(e,t,i,n,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ha*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ks=-90,Zs=1;class kf extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Zi(Ks,Zs,e,t);n.layers=this.layers,this.add(n);const s=new Zi(Ks,Zs,e,t);s.layers=this.layers,this.add(s);const o=new Zi(Ks,Zs,e,t);o.layers=this.layers,this.add(o);const r=new Zi(Ks,Zs,e,t);r.layers=this.layers,this.add(r);const l=new Zi(Ks,Zs,e,t);l.layers=this.layers,this.add(l);const c=new Zi(Ks,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,o,r,l]=t;for(const c of t)this.remove(c);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,o),e.setRenderTarget(i,2,n),e.render(t,r),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Tu extends Oi{constructor(e,t,i,n,s,o,r,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:ca,super(e,t,i,n,s,o,r,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Lf extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Tu(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Xe(5,5,5),s=new Pi({name:"CubemapFromEquirect",uniforms:ma(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zi,blending:Jn});s.uniforms.tEquirect.value=t;const o=new z(n,s),r=t.minFilter;return t.minFilter===Ds&&(t.minFilter=Ln),new kf(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,n){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(s)}}class nt extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const If={type:"move"};class tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(If)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Oc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new Oc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Eu extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class zf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gi=new T;class or{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gi.fromBufferAttribute(this,t),Gi.applyMatrix4(e),this.setXYZ(t,Gi.x,Gi.y,Gi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gi.fromBufferAttribute(this,t),Gi.applyNormalMatrix(e),this.setXYZ(t,Gi.x,Gi.y,Gi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gi.fromBufferAttribute(this,t),Gi.transformDirection(e),this.setXYZ(t,Gi.x,Gi.y,Gi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=bn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),n=qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new Bi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new or(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rr extends ms{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $s;const ka=new T,Qs=new T,js=new T,Js=new ie,La=new ie,Au=new Nt,Ao=new T,Ia=new T,Co=new T,Ih=new ie,il=new ie,zh=new ie;class xc extends Bt{constructor(e=new rr){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new ui;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zf(t,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new or(i,3,0,!1)),$s.setAttribute("uv",new or(i,2,3,!1))}this.geometry=$s,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),Au.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-js.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const o=this.center;Ro(Ao.set(-.5,-.5,0),js,o,Qs,n,s),Ro(Ia.set(.5,-.5,0),js,o,Qs,n,s),Ro(Co.set(.5,.5,0),js,o,Qs,n,s),Ih.set(0,0),il.set(1,0),zh.set(1,1);let r=e.ray.intersectTriangle(Ao,Ia,Co,!1,ka);if(r===null&&(Ro(Ia.set(-.5,.5,0),js,o,Qs,n,s),il.set(0,1),r=e.ray.intersectTriangle(Ao,Co,Ia,!1,ka),r===null))return;const l=e.ray.origin.distanceTo(ka);l<e.near||l>e.far||t.push({distance:l,point:ka.clone(),uv:un.getInterpolation(ka,Ao,Ia,Co,Ih,il,zh,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ro(a,e,t,i,n,s){Js.subVectors(a,t).addScalar(.5).multiply(i),n!==void 0?(La.x=s*Js.x-n*Js.y,La.y=n*Js.x+s*Js.y):La.copy(Js),a.copy(e),a.x+=La.x,a.y+=La.y,a.applyMatrix4(Au)}class Nf extends Oi{constructor(e=null,t=1,i=1,n,s,o,r,l,c=nn,d=nn,h,u){super(null,o,r,l,c,d,n,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nh extends Bi{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ea=new Nt,Fh=new Nt,Po=[],Uh=new Fn,Ff=new Nt,za=new z,Na=new Ns;class Qn extends z{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Ff)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ea),Uh.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(Uh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ea),Na.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let r=0;r<i.length;r++)i[r]=n[o+r]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(i),e.ray.intersectsSphere(Na)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,ea),Fh.multiplyMatrices(i,ea),za.matrixWorld=Fh,za.raycast(e,Po);for(let o=0,r=Po.length;o<r;o++){const l=Po[o];l.instanceId=s,l.object=this,t.push(l)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Nh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nf(new Float32Array(n*this.count),n,this.count,Lc,In));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=n*e;s[l]=r,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const nl=new T,Uf=new T,Bf=new yt;class As{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=nl.subVectors(i,t).cross(Uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(nl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Bf.getNormalMatrix(e),n=this.coplanarPoint(nl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new Ns,Do=new T;class Vc{constructor(e=new As,t=new As,i=new As,n=new As,s=new As,o=new As){this.planes=[e,t,i,n,s,o]}set(e,t,i,n,s,o){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn){const i=this.planes,n=e.elements,s=n[0],o=n[1],r=n[2],l=n[3],c=n[4],d=n[5],h=n[6],u=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],M=n[13],x=n[14],y=n[15];if(i[0].setComponents(l-s,u-c,m-f,y-p).normalize(),i[1].setComponents(l+s,u+c,m+f,y+p).normalize(),i[2].setComponents(l+o,u+d,m+g,y+M).normalize(),i[3].setComponents(l-o,u-d,m-g,y-M).normalize(),i[4].setComponents(l-r,u-h,m-v,y-x).normalize(),t===jn)i[5].setComponents(l+r,u+h,m+v,y+x).normalize();else if(t===sr)i[5].setComponents(r,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Do.x=n.normal.x>0?e.max.x:e.min.x,Do.y=n.normal.y>0?e.max.y:e.min.y,Do.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cu extends ms{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const lr=new T,cr=new T,Bh=new Nt,Fa=new gr,ko=new Ns,sl=new T,Oh=new T;class Of extends Bt{constructor(e=new ui,t=new Cu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)lr.fromBufferAttribute(t,n-1),cr.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=lr.distanceTo(cr);e.setAttribute("lineDistance",new Dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(n),ko.radius+=s,e.ray.intersectsSphere(ko)===!1)return;Bh.copy(n).invert(),Fa.copy(e.ray).applyMatrix4(Bh);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=d.getX(v),M=d.getX(v+1),x=Lo(this,e,Fa,l,p,M,v);x&&t.push(x)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(f),p=Lo(this,e,Fa,l,v,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=Lo(this,e,Fa,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Lo(this,e,Fa,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Lo(a,e,t,i,n,s,o){const r=a.geometry.attributes.position;if(lr.fromBufferAttribute(r,n),cr.fromBufferAttribute(r,s),t.distanceSqToSegment(lr,cr,sl,Oh)>i)return;sl.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(sl);if(!(c<e.near||c>e.far))return{distance:c,point:Oh.clone().applyMatrix4(a.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:a}}const Vh=new T,Gh=new T;class Vf extends Of{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)Vh.fromBufferAttribute(t,n),Gh.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Vh.distanceTo(Gh);e.setAttribute("lineDistance",new Dt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ru extends ms{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hh=new Nt,yc=new gr,Io=new Ns,zo=new T;class Gf extends Bt{constructor(e=new ui,t=new Ru){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(n),Io.radius+=s,e.ray.intersectsSphere(Io)===!1)return;Hh.copy(n).invert(),yc.copy(e.ray).applyMatrix4(Hh);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,v=f;g<v;g++){const m=c.getX(g);zo.fromBufferAttribute(h,m),Wh(zo,m,l,n,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=u,v=f;g<v;g++)zo.fromBufferAttribute(h,g),Wh(zo,g,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Wh(a,e,t,i,n,s,o){const r=yc.distanceSqToPoint(a);if(r<t){const l=new T;yc.closestPointToPoint(a,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class di extends Oi{constructor(e,t,i,n,s,o,r,l,c){super(e,t,i,n,s,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pu extends Oi{constructor(e,t,i,n,s,o,r,l,c,d=oa){if(d!==oa&&d!==ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===oa&&(i=Is),i===void 0&&d===ua&&(i=da),super(null,n,s,o,r,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,n=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let n=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let r=0,l=s-1,c;for(;r<=l;)if(n=Math.floor(r+(l-r)/2),c=i[n]-o,c<0)r=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);const d=i[n],u=i[n+1]-d,f=(o-d)/u;return(n+f)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);const o=this.getPoint(n),r=this.getPoint(s),l=t||(o.isVector2?new ie:new T);return l.copy(r).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new T,n=[],s=[],o=[],r=new T,l=new Nt;for(let f=0;f<=e;f++){const g=f/e;n[f]=this.getTangentAt(g,new T)}s[0]=new T,o[0]=new T;let c=Number.MAX_VALUE;const d=Math.abs(n[0].x),h=Math.abs(n[0].y),u=Math.abs(n[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),r.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],r),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),r.crossVectors(n[f-1],n[f]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(Tt(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(r,g))}o[f].crossVectors(n[f],s[f])}if(t===!0){let f=Math.acos(Tt(s[0].dot(s[e]),-1,1));f/=e,n[0].dot(r.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),o[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Gc extends Un{constructor(e=0,t=0,i=1,n=1,s=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new ie){const i=t,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);const r=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Hf extends Gc{constructor(e,t,i,n,s,o){super(e,t,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Hc(){let a=0,e=0,t=0,i=0;function n(s,o,r,l){a=s,e=r,t=-3*s+3*o-2*r-l,i=2*s-2*o+r+l}return{initCatmullRom:function(s,o,r,l,c){n(o,r,c*(r-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,r,l,c,d,h){let u=(o-s)/c-(r-s)/(c+d)+(r-o)/d,f=(r-o)/d-(l-o)/(d+h)+(l-r)/h;u*=d,f*=d,n(o,r,u,f)},calc:function(s){const o=s*s,r=o*s;return a+e*s+t*o+i*r}}}const No=new T,al=new Hc,ol=new Hc,rl=new Hc;class hr extends Un{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new T){const i=t,n=this.points,s=n.length,o=(s-(this.closed?0:1))*e;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:l===0&&r===s-1&&(r=s-2,l=1);let c,d;this.closed||r>0?c=n[(r-1)%s]:(No.subVectors(n[0],n[1]).add(n[0]),c=No);const h=n[r%s],u=n[(r+1)%s];if(this.closed||r+2<s?d=n[(r+2)%s]:(No.subVectors(n[s-1],n[s-2]).add(n[s-1]),d=No),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),al.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,v,m),ol.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,v,m),rl.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(al.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),ol.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),rl.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return i.set(al.calc(l),ol.calc(l),rl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new T().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xh(a,e,t,i,n){const s=(i-e)*.5,o=(n-t)*.5,r=a*a,l=a*r;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*r+s*a+t}function Wf(a,e){const t=1-a;return t*t*e}function Xf(a,e){return 2*(1-a)*a*e}function qf(a,e){return a*a*e}function Xa(a,e,t,i){return Wf(a,e)+Xf(a,t)+qf(a,i)}function Yf(a,e){const t=1-a;return t*t*t*e}function Kf(a,e){const t=1-a;return 3*t*t*a*e}function Zf(a,e){return 3*(1-a)*a*a*e}function $f(a,e){return a*a*a*e}function qa(a,e,t,i,n){return Yf(a,e)+Kf(a,t)+Zf(a,i)+$f(a,n)}class Du extends Un{constructor(e=new ie,t=new ie,i=new ie,n=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ie){const i=t,n=this.v0,s=this.v1,o=this.v2,r=this.v3;return i.set(qa(e,n.x,s.x,o.x,r.x),qa(e,n.y,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qf extends Un{constructor(e=new T,t=new T,i=new T,n=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new T){const i=t,n=this.v0,s=this.v1,o=this.v2,r=this.v3;return i.set(qa(e,n.x,s.x,o.x,r.x),qa(e,n.y,s.y,o.y,r.y),qa(e,n.z,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ku extends Un{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jf extends Un{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lu extends Un{constructor(e=new ie,t=new ie,i=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ie){const i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(Xa(e,n.x,s.x,o.x),Xa(e,n.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iu extends Un{constructor(e=new T,t=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new T){const i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(Xa(e,n.x,s.x,o.x),Xa(e,n.y,s.y,o.y),Xa(e,n.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zu extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const i=t,n=this.points,s=(n.length-1)*e,o=Math.floor(s),r=s-o,l=n[o===0?o:o-1],c=n[o],d=n[o>n.length-2?n.length-1:o+1],h=n[o>n.length-3?n.length-1:o+2];return i.set(Xh(r,l.x,c.x,d.x,h.x),Xh(r,l.y,c.y,d.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new ie().fromArray(n))}return this}}var dr=Object.freeze({__proto__:null,ArcCurve:Hf,CatmullRomCurve3:hr,CubicBezierCurve:Du,CubicBezierCurve3:Qf,EllipseCurve:Gc,LineCurve:ku,LineCurve3:jf,QuadraticBezierCurve:Lu,QuadraticBezierCurve3:Iu,SplineCurve:zu});class Jf extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dr[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const o=n[s]-i,r=this.curves[s],l=r.getLength(),c=l===0?0:1-o/l;return r.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const o=s[n],r=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(r);for(let c=0;c<l.length;c++){const d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(new dr[n.type]().fromJSON(n))}return this}}class ur extends Jf{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new ku(this.currentPoint.clone(),new ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){const s=new Lu(this.currentPoint.clone(),new ie(e,t),new ie(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,o){const r=new Du(this.currentPoint.clone(),new ie(e,t),new ie(i,n),new ie(s,o));return this.curves.push(r),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new zu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,o){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,i,n,s,o),this}absarc(e,t,i,n,s,o){return this.absellipse(e,t,i,i,n,s,o),this}ellipse(e,t,i,n,s,o,r,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,n,s,o,r,l),this}absellipse(e,t,i,n,s,o,r,l){const c=new Gc(e,t,i,n,s,o,r,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class vr extends ui{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Tt(n,0,Math.PI*2);const s=[],o=[],r=[],l=[],c=[],d=1/t,h=new T,u=new ie,f=new T,g=new T,v=new T;let m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=t;M++){const x=i+M*d*n,y=Math.sin(x),E=Math.cos(x);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*y,h.y=e[b].y,h.z=e[b].x*E,o.push(h.x,h.y,h.z),u.x=M/t,u.y=b/(e.length-1),r.push(u.x,u.y);const w=l[3*b+0]*y,P=l[3*b+1],_=l[3*b+0]*E;c.push(w,P,_)}}for(let M=0;M<t;M++)for(let x=0;x<e.length-1;x++){const y=x+M*e.length,E=y,b=y+e.length,w=y+e.length+1,P=y+1;s.push(E,b,P),s.push(w,P,b)}this.setIndex(s),this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(r,2)),this.setAttribute("normal",new Dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.points,e.segments,e.phiStart,e.phiLength)}}class xr extends vr{constructor(e=1,t=1,i=4,n=8){const s=new ur;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new xr(e.radius,e.length,e.capSegments,e.radialSegments)}}class Wc extends ui{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);const s=[],o=[],r=[],l=[],c=new T,d=new ie;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const f=i+h/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),r.push(0,0,1),d.x=(o[u]/e+1)/2,d.y=(o[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(r,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Qt extends ui{constructor(e=1,t=1,i=1,n=32,s=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const d=[],h=[],u=[],f=[];let g=0;const v=[],m=i/2;let p=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(f,2));function M(){const y=new T,E=new T;let b=0;const w=(t-e)/i;for(let P=0;P<=s;P++){const _=[],S=P/s,C=S*(t-e)+e;for(let L=0;L<=n;L++){const I=L/n,U=I*l+r,N=Math.sin(U),O=Math.cos(U);E.x=C*N,E.y=-S*i+m,E.z=C*O,h.push(E.x,E.y,E.z),y.set(N,w,O).normalize(),u.push(y.x,y.y,y.z),f.push(I,1-S),_.push(g++)}v.push(_)}for(let P=0;P<n;P++)for(let _=0;_<s;_++){const S=v[_][P],C=v[_+1][P],L=v[_+1][P+1],I=v[_][P+1];(e>0||_!==0)&&(d.push(S,C,I),b+=3),(t>0||_!==s-1)&&(d.push(C,L,I),b+=3)}c.addGroup(p,b,0),p+=b}function x(y){const E=g,b=new ie,w=new T;let P=0;const _=y===!0?e:t,S=y===!0?1:-1;for(let L=1;L<=n;L++)h.push(0,m*S,0),u.push(0,S,0),f.push(.5,.5),g++;const C=g;for(let L=0;L<=n;L++){const U=L/n*l+r,N=Math.cos(U),O=Math.sin(U);w.x=_*O,w.y=m*S,w.z=_*N,h.push(w.x,w.y,w.z),u.push(0,S,0),b.x=N*.5+.5,b.y=O*.5*S+.5,f.push(b.x,b.y),g++}for(let L=0;L<n;L++){const I=E+L,U=C+L;y===!0?d.push(U,U+1,I):d.push(U+1,U,I),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xc extends Qt{constructor(e=1,t=1,i=32,n=1,s=!1,o=0,r=Math.PI*2){super(0,e,t,i,n,s,o,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:r}}static fromJSON(e){return new Xc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rn extends ur{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const n=e.holes[t];this.holes.push(new ur().fromJSON(n))}return this}}class ep{static triangulate(e,t,i=2){const n=t&&t.length,s=n?t[0]*i:e.length;let o=Nu(e,0,s,i,!0);const r=[];if(!o||o.next===o.prev)return r;let l,c,d,h,u,f,g;if(n&&(o=ap(e,t,o,i)),e.length>80*i){l=d=e[0],c=h=e[1];for(let v=i;v<s;v+=i)u=e[v],f=e[v+1],u<l&&(l=u),f<c&&(c=f),u>d&&(d=u),f>h&&(h=f);g=Math.max(d-l,h-c),g=g!==0?32767/g:0}return $a(o,r,i,l,c,g,0),r}}function Nu(a,e,t,i,n){let s,o;if(n===gp(a,e,t,i)>0)for(s=e;s<t;s+=i)o=qh(s,a[s],a[s+1],o);else for(s=t-i;s>=e;s-=i)o=qh(s,a[s],a[s+1],o);return o&&yr(o,o.next)&&(ja(o),o=o.next),o}function zs(a,e){if(!a)return a;e||(e=a);let t=a,i;do if(i=!1,!t.steiner&&(yr(t,t.next)||ri(t.prev,t,t.next)===0)){if(ja(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function $a(a,e,t,i,n,s,o){if(!a)return;!o&&s&&hp(a,i,n,s);let r=a,l,c;for(;a.prev!==a.next;){if(l=a.prev,c=a.next,s?ip(a,i,n,s):tp(a)){e.push(l.i/t|0),e.push(a.i/t|0),e.push(c.i/t|0),ja(a),a=c.next,r=c.next;continue}if(a=c,a===r){o?o===1?(a=np(zs(a),e,t),$a(a,e,t,i,n,s,2)):o===2&&sp(a,e,t,i,n,s):$a(zs(a),e,t,i,n,s,1);break}}}function tp(a){const e=a.prev,t=a,i=a.next;if(ri(e,t,i)>=0)return!1;const n=e.x,s=t.x,o=i.x,r=e.y,l=t.y,c=i.y,d=n<s?n<o?n:o:s<o?s:o,h=r<l?r<c?r:c:l<c?l:c,u=n>s?n>o?n:o:s>o?s:o,f=r>l?r>c?r:c:l>c?l:c;let g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=u&&g.y>=h&&g.y<=f&&sa(n,r,s,l,o,c,g.x,g.y)&&ri(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ip(a,e,t,i){const n=a.prev,s=a,o=a.next;if(ri(n,s,o)>=0)return!1;const r=n.x,l=s.x,c=o.x,d=n.y,h=s.y,u=o.y,f=r<l?r<c?r:c:l<c?l:c,g=d<h?d<u?d:u:h<u?h:u,v=r>l?r>c?r:c:l>c?l:c,m=d>h?d>u?d:u:h>u?h:u,p=Mc(f,g,e,t,i),M=Mc(v,m,e,t,i);let x=a.prevZ,y=a.nextZ;for(;x&&x.z>=p&&y&&y.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==n&&x!==o&&sa(r,d,l,h,c,u,x.x,x.y)&&ri(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==n&&y!==o&&sa(r,d,l,h,c,u,y.x,y.y)&&ri(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==n&&x!==o&&sa(r,d,l,h,c,u,x.x,x.y)&&ri(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==n&&y!==o&&sa(r,d,l,h,c,u,y.x,y.y)&&ri(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function np(a,e,t){let i=a;do{const n=i.prev,s=i.next.next;!yr(n,s)&&Fu(n,i,i.next,s)&&Qa(n,s)&&Qa(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),ja(i),ja(i.next),i=a=s),i=i.next}while(i!==a);return zs(i)}function sp(a,e,t,i,n,s){let o=a;do{let r=o.next.next;for(;r!==o.prev;){if(o.i!==r.i&&fp(o,r)){let l=Uu(o,r);o=zs(o,o.next),l=zs(l,l.next),$a(o,e,t,i,n,s,0),$a(l,e,t,i,n,s,0);return}r=r.next}o=o.next}while(o!==a)}function ap(a,e,t,i){const n=[];let s,o,r,l,c;for(s=0,o=e.length;s<o;s++)r=e[s]*i,l=s<o-1?e[s+1]*i:a.length,c=Nu(a,r,l,i,!1),c===c.next&&(c.steiner=!0),n.push(up(c));for(n.sort(op),s=0;s<n.length;s++)t=rp(n[s],t);return t}function op(a,e){return a.x-e.x}function rp(a,e){const t=lp(a,e);if(!t)return e;const i=Uu(t,a);return zs(i,i.next),zs(t,t.next)}function lp(a,e){let t=e,i=-1/0,n;const s=a.x,o=a.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=s&&u>i&&(i=u,n=t.x<t.next.x?t:t.next,u===s))return n}t=t.next}while(t!==e);if(!n)return null;const r=n,l=n.x,c=n.y;let d=1/0,h;t=n;do s>=t.x&&t.x>=l&&s!==t.x&&sa(o<c?s:i,o,l,c,o<c?i:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),Qa(t,a)&&(h<d||h===d&&(t.x>n.x||t.x===n.x&&cp(n,t)))&&(n=t,d=h)),t=t.next;while(t!==r);return n}function cp(a,e){return ri(a.prev,a,e.prev)<0&&ri(e.next,a,a.next)<0}function hp(a,e,t,i){let n=a;do n.z===0&&(n.z=Mc(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==a);n.prevZ.nextZ=null,n.prevZ=null,dp(n)}function dp(a){let e,t,i,n,s,o,r,l,c=1;do{for(t=a,a=null,s=null,o=0;t;){for(o++,i=t,r=0,e=0;e<c&&(r++,i=i.nextZ,!!i);e++);for(l=c;r>0||l>0&&i;)r!==0&&(l===0||!i||t.z<=i.z)?(n=t,t=t.nextZ,r--):(n=i,i=i.nextZ,l--),s?s.nextZ=n:a=n,n.prevZ=s,s=n;t=i}s.nextZ=null,c*=2}while(o>1);return a}function Mc(a,e,t,i,n){return a=(a-t)*n|0,e=(e-i)*n|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,a|e<<1}function up(a){let e=a,t=a;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==a);return t}function sa(a,e,t,i,n,s,o,r){return(n-o)*(e-r)>=(a-o)*(s-r)&&(a-o)*(i-r)>=(t-o)*(e-r)&&(t-o)*(s-r)>=(n-o)*(i-r)}function fp(a,e){return a.next.i!==e.i&&a.prev.i!==e.i&&!pp(a,e)&&(Qa(a,e)&&Qa(e,a)&&mp(a,e)&&(ri(a.prev,a,e.prev)||ri(a,e.prev,e))||yr(a,e)&&ri(a.prev,a,a.next)>0&&ri(e.prev,e,e.next)>0)}function ri(a,e,t){return(e.y-a.y)*(t.x-e.x)-(e.x-a.x)*(t.y-e.y)}function yr(a,e){return a.x===e.x&&a.y===e.y}function Fu(a,e,t,i){const n=Uo(ri(a,e,t)),s=Uo(ri(a,e,i)),o=Uo(ri(t,i,a)),r=Uo(ri(t,i,e));return!!(n!==s&&o!==r||n===0&&Fo(a,t,e)||s===0&&Fo(a,i,e)||o===0&&Fo(t,a,i)||r===0&&Fo(t,e,i))}function Fo(a,e,t){return e.x<=Math.max(a.x,t.x)&&e.x>=Math.min(a.x,t.x)&&e.y<=Math.max(a.y,t.y)&&e.y>=Math.min(a.y,t.y)}function Uo(a){return a>0?1:a<0?-1:0}function pp(a,e){let t=a;do{if(t.i!==a.i&&t.next.i!==a.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,a,e))return!0;t=t.next}while(t!==a);return!1}function Qa(a,e){return ri(a.prev,a,a.next)<0?ri(a,e,a.next)>=0&&ri(a,a.prev,e)>=0:ri(a,e,a.prev)<0||ri(a,a.next,e)<0}function mp(a,e){let t=a,i=!1;const n=(a.x+e.x)/2,s=(a.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&n<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==a);return i}function Uu(a,e){const t=new Sc(a.i,a.x,a.y),i=new Sc(e.i,e.x,e.y),n=a.next,s=e.prev;return a.next=e,e.prev=a,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function qh(a,e,t,i){const n=new Sc(a,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ja(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function Sc(a,e,t){this.i=a,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gp(a,e,t,i){let n=0;for(let s=e,o=t-i;s<t;s+=i)n+=(a[o]-a[s])*(a[s+1]+a[o+1]),o=s;return n}class Ya{static area(e){const t=e.length;let i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return i*.5}static isClockWise(e){return Ya.area(e)<0}static triangulateShape(e,t){const i=[],n=[],s=[];Yh(e),Kh(i,e);let o=e.length;t.forEach(Yh);for(let l=0;l<t.length;l++)n.push(o),o+=t[l].length,Kh(i,t[l]);const r=ep.triangulate(i,n);for(let l=0;l<r.length;l+=3)s.push(r.slice(l,l+3));return s}}function Yh(a){const e=a.length;e>2&&a[e-1].equals(a[0])&&a.pop()}function Kh(a,e){for(let t=0;t<e.length;t++)a.push(e[t].x),a.push(e[t].y)}class us extends ui{constructor(e=new Rn([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,n=[],s=[];for(let r=0,l=e.length;r<l;r++){const c=e[r];o(c)}this.setAttribute("position",new Dt(n,3)),this.setAttribute("uv",new Dt(s,2)),this.computeVertexNormals();function o(r){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:vp;let x,y=!1,E,b,w,P;p&&(x=p.getSpacedPoints(d),y=!0,u=!1,E=p.computeFrenetFrames(d,!1),b=new T,w=new T,P=new T),u||(m=0,f=0,g=0,v=0);const _=r.extractPoints(c);let S=_.shape;const C=_.holes;if(!Ya.isClockWise(S)){S=S.reverse();for(let ee=0,ae=C.length;ee<ae;ee++){const k=C[ee];Ya.isClockWise(k)&&(C[ee]=k.reverse())}}const I=Ya.triangulateShape(S,C),U=S;for(let ee=0,ae=C.length;ee<ae;ee++){const k=C[ee];S=S.concat(k)}function N(ee,ae,k){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ae,k)}const O=S.length,G=I.length;function B(ee,ae,k){let Le,xe,Te;const ye=ee.x-ae.x,$e=ee.y-ae.y,Ce=k.x-ee.x,D=k.y-ee.y,R=ye*ye+$e*$e,Z=ye*D-$e*Ce;if(Math.abs(Z)>Number.EPSILON){const de=Math.sqrt(R),he=Math.sqrt(Ce*Ce+D*D),le=ae.x-$e/de,Ye=ae.y+ye/de,Ee=k.x-D/he,Ie=k.y+Ce/he,ft=((Ee-le)*D-(Ie-Ye)*Ce)/(ye*D-$e*Ce);Le=le+ye*ft-ee.x,xe=Ye+$e*ft-ee.y;const J=Le*Le+xe*xe;if(J<=2)return new ie(Le,xe);Te=Math.sqrt(J/2)}else{let de=!1;ye>Number.EPSILON?Ce>Number.EPSILON&&(de=!0):ye<-Number.EPSILON?Ce<-Number.EPSILON&&(de=!0):Math.sign($e)===Math.sign(D)&&(de=!0),de?(Le=-$e,xe=ye,Te=Math.sqrt(R)):(Le=ye,xe=$e,Te=Math.sqrt(R/2))}return new ie(Le/Te,xe/Te)}const j=[];for(let ee=0,ae=U.length,k=ae-1,Le=ee+1;ee<ae;ee++,k++,Le++)k===ae&&(k=0),Le===ae&&(Le=0),j[ee]=B(U[ee],U[k],U[Le]);const re=[];let oe,we=j.concat();for(let ee=0,ae=C.length;ee<ae;ee++){const k=C[ee];oe=[];for(let Le=0,xe=k.length,Te=xe-1,ye=Le+1;Le<xe;Le++,Te++,ye++)Te===xe&&(Te=0),ye===xe&&(ye=0),oe[Le]=B(k[Le],k[Te],k[ye]);re.push(oe),we=we.concat(oe)}for(let ee=0;ee<m;ee++){const ae=ee/m,k=f*Math.cos(ae*Math.PI/2),Le=g*Math.sin(ae*Math.PI/2)+v;for(let xe=0,Te=U.length;xe<Te;xe++){const ye=N(U[xe],j[xe],Le);me(ye.x,ye.y,-k)}for(let xe=0,Te=C.length;xe<Te;xe++){const ye=C[xe];oe=re[xe];for(let $e=0,Ce=ye.length;$e<Ce;$e++){const D=N(ye[$e],oe[$e],Le);me(D.x,D.y,-k)}}}const Fe=g+v;for(let ee=0;ee<O;ee++){const ae=u?N(S[ee],we[ee],Fe):S[ee];y?(w.copy(E.normals[0]).multiplyScalar(ae.x),b.copy(E.binormals[0]).multiplyScalar(ae.y),P.copy(x[0]).add(w).add(b),me(P.x,P.y,P.z)):me(ae.x,ae.y,0)}for(let ee=1;ee<=d;ee++)for(let ae=0;ae<O;ae++){const k=u?N(S[ae],we[ae],Fe):S[ae];y?(w.copy(E.normals[ee]).multiplyScalar(k.x),b.copy(E.binormals[ee]).multiplyScalar(k.y),P.copy(x[ee]).add(w).add(b),me(P.x,P.y,P.z)):me(k.x,k.y,h/d*ee)}for(let ee=m-1;ee>=0;ee--){const ae=ee/m,k=f*Math.cos(ae*Math.PI/2),Le=g*Math.sin(ae*Math.PI/2)+v;for(let xe=0,Te=U.length;xe<Te;xe++){const ye=N(U[xe],j[xe],Le);me(ye.x,ye.y,h+k)}for(let xe=0,Te=C.length;xe<Te;xe++){const ye=C[xe];oe=re[xe];for(let $e=0,Ce=ye.length;$e<Ce;$e++){const D=N(ye[$e],oe[$e],Le);y?me(D.x,D.y+x[d-1].y,x[d-1].x+k):me(D.x,D.y,h+k)}}}Y(),se();function Y(){const ee=n.length/3;if(u){let ae=0,k=O*ae;for(let Le=0;Le<G;Le++){const xe=I[Le];be(xe[2]+k,xe[1]+k,xe[0]+k)}ae=d+m*2,k=O*ae;for(let Le=0;Le<G;Le++){const xe=I[Le];be(xe[0]+k,xe[1]+k,xe[2]+k)}}else{for(let ae=0;ae<G;ae++){const k=I[ae];be(k[2],k[1],k[0])}for(let ae=0;ae<G;ae++){const k=I[ae];be(k[0]+O*d,k[1]+O*d,k[2]+O*d)}}i.addGroup(ee,n.length/3-ee,0)}function se(){const ee=n.length/3;let ae=0;ce(U,ae),ae+=U.length;for(let k=0,Le=C.length;k<Le;k++){const xe=C[k];ce(xe,ae),ae+=xe.length}i.addGroup(ee,n.length/3-ee,1)}function ce(ee,ae){let k=ee.length;for(;--k>=0;){const Le=k;let xe=k-1;xe<0&&(xe=ee.length-1);for(let Te=0,ye=d+m*2;Te<ye;Te++){const $e=O*Te,Ce=O*(Te+1),D=ae+Le+$e,R=ae+xe+$e,Z=ae+xe+Ce,de=ae+Le+Ce;Me(D,R,Z,de)}}}function me(ee,ae,k){l.push(ee),l.push(ae),l.push(k)}function be(ee,ae,k){Ae(ee),Ae(ae),Ae(k);const Le=n.length/3,xe=M.generateTopUV(i,n,Le-3,Le-2,Le-1);it(xe[0]),it(xe[1]),it(xe[2])}function Me(ee,ae,k,Le){Ae(ee),Ae(ae),Ae(Le),Ae(ae),Ae(k),Ae(Le);const xe=n.length/3,Te=M.generateSideWallUV(i,n,xe-6,xe-3,xe-2,xe-1);it(Te[0]),it(Te[1]),it(Te[3]),it(Te[1]),it(Te[2]),it(Te[3])}function Ae(ee){n.push(l[ee*3+0]),n.push(l[ee*3+1]),n.push(l[ee*3+2])}function it(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return xp(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const r=t[e.shapes[s]];i.push(r)}const n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new dr[n.type]().fromJSON(n)),new us(i,e.options)}}const vp={generateTopUV:function(a,e,t,i,n){const s=e[t*3],o=e[t*3+1],r=e[i*3],l=e[i*3+1],c=e[n*3],d=e[n*3+1];return[new ie(s,o),new ie(r,l),new ie(c,d)]},generateSideWallUV:function(a,e,t,i,n,s){const o=e[t*3],r=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],h=e[i*3+2],u=e[n*3],f=e[n*3+1],g=e[n*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(r-d)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-h),new ie(u,1-g),new ie(v,1-p)]:[new ie(r,1-l),new ie(d,1-h),new ie(f,1-g),new ie(m,1-p)]}};function xp(a,e,t){if(t.shapes=[],Array.isArray(a))for(let i=0,n=a.length;i<n;i++){const s=a[i];t.shapes.push(s.uuid)}else t.shapes.push(a.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class jt extends ui{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,o=t/2,r=Math.floor(i),l=Math.floor(n),c=r+1,d=l+1,h=e/r,u=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const M=p*u-o;for(let x=0;x<c;x++){const y=x*h-s;g.push(y,-M,0),v.push(0,0,1),m.push(x/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<r;M++){const x=M+c*p,y=M+c*(p+1),E=M+1+c*(p+1),b=M+1+c*p;f.push(x,y,b),f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.width,e.height,e.widthSegments,e.heightSegments)}}class qc extends ui{constructor(e=.5,t=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],d=[];let h=e;const u=(t-e)/n,f=new T,g=new ie;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=s+m/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,d.push(g.x,g.y)}h+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const M=p+m,x=M,y=M+i+1,E=M+i+2,b=M+1;r.push(x,y,b),r.push(y,E,b)}}this.setIndex(r),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Dn extends ui{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const d=[],h=new T,u=new T,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],x=p/i;let y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){const b=E/t;h.x=-e*Math.cos(n+b*s)*Math.sin(o+x*r),h.y=e*Math.cos(o+x*r),h.z=e*Math.sin(n+b*s)*Math.sin(o+x*r),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(b+y,1-x),M.push(c++)}d.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){const x=d[p][M+1],y=d[p][M],E=d[p+1][M],b=d[p+1][M+1];(p!==0||o>0)&&f.push(x,y,b),(p!==i-1||l<Math.PI)&&f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fr extends ui{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],r=[],l=[],c=[],d=new T,h=new T,u=new T;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*s,m=f/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),r.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,M=(n+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ja extends ui{constructor(e=new Iu(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const r=new T,l=new T,c=new ie;let d=new T;const h=[],u=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(f,2));function v(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),M(),p()}function m(x){d=e.getPointAt(x/t,d);const y=o.normals[x],E=o.binormals[x];for(let b=0;b<=n;b++){const w=b/n*Math.PI*2,P=Math.sin(w),_=-Math.cos(w);l.x=_*y.x+P*E.x,l.y=_*y.y+P*E.y,l.z=_*y.z+P*E.z,l.normalize(),u.push(l.x,l.y,l.z),r.x=d.x+i*l.x,r.y=d.y+i*l.y,r.z=d.z+i*l.z,h.push(r.x,r.y,r.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=n;y++){const E=(n+1)*(x-1)+(y-1),b=(n+1)*x+(y-1),w=(n+1)*x+y,P=(n+1)*(x-1)+y;g.push(E,b,P),g.push(b,w,P)}}function M(){for(let x=0;x<=t;x++)for(let y=0;y<=n;y++)c.x=x/t,c.y=y/n,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ja(new dr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class yp extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ue extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mp extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sp extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mr extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class _p extends Mr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ll=new Nt,Zh=new T,$h=new T;class Yc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vc,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),$h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($h),t.updateMatrixWorld(),ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bp extends Yc{constructor(){super(new Zi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=pa*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class wp extends Mr{constructor(e,t,i=0,n=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=i,this.angle=n,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new bp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Qh=new Nt,Ua=new T,cl=new T;class Tp extends Yc{constructor(){super(new Zi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ua.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ua),cl.copy(i.position),cl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(cl),i.updateMatrixWorld(),n.makeTranslation(-Ua.x,-Ua.y,-Ua.z),Qh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh)}}class kn extends Mr{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Kc extends wu{constructor(e=-1,t=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,o=i+e,r=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ep extends Yc{constructor(){super(new Kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ap extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Ep}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Cp extends Zi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Rp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=jh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function jh(){return performance.now()}const Jh=new Nt;class Zc{constructor(e,t,i=0,n=1/0){this.ray=new gr(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Bc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jh),this}intersectObject(e,t=!0,i=[]){return _c(e,this,i,t),i.sort(ed),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)_c(e[n],this,i,t);return i.sort(ed),i}}function ed(a,e){return a.distance-e.distance}function _c(a,e,t,i){let n=!0;if(a.layers.test(e.layers)&&a.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const s=a.children;for(let o=0,r=s.length;o<r;o++)_c(s[o],e,t,!0)}}function td(a,e,t,i){const n=Pp(i);switch(t){case hu:return a*e;case uu:return a*e;case fu:return a*e*2;case Lc:return a*e/n.components*n.byteLength;case Ic:return a*e/n.components*n.byteLength;case pu:return a*e*2/n.components*n.byteLength;case zc:return a*e*2/n.components*n.byteLength;case du:return a*e*3/n.components*n.byteLength;case wn:return a*e*4/n.components*n.byteLength;case Nc:return a*e*4/n.components*n.byteLength;case $o:case Qo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case jo:case Jo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case ql:case Kl:return Math.max(a,16)*Math.max(e,8)/4;case Xl:case Yl:return Math.max(a,8)*Math.max(e,8)/2;case Zl:case $l:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Ql:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case er:case uc:case fc:return Math.ceil(a/4)*Math.ceil(e/4)*16;case mu:case pc:return Math.ceil(a/4)*Math.ceil(e/4)*8;case mc:case gc:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pp(a){switch(a){case ts:case ru:return{byteLength:1,components:1};case Ka:case lu:case zn:return{byteLength:2,components:1};case Dc:case kc:return{byteLength:2,components:4};case Is:case Pc:case In:return{byteLength:4,components:1};case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bu(){let a=null,e=!1,t=null,i=null;function n(s,o){t(s,o),i=a.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=a.requestAnimationFrame(n),e=!0)},stop:function(){a.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function Dp(a){const e=new WeakMap;function t(r,l){const c=r.array,d=r.usage,h=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,d),r.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:h}}function i(r,l,c){const d=l.array,h=l.updateRanges;if(a.bindBuffer(c,r),h.length===0)a.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];a.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(a.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=e.get(r);(!d||d.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:o}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Pm=`struct PhysicalMaterial {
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
}`,Dm=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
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
}`,Ug=`#if DEPTH_PACKING == 3200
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
}`,Bg=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,e1=`#define PHONG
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
}`,t1=`#define STANDARD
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
}`,i1=`#define STANDARD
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
}`,n1=`#define TOON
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
}`,s1=`#define TOON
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
}`,a1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,l1=`uniform vec3 color;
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
}`,c1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:kp,alphahash_pars_fragment:Lp,alphamap_fragment:Ip,alphamap_pars_fragment:zp,alphatest_fragment:Np,alphatest_pars_fragment:Fp,aomap_fragment:Up,aomap_pars_fragment:Bp,batching_pars_vertex:Op,batching_vertex:Vp,begin_vertex:Gp,beginnormal_vertex:Hp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:$p,color_fragment:Qp,color_pars_fragment:jp,color_pars_vertex:Jp,color_vertex:em,common:tm,cube_uv_reflection_fragment:im,defaultnormal_vertex:nm,displacementmap_pars_vertex:sm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:rm,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:dm,envmap_pars_fragment:um,envmap_pars_vertex:fm,envmap_physical_pars_fragment:wm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:vm,fog_pars_fragment:xm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:Mm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:_m,lights_pars_begin:bm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Em,lights_phong_fragment:Am,lights_phong_pars_fragment:Cm,lights_physical_fragment:Rm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Dm,lights_fragment_maps:km,lights_fragment_end:Lm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Fm,map_fragment:Um,map_pars_fragment:Bm,map_particle_fragment:Om,map_particle_pars_fragment:Vm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:Km,normal_fragment_begin:Zm,normal_fragment_maps:$m,normal_pars_fragment:Qm,normal_pars_vertex:jm,normal_vertex:Jm,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:ng,iridescence_pars_fragment:sg,opaque_fragment:ag,packing:og,premultiplied_alpha_fragment:rg,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:dg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:vg,skinning_pars_vertex:xg,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:_g,tonemapping_fragment:bg,tonemapping_pars_fragment:wg,transmission_fragment:Tg,transmission_pars_fragment:Eg,uv_pars_fragment:Ag,uv_pars_vertex:Cg,uv_vertex:Rg,worldpos_vertex:Pg,background_vert:Dg,background_frag:kg,backgroundCube_vert:Lg,backgroundCube_frag:Ig,cube_vert:zg,cube_frag:Ng,depth_vert:Fg,depth_frag:Ug,distanceRGBA_vert:Bg,distanceRGBA_frag:Og,equirect_vert:Vg,equirect_frag:Gg,linedashed_vert:Hg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:Kg,meshmatcap_vert:Zg,meshmatcap_frag:$g,meshnormal_vert:Qg,meshnormal_frag:jg,meshphong_vert:Jg,meshphong_frag:e1,meshphysical_vert:t1,meshphysical_frag:i1,meshtoon_vert:n1,meshtoon_frag:s1,points_vert:a1,points_frag:o1,shadow_vert:r1,shadow_frag:l1,sprite_vert:c1,sprite_frag:h1},Be={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Pn={basic:{uniforms:Wi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Wi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ke(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Wi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Wi([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Wi([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ke(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Wi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Wi([Be.points,Be.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Wi([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Wi([Be.common,Be.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Wi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Wi([Be.sprite,Be.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Wi([Be.common,Be.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Wi([Be.lights,Be.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Pn.physical={uniforms:Wi([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};const Bo={r:0,b:0,g:0},bs=new Ii,d1=new Nt;function u1(a,e,t,i,n,s,o){const r=new Ke(0);let l=s===!0?0:1,c,d,h=null,u=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1;const E=g(x);E===null?p(r,l):E&&E.isColor&&(p(E,1),y=!0);const b=a.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(a.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(x,y){const E=g(y);E&&(E.isCubeTexture||E.mapping===mr)?(d===void 0&&(d=new z(new Xe(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:ma(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),bs.copy(y.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),d.material.uniforms.envMap.value=E,d.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(d1.makeRotationFromEuler(bs)),d.material.toneMapped=Ut.getTransfer(E.colorSpace)!==Xt,(h!==E||u!==E.version||f!==a.toneMapping)&&(d.material.needsUpdate=!0,h=E,u=E.version,f=a.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new z(new jt(2,2),new Pi({name:"BackgroundMaterial",uniforms:ma(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(E.colorSpace)!==Xt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,f=a.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(Bo,bu(a)),i.buffers.color.setClear(Bo.r,Bo.g,Bo.b,y,o)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,y=1){r.set(x),l=y,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(r,l)},render:v,addToRenderList:m,dispose:M}}function f1(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,o=!1;function r(S,C,L,I,U){let N=!1;const O=h(I,L,C);s!==O&&(s=O,c(s.object)),N=f(S,I,L,U),N&&g(S,I,L,U),U!==null&&e.update(U,a.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(S,C,L,I),U!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return a.createVertexArray()}function c(S){return a.bindVertexArray(S)}function d(S){return a.deleteVertexArray(S)}function h(S,C,L){const I=L.wireframe===!0;let U=i[S.id];U===void 0&&(U={},i[S.id]=U);let N=U[C.id];N===void 0&&(N={},U[C.id]=N);let O=N[I];return O===void 0&&(O=u(l()),N[I]=O),O}function u(S){const C=[],L=[],I=[];for(let U=0;U<t;U++)C[U]=0,L[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:I,object:S,attributes:{},index:null}}function f(S,C,L,I){const U=s.attributes,N=C.attributes;let O=0;const G=L.getAttributes();for(const B in G)if(G[B].location>=0){const re=U[B];let oe=N[B];if(oe===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),re===void 0||re.attribute!==oe||oe&&re.data!==oe.data)return!0;O++}return s.attributesNum!==O||s.index!==I}function g(S,C,L,I){const U={},N=C.attributes;let O=0;const G=L.getAttributes();for(const B in G)if(G[B].location>=0){let re=N[B];re===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(re=S.instanceColor));const oe={};oe.attribute=re,re&&re.data&&(oe.data=re.data),U[B]=oe,O++}s.attributes=U,s.attributesNum=O,s.index=I}function v(){const S=s.newAttributes;for(let C=0,L=S.length;C<L;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const L=s.newAttributes,I=s.enabledAttributes,U=s.attributeDivisors;L[S]=1,I[S]===0&&(a.enableVertexAttribArray(S),I[S]=1),U[S]!==C&&(a.vertexAttribDivisor(S,C),U[S]=C)}function M(){const S=s.newAttributes,C=s.enabledAttributes;for(let L=0,I=C.length;L<I;L++)C[L]!==S[L]&&(a.disableVertexAttribArray(L),C[L]=0)}function x(S,C,L,I,U,N,O){O===!0?a.vertexAttribIPointer(S,C,L,U,N):a.vertexAttribPointer(S,C,L,I,U,N)}function y(S,C,L,I){v();const U=I.attributes,N=L.getAttributes(),O=C.defaultAttributeValues;for(const G in N){const B=N[G];if(B.location>=0){let j=U[G];if(j===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),j!==void 0){const re=j.normalized,oe=j.itemSize,we=e.get(j);if(we===void 0)continue;const Fe=we.buffer,Y=we.type,se=we.bytesPerElement,ce=Y===a.INT||Y===a.UNSIGNED_INT||j.gpuType===Pc;if(j.isInterleavedBufferAttribute){const me=j.data,be=me.stride,Me=j.offset;if(me.isInstancedInterleavedBuffer){for(let Ae=0;Ae<B.locationSize;Ae++)p(B.location+Ae,me.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ae=0;Ae<B.locationSize;Ae++)m(B.location+Ae);a.bindBuffer(a.ARRAY_BUFFER,Fe);for(let Ae=0;Ae<B.locationSize;Ae++)x(B.location+Ae,oe/B.locationSize,Y,re,be*se,(Me+oe/B.locationSize*Ae)*se,ce)}else{if(j.isInstancedBufferAttribute){for(let me=0;me<B.locationSize;me++)p(B.location+me,j.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<B.locationSize;me++)m(B.location+me);a.bindBuffer(a.ARRAY_BUFFER,Fe);for(let me=0;me<B.locationSize;me++)x(B.location+me,oe/B.locationSize,Y,re,oe*se,oe/B.locationSize*me*se,ce)}}else if(O!==void 0){const re=O[G];if(re!==void 0)switch(re.length){case 2:a.vertexAttrib2fv(B.location,re);break;case 3:a.vertexAttrib3fv(B.location,re);break;case 4:a.vertexAttrib4fv(B.location,re);break;default:a.vertexAttrib1fv(B.location,re)}}}}M()}function E(){P();for(const S in i){const C=i[S];for(const L in C){const I=C[L];for(const U in I)d(I[U].object),delete I[U];delete C[L]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;const C=i[S.id];for(const L in C){const I=C[L];for(const U in I)d(I[U].object),delete I[U];delete C[L]}delete i[S.id]}function w(S){for(const C in i){const L=i[C];if(L[S.id]===void 0)continue;const I=L[S.id];for(const U in I)d(I[U].object),delete I[U];delete L[S.id]}}function P(){_(),o=!0,s!==n&&(s=n,c(s.object))}function _(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:P,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function p1(a,e,t){let i;function n(c){i=c}function s(c,d){a.drawArrays(i,c,d),t.update(d,i,1)}function o(c,d,h){h!==0&&(a.drawArraysInstanced(i,c,d,h),t.update(d,i,h))}function r(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];t.update(f,i,1)}function l(c,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v]*u[v];t.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function m1(a,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");n=a.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(w){return!(w!==wn&&i.convert(w)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(w){const P=w===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ts&&i.convert(w)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==In&&!P)}function l(w){if(w==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),M=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),x=a.getParameter(a.MAX_VARYING_VECTORS),y=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:E,maxSamples:b}}function g1(a){const e=this;let t=null,i=0,n=!1,s=!1;const o=new As,r=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||n;return n=u,i=h.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=a.get(h);if(!n||g===null||g.length===0||s&&!m)s?d(null):c();else{const M=s?0:i,x=M*4;let y=p.clippingState||null;l.value=y,y=d(g,u,x,f);for(let E=0;E!==x;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=u.matrixWorldInverse;r.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==v;++x,y+=4)o.copy(h[x]).applyMatrix4(M,r),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function v1(a){let e=new WeakMap;function t(o,r){return r===Gl?o.mapping=ca:r===Hl&&(o.mapping=ha),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===Gl||r===Hl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Lf(l.height);return c.fromEquirectangularTexture(a,o),e.set(o,c),o.addEventListener("dispose",n),t(c.texture,o.mapping)}else return null}}return o}function n(o){const r=o.target;r.removeEventListener("dispose",n);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const aa=4,id=[.125,.215,.35,.446,.526,.582],Ps=20,hl=new Kc,nd=new Ke;let dl=null,ul=0,fl=0,pl=!1;const Cs=(1+Math.sqrt(5))/2,ta=1/Cs,sd=[new T(-Cs,ta,0),new T(Cs,ta,0),new T(-ta,0,Cs),new T(ta,0,Cs),new T(0,Cs,-ta),new T(0,Cs,ta),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],x1=new T;class bc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,s={}){const{size:o=256,position:r=x1}=s;dl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,r),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dl,ul,fl),this._renderer.xr.enabled=pl,e.scissorTest=!1,Oo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ca||e.mapping===ha?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:zn,format:wn,colorSpace:fa,depthBuffer:!1},n=ad(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y1(s)),this._blurMaterial=M1(s,e,t)}return n}_compileMaterial(e){const t=new z(this._lodPlanes[0],e);this._renderer.compile(t,hl)}_sceneToCubeUV(e,t,i,n,s){const l=new Zi(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(nd),h.toneMapping=fs,h.autoClear=!1;const g=new hi({name:"PMREM.Background",side:zi,depthWrite:!1,depthTest:!1}),v=new z(new Xe,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(nd),m=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[M],s.y,s.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[M]));const y=this._cubeSize;Oo(n,x*y,M>2?y:0,y,y),h.setRenderTarget(n),m&&h.render(v,l),h.render(e,l)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===ca||e.mapping===ha;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new z(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;const l=this._cubeSize;Oo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,hl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=sd[(n-s-1)%sd.length];this._blur(e,s-1,s,o,r)}t.autoClear=i}_blur(e,t,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,n,"latitudinal",s),this._halfBlur(o,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new z(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ps-1),v=s/g,m=isFinite(s)?1+Math.floor(d*v):Ps;m>Ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ps}`);const p=[];let M=0;for(let w=0;w<Ps;++w){const P=w/v,_=Math.exp(-P*P/2);p.push(_),w===0?M+=_:w<m&&(M+=2*_)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;const y=this._sizeLods[n],E=3*y*(n>x-aa?n-x+aa:0),b=4*(this._cubeSize-y);Oo(t,E,b,3*y,2*y),l.setRenderTarget(t),l.render(h,hl)}}function y1(a){const e=[],t=[],i=[];let n=a;const s=a-aa+1+id.length;for(let o=0;o<s;o++){const r=Math.pow(2,n);t.push(r);let l=1/r;o>a-aa?l=id[o-a+aa-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let b=0;b<f;b++){const w=b%3*2/3-1,P=b>2?0:-1,_=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];M.set(_,v*g*b),x.set(u,m*g*b);const S=[b,b,b,b,b,b];y.set(S,p*g*b)}const E=new ui;E.setAttribute("position",new Bi(M,v)),E.setAttribute("uv",new Bi(x,m)),E.setAttribute("faceIndex",new Bi(y,p)),e.push(E),n>aa&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ad(a,e,t){const i=new fn(a,e,t);return i.texture.mapping=mr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oo(a,e,t,i,n){a.viewport.set(e,t,i,n),a.scissor.set(e,t,i,n)}function M1(a,e,t){const i=new Float32Array(Ps),n=new T(0,1,0);return new Pi({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:$c(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function od(){return new Pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$c(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function rd(){return new Pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function $c(){return`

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
	`}function S1(a){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Gl||l===Hl,d=l===ca||l===ha;if(c||d){let h=e.get(r);const u=h!==void 0?h.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return t===null&&(t=new bc(a)),h=c?t.fromEquirectangular(r,h):t.fromCubemap(r,h),h.texture.pmremVersion=r.pmremVersion,e.set(r,h),h.texture;if(h!==void 0)return h.texture;{const f=r.image;return c&&f&&f.height>0||d&&f&&n(f)?(t===null&&(t=new bc(a)),h=c?t.fromEquirectangular(r):t.fromCubemap(r),h.texture.pmremVersion=r.pmremVersion,e.set(r,h),r.addEventListener("dispose",s),h.texture):null}}}return r}function n(r){let l=0;const c=6;for(let d=0;d<c;d++)r[d]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function _1(a){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&Es("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function b1(a,e,t,i){const n={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete n[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function r(h,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)e.update(u[f],a.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let x=0,y=M.length;x<y;x+=3){const E=M[x+0],b=M[x+1],w=M[x+2];u.push(E,b,b,w,w,E)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,y=M.length/3-1;x<y;x+=3){const E=x+0,b=x+1,w=x+2;u.push(E,b,b,w,w,E)}}else return;const m=new(xu(u)?_u:Su)(u,1);m.version=v;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function d(h){const u=s.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:r,update:l,getWireframeAttribute:d}}function w1(a,e,t){let i;function n(u){i=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function l(u,f){a.drawElements(i,f,s,u*o),t.update(f,i,1)}function c(u,f,g){g!==0&&(a.drawElementsInstanced(i,f,s,u*o,g),t.update(f,i,g))}function d(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function h(u,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,i,1)}}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function T1(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(t.calls++,o){case a.TRIANGLES:t.triangles+=r*(s/3);break;case a.LINES:t.lines+=r*(s/2);break;case a.LINE_STRIP:t.lines+=r*(s-1);break;case a.LINE_LOOP:t.lines+=r*s;break;case a.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function E1(a,e,t){const i=new WeakMap,n=new Zt;function s(o,r,l){const c=o.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(r);if(u===void 0||u.count!==h){let S=function(){P.dispose(),i.delete(r),r.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],M=r.morphAttributes.normal||[],x=r.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let E=r.attributes.position.count*y,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const w=new Float32Array(E*b*4*h),P=new yu(w,E,b,h);P.type=In,P.needsUpdate=!0;const _=y*4;for(let C=0;C<h;C++){const L=p[C],I=M[C],U=x[C],N=E*b*4*C;for(let O=0;O<L.count;O++){const G=O*_;g===!0&&(n.fromBufferAttribute(L,O),w[N+G+0]=n.x,w[N+G+1]=n.y,w[N+G+2]=n.z,w[N+G+3]=0),v===!0&&(n.fromBufferAttribute(I,O),w[N+G+4]=n.x,w[N+G+5]=n.y,w[N+G+6]=n.z,w[N+G+7]=0),m===!0&&(n.fromBufferAttribute(U,O),w[N+G+8]=n.x,w[N+G+9]=n.y,w[N+G+10]=n.z,w[N+G+11]=U.itemSize===4?n.w:1)}}u={count:h,texture:P,size:new ie(E,b)},i.set(r,u),r.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",v),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function A1(a,e,t,i){let n=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,h=e.get(l,d);if(n.get(h)!==c&&(e.update(h),n.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),n.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return h}function o(){n=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Ou=new Oi,ld=new Pu(1,1),Vu=new yu,Gu=new vf,Hu=new Tu,cd=[],hd=[],dd=new Float32Array(16),ud=new Float32Array(9),fd=new Float32Array(4);function xa(a,e,t){const i=a[0];if(i<=0||i>0)return a;const n=e*t;let s=cd[n];if(s===void 0&&(s=new Float32Array(n),cd[n]=s),e!==0){i.toArray(s,0);for(let o=1,r=0;o!==e;++o)r+=t,a[o].toArray(s,r)}return s}function wi(a,e){if(a.length!==e.length)return!1;for(let t=0,i=a.length;t<i;t++)if(a[t]!==e[t])return!1;return!0}function Ti(a,e){for(let t=0,i=e.length;t<i;t++)a[t]=e[t]}function Sr(a,e){let t=hd[e];t===void 0&&(t=new Int32Array(e),hd[e]=t);for(let i=0;i!==e;++i)t[i]=a.allocateTextureUnit();return t}function C1(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function R1(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wi(t,e))return;a.uniform2fv(this.addr,e),Ti(t,e)}}function P1(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wi(t,e))return;a.uniform3fv(this.addr,e),Ti(t,e)}}function D1(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wi(t,e))return;a.uniform4fv(this.addr,e),Ti(t,e)}}function k1(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(wi(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Ti(t,e)}else{if(wi(t,i))return;fd.set(i),a.uniformMatrix2fv(this.addr,!1,fd),Ti(t,i)}}function L1(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(wi(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Ti(t,e)}else{if(wi(t,i))return;ud.set(i),a.uniformMatrix3fv(this.addr,!1,ud),Ti(t,i)}}function I1(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(wi(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Ti(t,e)}else{if(wi(t,i))return;dd.set(i),a.uniformMatrix4fv(this.addr,!1,dd),Ti(t,i)}}function z1(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function N1(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wi(t,e))return;a.uniform2iv(this.addr,e),Ti(t,e)}}function F1(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wi(t,e))return;a.uniform3iv(this.addr,e),Ti(t,e)}}function U1(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wi(t,e))return;a.uniform4iv(this.addr,e),Ti(t,e)}}function B1(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function O1(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wi(t,e))return;a.uniform2uiv(this.addr,e),Ti(t,e)}}function V1(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wi(t,e))return;a.uniform3uiv(this.addr,e),Ti(t,e)}}function G1(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wi(t,e))return;a.uniform4uiv(this.addr,e),Ti(t,e)}}function H1(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(ld.compareFunction=vu,s=ld):s=Ou,t.setTexture2D(e||s,n)}function W1(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Gu,n)}function X1(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Hu,n)}function q1(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Vu,n)}function Y1(a){switch(a){case 5126:return C1;case 35664:return R1;case 35665:return P1;case 35666:return D1;case 35674:return k1;case 35675:return L1;case 35676:return I1;case 5124:case 35670:return z1;case 35667:case 35671:return N1;case 35668:case 35672:return F1;case 35669:case 35673:return U1;case 5125:return B1;case 36294:return O1;case 36295:return V1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}function K1(a,e){a.uniform1fv(this.addr,e)}function Z1(a,e){const t=xa(e,this.size,2);a.uniform2fv(this.addr,t)}function $1(a,e){const t=xa(e,this.size,3);a.uniform3fv(this.addr,t)}function Q1(a,e){const t=xa(e,this.size,4);a.uniform4fv(this.addr,t)}function j1(a,e){const t=xa(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function J1(a,e){const t=xa(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function ev(a,e){const t=xa(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function tv(a,e){a.uniform1iv(this.addr,e)}function iv(a,e){a.uniform2iv(this.addr,e)}function nv(a,e){a.uniform3iv(this.addr,e)}function sv(a,e){a.uniform4iv(this.addr,e)}function av(a,e){a.uniform1uiv(this.addr,e)}function ov(a,e){a.uniform2uiv(this.addr,e)}function rv(a,e){a.uniform3uiv(this.addr,e)}function lv(a,e){a.uniform4uiv(this.addr,e)}function cv(a,e,t){const i=this.cache,n=e.length,s=Sr(t,n);wi(i,s)||(a.uniform1iv(this.addr,s),Ti(i,s));for(let o=0;o!==n;++o)t.setTexture2D(e[o]||Ou,s[o])}function hv(a,e,t){const i=this.cache,n=e.length,s=Sr(t,n);wi(i,s)||(a.uniform1iv(this.addr,s),Ti(i,s));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||Gu,s[o])}function dv(a,e,t){const i=this.cache,n=e.length,s=Sr(t,n);wi(i,s)||(a.uniform1iv(this.addr,s),Ti(i,s));for(let o=0;o!==n;++o)t.setTextureCube(e[o]||Hu,s[o])}function uv(a,e,t){const i=this.cache,n=e.length,s=Sr(t,n);wi(i,s)||(a.uniform1iv(this.addr,s),Ti(i,s));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||Vu,s[o])}function fv(a){switch(a){case 5126:return K1;case 35664:return Z1;case 35665:return $1;case 35666:return Q1;case 35674:return j1;case 35675:return J1;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return iv;case 35668:case 35672:return nv;case 35669:case 35673:return sv;case 5125:return av;case 36294:return ov;case 36295:return rv;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return uv}}class pv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}}class mv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fv(t.type)}}class gv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const r=n[s];r.setValue(e,t[r.id],i)}}}const ml=/(\w+)(\])?(\[|\.)?/g;function pd(a,e){a.seq.push(e),a.map[e.id]=e}function vv(a,e,t){const i=a.name,n=i.length;for(ml.lastIndex=0;;){const s=ml.exec(i),o=ml.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===n){pd(t,c===void 0?new pv(r,a,e):new mv(r,a,e));break}else{let h=t.map[r];h===void 0&&(h=new gv(r),pd(t,h)),t=h}}}class tr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);vv(s,o,this)}}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,o=t.length;s!==o;++s){const r=t[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.id in t&&i.push(o)}return i}}function md(a,e,t){const i=a.createShader(e);return a.shaderSource(i,t),a.compileShader(i),i}const xv=37297;let yv=0;function Mv(a,e){const t=a.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=n;o<s;o++){const r=o+1;i.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return i.join(`
`)}const gd=new yt;function Sv(a){Ut._getMatrix(gd,Ut.workingColorSpace,a);const e=`mat3( ${gd.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(a)){case nr:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function vd(a,e,t){const i=a.getShaderParameter(e,a.COMPILE_STATUS),n=a.getShaderInfoLog(e).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+Mv(a.getShaderSource(e),o)}else return n}function _v(a,e){const t=Sv(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bv(a,e){let t;switch(e){case eu:t="Linear";break;case tu:t="Reinhard";break;case iu:t="Cineon";break;case Rc:t="ACESFilmic";break;case su:t="AgX";break;case au:t="Neutral";break;case nu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vo=new T;function wv(){Ut.getLuminanceCoefficients(Vo);const a=Vo.x.toFixed(4),e=Vo.y.toFixed(4),t=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function Ev(a){const e=[];for(const t in a){const i=a[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Av(a,e){const t={},i=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(e,n),o=s.name;let r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),t[o]={type:s.type,location:a.getAttribLocation(e,o),locationSize:r}}return t}function Ga(a){return a!==""}function xd(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yd(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(a){return a.replace(Cv,Pv)}const Rv=new Map;function Pv(a,e){let t=wt[e];if(t===void 0){const i=Rv.get(e);if(i!==void 0)t=wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return wc(t)}const Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(a){return a.replace(Dv,kv)}function kv(a,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Sd(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Lv(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Qd?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===jd?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function Iv(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case ca:case ha:e="ENVMAP_TYPE_CUBE";break;case mr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zv(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case ha:e="ENVMAP_MODE_REFRACTION";break}return e}function Nv(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Jd:e="ENVMAP_BLENDING_MULTIPLY";break;case k0:e="ENVMAP_BLENDING_MIX";break;case L0:e="ENVMAP_BLENDING_ADD";break}return e}function Fv(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Uv(a,e,t,i){const n=a.getContext(),s=t.defines;let o=t.vertexShader,r=t.fragmentShader;const l=Lv(t),c=Iv(t),d=zv(t),h=Nv(t),u=Fv(t),f=Tv(t),g=Ev(s),v=n.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ga).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ga).join(`
`),p.length>0&&(p+=`
`)):(m=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),p=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fs?"#define TONE_MAPPING":"",t.toneMapping!==fs?wt.tonemapping_pars_fragment:"",t.toneMapping!==fs?bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,_v("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),o=wc(o),o=xd(o,t),o=yd(o,t),r=wc(r),r=xd(r,t),r=yd(r,t),o=Md(o),r=Md(r),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,y=M+p+r,E=md(n,n.VERTEX_SHADER,x),b=md(n,n.FRAGMENT_SHADER,y);n.attachShader(v,E),n.attachShader(v,b),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function w(C){if(a.debug.checkShaderErrors){const L=n.getProgramInfoLog(v).trim(),I=n.getShaderInfoLog(E).trim(),U=n.getShaderInfoLog(b).trim();let N=!0,O=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(N=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,v,E,b);else{const G=vd(n,E,"vertex"),B=vd(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+G+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||U==="")&&(O=!1);O&&(C.diagnostics={runnable:N,programLog:L,vertexShader:{log:I,prefix:m},fragmentShader:{log:U,prefix:p}})}n.deleteShader(E),n.deleteShader(b),P=new tr(n,v),_=Av(n,v)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(v,xv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=b,this}let Bv=0;class Ov{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Vv(e),t.set(e,i)),i}}class Vv{constructor(e){this.id=Bv++,this.code=e,this.usedTimes=0}}function Gv(a,e,t,i,n,s,o){const r=new Bc,l=new Ov,c=new Set,d=[],h=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,C,L,I){const U=L.fog,N=I.geometry,O=_.isMeshStandardMaterial?L.environment:null,G=(_.isMeshStandardMaterial?t:e).get(_.envMap||O),B=G&&G.mapping===mr?G.image.height:null,j=g[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const re=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,oe=re!==void 0?re.length:0;let we=0;N.morphAttributes.position!==void 0&&(we=1),N.morphAttributes.normal!==void 0&&(we=2),N.morphAttributes.color!==void 0&&(we=3);let Fe,Y,se,ce;if(j){const Pt=Pn[j];Fe=Pt.vertexShader,Y=Pt.fragmentShader}else Fe=_.vertexShader,Y=_.fragmentShader,l.update(_),se=l.getVertexShaderID(_),ce=l.getFragmentShaderID(_);const me=a.getRenderTarget(),be=a.state.buffers.depth.getReversed(),Me=I.isInstancedMesh===!0,Ae=I.isBatchedMesh===!0,it=!!_.map,ee=!!_.matcap,ae=!!G,k=!!_.aoMap,Le=!!_.lightMap,xe=!!_.bumpMap,Te=!!_.normalMap,ye=!!_.displacementMap,$e=!!_.emissiveMap,Ce=!!_.metalnessMap,D=!!_.roughnessMap,R=_.anisotropy>0,Z=_.clearcoat>0,de=_.dispersion>0,he=_.iridescence>0,le=_.sheen>0,Ye=_.transmission>0,Ee=R&&!!_.anisotropyMap,Ie=Z&&!!_.clearcoatMap,ft=Z&&!!_.clearcoatNormalMap,J=Z&&!!_.clearcoatRoughnessMap,_e=he&&!!_.iridescenceMap,ke=he&&!!_.iridescenceThicknessMap,Qe=le&&!!_.sheenColorMap,fe=le&&!!_.sheenRoughnessMap,Ve=!!_.specularMap,ht=!!_.specularColorMap,_t=!!_.specularIntensityMap,W=Ye&&!!_.transmissionMap,ge=Ye&&!!_.thicknessMap,te=!!_.gradientMap,ue=!!_.alphaMap,ze=_.alphaTest>0,De=!!_.alphaHash,st=!!_.extensions;let Gt=fs;_.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Gt=a.toneMapping);const ai={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Fe,fragmentShader:Y,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Ae,batchingColor:Ae&&I._colorsTexture!==null,instancing:Me,instancingColor:Me&&I.instanceColor!==null,instancingMorph:Me&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:me===null?a.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:fa,alphaToCoverage:!!_.alphaToCoverage,map:it,matcap:ee,envMap:ae,envMapMode:ae&&G.mapping,envMapCubeUVHeight:B,aoMap:k,lightMap:Le,bumpMap:xe,normalMap:Te,displacementMap:u&&ye,emissiveMap:$e,normalMapObjectSpace:Te&&_.normalMapType===F0,normalMapTangentSpace:Te&&_.normalMapType===gu,metalnessMap:Ce,roughnessMap:D,anisotropy:R,anisotropyMap:Ee,clearcoat:Z,clearcoatMap:Ie,clearcoatNormalMap:ft,clearcoatRoughnessMap:J,dispersion:de,iridescence:he,iridescenceMap:_e,iridescenceThicknessMap:ke,sheen:le,sheenColorMap:Qe,sheenRoughnessMap:fe,specularMap:Ve,specularColorMap:ht,specularIntensityMap:_t,transmission:Ye,transmissionMap:W,thicknessMap:ge,gradientMap:te,opaque:_.transparent===!1&&_.blending===Ls&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:ze,alphaHash:De,combine:_.combine,mapUv:it&&v(_.map.channel),aoMapUv:k&&v(_.aoMap.channel),lightMapUv:Le&&v(_.lightMap.channel),bumpMapUv:xe&&v(_.bumpMap.channel),normalMapUv:Te&&v(_.normalMap.channel),displacementMapUv:ye&&v(_.displacementMap.channel),emissiveMapUv:$e&&v(_.emissiveMap.channel),metalnessMapUv:Ce&&v(_.metalnessMap.channel),roughnessMapUv:D&&v(_.roughnessMap.channel),anisotropyMapUv:Ee&&v(_.anisotropyMap.channel),clearcoatMapUv:Ie&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:fe&&v(_.sheenRoughnessMap.channel),specularMapUv:Ve&&v(_.specularMap.channel),specularColorMapUv:ht&&v(_.specularColorMap.channel),specularIntensityMapUv:_t&&v(_.specularIntensityMap.channel),transmissionMapUv:W&&v(_.transmissionMap.channel),thicknessMapUv:ge&&v(_.thicknessMap.channel),alphaMapUv:ue&&v(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Te||R),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(it||ue),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:be,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:we,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:a.shadowMap.enabled&&C.length>0,shadowMapType:a.shadowMap.type,toneMapping:Gt,decodeVideoTexture:it&&_.map.isVideoTexture===!0&&Ut.getTransfer(_.map.colorSpace)===Xt,decodeVideoTextureEmissive:$e&&_.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(_.emissiveMap.colorSpace)===Xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===bi,flipSided:_.side===zi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ai.vertexUv1s=c.has(1),ai.vertexUv2s=c.has(2),ai.vertexUv3s=c.has(3),c.clear(),ai}function p(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(M(S,_),x(S,_),S.push(a.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function M(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){r.disableAll(),S.supportsVertexTextures&&r.enable(0),S.instancing&&r.enable(1),S.instancingColor&&r.enable(2),S.instancingMorph&&r.enable(3),S.matcap&&r.enable(4),S.envMap&&r.enable(5),S.normalMapObjectSpace&&r.enable(6),S.normalMapTangentSpace&&r.enable(7),S.clearcoat&&r.enable(8),S.iridescence&&r.enable(9),S.alphaTest&&r.enable(10),S.vertexColors&&r.enable(11),S.vertexAlphas&&r.enable(12),S.vertexUv1s&&r.enable(13),S.vertexUv2s&&r.enable(14),S.vertexUv3s&&r.enable(15),S.vertexTangents&&r.enable(16),S.anisotropy&&r.enable(17),S.alphaHash&&r.enable(18),S.batching&&r.enable(19),S.dispersion&&r.enable(20),S.batchingColor&&r.enable(21),_.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reverseDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),_.push(r.mask)}function y(_){const S=g[_.type];let C;if(S){const L=Pn[S];C=Za.clone(L.uniforms)}else C=_.uniforms;return C}function E(_,S){let C;for(let L=0,I=d.length;L<I;L++){const U=d[L];if(U.cacheKey===S){C=U,++C.usedTimes;break}}return C===void 0&&(C=new Uv(a,S,_,s),d.push(C)),C}function b(_){if(--_.usedTimes===0){const S=d.indexOf(_);d[S]=d[d.length-1],d.pop(),_.destroy()}}function w(_){l.remove(_)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:w,programs:d,dispose:P}}function Hv(){let a=new WeakMap;function e(o){return a.has(o)}function t(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function i(o){a.delete(o)}function n(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function Wv(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function _d(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function bd(){const a=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function o(h,u,f,g,v,m){let p=a[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},a[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function r(h,u,f,g,v,m){const p=o(h,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):t.push(p)}function l(h,u,f,g,v,m){const p=o(h,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||Wv),i.length>1&&i.sort(u||_d),n.length>1&&n.sort(u||_d)}function d(){for(let h=e,u=a.length;h<u;h++){const f=a[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:r,unshift:l,finish:d,sort:c}}function Xv(){let a=new WeakMap;function e(i,n){const s=a.get(i);let o;return s===void 0?(o=new bd,a.set(i,[o])):n>=s.length?(o=new bd,s.push(o)):o=s[n],o}function t(){a=new WeakMap}return{get:e,dispose:t}}function qv(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Ke};break;case"SpotLight":t={position:new T,direction:new T,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new T,halfWidth:new T,halfHeight:new T};break}return a[e.id]=t,t}}}function Yv(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let Kv=0;function Zv(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function $v(a){const e=new qv,t=Yv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new T);const n=new T,s=new Nt,o=new Nt;function r(c){let d=0,h=0,u=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,x=0,y=0,E=0,b=0,w=0;c.sort(Zv);for(let _=0,S=c.length;_<S;_++){const C=c[_],L=C.color,I=C.intensity,U=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=L.r*I,h+=L.g*I,u+=L.b*I;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],I);w++}else if(C.isDirectionalLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,B=t.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=C.shadow.matrix,M++}i.directional[f]=O,f++}else if(C.isSpotLight){const O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(L).multiplyScalar(I),O.distance=U,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[v]=O;const G=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,G.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[v]=G.matrix,C.castShadow){const B=t.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=N,y++}v++}else if(C.isRectAreaLight){const O=e.get(C);O.color.copy(L).multiplyScalar(I),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=O,m++}else if(C.isPointLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const G=C.shadow,B=t.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=C.shadow.matrix,x++}i.point[g]=O,g++}else if(C.isHemisphereLight){const O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(I),O.groundColor.copy(C.groundColor).multiplyScalar(I),i.hemi[p]=O,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==x||P.numSpotShadows!==y||P.numSpotMaps!==E||P.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=x,P.numSpotShadows=y,P.numSpotMaps=E,P.numLightProbes=w,i.version=Kv++)}function l(c,d){let h=0,u=0,f=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),h++}else if(x.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:i}}function wd(a){const e=new $v(a),t=[],i=[];function n(d){c.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function o(d){i.push(d)}function r(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function Qv(a){let e=new WeakMap;function t(n,s=0){const o=e.get(n);let r;return o===void 0?(r=new wd(a),e.set(n,[r])):s>=o.length?(r=new wd(a),o.push(r)):r=o[s],r}function i(){e=new WeakMap}return{get:t,dispose:i}}const jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`;function e2(a,e,t){let i=new Vc;const n=new ie,s=new ie,o=new Zt,r=new Mp({depthPacking:N0}),l=new Sp,c={},d=t.maxTextureSize,h={[ps]:zi,[zi]:ps,[bi]:bi},u=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:jv,fragmentShader:Jv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new ui;g.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new z(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qd;let p=this.type;this.render=function(b,w,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const _=a.getRenderTarget(),S=a.getActiveCubeFace(),C=a.getActiveMipmapLevel(),L=a.state;L.setBlending(Jn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==$n&&this.type===$n,U=p===$n&&this.type!==$n;for(let N=0,O=b.length;N<O;N++){const G=b[N],B=G.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const j=B.getFrameExtents();if(n.multiply(j),s.copy(B.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(s.x=Math.floor(d/j.x),n.x=s.x*j.x,B.mapSize.x=s.x),n.y>d&&(s.y=Math.floor(d/j.y),n.y=s.y*j.y,B.mapSize.y=s.y)),B.map===null||I===!0||U===!0){const oe=this.type!==$n?{minFilter:nn,magFilter:nn}:{};B.map!==null&&B.map.dispose(),B.map=new fn(n.x,n.y,oe),B.map.texture.name=G.name+".shadowMap",B.camera.updateProjectionMatrix()}a.setRenderTarget(B.map),a.clear();const re=B.getViewportCount();for(let oe=0;oe<re;oe++){const we=B.getViewport(oe);o.set(s.x*we.x,s.y*we.y,s.x*we.z,s.y*we.w),L.viewport(o),B.updateMatrices(G,oe),i=B.getFrustum(),y(w,P,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===$n&&M(B,P),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(_,S,C)};function M(b,w){const P=e.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new fn(n.x,n.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,a.setRenderTarget(b.mapPass),a.clear(),a.renderBufferDirect(w,null,P,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,a.setRenderTarget(b.map),a.clear(),a.renderBufferDirect(w,null,P,f,v,null)}function x(b,w,P,_){let S=null;const C=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=P.isPointLight===!0?l:r,a.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const L=S.uuid,I=w.uuid;let U=c[L];U===void 0&&(U={},c[L]=U);let N=U[I];N===void 0&&(N=S.clone(),U[I]=N,w.addEventListener("dispose",E)),S=N}if(S.visible=w.visible,S.wireframe=w.wireframe,_===$n?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:h[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=a.properties.get(S);L.light=P}return S}function y(b,w,P,_,S){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===$n)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const I=e.update(b),U=b.material;if(Array.isArray(U)){const N=I.groups;for(let O=0,G=N.length;O<G;O++){const B=N[O],j=U[B.materialIndex];if(j&&j.visible){const re=x(b,j,_,S);b.onBeforeShadow(a,b,w,P,I,re,B),a.renderBufferDirect(P,null,I,re,b,B),b.onAfterShadow(a,b,w,P,I,re,B)}}}else if(U.visible){const N=x(b,U,_,S);b.onBeforeShadow(a,b,w,P,I,N,null),a.renderBufferDirect(P,null,I,N,b,null),b.onAfterShadow(a,b,w,P,I,N,null)}}const L=b.children;for(let I=0,U=L.length;I<U;I++)y(L[I],w,P,_,S)}function E(b){b.target.removeEventListener("dispose",E);for(const P in c){const _=c[P],S=b.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}const t2={[zl]:Nl,[Fl]:Ol,[Ul]:Vl,[la]:Bl,[Nl]:zl,[Ol]:Fl,[Vl]:Ul,[Bl]:la};function i2(a,e){function t(){let W=!1;const ge=new Zt;let te=null;const ue=new Zt(0,0,0,0);return{setMask:function(ze){te!==ze&&!W&&(a.colorMask(ze,ze,ze,ze),te=ze)},setLocked:function(ze){W=ze},setClear:function(ze,De,st,Gt,ai){ai===!0&&(ze*=Gt,De*=Gt,st*=Gt),ge.set(ze,De,st,Gt),ue.equals(ge)===!1&&(a.clearColor(ze,De,st,Gt),ue.copy(ge))},reset:function(){W=!1,te=null,ue.set(-1,0,0,0)}}}function i(){let W=!1,ge=!1,te=null,ue=null,ze=null;return{setReversed:function(De){if(ge!==De){const st=e.get("EXT_clip_control");ge?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);const Gt=ze;ze=null,this.setClear(Gt)}ge=De},getReversed:function(){return ge},setTest:function(De){De?me(a.DEPTH_TEST):be(a.DEPTH_TEST)},setMask:function(De){te!==De&&!W&&(a.depthMask(De),te=De)},setFunc:function(De){if(ge&&(De=t2[De]),ue!==De){switch(De){case zl:a.depthFunc(a.NEVER);break;case Nl:a.depthFunc(a.ALWAYS);break;case Fl:a.depthFunc(a.LESS);break;case la:a.depthFunc(a.LEQUAL);break;case Ul:a.depthFunc(a.EQUAL);break;case Bl:a.depthFunc(a.GEQUAL);break;case Ol:a.depthFunc(a.GREATER);break;case Vl:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}ue=De}},setLocked:function(De){W=De},setClear:function(De){ze!==De&&(ge&&(De=1-De),a.clearDepth(De),ze=De)},reset:function(){W=!1,te=null,ue=null,ze=null,ge=!1}}}function n(){let W=!1,ge=null,te=null,ue=null,ze=null,De=null,st=null,Gt=null,ai=null;return{setTest:function(Pt){W||(Pt?me(a.STENCIL_TEST):be(a.STENCIL_TEST))},setMask:function(Pt){ge!==Pt&&!W&&(a.stencilMask(Pt),ge=Pt)},setFunc:function(Pt,Ei,Ni){(te!==Pt||ue!==Ei||ze!==Ni)&&(a.stencilFunc(Pt,Ei,Ni),te=Pt,ue=Ei,ze=Ni)},setOp:function(Pt,Ei,Ni){(De!==Pt||st!==Ei||Gt!==Ni)&&(a.stencilOp(Pt,Ei,Ni),De=Pt,st=Ei,Gt=Ni)},setLocked:function(Pt){W=Pt},setClear:function(Pt){ai!==Pt&&(a.clearStencil(Pt),ai=Pt)},reset:function(){W=!1,ge=null,te=null,ue=null,ze=null,De=null,st=null,Gt=null,ai=null}}}const s=new t,o=new i,r=new n,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,y=null,E=null,b=null,w=new Ke(0,0,0),P=0,_=!1,S=null,C=null,L=null,I=null,U=null;const N=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,G=0;const B=a.getParameter(a.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=G>=2);let j=null,re={};const oe=a.getParameter(a.SCISSOR_BOX),we=a.getParameter(a.VIEWPORT),Fe=new Zt().fromArray(oe),Y=new Zt().fromArray(we);function se(W,ge,te,ue){const ze=new Uint8Array(4),De=a.createTexture();a.bindTexture(W,De),a.texParameteri(W,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(W,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let st=0;st<te;st++)W===a.TEXTURE_3D||W===a.TEXTURE_2D_ARRAY?a.texImage3D(ge,0,a.RGBA,1,1,ue,0,a.RGBA,a.UNSIGNED_BYTE,ze):a.texImage2D(ge+st,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ze);return De}const ce={};ce[a.TEXTURE_2D]=se(a.TEXTURE_2D,a.TEXTURE_2D,1),ce[a.TEXTURE_CUBE_MAP]=se(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[a.TEXTURE_2D_ARRAY]=se(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ce[a.TEXTURE_3D]=se(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),me(a.DEPTH_TEST),o.setFunc(la),xe(!1),Te(hh),me(a.CULL_FACE),k(Jn);function me(W){d[W]!==!0&&(a.enable(W),d[W]=!0)}function be(W){d[W]!==!1&&(a.disable(W),d[W]=!1)}function Me(W,ge){return h[W]!==ge?(a.bindFramebuffer(W,ge),h[W]=ge,W===a.DRAW_FRAMEBUFFER&&(h[a.FRAMEBUFFER]=ge),W===a.FRAMEBUFFER&&(h[a.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ae(W,ge){let te=f,ue=!1;if(W){te=u.get(ge),te===void 0&&(te=[],u.set(ge,te));const ze=W.textures;if(te.length!==ze.length||te[0]!==a.COLOR_ATTACHMENT0){for(let De=0,st=ze.length;De<st;De++)te[De]=a.COLOR_ATTACHMENT0+De;te.length=ze.length,ue=!0}}else te[0]!==a.BACK&&(te[0]=a.BACK,ue=!0);ue&&a.drawBuffers(te)}function it(W){return g!==W?(a.useProgram(W),g=W,!0):!1}const ee={[Rs]:a.FUNC_ADD,[m0]:a.FUNC_SUBTRACT,[g0]:a.FUNC_REVERSE_SUBTRACT};ee[v0]=a.MIN,ee[x0]=a.MAX;const ae={[y0]:a.ZERO,[M0]:a.ONE,[S0]:a.SRC_COLOR,[Ll]:a.SRC_ALPHA,[A0]:a.SRC_ALPHA_SATURATE,[T0]:a.DST_COLOR,[b0]:a.DST_ALPHA,[_0]:a.ONE_MINUS_SRC_COLOR,[Il]:a.ONE_MINUS_SRC_ALPHA,[E0]:a.ONE_MINUS_DST_COLOR,[w0]:a.ONE_MINUS_DST_ALPHA,[C0]:a.CONSTANT_COLOR,[R0]:a.ONE_MINUS_CONSTANT_COLOR,[P0]:a.CONSTANT_ALPHA,[D0]:a.ONE_MINUS_CONSTANT_ALPHA};function k(W,ge,te,ue,ze,De,st,Gt,ai,Pt){if(W===Jn){v===!0&&(be(a.BLEND),v=!1);return}if(v===!1&&(me(a.BLEND),v=!0),W!==p0){if(W!==m||Pt!==_){if((p!==Rs||y!==Rs)&&(a.blendEquation(a.FUNC_ADD),p=Rs,y=Rs),Pt)switch(W){case Ls:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ri:a.blendFunc(a.ONE,a.ONE);break;case dh:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case uh:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ls:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ri:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case dh:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case uh:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,x=null,E=null,b=null,w.set(0,0,0),P=0,m=W,_=Pt}return}ze=ze||ge,De=De||te,st=st||ue,(ge!==p||ze!==y)&&(a.blendEquationSeparate(ee[ge],ee[ze]),p=ge,y=ze),(te!==M||ue!==x||De!==E||st!==b)&&(a.blendFuncSeparate(ae[te],ae[ue],ae[De],ae[st]),M=te,x=ue,E=De,b=st),(Gt.equals(w)===!1||ai!==P)&&(a.blendColor(Gt.r,Gt.g,Gt.b,ai),w.copy(Gt),P=ai),m=W,_=!1}function Le(W,ge){W.side===bi?be(a.CULL_FACE):me(a.CULL_FACE);let te=W.side===zi;ge&&(te=!te),xe(te),W.blending===Ls&&W.transparent===!1?k(Jn):k(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);const ue=W.stencilWrite;r.setTest(ue),ue&&(r.setMask(W.stencilWriteMask),r.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),r.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),$e(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?me(a.SAMPLE_ALPHA_TO_COVERAGE):be(a.SAMPLE_ALPHA_TO_COVERAGE)}function xe(W){S!==W&&(W?a.frontFace(a.CW):a.frontFace(a.CCW),S=W)}function Te(W){W!==u0?(me(a.CULL_FACE),W!==C&&(W===hh?a.cullFace(a.BACK):W===f0?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):be(a.CULL_FACE),C=W}function ye(W){W!==L&&(O&&a.lineWidth(W),L=W)}function $e(W,ge,te){W?(me(a.POLYGON_OFFSET_FILL),(I!==ge||U!==te)&&(a.polygonOffset(ge,te),I=ge,U=te)):be(a.POLYGON_OFFSET_FILL)}function Ce(W){W?me(a.SCISSOR_TEST):be(a.SCISSOR_TEST)}function D(W){W===void 0&&(W=a.TEXTURE0+N-1),j!==W&&(a.activeTexture(W),j=W)}function R(W,ge,te){te===void 0&&(j===null?te=a.TEXTURE0+N-1:te=j);let ue=re[te];ue===void 0&&(ue={type:void 0,texture:void 0},re[te]=ue),(ue.type!==W||ue.texture!==ge)&&(j!==te&&(a.activeTexture(te),j=te),a.bindTexture(W,ge||ce[W]),ue.type=W,ue.texture=ge)}function Z(){const W=re[j];W!==void 0&&W.type!==void 0&&(a.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function de(){try{a.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function he(){try{a.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{a.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ye(){try{a.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ee(){try{a.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{a.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{a.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function J(){try{a.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{a.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ke(){try{a.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Qe(W){Fe.equals(W)===!1&&(a.scissor(W.x,W.y,W.z,W.w),Fe.copy(W))}function fe(W){Y.equals(W)===!1&&(a.viewport(W.x,W.y,W.z,W.w),Y.copy(W))}function Ve(W,ge){let te=c.get(ge);te===void 0&&(te=new WeakMap,c.set(ge,te));let ue=te.get(W);ue===void 0&&(ue=a.getUniformBlockIndex(ge,W.name),te.set(W,ue))}function ht(W,ge){const ue=c.get(ge).get(W);l.get(ge)!==ue&&(a.uniformBlockBinding(ge,ue,W.__bindingPointIndex),l.set(ge,ue))}function _t(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),d={},j=null,re={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,y=null,E=null,b=null,w=new Ke(0,0,0),P=0,_=!1,S=null,C=null,L=null,I=null,U=null,Fe.set(0,0,a.canvas.width,a.canvas.height),Y.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:me,disable:be,bindFramebuffer:Me,drawBuffers:Ae,useProgram:it,setBlending:k,setMaterial:Le,setFlipSided:xe,setCullFace:Te,setLineWidth:ye,setPolygonOffset:$e,setScissorTest:Ce,activeTexture:D,bindTexture:R,unbindTexture:Z,compressedTexImage2D:de,compressedTexImage3D:he,texImage2D:_e,texImage3D:ke,updateUBOMapping:Ve,uniformBlockBinding:ht,texStorage2D:ft,texStorage3D:J,texSubImage2D:le,texSubImage3D:Ye,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Ie,scissor:Qe,viewport:fe,reset:_t}}function n2(a,e,t,i,n,s,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return f?new OffscreenCanvas(D,R):ar("canvas")}function v(D,R,Z){let de=1;const he=Ce(D);if((he.width>Z||he.height>Z)&&(de=Z/Math.max(he.width,he.height)),de<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const le=Math.floor(de*he.width),Ye=Math.floor(de*he.height);h===void 0&&(h=g(le,Ye));const Ee=R?g(le,Ye):h;return Ee.width=le,Ee.height=Ye,Ee.getContext("2d").drawImage(D,0,0,le,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+le+"x"+Ye+")."),Ee}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){a.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?a.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function x(D,R,Z,de,he=!1){if(D!==null){if(a[D]!==void 0)return a[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let le=R;if(R===a.RED&&(Z===a.FLOAT&&(le=a.R32F),Z===a.HALF_FLOAT&&(le=a.R16F),Z===a.UNSIGNED_BYTE&&(le=a.R8)),R===a.RED_INTEGER&&(Z===a.UNSIGNED_BYTE&&(le=a.R8UI),Z===a.UNSIGNED_SHORT&&(le=a.R16UI),Z===a.UNSIGNED_INT&&(le=a.R32UI),Z===a.BYTE&&(le=a.R8I),Z===a.SHORT&&(le=a.R16I),Z===a.INT&&(le=a.R32I)),R===a.RG&&(Z===a.FLOAT&&(le=a.RG32F),Z===a.HALF_FLOAT&&(le=a.RG16F),Z===a.UNSIGNED_BYTE&&(le=a.RG8)),R===a.RG_INTEGER&&(Z===a.UNSIGNED_BYTE&&(le=a.RG8UI),Z===a.UNSIGNED_SHORT&&(le=a.RG16UI),Z===a.UNSIGNED_INT&&(le=a.RG32UI),Z===a.BYTE&&(le=a.RG8I),Z===a.SHORT&&(le=a.RG16I),Z===a.INT&&(le=a.RG32I)),R===a.RGB_INTEGER&&(Z===a.UNSIGNED_BYTE&&(le=a.RGB8UI),Z===a.UNSIGNED_SHORT&&(le=a.RGB16UI),Z===a.UNSIGNED_INT&&(le=a.RGB32UI),Z===a.BYTE&&(le=a.RGB8I),Z===a.SHORT&&(le=a.RGB16I),Z===a.INT&&(le=a.RGB32I)),R===a.RGBA_INTEGER&&(Z===a.UNSIGNED_BYTE&&(le=a.RGBA8UI),Z===a.UNSIGNED_SHORT&&(le=a.RGBA16UI),Z===a.UNSIGNED_INT&&(le=a.RGBA32UI),Z===a.BYTE&&(le=a.RGBA8I),Z===a.SHORT&&(le=a.RGBA16I),Z===a.INT&&(le=a.RGBA32I)),R===a.RGB&&Z===a.UNSIGNED_INT_5_9_9_9_REV&&(le=a.RGB9_E5),R===a.RGBA){const Ye=he?nr:Ut.getTransfer(de);Z===a.FLOAT&&(le=a.RGBA32F),Z===a.HALF_FLOAT&&(le=a.RGBA16F),Z===a.UNSIGNED_BYTE&&(le=Ye===Xt?a.SRGB8_ALPHA8:a.RGBA8),Z===a.UNSIGNED_SHORT_4_4_4_4&&(le=a.RGBA4),Z===a.UNSIGNED_SHORT_5_5_5_1&&(le=a.RGB5_A1)}return(le===a.R16F||le===a.R32F||le===a.RG16F||le===a.RG32F||le===a.RGBA16F||le===a.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(D,R){let Z;return D?R===null||R===Is||R===da?Z=a.DEPTH24_STENCIL8:R===In?Z=a.DEPTH32F_STENCIL8:R===Ka&&(Z=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Is||R===da?Z=a.DEPTH_COMPONENT24:R===In?Z=a.DEPTH_COMPONENT32F:R===Ka&&(Z=a.DEPTH_COMPONENT16),Z}function E(D,R){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==nn&&D.minFilter!==Ln?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function b(D){const R=D.target;R.removeEventListener("dispose",b),P(R),R.isVideoTexture&&d.delete(R)}function w(D){const R=D.target;R.removeEventListener("dispose",w),S(R)}function P(D){const R=i.get(D);if(R.__webglInit===void 0)return;const Z=D.source,de=u.get(Z);if(de){const he=de[R.__cacheKey];he.usedTimes--,he.usedTimes===0&&_(D),Object.keys(de).length===0&&u.delete(Z)}i.remove(D)}function _(D){const R=i.get(D);a.deleteTexture(R.__webglTexture);const Z=D.source,de=u.get(Z);delete de[R.__cacheKey],o.memory.textures--}function S(D){const R=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(R.__webglFramebuffer[de]))for(let he=0;he<R.__webglFramebuffer[de].length;he++)a.deleteFramebuffer(R.__webglFramebuffer[de][he]);else a.deleteFramebuffer(R.__webglFramebuffer[de]);R.__webglDepthbuffer&&a.deleteRenderbuffer(R.__webglDepthbuffer[de])}else{if(Array.isArray(R.__webglFramebuffer))for(let de=0;de<R.__webglFramebuffer.length;de++)a.deleteFramebuffer(R.__webglFramebuffer[de]);else a.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&a.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&a.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let de=0;de<R.__webglColorRenderbuffer.length;de++)R.__webglColorRenderbuffer[de]&&a.deleteRenderbuffer(R.__webglColorRenderbuffer[de]);R.__webglDepthRenderbuffer&&a.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Z=D.textures;for(let de=0,he=Z.length;de<he;de++){const le=i.get(Z[de]);le.__webglTexture&&(a.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(Z[de])}i.remove(D)}let C=0;function L(){C=0}function I(){const D=C;return D>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+n.maxTextures),C+=1,D}function U(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function N(D,R){const Z=i.get(D);if(D.isVideoTexture&&ye(D),D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){const de=D.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(Z,D,R);return}}t.bindTexture(a.TEXTURE_2D,Z.__webglTexture,a.TEXTURE0+R)}function O(D,R){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){Y(Z,D,R);return}t.bindTexture(a.TEXTURE_2D_ARRAY,Z.__webglTexture,a.TEXTURE0+R)}function G(D,R){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){Y(Z,D,R);return}t.bindTexture(a.TEXTURE_3D,Z.__webglTexture,a.TEXTURE0+R)}function B(D,R){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){se(Z,D,R);return}t.bindTexture(a.TEXTURE_CUBE_MAP,Z.__webglTexture,a.TEXTURE0+R)}const j={[Tn]:a.REPEAT,[ki]:a.CLAMP_TO_EDGE,[Wl]:a.MIRRORED_REPEAT},re={[nn]:a.NEAREST,[I0]:a.NEAREST_MIPMAP_NEAREST,[co]:a.NEAREST_MIPMAP_LINEAR,[Ln]:a.LINEAR,[zr]:a.LINEAR_MIPMAP_NEAREST,[Ds]:a.LINEAR_MIPMAP_LINEAR},oe={[U0]:a.NEVER,[W0]:a.ALWAYS,[B0]:a.LESS,[vu]:a.LEQUAL,[O0]:a.EQUAL,[H0]:a.GEQUAL,[V0]:a.GREATER,[G0]:a.NOTEQUAL};function we(D,R){if(R.type===In&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ln||R.magFilter===zr||R.magFilter===co||R.magFilter===Ds||R.minFilter===Ln||R.minFilter===zr||R.minFilter===co||R.minFilter===Ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(D,a.TEXTURE_WRAP_S,j[R.wrapS]),a.texParameteri(D,a.TEXTURE_WRAP_T,j[R.wrapT]),(D===a.TEXTURE_3D||D===a.TEXTURE_2D_ARRAY)&&a.texParameteri(D,a.TEXTURE_WRAP_R,j[R.wrapR]),a.texParameteri(D,a.TEXTURE_MAG_FILTER,re[R.magFilter]),a.texParameteri(D,a.TEXTURE_MIN_FILTER,re[R.minFilter]),R.compareFunction&&(a.texParameteri(D,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(D,a.TEXTURE_COMPARE_FUNC,oe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===nn||R.minFilter!==co&&R.minFilter!==Ds||R.type===In&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");a.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,n.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Fe(D,R){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",b));const de=R.source;let he=u.get(de);he===void 0&&(he={},u.set(de,he));const le=U(R);if(le!==D.__cacheKey){he[le]===void 0&&(he[le]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),he[le].usedTimes++;const Ye=he[D.__cacheKey];Ye!==void 0&&(he[D.__cacheKey].usedTimes--,Ye.usedTimes===0&&_(R)),D.__cacheKey=le,D.__webglTexture=he[le].texture}return Z}function Y(D,R,Z){let de=a.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(de=a.TEXTURE_2D_ARRAY),R.isData3DTexture&&(de=a.TEXTURE_3D);const he=Fe(D,R),le=R.source;t.bindTexture(de,D.__webglTexture,a.TEXTURE0+Z);const Ye=i.get(le);if(le.version!==Ye.__version||he===!0){t.activeTexture(a.TEXTURE0+Z);const Ee=Ut.getPrimaries(Ut.workingColorSpace),Ie=R.colorSpace===_n?null:Ut.getPrimaries(R.colorSpace),ft=R.colorSpace===_n||Ee===Ie?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,R.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,R.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let J=v(R.image,!1,n.maxTextureSize);J=$e(R,J);const _e=s.convert(R.format,R.colorSpace),ke=s.convert(R.type);let Qe=x(R.internalFormat,_e,ke,R.colorSpace,R.isVideoTexture);we(de,R);let fe;const Ve=R.mipmaps,ht=R.isVideoTexture!==!0,_t=Ye.__version===void 0||he===!0,W=le.dataReady,ge=E(R,J);if(R.isDepthTexture)Qe=y(R.format===ua,R.type),_t&&(ht?t.texStorage2D(a.TEXTURE_2D,1,Qe,J.width,J.height):t.texImage2D(a.TEXTURE_2D,0,Qe,J.width,J.height,0,_e,ke,null));else if(R.isDataTexture)if(Ve.length>0){ht&&_t&&t.texStorage2D(a.TEXTURE_2D,ge,Qe,Ve[0].width,Ve[0].height);for(let te=0,ue=Ve.length;te<ue;te++)fe=Ve[te],ht?W&&t.texSubImage2D(a.TEXTURE_2D,te,0,0,fe.width,fe.height,_e,ke,fe.data):t.texImage2D(a.TEXTURE_2D,te,Qe,fe.width,fe.height,0,_e,ke,fe.data);R.generateMipmaps=!1}else ht?(_t&&t.texStorage2D(a.TEXTURE_2D,ge,Qe,J.width,J.height),W&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,J.width,J.height,_e,ke,J.data)):t.texImage2D(a.TEXTURE_2D,0,Qe,J.width,J.height,0,_e,ke,J.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ht&&_t&&t.texStorage3D(a.TEXTURE_2D_ARRAY,ge,Qe,Ve[0].width,Ve[0].height,J.depth);for(let te=0,ue=Ve.length;te<ue;te++)if(fe=Ve[te],R.format!==wn)if(_e!==null)if(ht){if(W)if(R.layerUpdates.size>0){const ze=td(fe.width,fe.height,R.format,R.type);for(const De of R.layerUpdates){const st=fe.data.subarray(De*ze/fe.data.BYTES_PER_ELEMENT,(De+1)*ze/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,te,0,0,De,fe.width,fe.height,1,_e,st)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,J.depth,_e,fe.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,te,Qe,fe.width,fe.height,J.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?W&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,J.depth,_e,ke,fe.data):t.texImage3D(a.TEXTURE_2D_ARRAY,te,Qe,fe.width,fe.height,J.depth,0,_e,ke,fe.data)}else{ht&&_t&&t.texStorage2D(a.TEXTURE_2D,ge,Qe,Ve[0].width,Ve[0].height);for(let te=0,ue=Ve.length;te<ue;te++)fe=Ve[te],R.format!==wn?_e!==null?ht?W&&t.compressedTexSubImage2D(a.TEXTURE_2D,te,0,0,fe.width,fe.height,_e,fe.data):t.compressedTexImage2D(a.TEXTURE_2D,te,Qe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?W&&t.texSubImage2D(a.TEXTURE_2D,te,0,0,fe.width,fe.height,_e,ke,fe.data):t.texImage2D(a.TEXTURE_2D,te,Qe,fe.width,fe.height,0,_e,ke,fe.data)}else if(R.isDataArrayTexture)if(ht){if(_t&&t.texStorage3D(a.TEXTURE_2D_ARRAY,ge,Qe,J.width,J.height,J.depth),W)if(R.layerUpdates.size>0){const te=td(J.width,J.height,R.format,R.type);for(const ue of R.layerUpdates){const ze=J.data.subarray(ue*te/J.data.BYTES_PER_ELEMENT,(ue+1)*te/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ue,J.width,J.height,1,_e,ke,ze)}R.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,_e,ke,J.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,Qe,J.width,J.height,J.depth,0,_e,ke,J.data);else if(R.isData3DTexture)ht?(_t&&t.texStorage3D(a.TEXTURE_3D,ge,Qe,J.width,J.height,J.depth),W&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,_e,ke,J.data)):t.texImage3D(a.TEXTURE_3D,0,Qe,J.width,J.height,J.depth,0,_e,ke,J.data);else if(R.isFramebufferTexture){if(_t)if(ht)t.texStorage2D(a.TEXTURE_2D,ge,Qe,J.width,J.height);else{let te=J.width,ue=J.height;for(let ze=0;ze<ge;ze++)t.texImage2D(a.TEXTURE_2D,ze,Qe,te,ue,0,_e,ke,null),te>>=1,ue>>=1}}else if(Ve.length>0){if(ht&&_t){const te=Ce(Ve[0]);t.texStorage2D(a.TEXTURE_2D,ge,Qe,te.width,te.height)}for(let te=0,ue=Ve.length;te<ue;te++)fe=Ve[te],ht?W&&t.texSubImage2D(a.TEXTURE_2D,te,0,0,_e,ke,fe):t.texImage2D(a.TEXTURE_2D,te,Qe,_e,ke,fe);R.generateMipmaps=!1}else if(ht){if(_t){const te=Ce(J);t.texStorage2D(a.TEXTURE_2D,ge,Qe,te.width,te.height)}W&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,_e,ke,J)}else t.texImage2D(a.TEXTURE_2D,0,Qe,_e,ke,J);m(R)&&p(de),Ye.__version=le.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function se(D,R,Z){if(R.image.length!==6)return;const de=Fe(D,R),he=R.source;t.bindTexture(a.TEXTURE_CUBE_MAP,D.__webglTexture,a.TEXTURE0+Z);const le=i.get(he);if(he.version!==le.__version||de===!0){t.activeTexture(a.TEXTURE0+Z);const Ye=Ut.getPrimaries(Ut.workingColorSpace),Ee=R.colorSpace===_n?null:Ut.getPrimaries(R.colorSpace),Ie=R.colorSpace===_n||Ye===Ee?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,R.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,R.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const ft=R.isCompressedTexture||R.image[0].isCompressedTexture,J=R.image[0]&&R.image[0].isDataTexture,_e=[];for(let ue=0;ue<6;ue++)!ft&&!J?_e[ue]=v(R.image[ue],!0,n.maxCubemapSize):_e[ue]=J?R.image[ue].image:R.image[ue],_e[ue]=$e(R,_e[ue]);const ke=_e[0],Qe=s.convert(R.format,R.colorSpace),fe=s.convert(R.type),Ve=x(R.internalFormat,Qe,fe,R.colorSpace),ht=R.isVideoTexture!==!0,_t=le.__version===void 0||de===!0,W=he.dataReady;let ge=E(R,ke);we(a.TEXTURE_CUBE_MAP,R);let te;if(ft){ht&&_t&&t.texStorage2D(a.TEXTURE_CUBE_MAP,ge,Ve,ke.width,ke.height);for(let ue=0;ue<6;ue++){te=_e[ue].mipmaps;for(let ze=0;ze<te.length;ze++){const De=te[ze];R.format!==wn?Qe!==null?ht?W&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,0,0,De.width,De.height,Qe,De.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,Ve,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?W&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,0,0,De.width,De.height,Qe,fe,De.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,Ve,De.width,De.height,0,Qe,fe,De.data)}}}else{if(te=R.mipmaps,ht&&_t){te.length>0&&ge++;const ue=Ce(_e[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,ge,Ve,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(J){ht?W&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,_e[ue].width,_e[ue].height,Qe,fe,_e[ue].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ve,_e[ue].width,_e[ue].height,0,Qe,fe,_e[ue].data);for(let ze=0;ze<te.length;ze++){const st=te[ze].image[ue].image;ht?W&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,0,0,st.width,st.height,Qe,fe,st.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,Ve,st.width,st.height,0,Qe,fe,st.data)}}else{ht?W&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Qe,fe,_e[ue]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ve,Qe,fe,_e[ue]);for(let ze=0;ze<te.length;ze++){const De=te[ze];ht?W&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,0,0,Qe,fe,De.image[ue]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,Ve,Qe,fe,De.image[ue])}}}m(R)&&p(a.TEXTURE_CUBE_MAP),le.__version=he.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ce(D,R,Z,de,he,le){const Ye=s.convert(Z.format,Z.colorSpace),Ee=s.convert(Z.type),Ie=x(Z.internalFormat,Ye,Ee,Z.colorSpace),ft=i.get(R),J=i.get(Z);if(J.__renderTarget=R,!ft.__hasExternalTextures){const _e=Math.max(1,R.width>>le),ke=Math.max(1,R.height>>le);he===a.TEXTURE_3D||he===a.TEXTURE_2D_ARRAY?t.texImage3D(he,le,Ie,_e,ke,R.depth,0,Ye,Ee,null):t.texImage2D(he,le,Ie,_e,ke,0,Ye,Ee,null)}t.bindFramebuffer(a.FRAMEBUFFER,D),Te(R)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,de,he,J.__webglTexture,0,xe(R)):(he===a.TEXTURE_2D||he>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,de,he,J.__webglTexture,le),t.bindFramebuffer(a.FRAMEBUFFER,null)}function me(D,R,Z){if(a.bindRenderbuffer(a.RENDERBUFFER,D),R.depthBuffer){const de=R.depthTexture,he=de&&de.isDepthTexture?de.type:null,le=y(R.stencilBuffer,he),Ye=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ee=xe(R);Te(R)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ee,le,R.width,R.height):Z?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ee,le,R.width,R.height):a.renderbufferStorage(a.RENDERBUFFER,le,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ye,a.RENDERBUFFER,D)}else{const de=R.textures;for(let he=0;he<de.length;he++){const le=de[he],Ye=s.convert(le.format,le.colorSpace),Ee=s.convert(le.type),Ie=x(le.internalFormat,Ye,Ee,le.colorSpace),ft=xe(R);Z&&Te(R)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,ft,Ie,R.width,R.height):Te(R)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ft,Ie,R.width,R.height):a.renderbufferStorage(a.RENDERBUFFER,Ie,R.width,R.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function be(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=i.get(R.depthTexture);de.__renderTarget=R,(!de.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);const he=de.__webglTexture,le=xe(R);if(R.depthTexture.format===oa)Te(R)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,he,0,le):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,he,0);else if(R.depthTexture.format===ua)Te(R)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,he,0,le):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Me(D){const R=i.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const de=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),de){const he=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,de.removeEventListener("dispose",he)};de.addEventListener("dispose",he),R.__depthDisposeCallback=he}R.__boundDepthTexture=de}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");be(R.__webglFramebuffer,D)}else if(Z){R.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(a.FRAMEBUFFER,R.__webglFramebuffer[de]),R.__webglDepthbuffer[de]===void 0)R.__webglDepthbuffer[de]=a.createRenderbuffer(),me(R.__webglDepthbuffer[de],D,!1);else{const he=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer[de];a.bindRenderbuffer(a.RENDERBUFFER,le),a.framebufferRenderbuffer(a.FRAMEBUFFER,he,a.RENDERBUFFER,le)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=a.createRenderbuffer(),me(R.__webglDepthbuffer,D,!1);else{const de=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,he=R.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,he),a.framebufferRenderbuffer(a.FRAMEBUFFER,de,a.RENDERBUFFER,he)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Ae(D,R,Z){const de=i.get(D);R!==void 0&&ce(de.__webglFramebuffer,D,D.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),Z!==void 0&&Me(D)}function it(D){const R=D.texture,Z=i.get(D),de=i.get(R);D.addEventListener("dispose",w);const he=D.textures,le=D.isWebGLCubeRenderTarget===!0,Ye=he.length>1;if(Ye||(de.__webglTexture===void 0&&(de.__webglTexture=a.createTexture()),de.__version=R.version,o.memory.textures++),le){Z.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[Ee]=[];for(let Ie=0;Ie<R.mipmaps.length;Ie++)Z.__webglFramebuffer[Ee][Ie]=a.createFramebuffer()}else Z.__webglFramebuffer[Ee]=a.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ee=0;Ee<R.mipmaps.length;Ee++)Z.__webglFramebuffer[Ee]=a.createFramebuffer()}else Z.__webglFramebuffer=a.createFramebuffer();if(Ye)for(let Ee=0,Ie=he.length;Ee<Ie;Ee++){const ft=i.get(he[Ee]);ft.__webglTexture===void 0&&(ft.__webglTexture=a.createTexture(),o.memory.textures++)}if(D.samples>0&&Te(D)===!1){Z.__webglMultisampledFramebuffer=a.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ee=0;Ee<he.length;Ee++){const Ie=he[Ee];Z.__webglColorRenderbuffer[Ee]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,Z.__webglColorRenderbuffer[Ee]);const ft=s.convert(Ie.format,Ie.colorSpace),J=s.convert(Ie.type),_e=x(Ie.internalFormat,ft,J,Ie.colorSpace,D.isXRRenderTarget===!0),ke=xe(D);a.renderbufferStorageMultisample(a.RENDERBUFFER,ke,_e,D.width,D.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ee,a.RENDERBUFFER,Z.__webglColorRenderbuffer[Ee])}a.bindRenderbuffer(a.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=a.createRenderbuffer(),me(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(le){t.bindTexture(a.TEXTURE_CUBE_MAP,de.__webglTexture),we(a.TEXTURE_CUBE_MAP,R);for(let Ee=0;Ee<6;Ee++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ie=0;Ie<R.mipmaps.length;Ie++)ce(Z.__webglFramebuffer[Ee][Ie],D,R,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie);else ce(Z.__webglFramebuffer[Ee],D,R,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);m(R)&&p(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Ee=0,Ie=he.length;Ee<Ie;Ee++){const ft=he[Ee],J=i.get(ft);t.bindTexture(a.TEXTURE_2D,J.__webglTexture),we(a.TEXTURE_2D,ft),ce(Z.__webglFramebuffer,D,ft,a.COLOR_ATTACHMENT0+Ee,a.TEXTURE_2D,0),m(ft)&&p(a.TEXTURE_2D)}t.unbindTexture()}else{let Ee=a.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ee=D.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(Ee,de.__webglTexture),we(Ee,R),R.mipmaps&&R.mipmaps.length>0)for(let Ie=0;Ie<R.mipmaps.length;Ie++)ce(Z.__webglFramebuffer[Ie],D,R,a.COLOR_ATTACHMENT0,Ee,Ie);else ce(Z.__webglFramebuffer,D,R,a.COLOR_ATTACHMENT0,Ee,0);m(R)&&p(Ee),t.unbindTexture()}D.depthBuffer&&Me(D)}function ee(D){const R=D.textures;for(let Z=0,de=R.length;Z<de;Z++){const he=R[Z];if(m(he)){const le=M(D),Ye=i.get(he).__webglTexture;t.bindTexture(le,Ye),p(le),t.unbindTexture()}}}const ae=[],k=[];function Le(D){if(D.samples>0){if(Te(D)===!1){const R=D.textures,Z=D.width,de=D.height;let he=a.COLOR_BUFFER_BIT;const le=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ye=i.get(D),Ee=R.length>1;if(Ee)for(let Ie=0;Ie<R.length;Ie++)t.bindFramebuffer(a.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ie,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Ye.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ie,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Ie=0;Ie<R.length;Ie++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(he|=a.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(he|=a.STENCIL_BUFFER_BIT)),Ee){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ie]);const ft=i.get(R[Ie]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,ft,0)}a.blitFramebuffer(0,0,Z,de,0,0,Z,de,he,a.NEAREST),l===!0&&(ae.length=0,k.length=0,ae.push(a.COLOR_ATTACHMENT0+Ie),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ae.push(le),k.push(le),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,k)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),Ee)for(let Ie=0;Ie<R.length;Ie++){t.bindFramebuffer(a.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ie,a.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ie]);const ft=i.get(R[Ie]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Ye.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ie,a.TEXTURE_2D,ft,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const R=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[R])}}}function xe(D){return Math.min(n.maxSamples,D.samples)}function Te(D){const R=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ye(D){const R=o.render.frame;d.get(D)!==R&&(d.set(D,R),D.update())}function $e(D,R){const Z=D.colorSpace,de=D.format,he=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==fa&&Z!==_n&&(Ut.getTransfer(Z)===Xt?(de!==wn||he!==ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function Ce(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=B,this.rebindTextures=Ae,this.setupRenderTarget=it,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Te}function s2(a,e){function t(i,n=_n){let s;const o=Ut.getTransfer(n);if(i===ts)return a.UNSIGNED_BYTE;if(i===Dc)return a.UNSIGNED_SHORT_4_4_4_4;if(i===kc)return a.UNSIGNED_SHORT_5_5_5_1;if(i===cu)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===ru)return a.BYTE;if(i===lu)return a.SHORT;if(i===Ka)return a.UNSIGNED_SHORT;if(i===Pc)return a.INT;if(i===Is)return a.UNSIGNED_INT;if(i===In)return a.FLOAT;if(i===zn)return a.HALF_FLOAT;if(i===hu)return a.ALPHA;if(i===du)return a.RGB;if(i===wn)return a.RGBA;if(i===uu)return a.LUMINANCE;if(i===fu)return a.LUMINANCE_ALPHA;if(i===oa)return a.DEPTH_COMPONENT;if(i===ua)return a.DEPTH_STENCIL;if(i===Lc)return a.RED;if(i===Ic)return a.RED_INTEGER;if(i===pu)return a.RG;if(i===zc)return a.RG_INTEGER;if(i===Nc)return a.RGBA_INTEGER;if(i===$o||i===Qo||i===jo||i===Jo)if(o===Xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$o)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$o)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xl||i===ql||i===Yl||i===Kl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zl||i===$l||i===Ql)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zl||i===$l)return o===Xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ql)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jl||i===Jl||i===ec||i===tc||i===ic||i===nc||i===sc||i===ac||i===oc||i===rc||i===lc||i===cc||i===hc||i===dc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===jl)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ic)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===er||i===uc||i===fc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===er)return o===Xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mu||i===pc||i===mc||i===gc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===er)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===da?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:t}}const a2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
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

}`;class r2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Oi,s=e.properties.get(n);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Pi({vertexShader:a2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class l2 extends va{constructor(e,t){super();const i=this;let n=null,s=1,o=null,r="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const v=new r2,m=t.getContextAttributes();let p=null,M=null;const x=[],y=[],E=new ie;let b=null;const w=new Zi;w.viewport=new Zt;const P=new Zi;P.viewport=new Zt;const _=[w,P],S=new Cp;let C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=x[Y];return se===void 0&&(se=new tl,x[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=x[Y];return se===void 0&&(se=new tl,x[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=x[Y];return se===void 0&&(se=new tl,x[Y]=se),se.getHandSpace()};function I(Y){const se=y.indexOf(Y.inputSource);if(se===-1)return;const ce=x[se];ce!==void 0&&(ce.update(Y.inputSource,Y.frame,c||o),ce.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",N);for(let Y=0;Y<x.length;Y++){const se=y[Y];se!==null&&(y[Y]=null,x[Y].disconnect(se))}C=null,L=null,v.reset(),e.setRenderTarget(p),f=null,u=null,h=null,n=null,M=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(p=e.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",U),n.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,me=null,be=null;m.depth&&(be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=m.stencil?ua:oa,me=m.stencil?da:Is);const Me={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};h=new XRWebGLBinding(n,t),u=h.createProjectionLayer(Me),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new fn(u.textureWidth,u.textureHeight,{format:wn,type:ts,depthTexture:new Pu(u.textureWidth,u.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,ce),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new fn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:ts,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(r),Fe.setContext(n),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(Y){for(let se=0;se<Y.removed.length;se++){const ce=Y.removed[se],me=y.indexOf(ce);me>=0&&(y[me]=null,x[me].disconnect(ce))}for(let se=0;se<Y.added.length;se++){const ce=Y.added[se];let me=y.indexOf(ce);if(me===-1){for(let Me=0;Me<x.length;Me++)if(Me>=y.length){y.push(ce),me=Me;break}else if(y[Me]===null){y[Me]=ce,me=Me;break}if(me===-1)break}const be=x[me];be&&be.connect(ce)}}const O=new T,G=new T;function B(Y,se,ce){O.setFromMatrixPosition(se.matrixWorld),G.setFromMatrixPosition(ce.matrixWorld);const me=O.distanceTo(G),be=se.projectionMatrix.elements,Me=ce.projectionMatrix.elements,Ae=be[14]/(be[10]-1),it=be[14]/(be[10]+1),ee=(be[9]+1)/be[5],ae=(be[9]-1)/be[5],k=(be[8]-1)/be[0],Le=(Me[8]+1)/Me[0],xe=Ae*k,Te=Ae*Le,ye=me/(-k+Le),$e=ye*-k;if(se.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX($e),Y.translateZ(ye),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),be[10]===-1)Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Ce=Ae+ye,D=it+ye,R=xe-$e,Z=Te+(me-$e),de=ee*it/D*Ce,he=ae*it/D*Ce;Y.projectionMatrix.makePerspective(R,Z,de,he,Ce,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function j(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let se=Y.near,ce=Y.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(ce=v.depthFar)),S.near=P.near=w.near=se,S.far=P.far=w.far=ce,(C!==S.near||L!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,L=S.far),w.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,S.layers.mask=w.layers.mask|P.layers.mask;const me=Y.parent,be=S.cameras;j(S,me);for(let Me=0;Me<be.length;Me++)j(be[Me],me);be.length===2?B(S,w,P):S.projectionMatrix.copy(w.projectionMatrix),re(Y,S,me)};function re(Y,se,ce){ce===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(ce.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=pa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let oe=null;function we(Y,se){if(d=se.getViewerPose(c||o),g=se,d!==null){const ce=d.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let me=!1;ce.length!==S.cameras.length&&(S.cameras.length=0,me=!0);for(let Ae=0;Ae<ce.length;Ae++){const it=ce[Ae];let ee=null;if(f!==null)ee=f.getViewport(it);else{const k=h.getViewSubImage(u,it);ee=k.viewport,Ae===0&&(e.setRenderTargetTextures(M,k.colorTexture,u.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(M))}let ae=_[Ae];ae===void 0&&(ae=new Zi,ae.layers.enable(Ae),ae.viewport=new Zt,_[Ae]=ae),ae.matrix.fromArray(it.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(it.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ee.x,ee.y,ee.width,ee.height),Ae===0&&(S.matrix.copy(ae.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),me===!0&&S.cameras.push(ae)}const be=n.enabledFeatures;if(be&&be.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&h){const Ae=h.getDepthInformation(ce[0]);Ae&&Ae.isValid&&Ae.texture&&v.init(e,Ae,n.renderState)}}for(let ce=0;ce<x.length;ce++){const me=y[ce],be=x[ce];me!==null&&be!==void 0&&be.update(me,se,c||o)}oe&&oe(Y,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const Fe=new Bu;Fe.setAnimationLoop(we),this.setAnimationLoop=function(Y){oe=Y},this.dispose=function(){}}}const ws=new Ii,c2=new Nt;function h2(a,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,bu(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,M,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,M,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),x=M.envMap,y=M.envMapRotation;x&&(m.envMap.value=x,ws.copy(y),ws.x*=-1,ws.y*=-1,ws.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(c2.makeRotationFromEuler(ws)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function d2(a,e,t,i){let n={},s={},o=[];const r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const y=x.program;i.uniformBlockBinding(M,y)}function c(M,x){let y=n[M.id];y===void 0&&(g(M),y=d(M),n[M.id]=y,M.addEventListener("dispose",m));const E=x.program;i.updateUBOMapping(M,E);const b=e.render.frame;s[M.id]!==b&&(u(M),s[M.id]=b)}function d(M){const x=h();M.__bindingPointIndex=x;const y=a.createBuffer(),E=M.__size,b=M.usage;return a.bindBuffer(a.UNIFORM_BUFFER,y),a.bufferData(a.UNIFORM_BUFFER,E,b),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,x,y),y}function h(){for(let M=0;M<r;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const x=n[M.id],y=M.uniforms,E=M.__cache;a.bindBuffer(a.UNIFORM_BUFFER,x);for(let b=0,w=y.length;b<w;b++){const P=Array.isArray(y[b])?y[b]:[y[b]];for(let _=0,S=P.length;_<S;_++){const C=P[_];if(f(C,b,_,E)===!0){const L=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let U=0;for(let N=0;N<I.length;N++){const O=I[N],G=v(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,a.bufferSubData(a.UNIFORM_BUFFER,L+U,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,U),U+=G.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,L,C.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(M,x,y,E){const b=M.value,w=x+"_"+y;if(E[w]===void 0)return typeof b=="number"||typeof b=="boolean"?E[w]=b:E[w]=b.clone(),!0;{const P=E[w];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return E[w]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function g(M){const x=M.uniforms;let y=0;const E=16;for(let w=0,P=x.length;w<P;w++){const _=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,C=_.length;S<C;S++){const L=_[S],I=Array.isArray(L.value)?L.value:[L.value];for(let U=0,N=I.length;U<N;U++){const O=I[U],G=v(O),B=y%E,j=B%G.boundary,re=B+j;y+=j,re!==0&&E-re<G.storage&&(y+=E-re),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=G.storage}}}const b=y%E;return b>0&&(y+=E-b),M.__size=y,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),a.deleteBuffer(n[x.id]),delete n[x.id],delete s[x.id]}function p(){for(const M in n)a.deleteBuffer(n[M]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}class u2{constructor(e={}){const{canvas:t=lf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=fs,this.toneMappingExposure=1;const y=this;let E=!1,b=0,w=0,P=null,_=-1,S=null;const C=new Zt,L=new Zt;let I=null;const U=new Ke(0);let N=0,O=t.width,G=t.height,B=1,j=null,re=null;const oe=new Zt(0,0,O,G),we=new Zt(0,0,O,G);let Fe=!1;const Y=new Vc;let se=!1,ce=!1;this.transmissionResolutionScale=1;const me=new Nt,be=new Nt,Me=new T,Ae=new Zt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function ae(){return P===null?B:1}let k=i;function Le(A,V){return t.getContext(A,V)}try{const A={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cc}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",De,!1),k===null){const V="webgl2";if(k=Le(V,A),k===null)throw Le(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let xe,Te,ye,$e,Ce,D,R,Z,de,he,le,Ye,Ee,Ie,ft,J,_e,ke,Qe,fe,Ve,ht,_t,W;function ge(){xe=new _1(k),xe.init(),ht=new s2(k,xe),Te=new m1(k,xe,e,ht),ye=new i2(k,xe),Te.reverseDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),$e=new T1(k),Ce=new Hv,D=new n2(k,xe,ye,Ce,Te,ht,$e),R=new v1(y),Z=new S1(y),de=new Dp(k),_t=new f1(k,de),he=new b1(k,de,$e,_t),le=new A1(k,he,de,$e),Qe=new E1(k,Te,D),J=new g1(Ce),Ye=new Gv(y,R,Z,xe,Te,_t,J),Ee=new h2(y,Ce),Ie=new Xv,ft=new Qv(xe),ke=new u1(y,R,Z,ye,le,f,l),_e=new e2(y,le,Te),W=new d2(k,$e,Te,ye),fe=new p1(k,xe,$e),Ve=new w1(k,xe,$e),$e.programs=Ye.programs,y.capabilities=Te,y.extensions=xe,y.properties=Ce,y.renderLists=Ie,y.shadowMap=_e,y.state=ye,y.info=$e}ge();const te=new l2(y,k);this.xr=te,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(O,G,!1))},this.getSize=function(A){return A.set(O,G)},this.setSize=function(A,V,$=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,G=V,t.width=Math.floor(A*B),t.height=Math.floor(V*B),$===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(O*B,G*B).floor()},this.setDrawingBufferSize=function(A,V,$){O=A,G=V,B=$,t.width=Math.floor(A*$),t.height=Math.floor(V*$),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(oe)},this.setViewport=function(A,V,$,Q){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,V,$,Q),ye.viewport(C.copy(oe).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy(we)},this.setScissor=function(A,V,$,Q){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,V,$,Q),ye.scissor(L.copy(we).multiplyScalar(B).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){ye.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,$=!0){let Q=0;if(A){let H=!1;if(P!==null){const Se=P.texture.format;H=Se===Nc||Se===zc||Se===Ic}if(H){const Se=P.texture.type,Re=Se===ts||Se===Is||Se===Ka||Se===da||Se===Dc||Se===kc,Oe=ke.getClearColor(),He=ke.getClearAlpha(),et=Oe.r,ut=Oe.g,at=Oe.b;Re?(g[0]=et,g[1]=ut,g[2]=at,g[3]=He,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=et,v[1]=ut,v[2]=at,v[3]=He,k.clearBufferiv(k.COLOR,0,v))}else Q|=k.COLOR_BUFFER_BIT}V&&(Q|=k.DEPTH_BUFFER_BIT),$&&(Q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ke.dispose(),Ie.dispose(),ft.dispose(),Ce.dispose(),R.dispose(),Z.dispose(),le.dispose(),_t.dispose(),W.dispose(),Ye.dispose(),te.dispose(),te.removeEventListener("sessionstart",mi),te.removeEventListener("sessionend",pn),Vi.stop()};function ue(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const A=$e.autoReset,V=_e.enabled,$=_e.autoUpdate,Q=_e.needsUpdate,H=_e.type;ge(),$e.autoReset=A,_e.enabled=V,_e.autoUpdate=$,_e.needsUpdate=Q,_e.type=H}function De(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){const V=A.target;V.removeEventListener("dispose",st),Gt(V)}function Gt(A){ai(A),Ce.remove(A)}function ai(A){const V=Ce.get(A).programs;V!==void 0&&(V.forEach(function($){Ye.releaseProgram($)}),A.isShaderMaterial&&Ye.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,$,Q,H,Se){V===null&&(V=it);const Re=H.isMesh&&H.matrixWorld.determinant()<0,Oe=oi(A,V,$,Q,H);ye.setMaterial(Q,Re);let He=$.index,et=1;if(Q.wireframe===!0){if(He=he.getWireframeAttribute($),He===void 0)return;et=2}const ut=$.drawRange,at=$.attributes.position;let Et=ut.start*et,At=(ut.start+ut.count)*et;Se!==null&&(Et=Math.max(Et,Se.start*et),At=Math.min(At,(Se.start+Se.count)*et)),He!==null?(Et=Math.max(Et,0),At=Math.min(At,He.count)):at!=null&&(Et=Math.max(Et,0),At=Math.min(At,at.count));const ii=At-Et;if(ii<0||ii===1/0)return;_t.setup(H,Q,Oe,$,He);let Yt,Ct=fe;if(He!==null&&(Yt=de.get(He),Ct=Ve,Ct.setIndex(Yt)),H.isMesh)Q.wireframe===!0?(ye.setLineWidth(Q.wireframeLinewidth*ae()),Ct.setMode(k.LINES)):Ct.setMode(k.TRIANGLES);else if(H.isLine){let lt=Q.linewidth;lt===void 0&&(lt=1),ye.setLineWidth(lt*ae()),H.isLineSegments?Ct.setMode(k.LINES):H.isLineLoop?Ct.setMode(k.LINE_LOOP):Ct.setMode(k.LINE_STRIP)}else H.isPoints?Ct.setMode(k.POINTS):H.isSprite&&Ct.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Ct.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const lt=H._multiDrawStarts,vi=H._multiDrawCounts,kt=H._multiDrawCount,Xi=He?de.get(He).bytesPerElement:1,fi=Ce.get(Q).currentProgram.getUniforms();for(let bt=0;bt<kt;bt++)fi.setValue(k,"_gl_DrawID",bt),Ct.render(lt[bt]/Xi,vi[bt])}else if(H.isInstancedMesh)Ct.renderInstances(Et,ii,H.count);else if($.isInstancedBufferGeometry){const lt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,vi=Math.min($.instanceCount,lt);Ct.renderInstances(Et,ii,vi)}else Ct.render(Et,ii)};function Pt(A,V,$){A.transparent===!0&&A.side===bi&&A.forceSinglePass===!1?(A.side=zi,A.needsUpdate=!0,Ze(A,V,$),A.side=ps,A.needsUpdate=!0,Ze(A,V,$),A.side=bi):Ze(A,V,$)}this.compile=function(A,V,$=null){$===null&&($=A),p=ft.get($),p.init(V),x.push(p),$.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),A!==$&&A.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Q=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const Se=H.material;if(Se)if(Array.isArray(Se))for(let Re=0;Re<Se.length;Re++){const Oe=Se[Re];Pt(Oe,$,H),Q.add(Oe)}else Pt(Se,$,H),Q.add(Se)}),p=x.pop(),Q},this.compileAsync=function(A,V,$=null){const Q=this.compile(A,V,$);return new Promise(H=>{function Se(){if(Q.forEach(function(Re){Ce.get(Re).currentProgram.isReady()&&Q.delete(Re)}),Q.size===0){H(A);return}setTimeout(Se,10)}xe.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Ei=null;function Ni(A){Ei&&Ei(A)}function mi(){Vi.stop()}function pn(){Vi.start()}const Vi=new Bu;Vi.setAnimationLoop(Ni),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(A){Ei=A,te.setAnimationLoop(A),A===null?Vi.stop():Vi.start()},te.addEventListener("sessionstart",mi),te.addEventListener("sessionend",pn),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(V),V=te.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,V,P),p=ft.get(A,x.length),p.init(V),x.push(p),be.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Y.setFromProjectionMatrix(be),ce=this.localClippingEnabled,se=J.init(this.clippingPlanes,ce),m=Ie.get(A,M.length),m.init(),M.push(m),te.enabled===!0&&te.isPresenting===!0){const Se=y.xr.getDepthSensingMesh();Se!==null&&sn(Se,V,-1/0,y.sortObjects)}sn(A,V,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,re),ee=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ee&&ke.addToRenderList(m,A),this.info.render.frame++,se===!0&&J.beginShadows();const $=p.state.shadowsArray;_e.render($,A,V),se===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){const Se=V.cameras;if(H.length>0)for(let Re=0,Oe=Se.length;Re<Oe;Re++){const He=Se[Re];$i(Q,H,A,He)}ee&&ke.render(A);for(let Re=0,Oe=Se.length;Re<Oe;Re++){const He=Se[Re];an(m,A,He,He.viewport)}}else H.length>0&&$i(Q,H,A,V),ee&&ke.render(A),an(m,A,V);P!==null&&w===0&&(D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(y,A,V),_t.resetDefaultState(),_=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],se===!0&&J.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function sn(A,V,$,Q){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){Q&&Ae.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);const Re=le.update(A),Oe=A.material;Oe.visible&&m.push(A,Re,Oe,$,Ae.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){const Re=le.update(A),Oe=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ae.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ae.copy(Re.boundingSphere.center)),Ae.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(Oe)){const He=Re.groups;for(let et=0,ut=He.length;et<ut;et++){const at=He[et],Et=Oe[at.materialIndex];Et&&Et.visible&&m.push(A,Re,Et,$,Ae.z,at)}}else Oe.visible&&m.push(A,Re,Oe,$,Ae.z,null)}}const Se=A.children;for(let Re=0,Oe=Se.length;Re<Oe;Re++)sn(Se[Re],V,$,Q)}function an(A,V,$,Q){const H=A.opaque,Se=A.transmissive,Re=A.transparent;p.setupLightsView($),se===!0&&J.setGlobalState(y.clippingPlanes,$),Q&&ye.viewport(C.copy(Q)),H.length>0&&En(H,V,$),Se.length>0&&En(Se,V,$),Re.length>0&&En(Re,V,$),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function $i(A,V,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new fn(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?zn:ts,minFilter:Ds,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));const Se=p.state.transmissionRenderTarget[Q.id],Re=Q.viewport||C;Se.setSize(Re.z*y.transmissionResolutionScale,Re.w*y.transmissionResolutionScale);const Oe=y.getRenderTarget();y.setRenderTarget(Se),y.getClearColor(U),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),ee&&ke.render($);const He=y.toneMapping;y.toneMapping=fs;const et=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),se===!0&&J.setGlobalState(y.clippingPlanes,Q),En(A,$,Q),D.updateMultisampleRenderTarget(Se),D.updateRenderTargetMipmap(Se),xe.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let at=0,Et=V.length;at<Et;at++){const At=V[at],ii=At.object,Yt=At.geometry,Ct=At.material,lt=At.group;if(Ct.side===bi&&ii.layers.test(Q.layers)){const vi=Ct.side;Ct.side=zi,Ct.needsUpdate=!0,Bn(ii,$,Q,Yt,Ct,lt),Ct.side=vi,Ct.needsUpdate=!0,ut=!0}}ut===!0&&(D.updateMultisampleRenderTarget(Se),D.updateRenderTargetMipmap(Se))}y.setRenderTarget(Oe),y.setClearColor(U,N),et!==void 0&&(Q.viewport=et),y.toneMapping=He}function En(A,V,$){const Q=V.isScene===!0?V.overrideMaterial:null;for(let H=0,Se=A.length;H<Se;H++){const Re=A[H],Oe=Re.object,He=Re.geometry,et=Q===null?Re.material:Q,ut=Re.group;Oe.layers.test($.layers)&&Bn(Oe,V,$,He,et,ut)}}function Bn(A,V,$,Q,H,Se){A.onBeforeRender(y,V,$,Q,H,Se),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(y,V,$,Q,A,Se),H.transparent===!0&&H.side===bi&&H.forceSinglePass===!1?(H.side=zi,H.needsUpdate=!0,y.renderBufferDirect($,V,Q,H,A,Se),H.side=ps,H.needsUpdate=!0,y.renderBufferDirect($,V,Q,H,A,Se),H.side=bi):y.renderBufferDirect($,V,Q,H,A,Se),A.onAfterRender(y,V,$,Q,H,Se)}function Ze(A,V,$){V.isScene!==!0&&(V=it);const Q=Ce.get(A),H=p.state.lights,Se=p.state.shadowsArray,Re=H.state.version,Oe=Ye.getParameters(A,H.state,Se,V,$),He=Ye.getProgramCacheKey(Oe);let et=Q.programs;Q.environment=A.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(A.isMeshStandardMaterial?Z:R).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",st),et=new Map,Q.programs=et);let ut=et.get(He);if(ut!==void 0){if(Q.currentProgram===ut&&Q.lightsStateVersion===Re)return Jt(A,Oe),ut}else Oe.uniforms=Ye.getUniforms(A),A.onBeforeCompile(Oe,y),ut=Ye.acquireProgram(Oe,He),et.set(He,ut),Q.uniforms=Oe.uniforms;const at=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(at.clippingPlanes=J.uniform),Jt(A,Oe),Q.needsLights=gi(A),Q.lightsStateVersion=Re,Q.needsLights&&(at.ambientLightColor.value=H.state.ambient,at.lightProbe.value=H.state.probe,at.directionalLights.value=H.state.directional,at.directionalLightShadows.value=H.state.directionalShadow,at.spotLights.value=H.state.spot,at.spotLightShadows.value=H.state.spotShadow,at.rectAreaLights.value=H.state.rectArea,at.ltc_1.value=H.state.rectAreaLTC1,at.ltc_2.value=H.state.rectAreaLTC2,at.pointLights.value=H.state.point,at.pointLightShadows.value=H.state.pointShadow,at.hemisphereLights.value=H.state.hemi,at.directionalShadowMap.value=H.state.directionalShadowMap,at.directionalShadowMatrix.value=H.state.directionalShadowMatrix,at.spotShadowMap.value=H.state.spotShadowMap,at.spotLightMatrix.value=H.state.spotLightMatrix,at.spotLightMap.value=H.state.spotLightMap,at.pointShadowMap.value=H.state.pointShadowMap,at.pointShadowMatrix.value=H.state.pointShadowMatrix),Q.currentProgram=ut,Q.uniformsList=null,ut}function Rt(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=tr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Jt(A,V){const $=Ce.get(A);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function oi(A,V,$,Q,H){V.isScene!==!0&&(V=it),D.resetTextureUnits();const Se=V.fog,Re=Q.isMeshStandardMaterial?V.environment:null,Oe=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:fa,He=(Q.isMeshStandardMaterial?Z:R).get(Q.envMap||Re),et=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ut=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),at=!!$.morphAttributes.position,Et=!!$.morphAttributes.normal,At=!!$.morphAttributes.color;let ii=fs;Q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ii=y.toneMapping);const Yt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ct=Yt!==void 0?Yt.length:0,lt=Ce.get(Q),vi=p.state.lights;if(se===!0&&(ce===!0||A!==S)){const Di=A===S&&Q.id===_;J.setState(Q,A,Di)}let kt=!1;Q.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==vi.state.version||lt.outputColorSpace!==Oe||H.isBatchedMesh&&lt.batching===!1||!H.isBatchedMesh&&lt.batching===!0||H.isBatchedMesh&&lt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&lt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&lt.instancing===!1||!H.isInstancedMesh&&lt.instancing===!0||H.isSkinnedMesh&&lt.skinning===!1||!H.isSkinnedMesh&&lt.skinning===!0||H.isInstancedMesh&&lt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&lt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&lt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&lt.instancingMorph===!1&&H.morphTexture!==null||lt.envMap!==He||Q.fog===!0&&lt.fog!==Se||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==J.numPlanes||lt.numIntersection!==J.numIntersection)||lt.vertexAlphas!==et||lt.vertexTangents!==ut||lt.morphTargets!==at||lt.morphNormals!==Et||lt.morphColors!==At||lt.toneMapping!==ii||lt.morphTargetsCount!==Ct)&&(kt=!0):(kt=!0,lt.__version=Q.version);let Xi=lt.currentProgram;kt===!0&&(Xi=Ze(Q,V,H));let fi=!1,bt=!1,is=!1;const ei=Xi.getUniforms(),qi=lt.uniforms;if(ye.useProgram(Xi.program)&&(fi=!0,bt=!0,is=!0),Q.id!==_&&(_=Q.id,bt=!0),fi||S!==A){ye.buffers.depth.getReversed()?(me.copy(A.projectionMatrix),hf(me),df(me),ei.setValue(k,"projectionMatrix",me)):ei.setValue(k,"projectionMatrix",A.projectionMatrix),ei.setValue(k,"viewMatrix",A.matrixWorldInverse);const Mi=ei.map.cameraPosition;Mi!==void 0&&Mi.setValue(k,Me.setFromMatrixPosition(A.matrixWorld)),Te.logarithmicDepthBuffer&&ei.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ei.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,bt=!0,is=!0)}if(H.isSkinnedMesh){ei.setOptional(k,H,"bindMatrix"),ei.setOptional(k,H,"bindMatrixInverse");const Di=H.skeleton;Di&&(Di.boneTexture===null&&Di.computeBoneTexture(),ei.setValue(k,"boneTexture",Di.boneTexture,D))}H.isBatchedMesh&&(ei.setOptional(k,H,"batchingTexture"),ei.setValue(k,"batchingTexture",H._matricesTexture,D),ei.setOptional(k,H,"batchingIdTexture"),ei.setValue(k,"batchingIdTexture",H._indirectTexture,D),ei.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&ei.setValue(k,"batchingColorTexture",H._colorsTexture,D));const yi=$.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&Qe.update(H,$,Xi),(bt||lt.receiveShadow!==H.receiveShadow)&&(lt.receiveShadow=H.receiveShadow,ei.setValue(k,"receiveShadow",H.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(qi.envMap.value=He,qi.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(qi.envMapIntensity.value=V.environmentIntensity),bt&&(ei.setValue(k,"toneMappingExposure",y.toneMappingExposure),lt.needsLights&&It(qi,is),Se&&Q.fog===!0&&Ee.refreshFogUniforms(qi,Se),Ee.refreshMaterialUniforms(qi,Q,B,G,p.state.transmissionRenderTarget[A.id]),tr.upload(k,Rt(lt),qi,D)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(tr.upload(k,Rt(lt),qi,D),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ei.setValue(k,"center",H.center),ei.setValue(k,"modelViewMatrix",H.modelViewMatrix),ei.setValue(k,"normalMatrix",H.normalMatrix),ei.setValue(k,"modelMatrix",H.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Di=Q.uniformsGroups;for(let Mi=0,Ma=Di.length;Mi<Ma;Mi++){const On=Di[Mi];W.update(On,Xi),W.bind(On,Xi)}}return Xi}function It(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function gi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,V,$){Ce.get(A.texture).__webglTexture=V,Ce.get(A.depthTexture).__webglTexture=$;const Q=Ce.get(A);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=$===void 0,Q.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,V){const $=Ce.get(A);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};const Ht=k.createFramebuffer();this.setRenderTarget=function(A,V=0,$=0){P=A,b=V,w=$;let Q=!0,H=null,Se=!1,Re=!1;if(A){const He=Ce.get(A);if(He.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(k.FRAMEBUFFER,null),Q=!1;else if(He.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(He.__hasExternalTextures)D.rebindTextures(A,Ce.get(A.texture).__webglTexture,Ce.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const at=A.depthTexture;if(He.__boundDepthTexture!==at){if(at!==null&&Ce.has(at)&&(A.width!==at.image.width||A.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}const et=A.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Re=!0);const ut=Ce.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ut[V])?H=ut[V][$]:H=ut[V],Se=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?H=Ce.get(A).__webglMultisampledFramebuffer:Array.isArray(ut)?H=ut[$]:H=ut,C.copy(A.viewport),L.copy(A.scissor),I=A.scissorTest}else C.copy(oe).multiplyScalar(B).floor(),L.copy(we).multiplyScalar(B).floor(),I=Fe;if($!==0&&(H=Ht),ye.bindFramebuffer(k.FRAMEBUFFER,H)&&Q&&ye.drawBuffers(A,H),ye.viewport(C),ye.scissor(L),ye.setScissorTest(I),Se){const He=Ce.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,He.__webglTexture,$)}else if(Re){const He=Ce.get(A.texture),et=V;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.__webglTexture,$,et)}else if(A!==null&&$!==0){const He=Ce.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,He.__webglTexture,$)}_=-1},this.readRenderTargetPixels=function(A,V,$,Q,H,Se,Re){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re]),Oe){ye.bindFramebuffer(k.FRAMEBUFFER,Oe);try{const He=A.texture,et=He.format,ut=He.type;if(!Te.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Q&&$>=0&&$<=A.height-H&&k.readPixels(V,$,Q,H,ht.convert(et),ht.convert(ut),Se)}finally{const He=P!==null?Ce.get(P).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,V,$,Q,H,Se,Re){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re]),Oe){const He=A.texture,et=He.format,ut=He.type;if(!Te.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=A.width-Q&&$>=0&&$<=A.height-H){ye.bindFramebuffer(k.FRAMEBUFFER,Oe);const at=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.bufferData(k.PIXEL_PACK_BUFFER,Se.byteLength,k.STREAM_READ),k.readPixels(V,$,Q,H,ht.convert(et),ht.convert(ut),0);const Et=P!==null?Ce.get(P).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Et);const At=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await cf(k,At,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Se),k.deleteBuffer(at),k.deleteSync(At),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,$=0){A.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1]);const Q=Math.pow(2,-$),H=Math.floor(A.image.width*Q),Se=Math.floor(A.image.height*Q),Re=V!==null?V.x:0,Oe=V!==null?V.y:0;D.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Re,Oe,H,Se),ye.unbindTexture()};const Ne=k.createFramebuffer(),Pe=k.createFramebuffer();this.copyTextureToTexture=function(A,V,$=null,Q=null,H=0,Se=null){A.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,A=arguments[1],V=arguments[2],Se=arguments[3]||0,$=null),Se===null&&(H!==0?(Es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=H,H=0):Se=0);let Re,Oe,He,et,ut,at,Et,At,ii;const Yt=A.isCompressedTexture?A.mipmaps[Se]:A.image;if($!==null)Re=$.max.x-$.min.x,Oe=$.max.y-$.min.y,He=$.isBox3?$.max.z-$.min.z:1,et=$.min.x,ut=$.min.y,at=$.isBox3?$.min.z:0;else{const yi=Math.pow(2,-H);Re=Math.floor(Yt.width*yi),Oe=Math.floor(Yt.height*yi),A.isDataArrayTexture?He=Yt.depth:A.isData3DTexture?He=Math.floor(Yt.depth*yi):He=1,et=0,ut=0,at=0}Q!==null?(Et=Q.x,At=Q.y,ii=Q.z):(Et=0,At=0,ii=0);const Ct=ht.convert(V.format),lt=ht.convert(V.type);let vi;V.isData3DTexture?(D.setTexture3D(V,0),vi=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(D.setTexture2DArray(V,0),vi=k.TEXTURE_2D_ARRAY):(D.setTexture2D(V,0),vi=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);const kt=k.getParameter(k.UNPACK_ROW_LENGTH),Xi=k.getParameter(k.UNPACK_IMAGE_HEIGHT),fi=k.getParameter(k.UNPACK_SKIP_PIXELS),bt=k.getParameter(k.UNPACK_SKIP_ROWS),is=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Yt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Yt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,et),k.pixelStorei(k.UNPACK_SKIP_ROWS,ut),k.pixelStorei(k.UNPACK_SKIP_IMAGES,at);const ei=A.isDataArrayTexture||A.isData3DTexture,qi=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const yi=Ce.get(A),Di=Ce.get(V),Mi=Ce.get(yi.__renderTarget),Ma=Ce.get(Di.__renderTarget);ye.bindFramebuffer(k.READ_FRAMEBUFFER,Mi.__webglFramebuffer),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ma.__webglFramebuffer);for(let On=0;On<He;On++)ei&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.get(A).__webglTexture,H,at+On),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.get(V).__webglTexture,Se,ii+On)),k.blitFramebuffer(et,ut,Re,Oe,Et,At,Re,Oe,k.DEPTH_BUFFER_BIT,k.NEAREST);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Ce.has(A)){const yi=Ce.get(A),Di=Ce.get(V);ye.bindFramebuffer(k.READ_FRAMEBUFFER,Ne),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,Pe);for(let Mi=0;Mi<He;Mi++)ei?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,yi.__webglTexture,H,at+Mi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yi.__webglTexture,H),qi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Di.__webglTexture,Se,ii+Mi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Di.__webglTexture,Se),H!==0?k.blitFramebuffer(et,ut,Re,Oe,Et,At,Re,Oe,k.COLOR_BUFFER_BIT,k.NEAREST):qi?k.copyTexSubImage3D(vi,Se,Et,At,ii+Mi,et,ut,Re,Oe):k.copyTexSubImage2D(vi,Se,Et,At,et,ut,Re,Oe);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else qi?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(vi,Se,Et,At,ii,Re,Oe,He,Ct,lt,Yt.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(vi,Se,Et,At,ii,Re,Oe,He,Ct,Yt.data):k.texSubImage3D(vi,Se,Et,At,ii,Re,Oe,He,Ct,lt,Yt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Se,Et,At,Re,Oe,Ct,lt,Yt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Se,Et,At,Yt.width,Yt.height,Ct,Yt.data):k.texSubImage2D(k.TEXTURE_2D,Se,Et,At,Re,Oe,Ct,lt,Yt);k.pixelStorei(k.UNPACK_ROW_LENGTH,kt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Xi),k.pixelStorei(k.UNPACK_SKIP_PIXELS,fi),k.pixelStorei(k.UNPACK_SKIP_ROWS,bt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,is),Se===0&&V.generateMipmaps&&k.generateMipmap(vi),ye.unbindTexture()},this.copyTextureToTexture3D=function(A,V,$=null,Q=null,H=0){return A.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Q=arguments[1]||null,A=arguments[2],V=arguments[3],H=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,V,$,Q,H)},this.initRenderTarget=function(A){Ce.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){b=0,w=0,P=null,ye.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}}function gl(a){let e=a>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ks(a,e,t){let i=Math.imul(a,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return i=i^i>>>13|0,i=Math.imul(i,1274126177),((i^i>>>16)>>>0)/4294967296}function Ki(a){return a*a*(3-2*a)}function Cn(a,e,t,i,n){const s=a*t,o=e*i,r=Math.floor(s),l=Math.floor(o),c=Ki(s-r),d=Ki(o-l),h=(r%t+t)%t,u=(l%i+i)%i,f=(h+1)%t,g=(u+1)%i,v=ks(h,u,n),m=ks(f,u,n),p=ks(h,g,n),M=ks(f,g,n),x=v+(m-v)*c,y=p+(M-p)*c;return x+(y-x)*d}function $t(a,e,t,i,n,s){let o=0,r=.5,l=0,c=t,d=i;for(let h=0;h<n;h++)o+=r*Cn(a,e,c,d,s+h*97),l+=r,r*=.5,c*=2,d*=2;return o/l}function We(a){return a<=0?0:a>=255?255:a|0}function Ot(a){return a<=0?0:a>=1?1:a}function dt(a=512,e=a){const t=document.createElement("canvas");t.width=a,t.height=e;const i=t.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to acquire 2D canvas context for procedural PBR texture");return{canvas:t,ctx:i}}function f2(a,e,t=8){const i=a.width,n=a.height,s=a.getContext("2d",{willReadFrequently:!0});if(!s)throw new Error("heightToNormalTexture: unable to read source canvas");const o=s.getImageData(0,0,i,n).data,r=new Float32Array(i*n);for(let u=0,f=0;u<r.length;u++,f+=4)r[u]=(o[f]*.299+o[f+1]*.587+o[f+2]*.114)/255;const l=dt(i,n),c=l.ctx.createImageData(i,n),d=c.data;for(let u=0;u<n;u++){const f=(u-1+n)%n,g=(u+1)%n,v=f*i,m=u*i,p=g*i;for(let M=0;M<i;M++){const x=(M-1+i)%i,y=(M+1)%i,E=r[v+x],b=r[v+M],w=r[v+y],P=r[m+x],_=r[m+y],S=r[p+x],C=r[p+M],L=r[p+y],I=w+2*_+L-(E+2*P+S),U=S+2*C+L-(E+2*b+w);let N=-I*e,O=U*e,G=1;const B=1/Math.hypot(N,O,G);N*=B,O*=B,G*=B;const j=(m+M)*4;d[j]=We((N*.5+.5)*255),d[j+1]=We((O*.5+.5)*255),d[j+2]=We((G*.5+.5)*255),d[j+3]=255}}l.ctx.putImageData(c,0,0);const h=new di(l.canvas);return h.colorSpace=_n,h.wrapS=Tn,h.wrapT=Tn,h.anisotropy=t,h.needsUpdate=!0,h}function p2(a){const e=new bc(a);e.compileEquirectangularShader();const t=new Eu,i=new Dn(40,40,24),n=new Pi({side:zi,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float y = d.y;

        // Twilight gradient: dark wet tarmac bounce -> horizon haze -> slate mid-sky -> indigo zenith
        vec3 groundCol = vec3(0.028, 0.042, 0.064);
        vec3 horizonCool = vec3(0.15, 0.25, 0.40);
        vec3 horizonWarm = vec3(0.54, 0.28, 0.12);
        vec3 midSky = vec3(0.11, 0.22, 0.40);
        vec3 zenith = vec3(0.035, 0.075, 0.165);

        // Directional urban sodium glow mostly toward -Z/+X horizon (NaN-safe)
        vec2 horizVec = vec2(d.x, d.z);
        float horizLen = length(horizVec);
        vec2 horizDir = horizLen > 0.0001 ? (horizVec / horizLen) : vec2(0.0, -1.0);
        float azim = clamp(dot(horizDir, normalize(vec2(0.35, -0.94))) * 0.5 + 0.5, 0.0001, 1.0);
        float horizonBand = exp(-abs(y - 0.03) * 11.0);
        vec3 horizonCol = mix(horizonCool, horizonWarm, 0.42 * pow(azim, 1.8));

        vec3 sky = y >= 0.0
          ? mix(horizonCool, mix(midSky, zenith, smoothstep(0.15, 0.85, y)), smoothstep(0.0, 0.55, y))
          : mix(horizonCool * 0.45, groundCol, smoothstep(0.0, -0.35, y));

        sky += horizonCol * horizonBand * 0.95;

        // Soft cool twilight moonlit cloud lobe in upper sky
        vec3 moonDir = normalize(vec3(-0.55, 0.72, 0.42));
        float moonDot = max(dot(d, moonDir), 0.0);
        float moonLobe = moonDot > 0.0001 ? pow(moonDot, 6.0) : 0.0;
        sky += vec3(0.55, 0.85, 1.35) * moonLobe;

        // Broad overhead skylight reflection fill so gunmetal & wet puddles reflect realistically
        float topFill = smoothstep(0.05, 0.9, y);
        sky += vec3(0.09, 0.15, 0.25) * topFill;

        gl_FragColor = vec4(sky, 1.0);
      }
    `}),s=new z(i,n);t.add(s);const o=[i],r=[n],l=(f,g,v)=>{const m=new jt(g[0],g[1]),p=new hi({color:new Ke().setRGB(v[0],v[1],v[2]),side:bi}),M=new z(m,p);M.position.set(f[0],f[1],f[2]),M.lookAt(0,0,0),t.add(M),o.push(m),r.push(p)};l([-18,16,-18],[6,3.6],[8.5,5.5,2.5]),l([18,16,-18],[6,3.6],[7.8,5.1,2.4]),l([-18,15,18],[5.5,3.2],[7.2,4.8,2.3]),l([18,15,18],[5.5,3.2],[6.8,4.5,2.1]),l([0,22,-8],[10,2.2],[4.5,3.3,2]),l([20,6,2],[2.4,7.5],[1.9,3.7,4.8]),l([-22,10,0],[3.5,10],[1.4,2.2,3.4]);const c=new Qt(34,34,6.5,32,1,!0),d=new hi({color:new Ke(725532),side:zi}),h=new z(c,d);h.position.y=-2.4,t.add(h),o.push(c),r.push(d);const u=e.fromScene(t,.03);for(const f of o)f.dispose();for(const f of r)f.dispose();return e.dispose(),{envMap:u.texture,renderTarget:u}}class m2{materials;envMap;envRT;textures=[];allMaterials=[];maxAniso;timeUniform={value:0};constructor(e){this.maxAniso=Math.min(8,e.capabilities.getMaxAnisotropy()||4);const t=p2(e);this.envMap=t.envMap,this.envRT=t.renderTarget;const i=this.buildWetAsphalt(),n=this.buildOuterTarmac(),s=this.buildConcreteWall(!1),o=this.buildConcreteWall(!0),r=this.buildConcreteBarrier(),l=this.buildCorrugatedMetal("#607054","#424f39","#664a36",301),c=this.buildCorrugatedMetal("#324b66","#223549","#5a4232",409),d=this.buildDarkSteel(),h=this.trackMat(new Ue({color:2501942,roughness:.72,metalness:.25,envMapIntensity:.65})),u=this.buildMetalGrate(),f=this.buildWoodCrate(),g=this.buildContainerWoodFloor(),v=this.buildSandbag(),m=this.buildPlywoodWall(),p=this.buildTargetBoard(),M=this.buildHazardTrim(),x=this.buildTripodYellow(),y=this.buildRubberTire(),E=this.buildOilDrum(),b=this.buildWarehouseWindow(!0),w=this.buildWarehouseWindow(!1),P=this.buildContainerStencilDecal(),_=this.trackMat(new Ue({color:16774110,emissive:new Ke(16763e3),emissiveIntensity:3.5,roughness:.15,metalness:0})),S=this.trackMat(new Ue({color:15137023,emissive:new Ke(8118527),emissiveIntensity:2.6,roughness:.18,metalness:0})),C=this.trackMat(new Ue({color:16734794,emissive:new Ke(16721944),emissiveIntensity:3.2,roughness:.2,metalness:0}));this.materials={wetAsphalt:i,outerTarmac:n,concreteWall:s,concreteWallMarked:o,concreteBarrier:r,corrugatedOlive:l,corrugatedNavy:c,darkSteel:d,matteSteel:h,metalGrate:u,woodCrate:f,containerWoodFloor:g,sandbag:v,plywoodWall:m,targetBoard:p,hazardTrim:M,tripodYellow:x,rubberTire:y,oilDrum:E,warehouseWindowLit:b,warehouseWindowDim:w,containerStencilDecal:P,emissiveWarm:_,emissiveCool:S,emissiveRed:C}}updateTime(e){this.timeUniform.value=e}trackTex(e,t,i=1,n=1){return e.colorSpace=t?Lt:_n,e.wrapS=Tn,e.wrapT=Tn,e.repeat.set(i,n),e.anisotropy=this.maxAniso,e.needsUpdate=!0,this.textures.push(e),e}canvasToTex(e,t,i=1,n=1){const s=new di(e);return this.trackTex(s,t,i,n),s}normalFromHeight(e,t,i=1,n=1){const s=f2(e,t,this.maxAniso);return s.repeat.set(i,n),this.textures.push(s),s}trackMat(e){return this.allMaterials.push(e),e}buildWetAsphalt(){const t=dt(1024),i=dt(1024),n=dt(1024),s=t.ctx.createImageData(1024,1024),o=i.ctx.createImageData(1024,1024),r=n.ctx.createImageData(1024,1024),l=s.data,c=o.data,d=r.data,h=(w,P)=>{const _=new Float32Array(w*w);for(let S=0;S<w;S++)for(let C=0;C<w;C++)_[S*w+C]=ks(C,S,P);return _},u=(w,P,_,S)=>{const C=_*P,L=S*P,I=C|0,U=L|0,N=Ki(C-I),O=Ki(L-U),G=I%P,B=U%P,j=G+1===P?0:G+1,re=B+1===P?0:B+1,oe=B*P,we=re*P,Fe=w[oe+G]+(w[oe+j]-w[oe+G])*N,Y=w[we+G]+(w[we+j]-w[we+G])*N;return Fe+(Y-Fe)*O},f=h(8,17),g=h(24,43),v=h(64,89),m=h(160,131);for(let w=0;w<1024;w++){const P=w/1024,_=w*1024;for(let S=0;S<1024;S++){const C=S/1024,L=(_+S)*4,I=u(f,8,C,P),U=u(g,24,C,P),N=u(v,64,C,P),O=u(m,160,C,P),G=U*.25+N*.45+O*.3,B=35+(I-.5)*10+(G-.5)*14;l[L]=We(B*.9),l[L+1]=We(B*.96),l[L+2]=We(B*1.07),l[L+3]=255;const j=Ot(.62+(1-I)*.08+(1-G)*.06),re=We(j*255);c[L]=re,c[L+1]=re,c[L+2]=re,c[L+3]=255;const oe=We((.46+(U-.5)*.14+(N-.5)*.22+(O-.5)*.16)*255);d[L]=oe,d[L+1]=oe,d[L+2]=oe,d[L+3]=255}}t.ctx.putImageData(s,0,0),i.ctx.putImageData(o,0,0),n.ctx.putImageData(r,0,0);const p=(w,P,_)=>{const S=gl(307);w.strokeStyle=P,w.lineWidth=_,w.lineCap="round";for(let C=0;C<3;C++){const L=[];let I=S()*1024,U=S()*1024,N=S()*Math.PI*2;L.push([I,U]);for(let O=0;O<12;O++)N+=(S()-.5)*.55,I+=Math.cos(N)*(18+S()*22),U+=Math.sin(N)*(18+S()*22),L.push([I,U]);for(const O of[-1024,0,1024])for(const G of[-1024,0,1024]){w.beginPath(),w.moveTo(L[0][0]+O,L[0][1]+G);for(let B=1;B<L.length;B++)w.lineTo(L[B][0]+O,L[B][1]+G);w.stroke()}}};p(t.ctx,"rgba(12, 14, 17, 0.34)",.85),p(n.ctx,"rgba(72, 72, 72, 0.45)",.9);const M=this.canvasToTex(t.canvas,!0,11,11),x=this.canvasToTex(i.canvas,!1,11,11),y=this.normalFromHeight(n.canvas,1.05,11,11),E=this.trackMat(new Ue({map:M,roughnessMap:x,normalMap:y,normalScale:new ie(.36,.36),roughness:1,metalness:.06,envMapIntensity:2})),b=this.timeUniform;return E.customProgramCacheKey=()=>"wet_asphalt_world_puddles_v4",E.onBeforeCompile=w=>{w.uniforms.uTime=b,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAsphaltWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vAsphaltWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime;
varying vec3 vAsphaltWorldPos;

float aspHash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec2 aspHash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float aspNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = aspHash21(i);
  float b = aspHash21(i + vec2(1.0, 0.0));
  float c = aspHash21(i + vec2(0.0, 1.0));
  float d = aspHash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float aspFbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    v += a * aspNoise(p);
    p = rot * p * 2.03;
    a *= 0.5;
  }
  return v / 0.875;
}

vec2 aspRippleLayer(vec2 worldXZ, float scale, float t) {
  vec2 uv = worldXZ * scale;
  vec2 cell = floor(uv);
  vec2 local = fract(uv);
  vec2 grad = vec2(0.0);

  for (int oy = -1; oy <= 1; oy++) {
    for (int ox = -1; ox <= 1; ox++) {
      vec2 nc = cell + vec2(float(ox), float(oy));
      vec2 rnd = aspHash22(nc);
      float life = fract(t * (0.48 + rnd.x * 0.32) + rnd.y);
      vec2 center = vec2(float(ox), float(oy)) + 0.18 + 0.64 * rnd;
      vec2 dVec = local - center;
      float d = length(dVec);
      float maxR = 0.44;
      float ringPos = life * maxR;
      float ringDist = d - ringPos;
      float env = exp(-ringDist * ringDist * 260.0) * (1.0 - life) * smoothstep(0.0, 0.08, life);
      float wave = sin(ringDist * 48.0) * env;
      vec2 dir = d > 0.0005 ? (dVec / d) : vec2(0.0);
      grad += dir * wave;
    }
  }
  return grad;
}`).replace("#include <map_fragment>",`#include <map_fragment>
vec2 aspWP = vAsphaltWorldPos.xz;
float aspMacroA = aspFbm(aspWP * 0.055 + vec2(2.4, -1.9));
float aspMacroB = aspFbm(aspWP * 0.13 + vec2(-4.1, 3.3));
float aspMacroC = aspFbm(aspWP * 0.16 + vec2(7.6, -5.8));
float aspMacroNoise = aspMacroA * 0.64 + aspMacroB * 0.36;

// Domain-warped organic courtyard drainage depression basins (irregular shorelines, NEVER circles!)
vec2 aspWarp = vec2(
  (aspMacroB - 0.5) * 3.1 + (aspMacroA - 0.5) * 1.4,
  (aspMacroC - 0.5) * 3.1 + (aspMacroB - 0.5) * 1.2
);
vec2 aspWarped = aspWP + aspWarp;
float aspBasin1 = smoothstep(3.9, 0.85, length(aspWarped - vec2(-0.6, 8.2)));
float aspBasin2 = smoothstep(3.5, 0.75, length(aspWarped - vec2(0.4, 1.4)));
float aspBasin3 = smoothstep(3.3, 0.75, length(aspWarped - vec2(-8.6, 5.2)));
float aspBasinBoost = max(aspBasin1, max(aspBasin2, aspBasin3)) * 0.29;
aspMacroNoise = clamp(aspMacroNoise + aspBasinBoost, 0.0, 1.0);

float aspDampHalo = smoothstep(0.44, 0.54, aspMacroNoise);
float aspPuddleMask = smoothstep(0.515, 0.565, aspMacroNoise);
diffuseColor.rgb *= mix(1.0, 0.72, aspDampHalo * 0.55);
diffuseColor.rgb *= mix(1.0, 0.24, aspPuddleMask);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.68, aspDampHalo * 0.55);
roughnessFactor = mix(roughnessFactor, 0.025, aspPuddleMask);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 0.28, aspPuddleMask);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 aspFlatNormal = normalize(mix(normal, nonPerturbedNormal, aspPuddleMask * 0.975));
if (aspPuddleMask > 0.02) {
  vec2 aspRip = aspRippleLayer(vAsphaltWorldPos.xz, 0.85, uTime)
              + aspRippleLayer(vAsphaltWorldPos.xz + vec2(11.3, 7.1), 1.45, uTime * 1.18) * 0.65;
  #if defined( USE_NORMALMAP_TANGENTSPACE )
    aspFlatNormal = normalize(aspFlatNormal + (tbn[0] * aspRip.x + tbn[1] * aspRip.y) * (aspPuddleMask * 0.22));
  #endif
}
normal = aspFlatNormal;`)},E}buildOuterTarmac(){const t=dt(256),i=t.ctx.createImageData(256,256);for(let s=0;s<256;s++)for(let o=0;o<256;o++){const r=(s*256+o)*4,l=$t(o/256,s/256,6,6,3,511),c=Cn(o/256,s/256,24,24,521),d=18+l*14+c*6;i.data[r]=We(d*.92),i.data[r+1]=We(d*.98),i.data[r+2]=We(d*1.1),i.data[r+3]=255}t.ctx.putImageData(i,0,0);const n=this.canvasToTex(t.canvas,!0,36,36);return this.trackMat(new Ue({map:n,roughness:.78,metalness:.04,envMapIntensity:.65}))}buildConcreteWall(e){const i=dt(512),n=dt(512),s=dt(512),o=i.ctx.createImageData(512,512),r=n.ctx.createImageData(512,512),l=s.ctx.createImageData(512,512),c=e?733:601;for(let v=0;v<512;v++){const m=v/512,p=Math.pow(Ot((m-.62)/.38),1.6),M=Math.pow(Ot((.12-m)/.12),1.5);for(let x=0;x<512;x++){const y=x/512,E=(v*512+x)*4,b=$t(y,m,4,4,4,c),w=$t(y,m*.25,18,4,3,c+19),P=Cn(y,m,64,64,c+41),S=Cn(y,m,48,48,c+71)<.08?-16:0;let C=92+(b-.5)*30+(w-.5)*14+(P-.5)*10+S;C*=1-p*(.34+.12*w),C*=1-M*.14,o.data[E]=We(C*.94),o.data[E+1]=We(C*.98),o.data[E+2]=We(C*1.04),o.data[E+3]=255;const L=Ot(.75+(1-b)*.16-p*.2+(P-.5)*.05),I=We(L*255);r.data[E]=I,r.data[E+1]=I,r.data[E+2]=I,r.data[E+3]=255;const U=We((.58+(b-.5)*.15+(P-.5)*.1+(S<0?-.2:0))*255);l.data[E]=U,l.data[E+1]=U,l.data[E+2]=U,l.data[E+3]=255}}i.ctx.putImageData(o,0,0),n.ctx.putImageData(r,0,0),s.ctx.putImageData(l,0,0);const d=(v,m,p)=>{for(const M of[0,256])v.fillStyle=m,v.fillRect(0,M,512,4),v.fillStyle=p,v.fillRect(0,M+4,512,2),v.fillStyle=m,v.fillRect(M,0,4,512),v.fillStyle=p,v.fillRect(M+4,0,2,512)};d(i.ctx,"rgba(18, 22, 26, 0.68)","rgba(148, 156, 164, 0.20)"),d(s.ctx,"rgb(34, 34, 34)","rgb(180, 180, 180)");const h=[[64,64],[192,64],[320,64],[448,64],[64,192],[192,192],[320,192],[448,192],[64,320],[192,320],[320,320],[448,320],[64,448],[192,448],[320,448],[448,448]];for(const[v,m]of h){const p=i.ctx.createLinearGradient(v,m,v,m+48);p.addColorStop(0,"rgba(38, 32, 26, 0.34)"),p.addColorStop(1,"rgba(38, 32, 26, 0.0)"),i.ctx.fillStyle=p,i.ctx.fillRect(v-4,m+2,8,48),i.ctx.fillStyle="rgba(20, 23, 27, 0.84)",i.ctx.beginPath(),i.ctx.arc(v,m,5.2,0,Math.PI*2),i.ctx.fill(),s.ctx.fillStyle="rgb(24, 24, 24)",s.ctx.beginPath(),s.ctx.arc(v,m,5.8,0,Math.PI*2),s.ctx.fill()}if(e){const v=i.ctx;v.fillStyle="rgba(20, 26, 32, 0.74)",v.fillRect(0,140,512,76),v.fillStyle="rgba(218, 162, 44, 0.82)",v.fillRect(0,140,512,5),v.fillRect(0,211,512,5),v.fillStyle="rgba(225, 230, 232, 0.84)",v.font='bold 34px "Courier New", monospace',v.fillText("SECTOR 04 // KILLHOUSE",24,184),v.fillStyle="rgba(218, 162, 44, 0.82)",v.font='bold 17px "Courier New", monospace',v.fillText("LIVE FIRE ZONE  //  BREACH GRID B-04",26,204),v.save(),v.beginPath(),v.rect(0,442,512,32),v.clip(),v.fillStyle="rgba(196, 144, 28, 0.74)",v.fillRect(0,442,512,32),v.fillStyle="rgba(22, 25, 29, 0.84)";for(let p=-512;p<512*2;p+=44)v.beginPath(),v.moveTo(p,474),v.lineTo(p+22,474),v.lineTo(p+46,442),v.lineTo(p+24,442),v.closePath(),v.fill();v.restore();const m=v.getImageData(0,0,512,512);for(let p=136;p<480;p++)if(!(p>224&&p<438))for(let M=0;M<512;M++){const x=$t(M/512,p/512,16,16,3,991);if(x>.64){const y=Ot((x-.64)*3.8),E=(p*512+M)*4;m.data[E]=We(m.data[E]*(1-y)+74*y),m.data[E+1]=We(m.data[E+1]*(1-y)+78*y),m.data[E+2]=We(m.data[E+2]*(1-y)+84*y)}}v.putImageData(m,0,0)}const u=this.canvasToTex(i.canvas,!0),f=this.canvasToTex(n.canvas,!1),g=this.normalFromHeight(s.canvas,2.2);return this.trackMat(new Ue({map:u,roughnessMap:f,normalMap:g,normalScale:new ie(1,1),roughness:1,metalness:.04,envMapIntensity:.82}))}buildConcreteBarrier(){const t=dt(512),i=dt(512),n=dt(512),s=t.ctx.createImageData(512,512),o=i.ctx.createImageData(512,512),r=n.ctx.createImageData(512,512);for(let h=0;h<512;h++){const u=h/512,f=Math.pow(Ot((u-.62)/.38),1.45),g=Math.exp(-u*4.2);for(let v=0;v<512;v++){const m=v/512,p=(h*512+v)*4,M=$t(m,u,5,5,4,809),x=Cn(m,u,56,56,811),y=$t(m,u,14,14,3,821),E=$t(m*2.4,u*.22,16,4,3,853),b=$t(m*.8,u*2.5,6,6,3,877),w=y<.25?Ot((.25-y)*6):0,P=g*Ki(Ot((E-.48)/.24))*.36,_=Math.exp(-Math.pow((u-.78)*9,2))*Ki(Ot((b-.56)/.22))*.42;let S=104+(M-.5)*32+(x-.5)*14-w*24;S*=1-f*.36-P-_;let C=S*.96,L=S*.98,I=S*1.01;if(u>=.13&&u<=.27){const G=Ki(Ot((u-.13)/.012))*Ki(Ot((.27-u)/.012)),j=((m*8+u*3.8)%1+1)%1<.5,re=Ki(Ot((y-.32)/.22)),oe=G*(.28+.64*re)*(1-P*.8),we=j?196:24,Fe=j?142:27,Y=j?28:31;C=C*(1-oe)+we*oe,L=L*(1-oe)+Fe*oe,I=I*(1-oe)+Y*oe}s.data[p]=We(C),s.data[p+1]=We(L),s.data[p+2]=We(I),s.data[p+3]=255;const U=Ot(.76+(1-M)*.16-f*.18-P*.25),N=We(U*255);o.data[p]=N,o.data[p+1]=N,o.data[p+2]=N,o.data[p+3]=255;const O=We((.6+(M-.5)*.2+(x-.5)*.12-w*.3)*255);r.data[p]=O,r.data[p+1]=O,r.data[p+2]=O,r.data[p+3]=255}}t.ctx.putImageData(s,0,0),i.ctx.putImageData(o,0,0),n.ctx.putImageData(r,0,0);const l=this.canvasToTex(t.canvas,!0),c=this.canvasToTex(i.canvas,!1),d=this.normalFromHeight(n.canvas,2.4);return this.trackMat(new Ue({map:l,roughnessMap:c,normalMap:d,normalScale:new ie(1.05,1.05),roughness:1,metalness:.04,envMapIntensity:.8}))}buildCorrugatedMetal(e,t,i,n){const o=dt(512),r=dt(512),l=dt(512),c=dt(512),d=o.ctx.createImageData(512,512),h=r.ctx.createImageData(512,512),u=l.ctx.createImageData(512,512),f=c.ctx.createImageData(512,512),g=new Ke(e),v=new Ke(t),m=new Ke(i),p=16;for(let b=0;b<512;b++){const w=b/512,P=Math.pow(Ot((w-.72)/.28),1.5);for(let _=0;_<512;_++){const S=_/512,C=(b*512+_)*4,L=S*p%1;let I;L<.16?I=L/.16:L<.52?I=1:L<.68?I=1-(L-.52)/.16:I=0;const U=Math.abs(L-.16)<.036||Math.abs(L-.52)<.036?1:0,N=$t(S,w,6,4,4,n),O=$t(S,w*.3,24,4,3,n+17),G=Cn(S,w,48,48,n+31),B=Ot((N-.68)*2.5+P*.42*O+U*(N-.52)*1.1),j=.78+I*.22;let re=(v.r+(g.r-v.r)*j)*(1-B)+m.r*B,oe=(v.g+(g.g-v.g)*j)*(1-B)+m.g*B,we=(v.b+(g.b-v.b)*j)*(1-B)+m.b*B;const Fe=1-P*.26+(G-.5)*.04;re*=Fe,oe*=Fe,we*=Fe;const Y=U*Ki(Ot((N-.6)/.14));re=re*(1-Y*.65)+.52*Y*.65,oe=oe*(1-Y*.65)+.55*Y*.65,we=we*(1-Y*.65)+.58*Y*.65,d.data[C]=We(re*255),d.data[C+1]=We(oe*255),d.data[C+2]=We(we*255),d.data[C+3]=255;const se=Ot(.56+(1-I)*.12+B*.22-Y*.26+(N-.5)*.12),ce=We(se*255);h.data[C]=ce,h.data[C+1]=ce,h.data[C+2]=ce,h.data[C+3]=255;const me=Ot(.18*(1-B)+(.78-.18)*Y),be=We(me*255);f.data[C]=be,f.data[C+1]=be,f.data[C+2]=be,f.data[C+3]=255;const Me=We((.12+I*.78+(G-.5)*.03)*255);u.data[C]=Me,u.data[C+1]=Me,u.data[C+2]=Me,u.data[C+3]=255}}o.ctx.putImageData(d,0,0),r.ctx.putImageData(h,0,0),l.ctx.putImageData(u,0,0),c.ctx.putImageData(f,0,0),o.ctx.fillStyle="rgba(12, 16, 20, 0.32)",o.ctx.fillRect(0,254,512,4),l.ctx.fillStyle="rgb(70, 70, 70)",l.ctx.fillRect(0,254,512,4);const M=this.canvasToTex(o.canvas,!0),x=this.canvasToTex(r.canvas,!1),y=this.canvasToTex(c.canvas,!1),E=this.normalFromHeight(l.canvas,3.8);return this.trackMat(new Ue({map:M,roughnessMap:x,metalnessMap:y,normalMap:E,normalScale:new ie(1.15,1.15),roughness:1,metalness:1,envMapIntensity:.78}))}buildContainerStencilDecal(){const{canvas:e,ctx:t}=dt(512,256);t.clearRect(0,0,512,256),t.strokeStyle="rgba(226, 230, 234, 0.65)",t.lineWidth=4,t.strokeRect(18,22,476,212),t.fillStyle="rgba(232, 236, 238, 0.78)",t.font='bold 58px "Courier New", monospace',t.fillText("BK-04 // 40FT",38,108),t.fillStyle="rgba(218, 174, 62, 0.74)",t.font='bold 26px "Courier New", monospace',t.fillText("TACTICAL OPS  //  ISO-45G1",40,158),t.fillStyle="rgba(215, 222, 228, 0.56)",t.font='bold 18px "Courier New", monospace',t.fillText("MAX GROSS 30,480 KG   TARE 3,750 KG",40,200);const i=t.getImageData(0,0,512,256);for(let s=0;s<256;s++)for(let o=0;o<512;o++){const r=(s*512+o)*4;if(i.data[r+3]>0){const l=$t(o/512,s/256,14,7,3,449);l>.64&&(i.data[r+3]=We(i.data[r+3]*(1-(l-.64)*2.4)))}}t.putImageData(i,0,0);const n=this.canvasToTex(e,!0,1,1);return n.wrapS=ki,n.wrapT=ki,this.trackMat(new Ue({map:n,transparent:!0,roughness:.72,metalness:.1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))}buildDarkSteel(){const t=dt(512),i=dt(512),n=dt(512),s=t.ctx.createImageData(512,512),o=i.ctx.createImageData(512,512),r=n.ctx.createImageData(512,512);for(let h=0;h<512;h++){const u=h/512;for(let f=0;f<512;f++){const g=f/512,v=(h*512+f)*4,m=$t(g*.25,u,4,48,3,1103),p=$t(g,u,5,5,3,1117),M=Cn(g,u,48,48,1129),x=48+m*20+(p-.5)*14+(M-.5)*8;s.data[v]=We(x*.92),s.data[v+1]=We(x*.99),s.data[v+2]=We(x*1.12),s.data[v+3]=255;const y=Ot(.32+(1-m)*.1+(p-.5)*.12),E=We(y*255);o.data[v]=E,o.data[v+1]=E,o.data[v+2]=E,o.data[v+3]=255;const b=We((.5+(m-.5)*.24+(M-.5)*.06)*255);r.data[v]=b,r.data[v+1]=b,r.data[v+2]=b,r.data[v+3]=255}}t.ctx.putImageData(s,0,0),i.ctx.putImageData(o,0,0),n.ctx.putImageData(r,0,0),t.ctx.strokeStyle="rgba(14, 17, 22, 0.52)",t.ctx.lineWidth=3,t.ctx.strokeRect(2,2,508,508),n.ctx.strokeStyle="rgb(40, 40, 40)",n.ctx.lineWidth=3,n.ctx.strokeRect(2,2,508,508);for(let h=32;h<512;h+=64)for(const u of[18,494])t.ctx.fillStyle="rgba(84, 94, 108, 0.72)",t.ctx.beginPath(),t.ctx.arc(h,u,4.5,0,Math.PI*2),t.ctx.fill(),n.ctx.fillStyle="rgb(235, 235, 235)",n.ctx.beginPath(),n.ctx.arc(h,u,4.5,0,Math.PI*2),n.ctx.fill();const l=this.canvasToTex(t.canvas,!0),c=this.canvasToTex(i.canvas,!1),d=this.normalFromHeight(n.canvas,1.8);return this.trackMat(new Ue({map:l,roughnessMap:c,normalMap:d,normalScale:new ie(.8,.8),roughness:1,metalness:.82,envMapIntensity:1.3}))}buildMetalGrate(){const t=dt(512),i=dt(512),n=dt(512);t.ctx.fillStyle="#242b33",t.ctx.fillRect(0,0,512,512),i.ctx.fillStyle="#787878",i.ctx.fillRect(0,0,512,512),n.ctx.fillStyle="#686868",n.ctx.fillRect(0,0,512,512);const s=32;for(let c=0;c<512;c+=s)for(let d=0;d<512;d+=s)t.ctx.fillStyle="#0d1116",t.ctx.fillRect(d+5,c+5,s-10,s-10),i.ctx.fillStyle="#c8c8c8",i.ctx.fillRect(d+5,c+5,s-10,s-10),n.ctx.fillStyle="#141414",n.ctx.fillRect(d+5,c+5,s-10,s-10),t.ctx.strokeStyle="#53606e",t.ctx.lineWidth=2,t.ctx.strokeRect(d+2,c+2,s-4,s-4),i.ctx.strokeStyle="#4a4a4a",i.ctx.lineWidth=2,i.ctx.strokeRect(d+2,c+2,s-4,s-4),n.ctx.strokeStyle="#e0e0e0",n.ctx.lineWidth=2.5,n.ctx.strokeRect(d+2,c+2,s-4,s-4),n.ctx.fillStyle="#ffffff",n.ctx.fillRect(d-2,c-2,5,5),t.ctx.fillStyle="#6d7b8a",t.ctx.fillRect(d-1,c-1,3,3);const o=this.canvasToTex(t.canvas,!0,3,1),r=this.canvasToTex(i.canvas,!1,3,1),l=this.normalFromHeight(n.canvas,3.4,3,1);return this.trackMat(new Ue({map:o,roughnessMap:r,normalMap:l,normalScale:new ie(1.25,1.25),roughness:1,metalness:.78,envMapIntensity:1.2}))}buildWoodCrate(){const t=dt(512),i=dt(512),n=dt(512),s=dt(512),o=t.ctx.createImageData(512,512),r=i.ctx.createImageData(512,512),l=n.ctx.createImageData(512,512),d=512/6;for(let p=0;p<512;p++){const M=p/512,x=Math.floor(p/d),y=p%d/d,E=y<.045||y>.955,b=.88+ks(x,3,1409)*.24;for(let w=0;w<512;w++){const P=w/512,_=(p*512+w)*4,S=$t(P*.5,M*4+x*.37,4,24,4,1423+x*11),C=Cn(P,M*8,8,64,1433),L=$t(P,M,5,5,3,1447);let I=(108+S*44+(C-.5)*16)*b,U=(84+S*34+(C-.5)*12)*b,N=(56+S*22+(C-.5)*8)*b;E&&(I*=.28,U*=.28,N*=.28),o.data[_]=We(I),o.data[_+1]=We(U),o.data[_+2]=We(N),o.data[_+3]=255;const O=Ot(.76+(1-S)*.16+(L-.5)*.08),G=We(O*255);r.data[_]=G,r.data[_+1]=G,r.data[_+2]=G,r.data[_+3]=255;const B=We((E?.12:.56+S*.24+(C-.5)*.1)*255);l.data[_]=B,l.data[_+1]=B,l.data[_+2]=B,l.data[_+3]=255}}t.ctx.putImageData(o,0,0),i.ctx.putImageData(r,0,0),n.ctx.putImageData(l,0,0),s.ctx.fillStyle="#060606",s.ctx.fillRect(0,0,512,512);const h=34;t.ctx.strokeStyle="rgba(78, 60, 38, 0.72)",t.ctx.lineWidth=h,t.ctx.strokeRect(h/2,h/2,512-h,512-h),n.ctx.strokeStyle="rgb(212, 212, 212)",n.ctx.lineWidth=h,n.ctx.strokeRect(h/2,h/2,512-h,512-h);const u=(p,M,x,y)=>{t.ctx.fillStyle="#252b31",t.ctx.fillRect(p,M,x,y),i.ctx.fillStyle="#606060",i.ctx.fillRect(p,M,x,y),s.ctx.fillStyle="#d4d4d4",s.ctx.fillRect(p,M,x,y),n.ctx.fillStyle="rgb(240, 240, 240)",n.ctx.fillRect(p,M,x,y)};u(0,0,56,22),u(0,0,22,56),u(456,0,56,22),u(490,0,22,56),u(0,490,56,22),u(0,456,22,56),u(456,490,56,22),u(490,456,22,56),t.ctx.fillStyle="rgba(26, 28, 24, 0.76)",t.ctx.fillRect(66,214,380,6),t.ctx.fillRect(66,294,380,6),t.ctx.font='bold 28px "Courier New", monospace',t.ctx.fillText("5.56 NATO // ORD-04",92,266);const f=this.canvasToTex(t.canvas,!0),g=this.canvasToTex(i.canvas,!1),v=this.canvasToTex(s.canvas,!1),m=this.normalFromHeight(n.canvas,2.3);return this.trackMat(new Ue({map:f,roughnessMap:g,metalnessMap:v,normalMap:m,normalScale:new ie(1,1),roughness:1,metalness:1,envMapIntensity:.72}))}buildContainerWoodFloor(){const t=dt(512),i=dt(512),n=dt(512),s=t.ctx.createImageData(512,512),o=i.ctx.createImageData(512,512),r=n.ctx.createImageData(512,512),l=8,c=512/l;for(let f=0;f<512;f++){const g=f/512;for(let v=0;v<512;v++){const m=v/512,p=(f*512+v)*4,M=Math.floor(v/c),x=v%c/c,y=x<.045||x>.955,E=.84+ks(M,7,1553)*.3,b=$t(m*4+M*.29,g*.5,24,4,4,1567+M*13),w=$t(m,g,4,4,3,1579),P=Math.exp(-Math.pow((m-.5)*3.2,2));let _=(76+b*30)*E*(1-P*.24-w*.16),S=(64+b*24)*E*(1-P*.24-w*.16),C=(50+b*18)*E*(1-P*.22-w*.14);y&&(_*=.25,S*=.25,C*=.25),s.data[p]=We(_),s.data[p+1]=We(S),s.data[p+2]=We(C),s.data[p+3]=255;const L=Ot(.8-P*.24+(1-b)*.1),I=We(L*255);o.data[p]=I,o.data[p+1]=I,o.data[p+2]=I,o.data[p+3]=255;const U=We((y?.1:.54+b*.26)*255);r.data[p]=U,r.data[p+1]=U,r.data[p+2]=U,r.data[p+3]=255}}t.ctx.putImageData(s,0,0),i.ctx.putImageData(o,0,0),n.ctx.putImageData(r,0,0);for(const f of[64,192,320,448])for(let g=0;g<l;g++)for(const v of[.28,.72]){const m=g*c+v*c;t.ctx.fillStyle="rgba(24, 26, 28, 0.85)",t.ctx.beginPath(),t.ctx.arc(m,f,3.2,0,Math.PI*2),t.ctx.fill(),n.ctx.fillStyle="rgb(24, 24, 24)",n.ctx.beginPath(),n.ctx.arc(m,f,3.8,0,Math.PI*2),n.ctx.fill()}const d=this.canvasToTex(t.canvas,!0,1,4),h=this.canvasToTex(i.canvas,!1,1,4),u=this.normalFromHeight(n.canvas,2.2,1,4);return this.trackMat(new Ue({map:d,roughnessMap:h,normalMap:u,normalScale:new ie(.95,.95),roughness:1,metalness:.04,envMapIntensity:.75}))}buildSandbag(){const t=dt(512),i=dt(512),n=dt(512),s=t.ctx.createImageData(512,512),o=i.ctx.createImageData(512,512),r=n.ctx.createImageData(512,512);for(let h=0;h<512;h++){const u=h/512;for(let f=0;f<512;f++){const g=f/512,v=(h*512+f)*4,m=Math.sin(g*Math.PI*36),p=Math.sin(u*Math.PI*36),M=m*p*.5+.5,x=Math.abs(Math.sin(g*Math.PI*18)),y=Math.abs(Math.sin(u*Math.PI*18)),E=Math.max(x,y)*.62+M*.38,b=$t(g,u,4,4,4,1709),w=$t(g,u,10,10,2,1721),P=.8+b*.26+(w-.5)*.14,_=.8+E*.26;s.data[v]=We(132*P*_),s.data[v+1]=We(120*P*_),s.data[v+2]=We(96*P*_),s.data[v+3]=255;const S=Ot(.91+(1-b)*.07),C=We(S*255);o.data[v]=C,o.data[v+1]=C,o.data[v+2]=C,o.data[v+3]=255;const L=We((.24+E*.62+(b-.5)*.14)*255);r.data[v]=L,r.data[v+1]=L,r.data[v+2]=L,r.data[v+3]=255}}t.ctx.putImageData(s,0,0),i.ctx.putImageData(o,0,0),n.ctx.putImageData(r,0,0),t.ctx.strokeStyle="rgba(56, 48, 36, 0.72)",t.ctx.lineWidth=5,t.ctx.setLineDash([12,8]),t.ctx.strokeRect(20,20,472,472),n.ctx.strokeStyle="rgb(245, 245, 245)",n.ctx.lineWidth=6,n.ctx.setLineDash([12,8]),n.ctx.strokeRect(20,20,472,472);const l=this.canvasToTex(t.canvas,!0),c=this.canvasToTex(i.canvas,!1),d=this.normalFromHeight(n.canvas,2.1);return this.trackMat(new Ue({map:l,roughnessMap:c,normalMap:d,normalScale:new ie(.95,.95),roughness:.94,metalness:0,envMapIntensity:.22}))}buildPlywoodWall(){const t=dt(512),i=dt(512),n=dt(512),s=t.ctx.createImageData(512,512),o=i.ctx.createImageData(512,512),r=n.ctx.createImageData(512,512),l=[[.19,.28,.018,.042],[.37,.69,.015,.036],[.68,.22,.02,.048],[.83,.61,.014,.032]];for(let f=0;f<512;f++){const g=f/512,v=Math.pow(Ot((g-.72)/.28),1.6);for(let m=0;m<512;m++){const p=m/512,M=(f*512+m)*4,x=m<256?1:.94,y=m<256?0:.37,E=$t(p*2+y,g*.25,28,4,4,1901),b=$t(p+y,g,4,3,3,1913),w=Cn(p,g,64,16,1931);let P=0;for(const[I,U,N,O]of l){const G=(p-I)/N,B=(g-U)/O,j=G*G+B*B;if(j<1.6){const re=Math.exp(-j*2.2);P=Math.max(P,re*.45)}}const _=(.76+E*.18+(b-.5)*.14+(w-.5)*.05)*x*(1-P)*(1-v*.36);s.data[M]=We(142*_),s.data[M+1]=We(114*_),s.data[M+2]=We(82*_),s.data[M+3]=255;const S=Ot(.78+(1-E)*.12-v*.16),C=We(S*255);o.data[M]=C,o.data[M+1]=C,o.data[M+2]=C,o.data[M+3]=255;const L=We((.54+(E-.5)*.16+(w-.5)*.1-P*.15)*255);r.data[M]=L,r.data[M+1]=L,r.data[M+2]=L,r.data[M+3]=255}}t.ctx.putImageData(s,0,0),i.ctx.putImageData(o,0,0),n.ctx.putImageData(r,0,0);for(const f of[0,256])t.ctx.fillStyle="rgba(26, 20, 14, 0.58)",t.ctx.fillRect(f,0,3,512),n.ctx.fillStyle="rgb(34, 34, 34)",n.ctx.fillRect(f,0,3,512);const c=[14,242,270,498];for(const f of c)for(let g=36;g<512;g+=96)t.ctx.fillStyle="rgba(136, 144, 152, 0.72)",t.ctx.beginPath(),t.ctx.arc(f,g,2.4,0,Math.PI*2),t.ctx.fill(),n.ctx.fillStyle="rgb(42, 42, 42)",n.ctx.beginPath(),n.ctx.arc(f,g,2.8,0,Math.PI*2),n.ctx.fill();const d=this.canvasToTex(t.canvas,!0),h=this.canvasToTex(i.canvas,!1),u=this.normalFromHeight(n.canvas,1.8);return this.trackMat(new Ue({map:d,roughnessMap:h,normalMap:u,normalScale:new ie(.85,.85),roughness:1,metalness:.02,envMapIntensity:.55}))}buildTargetBoard(){const i=dt(256,512),n=dt(256,512),s=i.ctx.createImageData(256,512);for(let h=0;h<512;h++)for(let u=0;u<256;u++){const f=(h*256+u)*4,g=$t(u/256,h/512,6,12,3,2503),v=Cn(u/256,h/512,32,64,2521),m=.86+g*.16+(v-.5)*.06;s.data[f]=We(178*m),s.data[f+1]=We(150*m),s.data[f+2]=We(108*m),s.data[f+3]=255}i.ctx.putImageData(s,0,0),n.ctx.fillStyle="#888888",n.ctx.fillRect(0,0,256,512);const o=i.ctx;o.strokeStyle="rgba(34, 30, 26, 0.72)",o.lineWidth=4,o.strokeRect(10,10,236,492),o.fillStyle="rgba(34, 34, 36, 0.82)",o.font='bold 16px "Courier New", monospace',o.textAlign="center",o.fillText("KILLHOUSE // T-04",256/2,36),o.fillStyle="rgba(26, 30, 34, 0.88)",o.beginPath(),o.roundRect(256/2-28,66,56,72,16),o.fill(),o.fillRect(256/2-14,134,28,22),o.beginPath(),o.moveTo(256/2-86,184),o.quadraticCurveTo(256/2,146,256/2+86,184),o.lineTo(256/2+74,438),o.lineTo(256/2-74,438),o.closePath(),o.fill(),o.strokeStyle="rgba(226, 222, 210, 0.68)",o.lineWidth=2,o.strokeRect(256/2-16,80,32,40),o.strokeRect(256/2-36,204,72,122);for(const h of[14,30,48])o.beginPath(),o.arc(256/2,258,h,0,Math.PI*2),o.stroke();o.beginPath(),o.moveTo(256/2-10,258),o.lineTo(256/2+10,258),o.moveTo(256/2,248),o.lineTo(256/2,268),o.stroke();const r=gl(2549),l=(h,u,f)=>{o.fillStyle="rgba(196, 168, 122, 0.72)",o.beginPath(),o.arc(h,u,f+2,0,Math.PI*2),o.fill(),o.fillStyle="rgba(12, 10, 10, 0.94)",o.beginPath(),o.arc(h,u,f,0,Math.PI*2),o.fill(),n.ctx.fillStyle="rgb(18, 18, 18)",n.ctx.beginPath(),n.ctx.arc(h,u,f+1,0,Math.PI*2),n.ctx.fill()};for(let h=0;h<14;h++)l(256/2+(r()-.5)*58,256+(r()-.5)*68,2.4+r()*1.8);for(let h=0;h<4;h++)l(256/2+(r()-.5)*26,100+(r()-.5)*28,2.2+r()*1.5);const c=this.canvasToTex(i.canvas,!0,1,1);c.wrapS=ki,c.wrapT=ki;const d=this.normalFromHeight(n.canvas,1.8,1,1);return d.wrapS=ki,d.wrapT=ki,this.trackMat(new Ue({map:c,normalMap:d,normalScale:new ie(.7,.7),roughness:.92,metalness:0,envMapIntensity:.3}))}buildHazardTrim(){const t=dt(512),i=dt(512),n=dt(512),s=t.ctx;s.fillStyle="#c49622",s.fillRect(0,0,512,512),s.fillStyle="#181c20";const o=64;for(let f=-512;f<512*2;f+=o*2)s.beginPath(),s.moveTo(f,512),s.lineTo(f+o,512),s.lineTo(f+o+512,0),s.lineTo(f+512,0),s.closePath(),s.fill();const r=s.getImageData(0,0,512,512),l=i.ctx.createImageData(512,512),c=n.ctx.createImageData(512,512);for(let f=0;f<512;f++)for(let g=0;g<512;g++){const v=(f*512+g)*4,m=$t(g/512,f/512,10,10,3,2111),p=.84+m*.24;r.data[v]=We(r.data[v]*p),r.data[v+1]=We(r.data[v+1]*p),r.data[v+2]=We(r.data[v+2]*p);const M=We((.46+(1-m)*.22)*255);l.data[v]=M,l.data[v+1]=M,l.data[v+2]=M,l.data[v+3]=255;const x=We((.5+(m-.5)*.14)*255);c.data[v]=x,c.data[v+1]=x,c.data[v+2]=x,c.data[v+3]=255}s.putImageData(r,0,0),i.ctx.putImageData(l,0,0),n.ctx.putImageData(c,0,0);const d=this.canvasToTex(t.canvas,!0,2,1),h=this.canvasToTex(i.canvas,!1,2,1),u=this.normalFromHeight(n.canvas,1,2,1);return this.trackMat(new Ue({map:d,roughnessMap:h,normalMap:u,normalScale:new ie(.45,.45),roughness:1,metalness:.3,envMapIntensity:.9}))}buildTripodYellow(){const t=dt(256),i=t.ctx.createImageData(256,256);for(let s=0;s<256;s++)for(let o=0;o<256;o++){const r=(s*256+o)*4,c=.84+$t(o/256,s/256,6,6,3,2179)*.24;i.data[r]=We(196*c),i.data[r+1]=We(146*c),i.data[r+2]=We(34*c),i.data[r+3]=255}t.ctx.putImageData(i,0,0);const n=this.canvasToTex(t.canvas,!0);return this.trackMat(new Ue({map:n,roughness:.56,metalness:.3,envMapIntensity:.85}))}buildRubberTire(){const t=dt(256),i=dt(256);t.ctx.fillStyle="#1b1f24",t.ctx.fillRect(0,0,256,256),i.ctx.fillStyle="#585858",i.ctx.fillRect(0,0,256,256);for(let o=0;o<256;o+=24)for(let r=0;r<256;r+=32)t.ctx.fillStyle="#252a30",t.ctx.fillRect(r+4,o+4,22,14),i.ctx.fillStyle="#d4d4d4",i.ctx.fillRect(r+4,o+4,22,14);const n=this.canvasToTex(t.canvas,!0,4,2),s=this.normalFromHeight(i.canvas,2.4,4,2);return this.trackMat(new Ue({map:n,normalMap:s,normalScale:new ie(1,1),roughness:.86,metalness:.04,envMapIntensity:.5}))}buildOilDrum(){const t=dt(512),i=dt(512),n=dt(512),s=t.ctx.createImageData(512,512),o=i.ctx.createImageData(512,512),r=n.ctx.createImageData(512,512);for(let h=0;h<512;h++){const u=h/512,f=Math.exp(-Math.pow((u-.33)*32,2))+Math.exp(-Math.pow((u-.67)*32,2))+Math.exp(-Math.pow((u-.04)*40,2))+Math.exp(-Math.pow((u-.96)*40,2)),g=Math.exp(-u*2.8);for(let v=0;v<512;v++){const m=v/512,p=(h*512+v)*4,M=$t(m,u,5,5,4,2311),x=$t(m,u,14,14,3,2333),y=$t(m*2.2,u*.2,18,4,3,2347),E=g*Ki(Ot((y-.5)/.22)),b=Ot((M-.58)*2.6+f*.48*Ki(Ot((x-.42)/.25))+E*.42),w=Math.abs(u-.5),P=(x-.5)*.045,_=Ki(Ot((.125+P-w)/.015))*(1-Ki(Ot((x-.66)/.14))*.78);let S=84*(1-_)+148*_,C=34*(1-_)+144*_,L=30*(1-_)+134*_;S=S*(1-b)+82*b,C=C*(1-b)+46*b,L=L*(1-b)+28*b;const I=1-E*.45,U=(.78+M*.28)*I;s.data[p]=We(S*U),s.data[p+1]=We(C*U),s.data[p+2]=We(L*U),s.data[p+3]=255;const N=Ot(.54+b*.22+(1-M)*.08-E*.08),O=We(N*255);o.data[p]=O,o.data[p+1]=O,o.data[p+2]=O,o.data[p+3]=255;const G=We(Ot(.42+f*.5+(M-.5)*.08)*255);r.data[p]=G,r.data[p+1]=G,r.data[p+2]=G,r.data[p+3]=255}}t.ctx.putImageData(s,0,0),i.ctx.putImageData(o,0,0),n.ctx.putImageData(r,0,0),t.ctx.fillStyle="rgba(26, 24, 22, 0.72)",t.ctx.font='bold 24px "Courier New", monospace',t.ctx.fillText("JP-8 // FLAMMABLE",42,264),t.ctx.fillText("JP-8 // FLAMMABLE",298,264);const l=this.canvasToTex(t.canvas,!0),c=this.canvasToTex(i.canvas,!1),d=this.normalFromHeight(n.canvas,2.6);return this.trackMat(new Ue({map:l,roughnessMap:c,normalMap:d,normalScale:new ie(1,1),roughness:1,metalness:.36,envMapIntensity:.72}))}buildWarehouseWindow(e){const n=dt(512,256),s=dt(512,256),o=dt(512,256),r=dt(512,256),l=n.ctx,c=s.ctx,d=o.ctx,h=r.ctx;if(e){const x=l.createRadialGradient(256,61.44,18,256,133.12,317.44);x.addColorStop(0,"#ffdfa8"),x.addColorStop(.38,"#d49a52"),x.addColorStop(.76,"#5c4128"),x.addColorStop(1,"#221c18"),l.fillStyle=x,l.fillRect(0,0,512,256);const y=c.createRadialGradient(512*.5,256*.24,14,512*.5,256*.55,512*.58);y.addColorStop(0,"#ffcf86"),y.addColorStop(.42,"#b97b38"),y.addColorStop(.82,"#3d2714"),y.addColorStop(1,"#0a0806"),c.fillStyle=y,c.fillRect(0,0,512,256)}else{const x=l.createLinearGradient(0,0,0,256);x.addColorStop(0,"#253548"),x.addColorStop(.55,"#172230"),x.addColorStop(1,"#0e151f"),l.fillStyle=x,l.fillRect(0,0,512,256);const y=c.createLinearGradient(0,0,0,256);y.addColorStop(0,"#203347"),y.addColorStop(1,"#080e16"),c.fillStyle=y,c.fillRect(0,0,512,256)}const u=(x,y)=>{x.strokeStyle=y,x.lineWidth=7,x.beginPath(),x.moveTo(0,46),x.lineTo(512,46);for(let b=24;b<512;b+=84)x.moveTo(b,0),x.lineTo(b+42,46),x.lineTo(b+84,0);x.stroke();const E=x.createLinearGradient(0,256*.58,0,256);E.addColorStop(0,"rgba(12, 16, 20, 0.0)"),E.addColorStop(1,"rgba(12, 16, 20, 0.72)"),x.fillStyle=E,x.fillRect(0,256*.58,512,256*.42)};u(l,"rgba(14, 18, 22, 0.58)"),u(c,"rgba(8, 10, 12, 0.75)");const f=gl(e?2707:2729);for(let x=0;x<42;x++){const y=f()*512,E=4+f()*14,b=.05+f()*.14;l.fillStyle=`rgba(14, 18, 24, ${b})`,l.fillRect(y,0,E,256),c.fillStyle=`rgba(0, 0, 0, ${b*1.4})`,c.fillRect(y,0,E,256)}d.fillStyle=e?"#484848":"#3a3a3a",d.fillRect(0,0,512,256),h.fillStyle="#383838",h.fillRect(0,0,512,256);const g=(x,y)=>{x.fillStyle=y,x.fillRect(0,0,512,14),x.fillRect(0,242,512,14),x.fillRect(0,0,14,256),x.fillRect(498,0,14,256),x.fillRect(0,256/2-6,512,12);for(let E=1;E<6;E++){const b=Math.round(E/6*512)-5;x.fillRect(b,0,10,256)}};g(l,"#151c24"),g(c,"#000000"),g(d,"#8c8c8c"),g(h,"#ececec");const v=this.canvasToTex(n.canvas,!0,1,1),m=this.canvasToTex(s.canvas,!0,1,1),p=this.canvasToTex(o.canvas,!1,1,1),M=this.normalFromHeight(r.canvas,2.2,1,1);for(const x of[v,m,p,M])x.wrapS=ki,x.wrapT=ki;return this.trackMat(new Ue({map:v,emissive:new Ke(16777215),emissiveMap:m,emissiveIntensity:e?1.35:.22,roughnessMap:p,normalMap:M,normalScale:new ie(.85,.85),roughness:1,metalness:.25,envMapIntensity:1.1}))}dispose(){for(const e of this.textures)e.dispose();this.textures.length=0;for(const e of this.allMaterials)e.dispose();this.allMaterials.length=0,this.envRT.dispose()}}function g2(a){return new m2(a)}const Vt=22,Hi=6.5,rn=.8;function ln(a,e,t,i,n=2.4){const s=a.attributes.position,o=a.attributes.normal,r=a.attributes.uv;for(let l=0;l<s.count;l++){const c=s.getX(l),d=s.getY(l),h=s.getZ(l),u=Math.abs(o.getX(l)),f=Math.abs(o.getY(l));let g,v;u>.7?(g=(h+i*.5)/n,v=(d+t*.5)/n):f>.7?(g=(c+e*.5)/n,v=(h+i*.5)/n):(g=(c+e*.5)/n,v=(d+t*.5)/n),r.setXY(l,g,v)}return r.needsUpdate=!0,a}function v2(){const e=document.createElement("canvas");e.width=96,e.height=96;const t=e.getContext("2d");if(t){const n=t.createRadialGradient(48,48,0,48,48,48);n.addColorStop(0,"rgba(255, 255, 255, 0.75)"),n.addColorStop(.32,"rgba(220, 232, 248, 0.36)"),n.addColorStop(.7,"rgba(175, 200, 230, 0.08)"),n.addColorStop(1,"rgba(155, 185, 220, 0.0)"),t.fillStyle=n,t.fillRect(0,0,96,96)}const i=new di(e);return i.colorSpace=Lt,i.needsUpdate=!0,i}function x2(){const a=document.createElement("canvas");a.width=128,a.height=128;const e=a.getContext("2d");if(e){const o=e.createImageData(128,128);for(let r=0;r<128;r++){const l=Math.abs(r/127*2-1);for(let c=0;c<128;c++){const d=Math.abs(c/127*2-1),h=Math.max(0,d-.42)/.58,u=Math.max(0,l-.42)/.58,f=Math.min(1,Math.hypot(h,u)),g=Math.pow(1-f,1.9),v=(r*128+c)*4;o.data[v]=6,o.data[v+1]=8,o.data[v+2]=12,o.data[v+3]=Math.round(g*255)}}e.putImageData(o,0,0)}const t=new di(a);t.colorSpace=Lt,t.needsUpdate=!0;const i=document.createElement("canvas");i.width=128,i.height=128;const n=i.getContext("2d");if(n){const o=n.createRadialGradient(64,64,8,64,64,62);o.addColorStop(0,"rgba(5, 7, 11, 1.0)"),o.addColorStop(.48,"rgba(5, 7, 11, 0.72)"),o.addColorStop(.78,"rgba(5, 7, 11, 0.24)"),o.addColorStop(1,"rgba(5, 7, 11, 0.0)"),n.fillStyle=o,n.fillRect(0,0,128,128)}const s=new di(i);return s.colorSpace=Lt,s.needsUpdate=!0,{rectTex:t,roundTex:s}}function y2(){const t=document.createElement("canvas");t.width=512,t.height=512;const i=t.getContext("2d");if(i){i.clearRect(0,0,512,512),i.strokeStyle="rgba(218, 168, 52, 0.56)",i.lineWidth=9;const s=28,o=84,r=(l,c,d,h)=>{i.beginPath(),i.moveTo(l+d*o,c),i.lineTo(l,c),i.lineTo(l,c+h*o),i.stroke()};r(s,s,1,1),r(512-s,s,-1,1),r(s,512-s,1,-1),r(512-s,512-s,-1,-1),i.strokeStyle="rgba(210, 220, 232, 0.24)",i.lineWidth=4,i.setLineDash([18,14]),i.strokeRect(56,56,400,400),i.setLineDash([]),i.fillStyle="rgba(218, 168, 52, 0.42)";for(let l=0;l<2;l++){const c=175+l*54;i.beginPath(),i.moveTo(512/2,c-26),i.lineTo(512/2+64,c+12),i.lineTo(512/2+44,c+26),i.lineTo(512/2,c-2),i.lineTo(512/2-44,c+26),i.lineTo(512/2-64,c+12),i.closePath(),i.fill()}i.fillStyle="rgba(225, 232, 238, 0.52)",i.font='bold 34px "Courier New", monospace',i.textAlign="center",i.fillText("ENTRY // SECTOR 04",512/2,344),i.fillStyle="rgba(218, 168, 52, 0.50)",i.font='bold 20px "Courier New", monospace',i.fillText("LIVE FIRE KILLHOUSE",512/2,378)}const n=new di(t);return n.colorSpace=Lt,n.anisotropy=4,n.needsUpdate=!0,n}function M2(){const t=document.createElement("canvas");t.width=256,t.height=512;const i=t.getContext("2d");if(i){i.clearRect(0,0,256,512),i.fillStyle="rgba(206, 158, 46, 0.36)";for(let s=18;s<488;s+=92)i.fillRect(18,s,10,56),i.fillRect(228,s,10,56);i.fillStyle="rgba(208, 214, 222, 0.24)",i.beginPath(),i.moveTo(256/2,168),i.lineTo(256/2+46,232),i.lineTo(256/2+24,232),i.lineTo(256/2+24,344),i.lineTo(256/2-24,344),i.lineTo(256/2-24,232),i.lineTo(256/2-46,232),i.closePath(),i.fill()}const n=new di(t);return n.colorSpace=Lt,n.anisotropy=4,n.needsUpdate=!0,n}function S2(a,e,t="rgba(224, 166, 46, 0.90)"){const s=document.createElement("canvas");s.width=256,s.height=128;const o=s.getContext("2d");o&&(o.clearRect(0,0,256,128),o.fillStyle="rgba(14, 18, 24, 0.78)",o.fillRect(10,14,236,100),o.fillStyle=t,o.fillRect(10,14,236,6),o.fillRect(10,108,236,4),o.fillStyle="rgba(232, 236, 240, 0.92)",o.font='bold 52px "Courier New", monospace',o.textBaseline="middle",o.fillText(a,22,62),o.fillStyle=t,o.font='bold 24px "Courier New", monospace',o.fillText(e,96,52),o.fillStyle="rgba(195, 206, 218, 0.72)",o.font='bold 14px "Courier New", monospace',o.fillText("CQB // SEC-04",96,82));const r=new di(s);return r.colorSpace=Lt,r.anisotropy=4,r.needsUpdate=!0,r}function _2(a=2.6){const e=new Rn;e.moveTo(-.31,0),e.lineTo(.31,0),e.lineTo(.31,.14),e.lineTo(.19,.34),e.lineTo(.11,1.02),e.lineTo(.08,1.06),e.lineTo(-.08,1.06),e.lineTo(-.11,1.02),e.lineTo(-.19,.34),e.lineTo(-.31,.14),e.closePath();const t=new us(e,{depth:a,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:2,curveSegments:1});t.translate(0,0,-a*.5),t.rotateY(Math.PI/2),t.computeBoundingBox(),t.boundingBox&&t.translate(0,-t.boundingBox.min.y,0),t.computeVertexNormals();const i=t.attributes.position,n=t.attributes.normal,s=t.attributes.uv,o=t.boundingBox?Math.max(.01,t.boundingBox.max.y):1.06;for(let r=0;r<i.count;r++){const l=i.getX(r),c=i.getY(r),d=i.getZ(r),h=n.getX(r),u=c/o,f=Math.abs(h)>.72?(d+.34)/.68:(l+a*.5)/a;s.setXY(r,f,u)}return s.needsUpdate=!0,t}function b2(){const i=new Xe(.64,.22,.36,8,4,5),n=i.attributes.position;for(let s=0;s<n.count;s++){const o=n.getX(s),r=n.getY(s),l=n.getZ(s),c=o/(.64*.5),d=r/(.22*.5),h=l/(.36*.5),u=Math.cos(c*Math.PI*.44),f=Math.cos(h*Math.PI*.42),g=.52+.48*u*f,v=o*(.94+.06*(1-d*d)),m=l*(.86+.14*u)*(.94+.06*(1-d*d));let p=r*g;d<0&&(p=Math.max(p,-.22*.46)),n.setXYZ(s,v,p+.22*.46,m)}return i.computeBoundingBox(),i.boundingBox&&i.translate(0,-i.boundingBox.min.y,0),i.computeVertexNormals(),i}function w2(){const a=[new ie(0,0),new ie(.285,0),new ie(.295,.02),new ie(.282,.04),new ie(.282,.28),new ie(.298,.3),new ie(.282,.32),new ie(.282,.58),new ie(.298,.6),new ie(.282,.62),new ie(.282,.85),new ie(.296,.88),new ie(.278,.89),new ie(.272,.865),new ie(0,.865)],e=new vr(a,22);return e.computeVertexNormals(),e}function Td(a,e,t){return new Pi({transparent:!0,depthWrite:!1,blending:Ri,side:bi,fog:!1,uniforms:{uColor:{value:new Ke(a)},uOpacity:{value:e},uTime:t},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        vec3 toCam = cameraPosition - vWorldPos;
        float camDist = length(toCam);
        vec3 viewDir = camDist > 0.0001 ? (toCam / camDist) : vec3(0.0, 1.0, 0.0);

        // Silky grazing Fresnel falloff so cone silhouette edges completely vanish (NaN-safe)
        float ndv = abs(dot(normalize(vNormalWorld), viewDir));
        float edgeFade = pow(clamp(ndv, 0.0001, 1.0), 2.2);

        // Smooth camera-proximity fade so walking inside a beam never clips harshly
        float camFade = smoothstep(1.2, 4.8, camDist);

        // vUv.y = 1 near lamp head, 0 at ground pool
        float uy = clamp(vUv.y, 0.0001, 1.0);
        float topSoft = smoothstep(1.0, 0.74, uy);
        float bottomFade = smoothstep(0.0, 0.52, uy);
        float intensityBoost = 0.45 + 1.05 * pow(uy, 1.55);

        // Drifting rainy mist striations slicing through the floodlight shaft
        float mist1 = 0.80 + 0.20 * noise(vec2(vUv.x * 5.0 + uTime * 0.14, uy * 3.5 - uTime * 0.24));
        float mist2 = 0.86 + 0.14 * noise(vec2(vUv.x * 10.0 - uTime * 0.18, uy * 6.5 + uTime * 0.16));

        float alpha = uOpacity * edgeFade * camFade * topSoft * bottomFade * intensityBoost * mist1 * mist2;
        if (alpha < 0.002) discard;

        // AdditiveBlending multiplies RGB by alpha automatically — never premultiply RGB by alpha!
        gl_FragColor = vec4(uColor, alpha);
      }
    `})}function T2(a){const e=new Dn(420,48,28),t=new Pi({side:zi,depthWrite:!1,fog:!1,uniforms:{uTime:a},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec3 vDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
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
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * vnoise(p);
          p = rot * p * 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float y = d.y;

        // Horizon base matches linear FogExp2(0x0f1a28) seamlessly so zero horizon seam exists!
        vec3 fogHorizon = vec3(0.005, 0.011, 0.022);
        vec3 zenith = vec3(0.026, 0.058, 0.132);
        vec3 midSky = vec3(0.095, 0.175, 0.295);
        vec3 horizonBlue = vec3(0.16, 0.25, 0.37);
        vec3 urbanAmber = vec3(0.30, 0.18, 0.105);

        float upperT = smoothstep(0.0, 0.62, max(y, 0.0));
        vec3 sky = mix(horizonBlue, mix(midSky, zenith, smoothstep(0.18, 0.88, max(y, 0.0))), upperT);

        // Damp twilight amber-sodium city bounce hugging horizon (NaN-safe)
        vec2 horizVec = vec2(d.x, d.z);
        float horizLen = length(horizVec);
        vec2 horizDir = horizLen > 0.0001 ? (horizVec / horizLen) : vec2(0.0, -1.0);
        float azim = clamp(dot(horizDir, normalize(vec2(0.28, -0.96))) * 0.5 + 0.5, 0.0001, 1.0);
        float horizonGlow = exp(-abs(y - 0.03) * 13.0);
        sky += mix(horizonBlue * 0.25, urbanAmber, pow(azim, 1.7)) * horizonGlow * 0.58;

        // Soft cool moonlight atmospheric halo behind clouds
        vec3 moonDir = normalize(vec3(-0.52, 0.68, 0.51));
        float moonDot = max(dot(d, moonDir), 0.0);
        float moonWide = moonDot > 0.0001 ? pow(moonDot, 10.0) : 0.0;
        float moonCore = moonDot > 0.0001 ? pow(moonDot, 84.0) : 0.0;
        float moonCloud = moonDot > 0.0001 ? pow(moonDot, 4.0) : 0.0;
        sky += vec3(0.25, 0.42, 0.66) * moonWide * 0.78;
        sky += vec3(0.46, 0.65, 0.90) * moonCore * 0.64;

        // Procedural drifting twilight overcast cloud wisps
        if (y > 0.01) {
          vec2 cloudUv = d.xz / (y + 0.24) * 1.45;
          cloudUv += vec2(uTime * 0.012, -uTime * 0.007);
          float c1 = fbm(cloudUv * 1.3);
          float c2 = fbm(cloudUv * 2.7 - vec2(uTime * 0.018, 0.0));
          float cloudMask = smoothstep(0.40, 0.76, c1 * 0.68 + c2 * 0.32) * smoothstep(0.01, 0.20, y);

          vec3 cloudDark = vec3(0.068, 0.112, 0.180);
          vec3 cloudLit = vec3(0.22, 0.32, 0.46) + vec3(0.22, 0.16, 0.10) * horizonGlow;
          vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.32, 0.84, c2 + moonCloud * 0.42));
          sky = mix(sky, cloudCol, cloudMask * 0.76);
        }

        // Smooth blend into FogExp2 color right at y <= 0.025 so ground disc meets sky cleanly
        float fogBlend = 1.0 - smoothstep(-0.04, 0.055, y);
        sky = mix(sky, fogHorizon, fogBlend * 0.82);

        gl_FragColor = vec4(sky, 1.0);
      }
    `}),i=new z(e,t);return i.frustumCulled=!1,i.renderOrder=-10,{mesh:i,geo:e,mat:t}}function E2(a,e){const t=g2(e),i=t.materials;a.environment=t.envMap,a.environmentIntensity=.85,a.background=new Ke(989736),a.fog=new Oc(989736,.0145);const n=new nt;n.name="KillhouseMap",a.add(n);const s=[],o=[],r=[],l=[],c=[],d={value:0},h=F=>(r.push(F),F),u=F=>(l.push(F),F),f=F=>(c.push(F),F),g=(F,X,q=!0,K=!0)=>(F.userData.surface=X,F.castShadow=q,F.receiveShadow=K,o.push(F),F),v=(F,X,q,K,ne,ve,pe,Ge,ot,je)=>{let mt=je?.geo;if(!mt){const gt=new Xe(X,q,K);je?.tileMeters!==void 0&&ln(gt,X,q,K,je.tileMeters),mt=h(gt)}const Mt=new z(mt,Ge);return Mt.position.set(ne,ve,pe),g(Mt,ot,je?.castShadow??!0,je?.receiveShadow??!0),F.add(Mt),je?.collider!==!1&&s.push({box:new Fn(new T(ne-X*.5,ve-q*.5,pe-K*.5),new T(ne+X*.5,ve+q*.5,pe+K*.5)),surface:ot,blocksBullets:!0,blocksMovement:!0,tag:je?.tag}),Mt},m=(F,X,q,K,ne,ve,pe,Ge)=>{s.push({box:new Fn(new T(F,X,q),new T(K,ne,ve)),surface:pe,blocksBullets:!0,blocksMovement:!0,tag:Ge})},{rectTex:p,roundTex:M}=x2();f(p),f(M);const x=u(new hi({map:p,transparent:!0,opacity:.44,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),y=u(new hi({map:M,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),E=h(new jt(1,1));E.rotateX(-Math.PI/2);const b=(F,X,q,K,ne=0)=>{const ve=new z(E,x);ve.position.set(F,.004,X),ve.rotation.y=ne,ve.scale.set(q,1,K),ve.renderOrder=1,n.add(ve)},w=(F,X,q)=>{const K=new z(E,y);K.position.set(F,.004,X),K.scale.set(q,1,q),K.renderOrder=1,n.add(K)},P=T2(d);h(P.geo),u(P.mat),n.add(P.mesh);const _=new nt;n.add(_);const S=u(new Ue({color:1450545,roughness:.9,metalness:.12})),C=u(new Ue({color:1846078,roughness:.9,metalness:.15})),L=u(new Ue({color:15122058,emissive:new Ke(14064468),emissiveIntensity:.48,roughness:.5})),I=[],U=F=>{const X=u(i.emissiveRed.clone());return X.userData.phase=F,I.push(X),X},N=[[-74,-42,24,15,20,!0],[-52,-48,22,14,18,!1],[-30,-56,26,17,18,!0],[-4,-62,30,16,18,!1],[28,-56,26,15,18,!0],[54,-46,22,16,20,!1],[-48,-84,28,23,22,!1],[16,-88,28,24,22,!1],[60,-80,26,22,22,!1],[-52,-18,22,15,24,!0],[-58,12,20,18,26,!1],[-54,42,24,14,22,!0],[-86,-12,28,22,32,!1],[-84,28,26,21,30,!1],[54,-18,22,16,22,!0],[58,12,24,19,26,!1],[52,42,24,15,20,!0],[88,-6,28,23,30,!1],[84,34,26,21,26,!1],[-28,56,28,16,20,!1],[6,58,32,17,18,!0],[38,54,26,14,20,!1],[-12,88,34,24,24,!1],[34,86,28,22,22,!1]],O=u(new Ue({color:2505300,roughness:.78,metalness:.22})),G=u(new Ue({color:6465732,emissive:new Ke(3832985),emissiveIntensity:.55,roughness:.35})),B=u(new Ue({color:15119474,emissive:new Ke(13206588),emissiveIntensity:.48,roughness:.4})),j=h(new Xe(1,1,1)),re=h(new jt(1.5,.52)),oe=h(new Qt(.45,.58,1,10)),we=h(new jt(1,.48));N.forEach(([F,X,q,K,ne,ve],pe)=>{const Ge=new z(j,pe%2===0?S:C);Ge.scale.set(q,K,ne),Ge.position.set(F,K*.5-.1,X),_.add(Ge);const ot=new z(j,O);ot.scale.set(q+.35,.42,ne+.35),ot.position.set(F,K+.11,X),_.add(ot);const je=Math.min(2.4,K*.14),mt=new z(j,C);mt.scale.set(q*.34,je,ne*.38),mt.position.set(F+q*.14,K+je*.5,X),_.add(mt);const Mt=new z(j,O);if(Mt.scale.set(q*.18,1.35,ne*.18),Mt.position.set(F-q*.24,K+.68,X+(pe%2===0?ne*.16:-ne*.16)),_.add(Mt),pe%2===0){const gt=4.2+pe%3*1.4,qe=new z(oe,O);qe.scale.set(1,gt,1),qe.position.set(F-q*.32,K+gt*.5,X-ne*.18),_.add(qe)}if(Math.hypot(F,X)<88){const gt=q*.44,qe=1.45,Je=2.6,tt=new z(j,S);tt.scale.set(gt,qe,Je),tt.position.set(F-q*.06,K+qe*.5,X+(X<0?ne*.2:-ne*.2)),_.add(tt);const ct=new z(we,pe%3===0?B:G);ct.scale.set(gt*.88,1,1);const rt=X<0;ct.position.set(F-q*.06,K+qe*.62,X+(rt?ne*.2+Je*.52:-ne*.2-Je*.52)),ct.rotation.y=rt?0:Math.PI,_.add(ct)}if(ve&&Math.hypot(F,X)<75){const gt=Math.min(9.5,K*.52),qe=Math.abs(F)>Math.abs(X),Je=qe?F<0?1:-1:X<0?1:-1,tt=qe?Je>0?Math.PI/2:-Math.PI/2:Je>0?0:Math.PI;for(let ct=-1;ct<=1;ct++){const rt=new z(re,L);qe?rt.position.set(F+Je*(q*.5+.08),gt,X+ct*2.6):rt.position.set(F+ct*2.6,gt,X+Je*(ne*.5+.08)),rt.rotation.y=tt,_.add(rt)}}});const Fe=h(new Qt(4.2,4.2,16,16));for(const[F,X,q]of[[-46,-34,15],[-55,-32,17],[48,-32,14],[56,-28,16]]){const K=new z(Fe,C);K.scale.set(1,q/16,1),K.position.set(F,q*.5-.1,X),_.add(K)}{const q=new nt;q.position.set(-44,0,-4),_.add(q);const K=new z(h(new Qt(3.4,3.4,6.2,16)),C);K.position.y=22.5,q.add(K);const ne=new z(h(new Xc(3.6,2.2,16)),S);ne.position.y=26.7,q.add(ne);const ve=h(new Qt(.18,.24,20.4,6));for(let pe=0;pe<4;pe++){const Ge=pe/4*Math.PI*2+Math.PI*.25,ot=new z(ve,S);ot.position.set(Math.cos(Ge)*2.4,10,Math.sin(Ge)*2.4),ot.rotation.z=Math.cos(Ge)*.08,ot.rotation.x=-Math.sin(Ge)*.08,q.add(ot)}}const Y=h(new Qt(.09,.15,1,6)),se=h(new Xe(1,.11,.11)),ce=h(new Qt(.95,.85,.48,14)),me=h(new Dn(.32,10,8)),be=(F,X,q,K)=>{const ne=new nt;ne.position.set(F,0,X),_.add(ne);const ve=2.05,pe=.48,Ge=ve-pe,ot=Math.hypot(q,Ge*Math.SQRT2),je=Math.atan2(Ge,q),mt=[[-1,-1],[1,-1],[-1,1],[1,1]];for(const[rt,pt]of mt){const xt=new z(Y,C);xt.scale.set(1,ot,1),xt.position.set(rt*(ve+pe)*.5,q*.5,pt*(ve+pe)*.5),xt.rotation.z=rt*je,xt.rotation.x=-pt*je,ne.add(xt)}const Mt=Math.max(6,Math.round(q/5.2));for(let rt=1;rt<=Mt;rt++){const pt=rt/Mt,xt=pt*q,li=ve*(1-pt)+pe*pt,ni=li*2,Ai=(rt-1)/Mt,vn=(pt+Ai)*.5*q,xn=ve*(1-(pt+Ai)*.5)+pe*((pt+Ai)*.5),Ta=q/Mt,Ea=Math.hypot(xn*2,Ta),ao=Math.atan2(Ta,xn*2);for(const oo of[-1,1]){const Ir=new z(se,S);Ir.scale.set(ni,1,1),Ir.position.set(0,xt,oo*li),ne.add(Ir);const ro=new z(se,S);ro.scale.set(ni,1,1),ro.rotation.y=Math.PI/2,ro.position.set(oo*li,xt,0),ne.add(ro);const lo=new z(se,S);lo.scale.set(Ea,.72,.72),lo.position.set(0,vn,oo*xn),lo.rotation.z=rt%2===0?ao:-ao,ne.add(lo);const Aa=new z(se,S);Aa.scale.set(Ea,.72,.72),Aa.rotation.y=Math.PI/2,Aa.position.set(oo*xn,vn,0),Aa.rotation.x=rt%2===0?ao:-ao,ne.add(Aa)}}const gt=new z(j,C);gt.scale.set(pe*3.1,.22,pe*3.1),gt.position.y=q*.86,ne.add(gt);const qe=new z(ce,C),Je=Math.atan2(-F,-X);qe.position.set(Math.sin(Je)*.85,q*.78,Math.cos(Je)*.85),qe.rotation.set(Math.PI/2,0,-Je),ne.add(qe);const tt=new z(Y,C);tt.scale.set(.65,3.6,.65),tt.position.y=q+1.8,ne.add(tt);const ct=new z(me,U(K));ct.position.y=q+3.7,ne.add(ct)};be(-36,-46,44,0),be(28,-50,48,1.7),be(-50,8,38,3.1),be(48,-14,42,4.5);const Me=h(new jt(44.4,44.4)),Ae=new z(Me,i.wetAsphalt);Ae.rotation.x=-Math.PI/2,Ae.position.y=0,g(Ae,"asphalt",!1,!0),n.add(Ae),m(-23,-1,-23,23,0,23,"asphalt","ground");const it=h(new Wc(380,48)),ee=new z(it,i.outerTarmac);ee.rotation.x=-Math.PI/2,ee.position.y=-.05,ee.receiveShadow=!1,n.add(ee);const ae=f(y2()),k=u(new Ue({map:ae,transparent:!0,roughness:.45,metalness:.04,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),Le=new z(h(new jt(5.4,4.2)),k);Le.rotation.x=-Math.PI/2,Le.position.set(0,.008,16.2),Le.receiveShadow=!0,n.add(Le);const xe=f(M2()),Te=u(new Ue({map:xe,transparent:!0,opacity:.44,roughness:.56,metalness:.04,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),ye=(F,X,q,K,ne=0)=>{const ve=new z(h(new jt(q,K)),Te);ve.rotation.x=-Math.PI/2,ve.rotation.z=ne,ve.position.set(F,.007,X),ve.receiveShadow=!0,n.add(ve)};ye(-.35,10.6,2.3,3.4,0),ye(.4,-6.8,2.5,3.4,0),ye(-9.4,1.4,2.2,3.8,.08),ye(13.2,9.2,2.2,3.6,0);const $e=u(new Ue({color:263688,roughness:.96,metalness:0})),Ce=h(new Xe(1.26,.014,.84)),D=h(new Xe(1.12,.012,.7)),R=h(new Xe(.055,.016,.7)),Z=h(new Xe(1.14,.015,.05)),de=[[-.6,8.2],[.4,1.4],[-5.4,4.8],[5.8,-1.2],[0,-13.6],[-10.2,-9.4]];for(const[F,X]of de){const q=new nt;q.position.set(F,0,X),n.add(q);const K=new z(Ce,i.darkSteel);K.position.y=.004,K.receiveShadow=!0,q.add(K);const ne=new z(D,$e);ne.position.y=.007,q.add(ne);const ve=new z(Z,i.metalGrate);ve.position.y=.011,ve.receiveShadow=!0,q.add(ve);for(let pe=-.48;pe<=.49;pe+=.12){const Ge=new z(R,i.metalGrate);Ge.position.set(pe,.012,0),Ge.receiveShadow=!0,q.add(Ge)}}const he=new nt;n.add(he);const le=Vt*2+rn;v(he,le,Hi,rn,0,Hi*.5,-Vt,i.concreteWall,"concrete",{tag:"wall_north",tileMeters:3.4}),v(he,le,Hi,rn,0,Hi*.5,Vt,i.concreteWall,"concrete",{tag:"wall_south",tileMeters:3.4}),v(he,rn,Hi,le,-Vt,Hi*.5,0,i.concreteWall,"concrete",{tag:"wall_west",tileMeters:3.4}),v(he,rn,Hi,le,Vt,Hi*.5,0,i.concreteWall,"concrete",{tag:"wall_east",tileMeters:3.4});const Ye=h(new Xe(6.4,3.6,.08)),Ee=(F,X,q,K,ne=1,ve=1)=>{const pe=new z(Ye,i.concreteWallMarked);pe.position.set(F,X,q),pe.rotation.y=K,pe.scale.set(ne,ve,1),g(pe,"concrete",!1,!0),he.add(pe)};Ee(0,2.35,-Vt+rn*.5+.04,0),Ee(-Vt+rn*.5+.04,2.35,-8.2,Math.PI/2),Ee(Vt-rn*.5-.04,2.35,-10.5,-Math.PI/2);const Ie=h(ln(new Xe(le+.4,.32,rn+.24),le+.4,.32,rn+.24,3)),ft=h(ln(new Xe(rn+.24,.32,le+.4),rn+.24,.32,le+.4,3));for(const F of[-Vt,Vt]){const X=new z(Ie,i.concreteWall);X.position.set(0,Hi+.16,F),g(X,"concrete",!0,!0),he.add(X)}for(const F of[-Vt,Vt]){const X=new z(ft,i.concreteWall);X.position.set(F,Hi+.16,0),g(X,"concrete",!0,!0),he.add(X)}const J=[];for(let F=-16.5;F<=16.5;F+=5.5)J.push({x:F,z:-Vt+.58,ry:0}),J.push({x:F,z:Vt-.58,ry:Math.PI}),J.push({x:-Vt+.58,z:F,ry:Math.PI/2}),J.push({x:Vt-.58,z:F,ry:-Math.PI/2});const _e=h(ln(new Xe(.56,Hi,.42),.56,Hi,.42,3)),ke=new Qn(_e,i.concreteWall,J.length),Qe=h(new Xe(.08,1.35,.08)),fe=new Qn(Qe,i.darkSteel,J.length),Ve=new Bt;J.forEach((F,X)=>{Ve.position.set(F.x,Hi*.5,F.z),Ve.rotation.set(0,F.ry,0),Ve.scale.set(1,1,1),Ve.updateMatrix(),ke.setMatrixAt(X,Ve.matrix),Ve.position.set(F.x,Hi+.72,F.z),Ve.rotation.set(0,F.ry,0),Ve.rotateX(.42),Ve.updateMatrix(),fe.setMatrixAt(X,Ve.matrix)}),ke.instanceMatrix.needsUpdate=!0,fe.instanceMatrix.needsUpdate=!0,g(ke,"concrete",!0,!0),g(fe,"metal",!1,!1),he.add(ke,fe);const ht=h(new Qt(.011,.011,43.2,5));ht.rotateZ(Math.PI/2);const _t=h(new Qt(.011,.011,43.2,5));_t.rotateX(Math.PI/2);for(let F=0;F<3;F++){const X=.25+F*.34,q=Hi+.24+X*1.15,K=.58+X*.52,ne=new z(ht,i.darkSteel);ne.position.set(0,q,-Vt+K),he.add(ne);const ve=new z(ht,i.darkSteel);ve.position.set(0,q,Vt-K),he.add(ve);const pe=new z(_t,i.darkSteel);pe.position.set(-Vt+K,q,0),he.add(pe);const Ge=new z(_t,i.darkSteel);Ge.position.set(Vt-K,q,0),he.add(Ge)}const W=h(new Qt(.045,.045,42.8,8));W.rotateZ(Math.PI/2);const ge=h(new Qt(.045,.045,42.8,8));ge.rotateX(Math.PI/2);for(const F of[2.45,5.15]){const X=new z(W,i.darkSteel);X.position.set(0,F,-Vt+.48),he.add(X);const q=new z(ge,i.darkSteel);q.position.set(-Vt+.48,F,0),he.add(q);const K=new z(ge,i.darkSteel);K.position.set(Vt-.48,F,0),he.add(K)}const te=new nt;n.add(te);const ue=new z(h(ln(new Xe(44.8,7.2,1.2),44.8,7.2,1.2,4)),i.corrugatedNavy);ue.position.set(0,6.5+3.6,-Vt-.55),g(ue,"metal",!0,!0),te.add(ue);const ze=new z(h(new Xe(45.4,.45,1.6)),i.darkSteel);ze.position.set(0,13.85,-Vt-.55),te.add(ze);const De=h(new Xe(.32,7.2,.42));for(let F=-21;F<=21;F+=7){const X=new z(De,i.darkSteel);X.position.set(F,10.1,-Vt+.08),g(X,"metal",!0,!0),te.add(X)}const st=h(new Xe(5.72,1.62,.24)),Gt=h(new Xe(5.96,.14,.46)),ai=h(new Xe(5.88,.12,.36)),Pt=h(new jt(5.44,1.38)),Ei=[{x:-14,lit:!0},{x:-7,lit:!1},{x:0,lit:!0},{x:7,lit:!1},{x:14,lit:!0}];for(const F of Ei){const X=new z(st,i.darkSteel);X.position.set(F.x,11.05,-Vt+.05),te.add(X);const q=new z(Gt,i.darkSteel);q.position.set(F.x,11.92,-Vt+.2),te.add(q);const K=new z(ai,i.darkSteel);K.position.set(F.x,10.2,-Vt+.16),te.add(K);const ne=new z(Pt,F.lit?i.warehouseWindowLit:i.warehouseWindowDim);ne.position.set(F.x,11.05,-Vt+.185),te.add(ne)}const Ni=[[-13,3.6,1.8,2.4],[-2.5,4.4,2.2,2.8],[11,3.8,1.7,2.2]];for(const[F,X,q,K]of Ni){const ne=new z(h(new Xe(X,q,K)),i.darkSteel);ne.position.set(F,14.05+q*.5,-Vt-.6),te.add(ne)}const mi=new Ap(8037590,1.45);mi.position.set(-26,36,18),mi.castShadow=!0,mi.shadow.mapSize.set(2048,2048),mi.shadow.camera.left=-26,mi.shadow.camera.right=26,mi.shadow.camera.top=26,mi.shadow.camera.bottom=-26,mi.shadow.camera.near=6,mi.shadow.camera.far=92,mi.shadow.bias=-4e-4,mi.shadow.normalBias=.025,n.add(mi),n.add(mi.target);const pn=new _p(5139601,1711652,.65);n.add(pn);const Vi=h(ln(new Xe(1.5,.85,1.5),1.5,.85,1.5,2)),sn=h(new Xe(1.54,.16,1.54)),an=h(new Qt(.065,.095,11.4,8)),$i=h(new Xe(.62,.06,.06)),En=h(new Xe(.62,.42,.36)),Bn=h(new jt(.54,.34)),Ze=h(new Qt(.55,7.6,19.2,24,1,!0));Ze.translate(0,-9.6,0);const Rt=u(Td(16763522,.092,d)),Jt=h(new Dn(.14,10,8)),oi=[{pos:[-19.2,-19.2],aim:[-3,0,-4.5],intensity:135,castShadow:!0,color:16761981},{pos:[19.2,-19.2],aim:[3.5,0,-4.5],intensity:110,castShadow:!1,color:16764815},{pos:[-19.2,19.2],aim:[-3.5,0,6.5],intensity:100,castShadow:!1,color:16763010},{pos:[19.8,19.8],aim:[3,0,6.5],intensity:100,castShadow:!1,color:16766364}],It=new T(0,-1,0),gi=new T;oi.forEach((F,X)=>{const[q,K]=F.pos,ne=new nt;ne.position.set(q,0,K),n.add(ne);const ve=new z(Vi,i.concreteWall);ve.position.y=.425,g(ve,"concrete",!0,!0),ne.add(ve),b(q,K,2.2,2.2,0);const pe=new z(sn,i.hazardTrim);pe.position.y=.72,g(pe,"metal",!1,!0),ne.add(pe),m(q-.78,0,K-.78,q+.78,12.6,K+.78,"metal",`tower_${X}`);const Ge=[[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]];for(const[tt,ct]of Ge){const rt=new z(an,i.darkSteel);rt.position.set(tt,.85+5.7,ct),g(rt,"metal",!0,!0),ne.add(rt)}for(let tt=2;tt<=11.5;tt+=1.9){const ct=new z($i,i.darkSteel);ct.position.set(0,tt,.28),ne.add(ct);const rt=new z($i,i.darkSteel);rt.position.set(0,tt,-.28),ne.add(rt);const pt=new z($i,i.darkSteel);pt.rotation.y=Math.PI/2,pt.position.set(.28,tt,0),ne.add(pt);const xt=new z($i,i.darkSteel);xt.rotation.y=Math.PI/2,xt.position.set(-.28,tt,0),ne.add(xt)}const ot=new nt;ot.position.set(0,12.25,0);const je=new T(F.aim[0],F.aim[1],F.aim[2]),mt=new T(q,12.25,K);ot.rotation.y=Math.atan2(je.x-q,je.z-K),ne.add(ot);const Mt=new z(h(new Xe(2.75,.14,.18)),i.darkSteel);ot.add(Mt);for(const tt of[-1.05,-.35,.35,1.05]){const ct=new nt;ct.position.set(tt,.18,.14),ct.rotation.x=.56,ot.add(ct);const rt=new z(En,i.darkSteel);ct.add(rt);const pt=new z(Bn,i.emissiveWarm);pt.position.z=.186,ct.add(pt)}const gt=new z(Jt,U(X*1.3+.5));gt.position.set(0,12.75,0),ne.add(gt);const qe=new wp(F.color,F.intensity,46,Math.PI*.34,.66,1.32);qe.position.copy(mt),qe.target.position.copy(je),F.castShadow&&(qe.castShadow=!0,qe.shadow.mapSize.set(1024,1024),qe.shadow.camera.near=2,qe.shadow.camera.far=48,qe.shadow.bias=-5e-4,qe.shadow.normalBias=.03),n.add(qe),n.add(qe.target),gi.subVectors(je,mt).normalize();const Je=new z(Ze,Rt);Je.position.copy(mt).addScaledVector(gi,.35),Je.quaternion.setFromUnitVectors(It,gi),Je.renderOrder=4,n.add(Je)});const Ht=new nt;n.add(Ht);const Ne=-7.2,Pe=3.2,A=25,V=2.6;v(Ht,A,.16,V,0,Pe-.08,Ne,i.metalGrate,"metal",{tag:"catwalk_deck"});const $=h(new Xe(A+.2,.38,.16)),Q=h(new Xe(10.6,.14,.02));for(const F of[-1,1]){const X=Ne+F*(V*.5+.06),q=new z($,i.darkSteel);q.position.set(0,Pe-.16,X),g(q,"metal",!0,!0),Ht.add(q);const K=new z(Q,i.hazardTrim);K.position.set(0,Pe-.26,X+F*.09),Ht.add(K);const ne=new z(h(new Xe(A,.065,.065)),i.darkSteel);ne.position.set(0,Pe+1.08,X),g(ne,"metal",!0,!1),Ht.add(ne);const ve=new z(h(new Xe(A,.05,.05)),i.darkSteel);ve.position.set(0,Pe+.56,X),Ht.add(ve);const pe=new z(h(new Xe(A,.14,.04)),i.darkSteel);pe.position.set(0,Pe+.08,X-F*.02),Ht.add(pe)}const H=h(new Xe(.06,1.12,.06)),Se=[];for(let F=-12;F<=12.01;F+=2)Se.push(F);const Re=new Qn(H,i.darkSteel,Se.length*2);let Oe=0;for(const F of Se)for(const X of[-1,1])Ve.position.set(F,Pe+.56,Ne+X*(V*.5+.06)),Ve.rotation.set(0,0,0),Ve.scale.set(1,1,1),Ve.updateMatrix(),Re.setMatrixAt(Oe++,Ve.matrix);Re.instanceMatrix.needsUpdate=!0,g(Re,"metal",!0,!0),Ht.add(Re);const He=h(ln(new Xe(.68,.32,.68),.68,.32,.68,1.4)),et=h(new Xe(.12,1.45,.12)),ut=[-11.8,-5.4,5.4,11.8];for(const F of ut){for(const q of[-1,1]){const K=Ne+q*(V*.5-.16),ne=new z(He,i.concreteWall);ne.position.set(F,.16,K),g(ne,"concrete",!0,!0),Ht.add(ne),w(F,K,1.15),v(Ht,.28,Pe-.16,.28,F,(Pe-.16)*.5,K,i.darkSteel,"metal",{tag:"catwalk_pillar"});const ve=new z(et,i.darkSteel),pe=F<0?1:-1;ve.position.set(F+pe*.52,Pe-.72,K),ve.rotation.z=pe*.76,Ht.add(ve)}const X=new z(h(new Xe(.24,.28,V)),i.darkSteel);X.position.set(F,Pe-.24,Ne),Ht.add(X)}const at=h(new Xe(1.45,.08,.36)),Et=h(new Xe(.1,.24,5.75));for(const F of[-11.8,11.8]){for(let q=0;q<12;q++){const K=(q+.5)/12,ne=new z(at,i.metalGrate);ne.position.set(F,Pe*(1-K),Ne-V*.5-.2-K*4.5),g(ne,"metal",!0,!0),Ht.add(ne)}for(const q of[-.72,.72]){const K=new z(Et,i.darkSteel);K.position.set(F+q,Pe*.5,Ne-V*.5-2.45),K.rotation.x=Math.atan2(Pe,4.5),g(K,"metal",!0,!0),Ht.add(K)}m(F-.8,0,Ne-V*.5-4.7,F+.8,2.2,Ne-V*.5,"metal","catwalk_stair")}const At=h(new Qt(.16,2.5,3.1,16,1,!0));At.translate(0,-1.55,0);const ii=u(Td(16765586,.085,d));for(const F of[-2.8,2.8]){const X=new z(h(new Qt(.14,.28,.24,12)),i.darkSteel);X.position.set(F,Pe-.28,Ne),Ht.add(X);const q=new z(h(new Dn(.11,10,8)),i.emissiveWarm);q.position.set(F,Pe-.39,Ne),Ht.add(q);const K=new z(At,ii);K.position.set(F,Pe-.36,Ne),K.renderOrder=4,Ht.add(K)}const Yt=new kn(16764813,26,18,1.55);Yt.position.set(0,Pe-.55,Ne),n.add(Yt);const Ct=h(new Xe(.24,.24,.24)),lt=h(new Qt(.022,.022,2.38,8)),vi=h(new jt(2.1,1.05));{const pe=new nt;pe.position.set(-14.6,0,1.4),pe.rotation.y=-.24,n.add(pe),b(-14.6,1.4,2.52+.9,10.4+.9,-.24);const Ge=h(ln(new Xe(2.52-.08,2.66-.14,10.4-.08),2.52-.08,2.66-.14,10.4-.08,2.8)),ot=new z(Ge,i.corrugatedOlive);ot.position.y=2.66*.5,g(ot,"metal",!0,!0),pe.add(ot);const je=new z(vi,i.containerStencilDecal);je.rotation.y=Math.PI/2,je.position.set(2.52*.5-.025,1.65,2.2),pe.add(je);const mt=h(new Xe(.14,.16,10.4)),Mt=h(new Xe(2.52,.16,.14)),gt=h(new Xe(.16,2.66,.16));for(const rt of[.08,2.66-.08]){for(const pt of[-2.52*.5+.07,2.52*.5-.07]){const xt=new z(mt,i.darkSteel);xt.position.set(pt,rt,0),g(xt,"metal",!0,!0),pe.add(xt)}for(const pt of[-10.4*.5+.07,10.4*.5-.07]){const xt=new z(Mt,i.darkSteel);xt.position.set(0,rt,pt),pe.add(xt)}}for(const rt of[-2.52*.5+.08,2.52*.5-.08])for(const pt of[-10.4*.5+.08,10.4*.5-.08]){const xt=new z(gt,i.darkSteel);xt.position.set(rt,2.66*.5,pt),pe.add(xt);for(const li of[.12,2.66-.12]){const ni=new z(Ct,i.darkSteel);ni.position.set(rt,li,pt),pe.add(ni)}}for(const rt of[-10.4*.5-.015,10.4*.5+.015])for(const pt of[-.72,-.26,.26,.72]){const xt=new z(lt,i.darkSteel);xt.position.set(pt,2.66*.5,rt),pe.add(xt)}const qe=4,Je=10.4/qe,tt=Math.cos(-.24),ct=Math.sin(-.24);for(let rt=0;rt<qe;rt++){const pt=-5.2+(rt+.5)*Je,xt=-14.6+pt*ct,li=1.4+pt*tt,ni=2.52*.5*Math.abs(tt)+Je*.5*Math.abs(ct),Ai=2.52*.5*Math.abs(ct)+Je*.5*Math.abs(tt);m(xt-ni,0,li-Ai,xt+ni,2.66,li+Ai,"metal","container_west")}}let kt;const Xi=u(i.emissiveCool.clone());{const pe=new nt;pe.position.set(13.2,0,1),n.add(pe),b(13.2,1,2.62+.9,11+.8,0);const Ge=h(ln(new Xe(.14,2.72-.16,11),.14,2.72-.16,11,2.8)),ot=new z(Ge,i.corrugatedNavy);ot.position.set(-2.62*.5+.14*.5,2.72*.5,0),g(ot,"metal",!0,!0),pe.add(ot);const je=new z(Ge,i.corrugatedNavy);je.position.set(2.62*.5-.14*.5,2.72*.5,0),g(je,"metal",!0,!0),pe.add(je);const mt=new z(vi,i.containerStencilDecal);mt.rotation.y=-Math.PI/2,mt.position.set(-2.62*.5-.015,1.68,2.4),pe.add(mt);const Mt=h(ln(new Xe(2.62,.14,11),2.62,.14,11,2.8)),gt=new z(Mt,i.corrugatedNavy);gt.position.set(0,2.72-.07,0),g(gt,"metal",!0,!0),pe.add(gt);const qe=new z(h(new Xe(2.62-.14*2,.06,11)),i.containerWoodFloor);qe.position.set(0,.03,0),g(qe,"wood",!1,!0),pe.add(qe);for(const pt of[-11*.5+.08,11*.5-.08]){const xt=new z(h(new Xe(2.68,.2,.18)),i.darkSteel);xt.position.set(0,2.72-.1,pt),pe.add(xt);for(const li of[-2.62*.5+.08,2.62*.5-.08]){const ni=new z(h(new Xe(.18,2.72,.18)),i.darkSteel);ni.position.set(li,2.72*.5,pt),pe.add(ni);for(const Ai of[.12,2.72-.12]){const vn=new z(Ct,i.darkSteel);vn.position.set(li,Ai,pt),pe.add(vn)}}}const Je=h(ln(new Xe(1.16,2.72-.26,.09),1.16,2.72-.26,.09,2.6)),tt=(pt,xt,li,ni)=>{const Ai=new nt;Ai.position.set(pt,2.72*.5,xt),Ai.rotation.y=li,pe.add(Ai);const vn=new z(Je,i.corrugatedNavy);vn.position.set(ni*.58,0,0),g(vn,"metal",!0,!0),Ai.add(vn);const xn=new z(lt,i.darkSteel);xn.position.set(ni*.96,0,.06),Ai.add(xn)};tt(-2.62*.5+.05,11*.5,2.15,1),tt(2.62*.5-.05,11*.5,-2.15,-1),tt(-2.62*.5+.05,-11*.5,-2.15,1),tt(2.62*.5-.05,-11*.5,2.15,-1);const ct=new z(h(new Xe(.28,.08,1.85)),i.darkSteel);ct.position.set(0,2.72-.18,0),pe.add(ct);const rt=new z(h(new Qt(.038,.038,1.68,10)),Xi);rt.rotation.x=Math.PI/2,rt.position.set(0,2.72-.25,0),pe.add(rt),kt=new kn(8119551,22,16,1.55),kt.position.set(13.2,2.72-.42,1),n.add(kt),m(13.2-2.62*.5,0,1-11*.5,13.2-2.62*.5+.14+.04,2.72,1+11*.5,"metal","container_east_w"),m(13.2+2.62*.5-.14-.04,0,1-11*.5,13.2+2.62*.5,2.72,1+11*.5,"metal","container_east_e"),m(13.2-2.62*.5,2.72-.16,1-11*.5,13.2+2.62*.5,2.72,1+11*.5,"metal","container_east_roof")}const fi=new nt;n.add(fi);const bt=(F,X,q,K,ne,ve,pe,Ge=0,ot="killhouse_wall")=>{const mt=Math.abs(q-F)>=Math.abs(K-X),Mt=mt?Math.abs(q-F):.24,gt=mt?.24:Math.abs(K-X),qe=(F+q)*.5,Je=(X+K)*.5,tt=Ge+ne*.5;v(fi,Mt,ne,gt,qe,tt,Je,ve,pe,{tag:ot,tileMeters:2.4});const ct=new z(h(new Xe(Mt+.04,.08,gt+.04)),i.darkSteel);if(ct.position.set(qe,Ge+ne+.04,Je),fi.add(ct),Ge===0&&ne>1.2){const rt=h(ln(new Xe(Mt+.04,.24,gt+.04),Mt+.04,.24,gt+.04,2.4)),pt=new z(rt,i.concreteWall);pt.position.set(qe,.12,Je),g(pt,"concrete",!0,!0),fi.add(pt),b(qe,Je,Mt+.55,gt+.55,0)}},is=(F,X,q,K)=>{const ne=new z(h(new Xe(.18,.28,.14)),i.darkSteel);ne.position.set(F,X,q),fi.add(ne);const ve=new z(h(new Dn(.075,10,8)),i.emissiveRed);ve.position.set(F,X,q),fi.add(ve);{const pe=new kn(16730660,9,10.5,1.75);pe.position.set(F,X-.05,q),n.add(pe)}},ei=h(new Xe(.62,1.18,.025)),qi=h(new Xe(.68,.05,.04)),yi=(F,X,q,K)=>{const ne=new nt;ne.position.set(F,X,q),ne.rotation.y=K,fi.add(ne);const ve=new z(ei,i.targetBoard);g(ve,"wood",!0,!0),ne.add(ve);for(const pe of[-.56,.56]){const Ge=new z(qi,i.woodCrate);Ge.position.set(0,pe,-.018),ne.add(Ge)}};{bt(-6.2,-2.4,-6.2,2.8,2.85,i.concreteWall,"concrete",0,"west_room_w"),bt(-6.2,2.8,-5.3,2.8,2.85,i.plywoodWall,"wood",0,"west_room_s1"),bt(-3.75,2.8,-2.8,2.8,2.85,i.plywoodWall,"wood",0,"west_room_s2"),bt(-5.3,2.8,-3.75,2.8,.65,i.concreteWall,"concrete",2.2,"west_room_slint"),bt(-2.8,-2.4,-2.8,-.9,2.85,i.concreteWall,"concrete",0,"west_room_e1"),bt(-2.8,1.1,-2.8,2.8,2.85,i.plywoodWall,"wood",0,"west_room_e2"),bt(-2.8,-.9,-2.8,1.1,1.06,i.concreteWall,"concrete",0,"west_room_esill"),bt(-2.8,-.9,-2.8,1.1,.65,i.matteSteel,"metal",2.2,"west_room_elint"),bt(-6.2,-2.4,-5.35,-2.4,2.85,i.plywoodWall,"wood",0,"west_room_n1"),bt(-3.55,-2.4,-2.8,-2.4,2.85,i.plywoodWall,"wood",0,"west_room_n2");for(const X of[-1.2,.2,1.6]){const q=new z(h(new Xe(3.45,.12,.12)),i.matteSteel);q.position.set(-4.5,2.85+.02,X),fi.add(q)}is(-6.02,2.25,.2),yi(-6.04,1.48,.2,Math.PI/2),yi(-3.26,1.48,2.95,0)}{bt(3.2,-3.2,3.2,-1.2,2.85,i.concreteWall,"concrete",0,"east_room_w1"),bt(3.2,.9,3.2,2.6,2.85,i.plywoodWall,"wood",0,"east_room_w2"),bt(3.2,-1.2,3.2,.9,1.06,i.concreteWall,"concrete",0,"east_room_wsill"),bt(3.2,-1.2,3.2,.9,.65,i.matteSteel,"metal",2.2,"east_room_wlint"),bt(3.2,-3.2,4.8,-3.2,2.85,i.concreteWall,"concrete",0,"east_room_n1"),bt(6.6,-3.2,8.4,-3.2,2.85,i.plywoodWall,"wood",0,"east_room_n2"),bt(4.8,-3.2,6.6,-3.2,.65,i.matteSteel,"metal",2.2,"east_room_nlint"),bt(8.4,-3.2,8.4,-1.4,2.85,i.plywoodWall,"wood",0,"east_room_e1"),bt(8.4,.5,8.4,2.6,2.85,i.concreteWall,"concrete",0,"east_room_e2"),bt(3.2,2.6,5.4,2.6,2.85,i.plywoodWall,"wood",0,"east_room_s1");for(const X of[-1.8,-.3,1.2]){const q=new z(h(new Xe(5.25,.12,.12)),i.matteSteel);q.position.set(5.8,2.85+.02,X),fi.add(q)}is(8.22,2.25,1.6),yi(4.3,1.48,2.75,0),yi(7.52,1.48,-3.04,0)}bt(-9.8,-14.4,-7.6,-14.4,2.75,i.concreteWall,"concrete",0,"nw_part_1"),bt(-7.6,-14.4,-5.8,-14.4,1.08,i.concreteWall,"concrete",0,"nw_part_sill"),bt(-5.8,-14.4,-4,-14.4,2.75,i.plywoodWall,"wood",0,"nw_part_2"),bt(4,-14.8,9.6,-14.8,2.75,i.concreteWall,"concrete",0,"ne_part_1"),bt(9.6,-14.8,9.6,-11.6,2.75,i.plywoodWall,"wood",0,"ne_part_2"),Ee(6.8,1.55,-14.64,0,.72,.64),bt(-2.2,-16.8,2.2,-16.8,1.28,i.concreteWall,"concrete",0,"nc_bastion"),yi(-4.9,1.48,-14.24,0),yi(9.44,1.48,-13.1,-Math.PI/2);const Di=h(new jt(.92,.46)),Mi=(F,X,q,K,ne,ve,pe)=>{const Ge=f(S2(F,X,pe)),ot=u(new Ue({map:Ge,transparent:!0,roughness:.65,metalness:.05,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),je=new z(Di,ot);je.position.set(q,K,ne),je.rotation.y=ve,fi.add(je)};Mi("01","BREACH",-4.52,2.52,2.942,0),Mi("01","ENTRY",-2.658,2.32,1.95,Math.PI/2),Mi("02","BREACH",4.3,2.38,2.742,0),Mi("02","CLEAR",5.7,2.52,-3.342,Math.PI,"rgba(116, 212, 245, 0.90)");const Ma=u(new Ue({color:1250843,roughness:.72,metalness:.12})),On=h(new Qt(.022,.026,.075,8)),Yu=h(new Dn(.052,10,8)),Ku=h(new fr(.068,.007,6,12)),_r=(F,X,q,K)=>{const ne=new hr([new T(F[0],F[1],F[2]),new T(X[0],X[1],X[2]),new T(q[0],q[1],q[2])]),ve=h(new Ja(ne,24,.014,6,!1)),pe=new z(ve,Ma);fi.add(pe);for(let Ge=1;Ge<=K;Ge++){const ot=Ge/(K+1),je=ne.getPoint(ot),mt=new z(On,i.matteSteel);mt.position.set(je.x,je.y-.04,je.z),fi.add(mt);const Mt=new z(Yu,i.emissiveWarm);Mt.position.set(je.x,je.y-.105,je.z),fi.add(Mt);const gt=new z(Ku,i.matteSteel);gt.position.set(je.x,je.y-.105,je.z),fi.add(gt)}};_r([-5.3,3.16,-5.85],[-4.1,2.72,-4.1],[-2.85,2.94,-2.35],4),_r([5.3,3.16,-5.85],[4.25,2.74,-4.5],[3.25,2.94,-3.15],4),_r([-2.85,2.94,.15],[.2,2.62,.15],[3.25,2.94,.15],5);const jc=new kn(16763780,7.5,11.5,1.7);jc.position.set(.2,2.48,.15),n.add(jc);const Vn=new nt;n.add(Vn);const Zu=h(_2(2.6)),$u=[[-3.5,9.2,.16],[4.4,10.4,-.22],[2,5.4,-.14],[-8.8,6.8,.34],[-4.4,-10.8,-.16],[4.8,-10.4,.2],[-16.4,-5.2,.42],[16.6,-9.8,-.34]];for(const[F,X,q]of $u){const K=new z(Zu,i.concreteBarrier);K.position.set(F,0,X),K.rotation.y=q,g(K,"concrete",!0,!0),Vn.add(K),b(F,X,3.15,1.25,q);const ne=Math.abs(Math.cos(q)),ve=Math.abs(Math.sin(q)),pe=1.32*ne+.33*ve,Ge=1.32*ve+.33*ne;m(F-pe,0,X-Ge,F+pe,1.08,X+Ge,"concrete","jersey_barrier")}const Qu=h(b2()),ju=[{x:-6.4,z:13,yaw:.24,bagsWide:5,courses:4,curve:.16},{x:7.4,z:7.6,yaw:-.34,bagsWide:5,courses:4,curve:.18},{x:-1.35,z:-1.5,yaw:.1,bagsWide:4,courses:4,curve:.12},{x:0,z:-11.6,yaw:0,bagsWide:6,courses:4,curve:.24},{x:-14.8,z:-10.8,yaw:.36,bagsWide:5,courses:4,curve:.16},{x:9.8,z:12.8,yaw:-.28,bagsWide:4,courses:4,curve:.14}],br=[],Jc=[],eh=.62,th=.205;for(const F of ju){const X=Math.cos(F.yaw),q=Math.sin(F.yaw);let K=1/0,ne=-1/0,ve=1/0,pe=-1/0;for(let Ge=0;Ge<F.courses;Ge++){const ot=Ge%2===0?F.bagsWide:F.bagsWide-1;for(let je=0;je<ot;je++){const mt=je-(ot-1)*.5,Mt=mt*eh,gt=mt*mt*F.curve*.18,qe=-mt*F.curve*.28,Je=Math.sin((je+1)*12.9898+Ge*78.233+F.x*4.13),tt=Math.cos((je+3)*39.346+Ge*11.135+F.z*7.21),ct=Je*.015,rt=tt*.018,pt=Math.sin((je+7)*51.1+Ge*19.7)*.05,xt=Mt+ct,li=gt+rt,ni=F.x+xt*X+li*q,Ai=F.z-xt*q+li*X,vn=Ge*th;Ve.position.set(ni,vn,Ai),Ve.rotation.set(0,F.yaw+qe+pt,0),Ve.scale.set(1,1,1),Ve.updateMatrix(),br.push(Ve.matrix.clone());const xn=.8+Ge/Math.max(1,F.courses-1)*.2,Ta=.9+(Je*.5+.5)*.18,Ea=.92+(tt*.5+.5)*.14;Jc.push(new Ke(xn*Ta,xn*(.96*Ta+.04*Ea),xn*Ea*.92)),K=Math.min(K,ni-.36),ne=Math.max(ne,ni+.36),ve=Math.min(ve,Ai-.28),pe=Math.max(pe,Ai+.28)}}b(F.x,F.z,F.bagsWide*eh+.75,1.1,F.yaw),m(K,0,ve,ne,F.courses*th+.04,pe,"concrete","sandbag_bunker")}const gs=new Qn(Qu,i.sandbag,br.length);br.forEach((F,X)=>{gs.setMatrixAt(X,F),gs.setColorAt(X,Jc[X])}),gs.instanceMatrix.needsUpdate=!0,gs.instanceColor&&(gs.instanceColor.needsUpdate=!0),g(gs,"concrete",!0,!0),Vn.add(gs);const Gn=.13,Sa=(F,X,q,K,ne=0)=>{const ve=new nt;ve.position.set(F,0,X),ve.rotation.y=ne,Vn.add(ve);const pe=h(new Xe(.11,.095,K));for(const qe of[-q*.44,0,q*.44]){const Je=new z(pe,i.containerWoodFloor);Je.position.set(qe,.0475,0),g(Je,"wood",!0,!0),ve.add(Je)}const Ge=K*.145,ot=h(new Xe(q,.035,Ge));for(let qe=0;qe<5;qe++){const Je=-K*.41+qe/4*(K*.82),tt=new z(ot,i.containerWoodFloor);tt.position.set(0,.095+.0175,Je),g(tt,"wood",!0,!0),ve.add(tt)}b(F,X,q+.55,K+.55,ne);const je=Math.abs(Math.cos(ne)),mt=Math.abs(Math.sin(ne)),Mt=q*.5*je+K*.5*mt,gt=q*.5*mt+K*.5*je;m(F-Mt,0,X-gt,F+Mt,Gn,X+gt,"wood","wooden_pallet")},mn=(F,X,q,K,ne,ve,pe=0)=>{const Ge=new nt;Ge.position.set(F,X,q),Ge.rotation.y=pe,Vn.add(Ge);const ot=new z(h(new Xe(K,ne-.05,ve)),i.woodCrate);ot.position.y=(ne-.05)*.5,g(ot,"wood",!0,!0),Ge.add(ot);const je=new z(h(new Xe(K+.05,.06,ve+.05)),i.woodCrate);je.position.y=ne-.03,g(je,"wood",!0,!0),Ge.add(je);const mt=h(new Xe(.04,.14,.18));for(const tt of[-1,1]){const ct=new z(mt,i.darkSteel);ct.position.set(tt*(K*.5+.015),ne*.65,0),Ge.add(ct)}X<=.01&&b(F,q,K+.55,ve+.55,pe);const Mt=Math.abs(Math.cos(pe)),gt=Math.abs(Math.sin(pe)),qe=(K*.5+.03)*Mt+(ve*.5+.03)*gt,Je=(K*.5+.03)*gt+(ve*.5+.03)*Mt;m(F-qe,X,q-Je,F+qe,X+ne,q+Je,"wood","ammo_crate")};Sa(5.9,11.4,1.56,1.18,.12),mn(5.9,Gn,11.4,1.35,.92,.95,.12),mn(5.85,Gn+.92,11.35,.96,.68,.78,-.18),Sa(-7.6,13.8,1.48,1.14,.3),mn(-7.6,Gn,13.8,1.25,.88,.92,.3),mn(-4.8,0,-.4,1.12,.82,.82,.05),mn(6.2,0,.8,1.25,.9,.88,-.08),mn(13.9,.06,-1.6,.82,.72,1.15,0),Sa(-8.4,-16.8,1.62,1.18,.18),mn(-8.4,Gn,-16.8,1.4,.95,.96,.18),mn(-8.3,Gn+.95,-16.8,.95,.68,.76,-.1),Sa(7.8,-17.2,1.56,1.16,-.22),mn(7.8,Gn,-17.2,1.35,.92,.95,-.22),Sa(17.4,-3.5,1.54,1.14,.14),mn(17.4,Gn,-3.5,1.32,.9,.92,.14),mn(17.4,Gn+.9,-3.5,.92,.65,.74,-.2);const Ju=h(w2()),ih=[[-5,9.6],[-4.55,10.15],[3.4,5.8],[3.95,5.45],[8.7,7.9],[9.22,8.32],[-11.6,-4.4],[-11,-4.75],[-2.7,-11.2],[3.2,-10.8],[3.76,-11.18],[16.2,7.4],[16.8,7.15],[-17.2,9.2]],eo=new Qn(Ju,i.oilDrum,ih.length);ih.forEach(([F,X],q)=>{Ve.position.set(F,0,X),Ve.rotation.set(0,q*1.17,0),Ve.scale.set(1,1,1),Ve.updateMatrix(),eo.setMatrixAt(q,Ve.matrix),w(F,X,.98),m(F-.31,0,X-.31,F+.31,.89,X+.31,"metal","oil_drum")}),eo.instanceMatrix.needsUpdate=!0,g(eo,"metal",!0,!0),Vn.add(eo);const _a=.34,ns=.125,nh=h(new fr(_a,ns,10,20));nh.rotateX(Math.PI/2);const e0=[[-2,9.6,3],[10.2,5.4,4],[-10.4,6.2,3],[-6.6,-11.2,4],[11.4,-13.6,3],[-17.6,-13.5,4]],wr=[];for(const[F,X,q]of e0){for(let K=0;K<q;K++){const ne=Math.sin(K*2.4+F)*.035,ve=Math.cos(K*3.1+X)*.035;Ve.position.set(F+ne,ns+K*(ns*1.88),X+ve),Ve.rotation.set(0,K*.9,0),Ve.scale.set(1,1,1),Ve.updateMatrix(),wr.push(Ve.matrix.clone())}w(F,X,1.38),m(F-(_a+ns),0,X-(_a+ns),F+(_a+ns),q*ns*1.9+.04,X+(_a+ns),"concrete","tire_stack")}const to=new Qn(nh,i.rubberTire,wr.length);wr.forEach((F,X)=>to.setMatrixAt(X,F)),to.instanceMatrix.needsUpdate=!0,g(to,"concrete",!0,!0),Vn.add(to);const sh=(F,X,q)=>{const K=new nt;K.position.set(F,0,X),K.rotation.y=q,Vn.add(K),w(F,X,1.05);const ne=h(new Qt(.017,.017,.96,6));for(let ot=0;ot<3;ot++){const je=ot/3*Math.PI*2,mt=new z(ne,i.tripodYellow);mt.position.set(Math.cos(je)*.22,.42,Math.sin(je)*.22),mt.rotation.z=-Math.cos(je)*.46,mt.rotation.x=Math.sin(je)*.46,K.add(mt)}const ve=new z(h(new Qt(.022,.026,1.38,8)),i.darkSteel);ve.position.y=.92,K.add(ve);const pe=new z(h(new Xe(.54,.042,.042)),i.tripodYellow);pe.position.y=1.62,K.add(pe);for(const ot of[-.18,.18]){const je=new z(h(new Xe(.22,.16,.13)),i.darkSteel);je.position.set(ot,1.72,0),K.add(je);const mt=new z(h(new Xe(.24,.18,.02)),i.tripodYellow);mt.position.set(ot,1.72,.06),K.add(mt);const Mt=new z(h(new jt(.18,.12)),i.emissiveWarm);Mt.position.set(ot,1.72,.072),K.add(Mt)}const Ge=new kn(16763778,6.5,9.5,1.8);Ge.position.set(F+Math.sin(q)*.22,1.68,X+Math.cos(q)*.22),n.add(Ge)};sh(-8,2.2,.65),sh(9.6,-4.4,-.75);const t0=u(new Ue({color:1316894,roughness:.62,metalness:.08,envMapIntensity:.9})),Tr=F=>{const X=new hr(F.map(([ne,ve])=>new T(ne,.024,ve))),q=h(new Ja(X,36,.024,6,!1)),K=new z(q,t0);K.castShadow=!1,K.receiveShadow=!0,Vn.add(K)};Tr([[-21.4,5.2],[-18.8,5.6],[-15.2,7.2],[-11.8,5.8],[-9.4,3.6],[-8,2.2]]),Tr([[21.4,-7.6],[18.2,-7.2],[14.6,-5.8],[11.4,-5.2],[9.6,-4.4]]),Tr([[19.4,18.8],[17.8,13.5],[16.2,9.6],[14.7,6.2]]);const ba=1200,Hn=28,ah=17,Qi=new Float32Array(ba*2*3),vs=new Float32Array(ba*2*3),gn=new Float32Array(ba*4);for(let F=0;F<ba;F++){const X=(Math.random()-.5)*Hn,q=Math.random()*ah,K=(Math.random()-.5)*Hn,ne=.85+Math.random()*.35;gn[F*4]=X,gn[F*4+1]=q,gn[F*4+2]=K,gn[F*4+3]=ne;const ve=F*6;Qi[ve]=X,Qi[ve+1]=q,Qi[ve+2]=K,Qi[ve+3]=X-.05,Qi[ve+4]=q+.52,Qi[ve+5]=K+.04;const pe=.72+Math.random()*.28;vs[ve]=.76*pe,vs[ve+1]=.89*pe,vs[ve+2]=1*pe,vs[ve+3]=0,vs[ve+4]=0,vs[ve+5]=0}const Er=h(new ui),Ar=new Bi(Qi,3);Ar.setUsage(ph),Er.setAttribute("position",Ar),Er.setAttribute("color",new Bi(vs,3));const i0=u(new Cu({vertexColors:!0,transparent:!0,opacity:.22,depthWrite:!1,blending:Ri})),Cr=new Vf(Er,i0);Cr.frustumCulled=!1,Cr.renderOrder=5,n.add(Cr);const wa=220,xs=new Float32Array(wa*3),io=new Float32Array(wa*3),ss=new Float32Array(wa*4),n0=new Ke(16766624),s0=new Ke(10208492),no=new Ke;for(let F=0;F<wa;F++){const X=(Math.random()-.5)*36,q=.55+Math.random()*2.8,K=(Math.random()-.5)*36,ne=Math.random()*Math.PI*2;ss[F*4]=X,ss[F*4+1]=q,ss[F*4+2]=K,ss[F*4+3]=ne,xs[F*3]=X,xs[F*3+1]=q,xs[F*3+2]=K,no.lerpColors(s0,n0,Math.random()*.72),io[F*3]=no.r,io[F*3+1]=no.g,io[F*3+2]=no.b}const Rr=h(new ui),Pr=new Bi(xs,3);Pr.setUsage(ph),Rr.setAttribute("position",Pr),Rr.setAttribute("color",new Bi(io,3));const a0=f(v2()),o0=u(new Ru({size:1.65,map:a0,vertexColors:!0,transparent:!0,opacity:.055,depthWrite:!1,blending:Ri})),Dr=new Gf(Rr,o0);Dr.frustumCulled=!1,Dr.renderOrder=4,n.add(Dr);const so=84,Yi=new Float32Array(so*5),oh=(F,X,q,K)=>{const ne=F*5,ve=Math.max(-20.2,Math.min(20.2,X+(Math.random()-.5)*24)),pe=Math.max(-20.2,Math.min(20.2,q+(Math.random()-.5)*24));Yi[ne]=ve,Yi[ne+1]=.015,Yi[ne+2]=pe,Yi[ne+3]=K,Yi[ne+4]=2.4+Math.random()*1.6},rh=h(new qc(.052,.072,18));rh.rotateX(-Math.PI*.5);const r0=u(new hi({color:16777215,transparent:!0,opacity:.22,depthWrite:!1,blending:Ri})),ji=new Qn(rh,r0,so);ji.frustumCulled=!1,ji.renderOrder=3;const as=new Bt,kr=new Ke;for(let F=0;F<so;F++){oh(F,0,8,Math.random());const X=F*5;as.position.set(Yi[X],Yi[X+1],Yi[X+2]),as.scale.setScalar(.5),as.updateMatrix(),ji.setMatrixAt(F,as.matrix),ji.setColorAt(F,kr.setRGB(.4,.5,.6))}ji.instanceMatrix.needsUpdate=!0,ji.instanceColor&&(ji.instanceColor.needsUpdate=!0),n.add(ji);const Lr=(F,X,q=.45)=>{for(const K of s)if(K.blocksMovement!==!1&&!(K.box.max.y<=.1||K.box.min.y>=1.95)&&F+q>K.box.min.x&&F-q<K.box.max.x&&X+q>K.box.min.z&&X-q<K.box.max.z)return!1;return Math.abs(F)<20.6&&Math.abs(X)<20.6},ti=(F,X,q,K,ne)=>{const ve=new T(q,0,K).normalize();let pe=F,Ge=X;for(let ot=0;ot<6&&!Lr(pe,Ge,.48);ot++)pe+=ve.x*.25,Ge+=ve.z*.25;return{position:new T(pe,0,Ge),coverNormal:ve,height:ne}},l0=[ti(-3.6,10.6,.16,.98,"low"),ti(4.6,11.8,-.22,.97,"low"),ti(2.1,6.7,-.14,.99,"low"),ti(1.9,4.1,.14,-.99,"low"),ti(-6.2,14.3,.24,.97,"low"),ti(7.8,9,-.34,.94,"low"),ti(-8.4,8.2,.34,.94,"low"),ti(-9.3,5.5,-.34,-.94,"low"),ti(-11.8,3.8,.97,.24,"high"),ti(-11.2,-2.2,.97,.24,"high"),ti(-14.6,-9.4,.36,.93,"low"),ti(-16,-3.6,.42,.9,"low"),ti(-1.4,-2.7,-.1,-.99,"low"),ti(-4.4,1.4,0,-1,"high"),ti(-1.8,1.8,1,0,"high"),ti(4.5,-1.5,0,1,"high"),ti(2.2,1.6,-1,0,"high"),ti(11.1,5.4,-1,0,"high"),ti(11.1,-3.6,-1,0,"high"),ti(16.2,-8.4,-.34,.94,"low"),ti(-4.2,-12.1,.16,-.98,"low"),ti(4.6,-11.8,-.2,-.98,"low"),ti(0,-13.1,0,-1,"low"),ti(-6.8,-15.6,0,-1,"high"),ti(6.8,-16.1,0,-1,"high"),ti(0,-18.1,0,-1,"low")],c0=[[-16.5,-17.5],[-8.5,-18.8],[0,-19.2],[8.8,-19],[16.8,-17.2],[-17.2,-8.5],[-9.5,-9.8],[0,-9.2],[9.4,-9.4],[17.4,-6.2],[13.2,-5.8],[-17.8,3.2]].map(([F,X])=>{let q=F,K=X;if(!Lr(q,K,.55)){const ne=[[0,1],[0,-1],[1,0],[-1,0]];for(const[ve,pe]of ne)if(Lr(q+ve*1.1,K+pe*1.1,.55)){q+=ve*1.1,K+=pe*1.1;break}}return new T(q,0,K)}),h0={vista:{position:new T(0,1.65,16.5),lookAt:new T(0,1.8,-6)},alley:{position:new T(-12.5,1.65,11),lookAt:new T(-4,1.6,-9)},overview:{position:new T(17.5,11.5,18.5),lookAt:new T(-1,1,-3)},combatSpot:{position:new T(-3.2,1.65,11.5),lookAt:new T(1,1.5,-2.5)}},lh=(F,X,q)=>{const K=Math.min(F,.05);d.value=X,t.updateTime(X);const ne=Hn*.5,ve=1.45,pe=-16.8,Ge=-1.15,ot=.032;for(let qe=0;qe<ba;qe++){const Je=qe*4,tt=gn[Je+3];let ct=gn[Je]+ve*tt*K,rt=gn[Je+1]+pe*tt*K,pt=gn[Je+2]+Ge*tt*K,xt=ct-q.x;(xt>ne||xt<-ne)&&(xt=((xt+ne)%Hn+Hn)%Hn-ne,ct=q.x+xt);let li=pt-q.z;(li>ne||li<-ne)&&(li=((li+ne)%Hn+Hn)%Hn-ne,pt=q.z+li),rt<.05&&(rt+=ah),gn[Je]=ct,gn[Je+1]=rt,gn[Je+2]=pt;const ni=qe*6;Qi[ni]=ct,Qi[ni+1]=rt,Qi[ni+2]=pt,Qi[ni+3]=ct-ve*ot*tt,Qi[ni+4]=rt-pe*ot*tt,Qi[ni+5]=pt-Ge*ot*tt}Ar.needsUpdate=!0;for(let qe=0;qe<wa;qe++){const Je=qe*4,tt=ss[Je+3],ct=qe*3;xs[ct]=ss[Je]+Math.sin(X*.34+tt)*.72,xs[ct+1]=Math.min(3.6,Math.max(.35,ss[Je+1]+Math.cos(X*.28+tt*1.3)*.2)),xs[ct+2]=ss[Je+2]+Math.cos(X*.31+tt*.8)*.68}Pr.needsUpdate=!0;for(let qe=0;qe<so;qe++){const Je=qe*5;let tt=Yi[Je+3]+Yi[Je+4]*K;tt>=1?(tt-=Math.floor(tt),oh(qe,q.x,q.z-4,tt)):Yi[Je+3]=tt;const ct=.28+tt*1.25;as.position.set(Yi[Je],Yi[Je+1],Yi[Je+2]),as.scale.set(ct,1,ct),as.updateMatrix(),ji.setMatrixAt(qe,as.matrix);const rt=Math.sin(tt*Math.PI)*(1-tt*.55);kr.setRGB(.68*rt,.8*rt,.94*rt),ji.setColorAt(qe,kr)}ji.instanceMatrix.needsUpdate=!0,ji.instanceColor&&(ji.instanceColor.needsUpdate=!0);const je=.94+.06*Math.sin(X*43),Mt=Math.sin(X*1.73)*Math.sin(X*5.91)>.84?.38+.45*Math.abs(Math.sin(X*67)):1,gt=je*Mt;kt.intensity=22*gt,Xi.emissiveIntensity=2.6*gt;for(let qe=0;qe<I.length;qe++){const Je=I[qe],tt=Je.userData.phase||0,ct=.25+.75*Math.pow(.5+.5*Math.sin(X*2.4+tt),3);Je.emissiveIntensity=3.4*ct}},d0=()=>{a.remove(n);for(const F of r)F.dispose();for(const F of l)F.dispose();for(const F of c)F.dispose();t.dispose()},ch=new T(0,0,16.5);return lh(.016,0,ch),{group:n,colliders:s,shootableMeshes:o,coverPoints:l0,playerSpawn:{position:ch,yaw:0},enemySpawns:c0,qaAnchors:h0,bounds:new Fn(new T(-21.6,0,-21.6),new T(21.6,14,21.6)),update:lh,dispose:d0}}const Wu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ya{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const A2=new Kc(-1,1,1,-1,0,1);class C2 extends ui{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}}const R2=new C2;class Qc{constructor(e){this._mesh=new z(R2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,A2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Tc extends ya{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Pi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Za.clone(e.uniforms),this.material=new Pi({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Qc(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ed extends ya{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class P2 extends ya{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class D2{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ie);this._width=i.width,this._height=i.height,t=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tc(Wu),this.copyPass.material.blending=Jn,this.clock=new Rp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Ed!==void 0&&(o instanceof Ed?i=!0:o instanceof P2&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class k2 extends ya{constructor(e,t,i=null,n=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ke}render(e,t,i){const n=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=n}}const L2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ga extends ya{constructor(e,t,i,n){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new Ke(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(s,o,{type:zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new fn(s,o,{type:zn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new fn(s,o,{type:zn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const r=L2;this.highPassUniforms=Za.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pi({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ie(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Wu;this.copyUniforms=Za.clone(d.uniforms),this.blendMaterial=new Pi({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Ri,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ke,this.oldClearAlpha=1,this.basic=new hi,this.fsQuad=new Qc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new ie(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=ga.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ga.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Pi({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Pi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ga.BlurDirectionX=new ie(1,0);ga.BlurDirectionY=new ie(0,1);const I2={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class z2 extends ya{constructor(){super();const e=I2;this.uniforms=Za.clone(e.uniforms),this.material=new yp({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Qc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ut.getTransfer(this._outputColorSpace)===Xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===iu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===au?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===nu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const N2={name:"TacticalGradeShader",uniforms:{tDiffuse:{value:null},uTime:{value:0},uDamageVignette:{value:0},uChromaticPulse:{value:0},uAdsFocus:{value:0},uMuzzleExposure:{value:0},uAspect:{value:16/9},uTexelSize:{value:new ie(1/1280,1/720)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uDamageVignette;
    uniform float uChromaticPulse;
    uniform float uAdsFocus;
    uniform float uMuzzleExposure;
    uniform float uAspect;
    uniform vec2 uTexelSize;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      vec2 aspectCentered = vec2(centered.x * uAspect, centered.y);
      float dist = length(centered);
      float aspectDist = length(aspectCentered);

      // 1. Dynamic radial chromatic aberration (near-zero at rest, pulses on gunfire/damage)
      float caAmount = (0.00025 + clamp(uChromaticPulse, 0.0, 1.0) * 0.0055) * smoothstep(0.12, 0.78, dist);
      vec2 caOffset = centered * caAmount;

      vec3 col;
      if (caAmount > 0.00035) {
        col.r = texture2D(tDiffuse, clamp(vUv + caOffset, 0.001, 0.999)).r;
        col.g = texture2D(tDiffuse, vUv).g;
        col.b = texture2D(tDiffuse, clamp(vUv - caOffset, 0.001, 0.999)).b;
      } else {
        col = texture2D(tDiffuse, vUv).rgb;
      }

      col = max(col, vec3(0.0));

      // 1b. Lightweight 4-tap CAS-style Contrast-Adaptive Sharpening (0.18 strength, anti-ringing clamp)
      vec3 cN = max(texture2D(tDiffuse, clamp(vUv + vec2(0.0, uTexelSize.y), 0.001, 0.999)).rgb, vec3(0.0));
      vec3 cS = max(texture2D(tDiffuse, clamp(vUv - vec2(0.0, uTexelSize.y), 0.001, 0.999)).rgb, vec3(0.0));
      vec3 cE = max(texture2D(tDiffuse, clamp(vUv + vec2(uTexelSize.x, 0.0), 0.001, 0.999)).rgb, vec3(0.0));
      vec3 cW = max(texture2D(tDiffuse, clamp(vUv - vec2(uTexelSize.x, 0.0), 0.001, 0.999)).rgb, vec3(0.0));
      vec3 avg4 = (cN + cS + cE + cW) * 0.25;
      vec3 cMin = min(col, min(min(cN, cS), min(cE, cW)));
      vec3 cMax = max(col, max(max(cN, cS), max(cE, cW)));
      float casLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float casWeight = 0.18 * (1.0 - smoothstep(0.95, 2.2, casLum)) * smoothstep(0.015, 0.08, casLum);
      col = clamp(col + (col - avg4) * casWeight, cMin * 0.94, cMax * 1.06);

      // 2. Subtle linear exposure lift on muzzle flash
      col *= 1.0 + clamp(uMuzzleExposure, 0.0, 1.0) * 0.24;

      // 3. Cinematic S-curve contrast & Modern Warfare cool-shadow / warm-highlight split-toning
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float shadowMask = 1.0 - smoothstep(0.02, 0.34, lum);
      float highlightMask = smoothstep(0.22, 1.15, lum);

      // Cool steel-blue shadow grade + subtle warm amber-ivory highlight balance
      vec3 shadowTint = vec3(0.93, 0.99, 1.08);
      vec3 highlightTint = vec3(1.03, 1.00, 0.95);
      vec3 grade = mix(vec3(1.0), shadowTint, shadowMask * 0.55);
      grade = mix(grade, highlightTint, highlightMask * 0.48);
      col *= grade;

      // Gentle luminance-preserving midtone S-curve (keeps HDR highlights intact for ACESFilmic)
      float compressed = lum / (1.0 + lum);
      float sCurve = mix(compressed, compressed * compressed * (3.0 - 2.0 * compressed), 0.14);
      float curveScale = (lum > 0.0001) ? ((sCurve / max(1.0 - sCurve, 0.001)) / lum) : 1.0;
      col *= mix(1.0, clamp(curveScale, 0.86, 1.16), 0.65);

      // Slight tactical saturation refinement (clean, grounded filmic palette)
      float gradedLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(gradedLum), col, 1.04);

      // 4. Optical lens vignette (slightly tighter during ADS focus)
      float adsTighten = clamp(uAdsFocus, 0.0, 1.0) * 0.12;
      float vig = smoothstep(0.46 - adsTighten * 0.4, 1.06 - adsTighten, aspectDist);
      col *= 1.0 - vig * (0.24 + adsTighten * 0.55);

      // 4b. Ultra-subtle outer-corner rain-mist condensation glint (strictly aspectDist > 0.72, <= 0.04)
      float cornerMist = smoothstep(0.72, 1.08, aspectDist);
      if (cornerMist > 0.001) {
        vec2 dropGrid = aspectCentered * 9.5;
        float dSeed = hash12(floor(dropGrid));
        vec2 dLocal = fract(dropGrid) - 0.5;
        float dropShape = smoothstep(0.42, 0.08, length(dLocal));
        float dropGlint = smoothstep(0.58, 0.94, dSeed) * dropShape * (0.7 + 0.3 * sin(uTime * 1.6 + dSeed * 20.0));
        vec3 mistSheen = mix(vec3(0.26, 0.42, 0.62), avg4 * 0.85 + vec3(0.16, 0.24, 0.36), 0.5);
        col += mistSheen * cornerMist * (0.014 + 0.026 * dropGlint);
      }

      // 5. Pulsing crimson peripheral damage vignette
      float dmg = clamp(uDamageVignette, 0.0, 1.0);
      if (dmg > 0.001) {
        float pulse = 0.88 + 0.12 * sin(uTime * 11.0);
        float dmgEdge = smoothstep(0.24, 0.84, dist) * dmg * pulse;
        vec3 bloodDark = col * vec3(1.08, 0.30, 0.26) + vec3(0.42, 0.025, 0.02);
        col = mix(col, bloodDark, clamp(dmgEdge * 0.78, 0.0, 0.82));
      }

      // 6. Subtle animated micro film grain (~0.018 strength, luminance-adaptive so shadows stay clean)
      vec2 grainCoord = floor(gl_FragCoord.xy) + fract(uTime * vec2(17.3, 31.7)) * 256.0;
      float grain = hash12(grainCoord) - 0.5;
      float grainWeight = 0.018 * (0.35 + 0.65 * smoothstep(0.0, 0.25, gradedLum));
      col = max(col + vec3(grain * grainWeight), vec3(0.0));

      gl_FragColor = vec4(col, 1.0);
    }
  `},F2={name:"HDRSanitizeShader",uniforms:{tDiffuse:{value:null}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    float sanitize(float v) {
      return (v >= 0.0 && v <= 24.0) ? v : ((v > 24.0) ? 24.0 : 0.0);
    }
    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      gl_FragColor = vec4(sanitize(tex.r), sanitize(tex.g), sanitize(tex.b), 1.0);
    }
  `};class U2{renderer;composer;renderTarget;renderPass;sanitizePass;bloomPass;gradePass;outputPass;constructor(e,t,i){this.renderer=e,e.toneMapping=Rc,e.toneMappingExposure=1.08,e.shadowMap.enabled=!0,e.shadowMap.type=jd,e.outputColorSpace=Lt;const n=new ie;e.getSize(n);const s=Math.max(1,n.x),o=Math.max(1,n.y),r=e.getPixelRatio(),l=e.capabilities.isWebGL2?Math.min(4,e.capabilities.maxSamples||0):0;this.renderTarget=new fn(Math.max(1,Math.floor(s*r)),Math.max(1,Math.floor(o*r)),{type:zn,samples:l}),this.composer=new D2(e,this.renderTarget),this.composer.setPixelRatio(r),this.composer.setSize(s,o),this.renderPass=new k2(t,i),this.composer.addPass(this.renderPass),this.sanitizePass=new Tc(F2),this.composer.addPass(this.sanitizePass),this.bloomPass=new ga(new ie(s,o),.28,.45,1.05),this.composer.addPass(this.bloomPass),this.gradePass=new Tc(N2),this.gradePass.uniforms.uAspect.value=s/o,this.gradePass.uniforms.uTexelSize.value.set(1/Math.max(1,s*r),1/Math.max(1,o*r)),this.composer.addPass(this.gradePass),this.outputPass=new z2,this.composer.addPass(this.outputPass)}render(e,t){const i=this.gradePass.uniforms;i.uTime.value=t,i.uDamageVignette.value=e.damageVignette,i.uChromaticPulse.value=e.chromaticPulse,i.uAdsFocus.value=e.adsFocus,i.uMuzzleExposure.value=e.muzzleExposure,this.composer.render()}resize(e,t){const i=Math.max(1,e),n=Math.max(1,t),s=this.renderer.getPixelRatio();this.composer.setPixelRatio(s),this.composer.setSize(i,n),this.bloomPass.resolution.set(i,n),this.gradePass.uniforms.uAspect.value=i/n,this.gradePass.uniforms.uTexelSize.value.set(1/Math.max(1,i*s),1/Math.max(1,n*s))}dispose(){this.sanitizePass.dispose(),this.bloomPass.dispose(),this.gradePass.dispose(),this.outputPass.dispose(),this.renderTarget.dispose(),this.composer.dispose()}}const B2=4.8,Ad=7.4,O2=2.6,V2=2.9,G2=2.15,Cd=42,H2=48,W2=.25,X2=5.8,q2=17.5,Y2=.085,Rd=.095,Pd=5.6,Ba=.68,vl=9.2,Dd=2.5,xl=.48,K2=pi.degToRad(5.5),yl=.28,Z2=pi.degToRad(7.2),$2=.24,Q2=.55,j2=1.22,kd=1.18,J2=1.42,ex=1.05,tx=2.4,Ld=1.32,ix=.38,nx=.22,Id=pi.degToRad(5.6),sx=pi.degToRad(5),ax=4,ox=2.5,rx=.0018,lx=.85,Ts=.45,Go=.02,Ml=.38,ia=.005,cx=3,hx=.2,dx=.05,Zn=1.78,Ho=1.2,ux=.94,na=1.62,fx=1.04,px=.78,mx=.34,gx=.0021,vx=.55,Wo=180,An=pi.degToRad(85),zd=pi.degToRad(88),xx=1.95,Nd=.52,Fd=.48,Ud=24,Xo=100,yx=4.5,Mx=24,Sx=1.35,Bd=38;class _x{camera;domElement;position=new T(0,0,0);eyePosition=new T(0,na,0);velocity=new T(0,0,0);yaw=0;pitch=0;roll=0;stance="standing";isGrounded=!0;isSprinting=!1;groundSurface="asphalt";currentEyeHeight=na;currentColliderHeight=Zn;crouchToggled=!1;crouchHeld=!1;coyoteTimer=0;jumpBufferTimer=0;slideTimer=0;slideCooldown=0;slideRollSign=-1;slideDir=new T(0,0,-1);leanAmount=0;canVault=!1;isVaulting=!1;vaultTimer=0;vaultCooldown=0;vaultRollSign=1;vaultPitchOffset=0;vaultRollOffset=0;vaultEyeOffset=0;vaultStart=new T;vaultApex=new T;vaultEnd=new T;vaultCandidateApex=new T;vaultCandidateEnd=new T;adsBlend=0;breathStamina=1;breathExhausted=!1;isHoldingBreath=!1;breathSteadyBlend=0;locked=!1;heldKeys=new Set;lockChangeCallbacks=[];rawMouseDeltaX=0;rawMouseDeltaY=0;pendingSlideRequest=!1;pendingSlideFromToggle=!1;elapsedTime=0;bobPhase=0;bobBlend=0;stepSmoothOffset=0;landingDip=0;landingDipVel=0;trauma=0;flinchRoll=0;flinchRollVel=0;flinchPitch=0;flinchPitchVel=0;recoilPitch=0;recoilPitchVel=0;recoilYaw=0;recoilYawVel=0;health=Xo;maxHealth=Xo;isAlive=!0;damageFlash=0;lowHealthMuffle=0;timeSinceDamage=999;lastDamageTime=-999;hasDamageSource=!1;lastDamageSourcePosVec=new T;overrideActive=!1;overridePos=new T;overrideLookAt=new T;camForward=new T;camUp=new T;lookDeltaResult={lookDeltaX:0,lookDeltaY:0};resolveFlat={x:0,z:0,vx:0,vz:0,hitSteppable:!1,bestStepY:-1/0};resolveStep={x:0,z:0,vx:0,vz:0,hitSteppable:!1,bestStepY:-1/0};snapshotDamageSource=new T;snapshot;handlePointerLockChange;handlePointerLockError;handleMouseMove;handleKeyDown;handleKeyUp;handleWindowBlur;constructor(e,t){this.camera=e,this.domElement=t,this.camera.rotation.order="YXZ",this.snapshot={position:new T,eyePosition:new T(0,na,0),velocity:new T,yaw:0,pitch:0,stance:"standing",isGrounded:!0,isSprinting:!1,moveSpeedRatio:0,health:Xo,maxHealth:Xo,isAlive:!0,damageFlash:0,lastDamageSourcePos:null,lastDamageTime:-999,leanAmount:0,isVaulting:!1,isHoldingBreath:!1,canVault:!1},this.handlePointerLockChange=()=>{const i=document.pointerLockElement===this.domElement;if(i!==this.locked){this.locked=i,i?(this.rawMouseDeltaX=0,this.rawMouseDeltaY=0):this.clearInputState();for(let n=0;n<this.lockChangeCallbacks.length;n++)this.lockChangeCallbacks[n](i)}},this.handlePointerLockError=()=>{if(this.locked&&document.pointerLockElement!==this.domElement){this.locked=!1,this.clearInputState();for(let i=0;i<this.lockChangeCallbacks.length;i++)this.lockChangeCallbacks[i](!1)}},this.handleMouseMove=i=>{if(!this.locked||!this.isAlive||this.overrideActive)return;const n=pi.clamp(i.movementX||0,-Wo,Wo),s=pi.clamp(i.movementY||0,-Wo,Wo);this.rawMouseDeltaX+=n,this.rawMouseDeltaY+=s},this.handleKeyDown=i=>{if(!this.locked)return;const n=i.code;(n==="Space"||n==="ArrowUp"||n==="ArrowDown"||n==="ArrowLeft"||n==="ArrowRight")&&i.preventDefault(),this.heldKeys.add(n),!(i.repeat||!this.isAlive||this.overrideActive)&&(n==="Space"?this.jumpBufferTimer=Rd:n==="KeyC"?this.onCrouchKeyPressed(!0):(n==="ControlLeft"||n==="ControlRight")&&(this.crouchHeld=!0,this.onCrouchKeyPressed(!1)))},this.handleKeyUp=i=>{const n=i.code;this.heldKeys.delete(n),(n==="ControlLeft"||n==="ControlRight")&&(this.crouchHeld=!1)},this.handleWindowBlur=()=>{this.clearInputState()},document.addEventListener("pointerlockchange",this.handlePointerLockChange),document.addEventListener("pointerlockerror",this.handlePointerLockError),window.addEventListener("mousemove",this.handleMouseMove),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleWindowBlur)}spawn(e,t){this.position.set(e.x,Math.max(0,e.y),e.z),this.velocity.set(0,0,0),this.yaw=t,this.pitch=0,this.roll=0,this.stance="standing",this.isGrounded=!0,this.isSprinting=!1,this.groundSurface="asphalt",this.currentEyeHeight=na,this.currentColliderHeight=Zn,this.crouchToggled=!1,this.crouchHeld=!1,this.coyoteTimer=0,this.jumpBufferTimer=0,this.slideTimer=0,this.slideCooldown=0,this.pendingSlideRequest=!1,this.pendingSlideFromToggle=!1,this.slideDir.set(-Math.sin(t),0,-Math.cos(t)),this.leanAmount=0,this.canVault=!1,this.isVaulting=!1,this.vaultTimer=0,this.vaultCooldown=0,this.vaultPitchOffset=0,this.vaultRollOffset=0,this.vaultEyeOffset=0,this.adsBlend=0,this.breathStamina=1,this.breathExhausted=!1,this.isHoldingBreath=!1,this.breathSteadyBlend=0,this.bobPhase=0,this.bobBlend=0,this.stepSmoothOffset=0,this.landingDip=0,this.landingDipVel=0,this.trauma=0,this.flinchRoll=0,this.flinchRollVel=0,this.flinchPitch=0,this.flinchPitchVel=0,this.recoilPitch=0,this.recoilPitchVel=0,this.recoilYaw=0,this.recoilYawVel=0,this.health=this.maxHealth,this.isAlive=!0,this.damageFlash=0,this.lowHealthMuffle=0,this.timeSinceDamage=999,this.lastDamageTime=-999,this.hasDamageSource=!1,this.overrideActive=!1,this.clearInputState(),this.eyePosition.set(this.position.x,this.position.y+this.currentEyeHeight,this.position.z),this.camera.rotation.order="YXZ",this.camera.position.copy(this.eyePosition),this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ")}lock(){if(document.pointerLockElement!==this.domElement)try{const e=this.domElement.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}unlock(){if(document.pointerLockElement===this.domElement)try{document.exitPointerLock()}catch{}}isLocked(){return this.locked}setSimulatedLock(e){this.locked=e,e||this.clearInputState()}setVirtualKey(e,t){if(t){const i=this.heldKeys.has(e);this.heldKeys.add(e),!i&&this.isAlive&&!this.overrideActive&&(e==="Space"?this.jumpBufferTimer=Rd:e==="KeyC"?this.onCrouchKeyPressed(!0):(e==="ControlLeft"||e==="ControlRight")&&(this.crouchHeld=!0,this.onCrouchKeyPressed(!1)))}else this.heldKeys.delete(e),(e==="ControlLeft"||e==="ControlRight")&&(this.crouchHeld=!1)}steerLookToward(e,t,i){const n=e.x-this.eyePosition.x,s=e.y-this.eyePosition.y,o=e.z-this.eyePosition.z,r=Math.max(.001,Math.hypot(n,o)),l=Math.atan2(-n,-o),c=pi.clamp(Math.atan2(s,r),-An,An);let d=l-this.yaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;const h=c-this.pitch,u=Math.max(.001,t*i),f=pi.clamp(d*Math.min(1,i*8.5),-u,u),g=pi.clamp(h*Math.min(1,i*8.5),-u,u);return this.yaw+=f,this.pitch=pi.clamp(this.pitch+g,-An,An),{lookDeltaX:-f,lookDeltaY:-g}}clampMinHealth(e){this.health<e&&(this.health=e,this.isAlive=!0)}onLockChange(e){this.lockChangeCallbacks.includes(e)||this.lockChangeCallbacks.push(e)}applyRecoil(e,t){if(!this.isAlive||this.overrideActive)return;const i=Number.isFinite(e)?e:0,n=Number.isFinite(t)?t:0;this.pitch=pi.clamp(this.pitch+i*Nd,-An,An),this.yaw+=n*Nd;const s=i*Fd,o=n*Fd;this.recoilPitch=pi.clamp(this.recoilPitch+s,-.35,.35),this.recoilYaw=pi.clamp(this.recoilYaw+o,-.25,.25),this.recoilPitchVel+=s*6.5,this.recoilYawVel+=o*5}addTrauma(e){!Number.isFinite(e)||e<=0||(this.trauma=Math.min(1,this.trauma+e))}applyDamage(e,t,i){if(!this.isAlive||!Number.isFinite(e)||e<=0)return;this.health=Math.max(0,this.health-e),this.isAlive=this.health>0,this.lastDamageSourcePosVec.copy(t),this.hasDamageSource=!0,this.timeSinceDamage=0,this.lastDamageTime=performance.now()*.001;const n=Math.min(.75,.28+e/32);this.damageFlash=Math.min(1,Math.max(this.damageFlash,.2)+n),this.addTrauma(Math.min(.55,.2+e*.009));const s=t.x-this.position.x,o=t.z-this.position.z,r=s*s+o*o;let l=0,c=1;if(r>1e-4){const f=1/Math.sqrt(r),g=-Math.sin(this.yaw),v=-Math.cos(this.yaw),m=Math.cos(this.yaw),p=-Math.sin(this.yaw);l=(s*m+o*p)*f,c=(s*g+o*v)*f}const d=Math.min(1,.35+e/36);let h=l;Math.abs(h)<.16&&(h=(Math.sin(this.elapsedTime*37.3)>=0?1:-1)*.28),this.flinchRollVel+=h*d*1.48;const u=c*.78+.16;this.flinchPitchVel+=u*d*.85,i.playPlayerHit()}setOverridePose(e,t){this.overrideActive=!0,this.overridePos.copy(e),this.overrideLookAt.copy(t),this.velocity.set(0,0,0),this.trauma=0,this.leanAmount=0,this.canVault=!1,this.isVaulting=!1,this.vaultTimer=0,this.vaultPitchOffset=0,this.vaultRollOffset=0,this.vaultEyeOffset=0,this.adsBlend=0,this.isHoldingBreath=!1,this.breathSteadyBlend=0,this.recoilPitch=0,this.recoilPitchVel=0,this.recoilYaw=0,this.recoilYawVel=0,this.flinchRoll=0,this.flinchRollVel=0,this.flinchPitch=0,this.flinchPitchVel=0,this.landingDip=0,this.landingDipVel=0,this.stepSmoothOffset=0,this.rawMouseDeltaX=0,this.rawMouseDeltaY=0,this.applyOverrideCamera()}clearOverridePose(){this.overrideActive&&(this.overrideActive=!1,this.camera.rotation.order="YXZ",this.pitch=pi.clamp(this.pitch,-An,An),this.roll=0,this.rawMouseDeltaX=0,this.rawMouseDeltaY=0)}update(e,t,i,n){const s=Math.min(Math.max(e,0),dx);if(this.elapsedTime+=s,this.overrideActive)return this.applyOverrideCamera(),this.syncAudioListener(i),this.lookDeltaResult.lookDeltaX=0,this.lookDeltaResult.lookDeltaY=0,this.lookDeltaResult;this.updateHealthAndEffects(s,i),this.updateHoldBreath(s,n);let o=0,r=0;if(this.locked&&this.isAlive){const d=gx*(n?vx:1);o=this.rawMouseDeltaX*d,r=this.rawMouseDeltaY*d,this.yaw-=o,this.pitch=pi.clamp(this.pitch-r,-An,An),r>0&&this.recoilPitch>0&&(this.recoilPitch=Math.max(0,this.recoilPitch-r*.85))}this.rawMouseDeltaX=0,this.rawMouseDeltaY=0;const l=this.isGrounded;let c=0;if(s>0&&(c=this.updateMovementAndPhysics(s,t,i,n)),this.detectVaultOpportunity(t),!l&&this.isGrounded&&!this.isVaulting&&c>1.6){const d=Math.min(1,(c-1.2)/9.5);this.landingDipVel-=.55+d*1.25,i.playFootstep(this.groundSurface,c>4.8),c>4&&this.addTrauma(Math.min(.32,(c-3.5)*.055))}return this.updateCameraTransform(s,t,i,n),this.syncAudioListener(i),this.lookDeltaResult.lookDeltaX=o,this.lookDeltaResult.lookDeltaY=r,this.lookDeltaResult}getSnapshot(){const e=Math.hypot(this.velocity.x,this.velocity.z);return this.snapshot.position.copy(this.position),this.snapshot.eyePosition.copy(this.eyePosition),this.snapshot.velocity.copy(this.velocity),this.snapshot.yaw=this.yaw,this.snapshot.pitch=this.pitch,this.snapshot.stance=this.stance,this.snapshot.isGrounded=this.isGrounded,this.snapshot.isSprinting=this.isSprinting,this.snapshot.moveSpeedRatio=Math.min(1,e/Ad),this.snapshot.health=this.health,this.snapshot.maxHealth=this.maxHealth,this.snapshot.isAlive=this.isAlive,this.snapshot.damageFlash=this.damageFlash,this.hasDamageSource?(this.snapshotDamageSource.copy(this.lastDamageSourcePosVec),this.snapshot.lastDamageSourcePos=this.snapshotDamageSource):this.snapshot.lastDamageSourcePos=null,this.snapshot.lastDamageTime=this.lastDamageTime,this.snapshot.leanAmount=this.leanAmount,this.snapshot.isVaulting=this.isVaulting,this.snapshot.isHoldingBreath=this.isHoldingBreath,this.snapshot.canVault=this.canVault,this.snapshot}dispose(){document.removeEventListener("pointerlockchange",this.handlePointerLockChange),document.removeEventListener("pointerlockerror",this.handlePointerLockError),window.removeEventListener("mousemove",this.handleMouseMove),window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleWindowBlur),this.unlock(),this.clearInputState(),this.lockChangeCallbacks.length=0}clearInputState(){this.heldKeys.clear(),this.crouchHeld=!1,this.rawMouseDeltaX=0,this.rawMouseDeltaY=0,this.jumpBufferTimer=0,this.pendingSlideRequest=!1}onCrouchKeyPressed(e){if(this.isVaulting)return;const t=Math.hypot(this.velocity.x,this.velocity.z);if(this.isGrounded&&this.stance!=="sliding"&&this.slideCooldown<=0&&t>Pd&&(this.isSprinting||this.isShiftHeld())){this.pendingSlideRequest=!0,this.pendingSlideFromToggle=e;return}e&&(this.stance==="sliding"?this.slideTimer<Ba-.22&&(this.slideTimer=0,this.stance="crouching",this.crouchToggled=!0):this.crouchToggled=!this.crouchToggled)}isShiftHeld(){return this.heldKeys.has("ShiftLeft")||this.heldKeys.has("ShiftRight")}getMoveForward(){return!this.locked||!this.isAlive?0:(this.heldKeys.has("KeyW")||this.heldKeys.has("ArrowUp")?1:0)-(this.heldKeys.has("KeyS")||this.heldKeys.has("ArrowDown")?1:0)}getMoveStrafe(){return!this.locked||!this.isAlive?0:(this.heldKeys.has("KeyD")||this.heldKeys.has("ArrowRight")?1:0)-(this.heldKeys.has("KeyA")||this.heldKeys.has("ArrowLeft")?1:0)}getLeanInput(){return!this.locked||!this.isAlive||this.isVaulting||this.stance==="sliding"?0:(this.heldKeys.has("KeyE")?1:0)-(this.heldKeys.has("KeyQ")?1:0)}updateHealthAndEffects(e,t){this.damageFlash>0&&(this.damageFlash=Math.max(0,this.damageFlash-Sx*e)),this.isAlive&&(this.timeSinceDamage+=e,this.health<this.maxHealth&&this.timeSinceDamage>=yx&&(this.health=Math.min(this.maxHealth,this.health+Mx*e)));const i=pi.clamp((Bd-this.health)/Bd,0,1);if(this.lowHealthMuffle+=(i-this.lowHealthMuffle)*(1-Math.exp(-8.5*e)),Math.abs(this.lowHealthMuffle-i)<1e-4&&(this.lowHealthMuffle=i),t.setLowHealthMuffle?.(this.lowHealthMuffle),this.trauma>0&&(this.trauma=Math.max(0,this.trauma-xx*e)),Math.abs(this.recoilPitch)>1e-5||Math.abs(this.recoilPitchVel)>1e-5){const o=-180*this.recoilPitch-Ud*this.recoilPitchVel;this.recoilPitchVel+=o*e,this.recoilPitch+=this.recoilPitchVel*e}else this.recoilPitch=0,this.recoilPitchVel=0;if(Math.abs(this.recoilYaw)>1e-5||Math.abs(this.recoilYawVel)>1e-5){const o=-180*this.recoilYaw-Ud*this.recoilYawVel;this.recoilYawVel+=o*e,this.recoilYaw+=this.recoilYawVel*e}else this.recoilYaw=0,this.recoilYawVel=0;const n=19.5;this.flinchRollVel+=(-155*this.flinchRoll-n*this.flinchRollVel)*e,this.flinchRoll+=this.flinchRollVel*e,this.flinchPitchVel+=(-155*this.flinchPitch-n*this.flinchPitchVel)*e,this.flinchPitch+=this.flinchPitchVel*e;const s=22;this.landingDipVel+=(-145*this.landingDip-s*this.landingDipVel)*e,this.landingDip=pi.clamp(this.landingDip+this.landingDipVel*e,-.18,.04),this.stepSmoothOffset*=Math.exp(-16*e),Math.abs(this.stepSmoothOffset)<1e-4&&(this.stepSmoothOffset=0)}updateHoldBreath(e,t){const i=this.isAlive&&t&&!this.isVaulting?1:0;this.adsBlend+=(i-this.adsBlend)*(1-Math.exp(-12*e)),Math.abs(this.adsBlend-i)<1e-4&&(this.adsBlend=i),this.locked&&this.isAlive&&t&&!this.isVaulting&&this.stance!=="sliding"&&this.isShiftHeld()&&!this.breathExhausted&&this.breathStamina>0?(this.isHoldingBreath=!0,this.breathStamina=Math.max(0,this.breathStamina-e/ax),this.breathStamina<=0&&(this.breathExhausted=!0,this.isHoldingBreath=!1)):(this.isHoldingBreath=!1,this.breathStamina=Math.min(1,this.breathStamina+e/ox),this.breathExhausted&&this.breathStamina>=1&&(this.breathExhausted=!1));const s=this.isHoldingBreath?1:0,o=this.isHoldingBreath?9.5:6;this.breathSteadyBlend+=(s-this.breathSteadyBlend)*(1-Math.exp(-o*e))}detectVaultOpportunity(e){if(this.canVault=!1,!this.locked||!this.isAlive||!this.isGrounded||this.isVaulting||this.stance==="sliding"||this.vaultCooldown>0||this.getMoveForward()<0||Math.abs(this.pitch)>1.12)return;const t=this.position.x,i=this.position.y,n=this.position.z,s=-Math.sin(this.yaw),o=-Math.cos(this.yaw),r=.06,l=i+.42,c=i+1.65;let d=kd+1,h=null,u=0;for(let S=0;S<e.length;S++){const C=e[S];if(C.blocksMovement===!1)continue;const L=C.box;if(L.max.y<=l||L.min.y>=c)continue;const I=L.min.x-r,U=L.max.x+r,N=L.min.z-r,O=L.max.z+r;let G,B;if(Math.abs(s)<1e-8){if(t<I||t>U)continue;G=-1/0,B=1/0}else{const Y=1/s,se=(I-t)*Y,ce=(U-t)*Y;G=se<ce?se:ce,B=se<ce?ce:se}let j,re;if(Math.abs(o)<1e-8){if(n<N||n>O)continue;j=-1/0,re=1/0}else{const Y=1/o,se=(N-n)*Y,ce=(O-n)*Y;j=se<ce?se:ce,re=se<ce?ce:se}const oe=G>j?G:j,we=B<re?B:re;if(we<0||oe>we||oe>kd)continue;const Fe=oe>0?oe:0;Fe<d&&(d=Fe,h=C,u=we)}if(!h)return;const f=h.box.max.y-i;if(f<Q2||f>j2)return;const g=u-d;if(g<=.02||g>J2)return;const v=h.box.max.y,m=(d+u)*.5,p=t+s*m,M=n+o*m,x=v+.12;if(!this.hasVerticalClearance(p,v+.04,M,v+Ld,e))return;const y=pi.clamp(u+Ts+.14,ex,tx),E=t+s*y,b=n+o*y;let w=0;const P=Ts-.04,_=P*P;for(let S=0;S<e.length;S++){const C=e[S];if(C.blocksMovement===!1)continue;const L=C.box;if(L.max.y>v+.04)continue;const I=E<L.min.x?L.min.x:E>L.max.x?L.max.x:E,U=b<L.min.z?L.min.z:b>L.max.z?L.max.z:b,N=E-I,O=b-U;N*N+O*O<_&&L.max.y>w&&(w=L.max.y)}i-w>1.85||w-i>.85||this.hasVerticalClearance(E,w+.04,b,w+Ld,e)&&(this.canVault=!0,this.vaultCandidateApex.set(p,x,M),this.vaultCandidateEnd.set(E,w,b))}startVault(e){this.isVaulting=!0,this.canVault=!1,this.vaultTimer=0,this.isGrounded=!1,this.isSprinting=!1,this.coyoteTimer=0,this.jumpBufferTimer=0,this.crouchToggled=!1,this.stance="standing",this.currentColliderHeight=Zn,this.vaultStart.copy(this.position),this.vaultApex.copy(this.vaultCandidateApex),this.vaultEnd.copy(this.vaultCandidateEnd);const t=this.getMoveStrafe();this.vaultRollSign=t!==0?-Math.sign(t):1,this.velocity.set(0,0,0),this.addTrauma(.085),e.playVault?.()}updateVaultMotion(e,t,i){this.vaultTimer+=e;const n=Math.min(1,this.vaultTimer/ix),s=n*n*(3-2*n),o=this.vaultStart.x+(this.vaultEnd.x-this.vaultStart.x)*s,r=this.vaultStart.z+(this.vaultEnd.z-this.vaultStart.z)*s,l=this.vaultStart.y,c=this.vaultEnd.y,d=2*this.vaultApex.y-.5*(l+c),h=1-n,u=h*h*l+2*h*n*d+n*n*c;if(this.position.set(o,Math.max(0,u),r),n<.58){const f=n/.58;this.vaultPitchOffset=-Id*Math.sin(f*Math.PI)}else{const f=(n-.58)/.42;this.vaultPitchOffset=Id*.28*Math.sin(f*Math.PI)}if(this.vaultRollOffset=this.vaultRollSign*sx*Math.sin(n*Math.PI),this.vaultEyeOffset=-.12*Math.sin(n*Math.PI),n>=1){this.isVaulting=!1,this.vaultCooldown=nx,this.vaultPitchOffset=0,this.vaultRollOffset=0,this.vaultEyeOffset=0,this.position.copy(this.vaultEnd),this.isGrounded=!0,this.velocity.y=0;const f=this.vaultEnd.x-this.vaultStart.x,g=this.vaultEnd.z-this.vaultStart.z,v=Math.hypot(f,g),m=this.getMoveForward()>0?3.5:1.1;v>1e-4&&(this.velocity.x=f/v*m,this.velocity.z=g/v*m),this.canStandAt(this.position.x,this.position.y,this.position.z,t)||(this.stance="crouching",this.currentColliderHeight=Ho,this.crouchToggled=!0),this.landingDipVel-=.72,i.playFootstep(this.groundSurface,!1)}}updateMovementAndPhysics(e,t,i,n){if(this.slideCooldown>0&&(this.slideCooldown=Math.max(0,this.slideCooldown-e)),this.vaultCooldown>0&&(this.vaultCooldown=Math.max(0,this.vaultCooldown-e)),this.jumpBufferTimer>0&&(this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-e)),this.isVaulting)return this.updateVaultMotion(e,t,i),0;if(this.isGrounded?this.coyoteTimer=Y2:this.coyoteTimer>0&&(this.coyoteTimer=Math.max(0,this.coyoteTimer-e)),this.jumpBufferTimer>0&&this.isAlive&&(this.detectVaultOpportunity(t),this.canVault))return this.startVault(i),this.updateVaultMotion(e,t,i),0;const s=this.getMoveForward(),o=this.getMoveStrafe(),r=this.getLeanInput(),l=this.locked&&this.isAlive&&this.isShiftHeld(),c=-Math.sin(this.yaw),d=-Math.cos(this.yaw),h=Math.cos(this.yaw),u=-Math.sin(this.yaw);let f=c*s+h*o,g=d*s+u*o;const v=Math.hypot(f,g);if(v>1e-5&&(f/=v,g/=v),this.pendingSlideRequest){this.pendingSlideRequest=!1;const y=Math.hypot(this.velocity.x,this.velocity.z);this.isAlive&&this.isGrounded&&this.slideCooldown<=0&&!n&&y>Pd?(this.stance="sliding",this.currentColliderHeight=ux,this.slideTimer=Ba,this.isSprinting=!1,this.crouchToggled=this.pendingSlideFromToggle,y>.1?this.slideDir.set(this.velocity.x/y,0,this.velocity.z/y):this.slideDir.set(c,0,d),this.slideRollSign=o!==0?-Math.sign(o):-1,this.velocity.x=this.slideDir.x*vl,this.velocity.z=this.slideDir.z*vl,i.playSlide()):this.pendingSlideFromToggle&&(this.crouchToggled=!this.crouchToggled)}if(this.stance==="crouching"&&l&&s>0&&!n&&r===0&&!this.crouchHeld&&this.canStandAt(this.position.x,this.position.y,this.position.z,t)&&(this.crouchToggled=!1),this.stance==="sliding")if(this.slideTimer-=e,this.isSprinting=!1,this.jumpBufferTimer>0&&this.coyoteTimer>0&&this.slideTimer<Ba-.16&&this.canStandAt(this.position.x,this.position.y,this.position.z,t))this.slideTimer=0,this.slideCooldown=xl,this.crouchToggled=!1,this.stance="standing",this.currentColliderHeight=Zn,this.executeJump();else if(this.slideTimer<=0||!this.isAlive)this.slideTimer=0,this.slideCooldown=xl,!(this.crouchToggled||this.crouchHeld)&&this.canStandAt(this.position.x,this.position.y,this.position.z,t)?(this.stance="standing",this.currentColliderHeight=Zn):(this.stance="crouching",this.currentColliderHeight=Ho);else{const y=1-this.slideTimer/Ba,E=Math.pow(1-y,1.35),b=Dd+(vl-Dd)*E;if(o!==0){const w=1.15*e;this.slideDir.x+=h*o*w,this.slideDir.z+=u*o*w;const P=Math.hypot(this.slideDir.x,this.slideDir.z);P>1e-5&&(this.slideDir.x/=P,this.slideDir.z/=P)}this.velocity.x=this.slideDir.x*b,this.velocity.z=this.slideDir.z*b}if(this.stance!=="sliding"){this.crouchToggled||this.crouchHeld?(this.stance="crouching",this.currentColliderHeight=Ho):this.stance==="crouching"?this.canStandAt(this.position.x,this.position.y,this.position.z,t)&&(this.stance="standing",this.currentColliderHeight=Zn):(this.stance="standing",this.currentColliderHeight=Zn);const E=this.isAlive&&this.isGrounded&&l&&s>0&&!n&&r===0&&this.stance==="standing";this.isSprinting=E;let b=B2;this.stance==="crouching"?b=n?G2:O2:n?b=V2:this.isSprinting&&(b=Ad),Math.abs(this.leanAmount)>.15&&!this.isSprinting&&(b=Math.min(b,3.2));const w=f*b,P=g*b;if(this.isGrounded)if(v>1e-5&&this.isAlive){const _=w-this.velocity.x,S=P-this.velocity.z,C=Math.hypot(_,S),L=Cd*e;if(C<=L)this.velocity.x=w,this.velocity.z=P;else{const I=L/C;this.velocity.x+=_*I,this.velocity.z+=S*I}}else{const _=Math.hypot(this.velocity.x,this.velocity.z);if(_>1e-4){const S=H2*e,L=Math.max(0,_-S)/_;this.velocity.x*=L,this.velocity.z*=L}else this.velocity.x=0,this.velocity.z=0}else if(v>1e-5&&this.isAlive){const _=Cd*W2,S=Math.hypot(this.velocity.x,this.velocity.z),C=Math.max(S,b);this.velocity.x+=f*_*e,this.velocity.z+=g*_*e;const L=Math.hypot(this.velocity.x,this.velocity.z);if(L>C&&L>1e-5){const I=C/L;this.velocity.x*=I,this.velocity.z*=I}}this.jumpBufferTimer>0&&this.coyoteTimer>0&&this.isAlive&&(this.stance==="crouching"?this.canStandAt(this.position.x,this.position.y,this.position.z,t)&&(this.crouchToggled=!1,this.stance="standing",this.currentColliderHeight=Zn,this.executeJump()):this.executeJump())}this.isGrounded?this.velocity.y<0&&(this.velocity.y=0):this.velocity.y-=q2*e;const m=Math.max(Math.hypot(this.velocity.x*e,this.velocity.z*e),Math.abs(this.velocity.y*e)),p=Math.max(1,Math.min(4,Math.ceil(m/hx))),M=e/p;let x=0;for(let y=0;y<p;y++){const E=this.integrateSubstep(M,t);E>x&&(x=E)}if(this.stance==="sliding"&&this.slideTimer<Ba-.08){const y=Math.hypot(this.velocity.x,this.velocity.z);y<2?(this.slideTimer=0,this.slideCooldown=xl,this.stance="crouching",this.currentColliderHeight=Ho):this.slideDir.set(this.velocity.x/y,0,this.velocity.z/y)}return x}executeJump(){this.velocity.y=X2,this.isGrounded=!1,this.coyoteTimer=0,this.jumpBufferTimer=0}integrateSubstep(e,t){const i=this.position.x,n=this.position.y,s=this.position.z,o=this.isGrounded,r=this.currentColliderHeight,l=i+this.velocity.x*e,c=s+this.velocity.z*e;this.resolveHorizontal(l,n,c,this.velocity.x,this.velocity.z,r,t,this.resolveFlat);let d=this.resolveFlat.x,h=this.resolveFlat.z,u=this.resolveFlat.vx,f=this.resolveFlat.vz,g=!1,v=n;if((o||this.velocity.y<=.4)&&this.resolveFlat.hitSteppable&&this.resolveFlat.bestStepY>n+ia&&this.resolveFlat.bestStepY<=n+Ml){const C=this.resolveFlat.bestStepY;if(this.hasVerticalClearance(i,n,s,C+r,t)){this.resolveHorizontal(l,C,c,this.velocity.x,this.velocity.z,r,t,this.resolveStep);const L=(this.resolveFlat.x-i)*(this.resolveFlat.x-i)+(this.resolveFlat.z-s)*(this.resolveFlat.z-s);(this.resolveStep.x-i)*(this.resolveStep.x-i)+(this.resolveStep.z-s)*(this.resolveStep.z-s)>L+1e-6&&this.hasSupportAtHeight(this.resolveStep.x,this.resolveStep.z,C,t)&&this.hasVerticalClearance(this.resolveStep.x,C,this.resolveStep.z,C+r,t)&&(d=this.resolveStep.x,h=this.resolveStep.z,u=this.resolveStep.vx,f=this.resolveStep.vz,v=C,g=!0)}}if(this.position.x=d,this.position.z=h,this.velocity.x=u,this.velocity.z=f,g){const C=v-n;this.position.y=v,this.stepSmoothOffset=Math.max(-Ml,this.stepSmoothOffset-C)}const m=this.position.y,p=this.velocity.y;let M=m+p*e;const x=Ts-Go,y=x*x,E=o&&p<=0?.055:.004;let b=-1/0,w=1/0,P="asphalt",_=!1;for(let C=0;C<t.length;C++){const L=t[C];if(L.blocksMovement===!1)continue;const I=L.box,U=I.min,N=I.max,O=this.position.x<U.x?U.x:this.position.x>N.x?N.x:this.position.x,G=this.position.z<U.z?U.z:this.position.z>N.z?N.z:this.position.z,B=this.position.x-O,j=this.position.z-G;if(!(B*B+j*j>=y)&&(p>0&&m+r<=U.y+.06&&M+r>U.y&&(M=Math.min(M,U.y-r),_=!0),p<=0)){const re=N.y;if(m>=re-.065&&M<=re+E){const we=(N.x-U.x)*(N.z-U.z);(re>b+.001||Math.abs(re-b)<=.001&&we<w)&&(b=re,w=we,P=L.surface)}}}_&&(this.velocity.y=0),M<=(o&&p<=0?.02:0)&&b<0&&(b=0,P="asphalt");let S=0;return p<=0&&b>-1/0&&M<=b+E?(!this.isGrounded&&p<0&&(S=-p),this.position.y=Math.max(0,b),this.velocity.y=0,this.isGrounded=!0,this.groundSurface=P):(this.position.y=Math.max(0,M),this.position.y<=0&&p<=0?(!this.isGrounded&&p<0&&(S=-p),this.position.y=0,this.velocity.y=0,this.isGrounded=!0,this.groundSurface="asphalt"):this.isGrounded=!1),S}resolveHorizontal(e,t,i,n,s,o,r,l){let c=e,d=i,h=n,u=s,f=!1,g=-1/0;const v=Ts,m=v*v,p=t+ia,M=t+o-ia;for(let x=0;x<cx;x++){let y=!1;for(let E=0;E<r.length;E++){const b=r[E];if(b.blocksMovement===!1)continue;const w=b.box,P=w.min,_=w.max;if(_.y<=p||P.y>=M)continue;const S=c<P.x?P.x:c>_.x?_.x:c,C=d<P.z?P.z:d>_.z?_.z:d,L=c-S,I=d-C,U=L*L+I*I;if(U>=m)continue;y=!0;const N=_.y-t;N>ia&&N<=Ml&&(f=!0,_.y>g&&(g=_.y));let O=0,G=0,B=0;if(U>1e-10){const re=Math.sqrt(U);O=L/re,G=I/re,B=v-re}else{const re=c-P.x,oe=_.x-c,we=d-P.z,Fe=_.z-d;let Y=re;O=-1,G=0,oe<Y&&(Y=oe,O=1,G=0),we<Y&&(Y=we,O=0,G=-1),Fe<Y&&(Y=Fe,O=0,G=1),B=Y+v}c+=O*B,d+=G*B;const j=h*O+u*G;j<0&&(h-=j*O,u-=j*G)}if(!y)break}l.x=c,l.z=d,l.vx=h,l.vz=u,l.hitSteppable=f,l.bestStepY=g}canStandAt(e,t,i,n){const s=t+Zn,o=t+this.currentColliderHeight-.02,r=Ts-Go,l=r*r;for(let c=0;c<n.length;c++){const d=n[c];if(d.blocksMovement===!1)continue;const h=d.box;if(h.max.y<=o||h.min.y>=s)continue;const u=e<h.min.x?h.min.x:e>h.max.x?h.max.x:e,f=i<h.min.z?h.min.z:i>h.max.z?h.max.z:i,g=e-u,v=i-f;if(g*g+v*v<l)return!1}return!0}hasVerticalClearance(e,t,i,n,s){const o=Ts-Go,r=o*o,l=t+ia,c=n-ia;for(let d=0;d<s.length;d++){const h=s[d];if(h.blocksMovement===!1)continue;const u=h.box;if(u.max.y<=l||u.min.y>=c)continue;const f=e<u.min.x?u.min.x:e>u.max.x?u.max.x:e,g=i<u.min.z?u.min.z:i>u.max.z?u.max.z:i,v=e-f,m=i-g;if(v*v+m*m<r)return!1}return!0}hasSupportAtHeight(e,t,i,n){const s=Ts-Go,o=s*s;for(let r=0;r<n.length;r++){const l=n[r];if(l.blocksMovement===!1)continue;const c=l.box;if(Math.abs(c.max.y-i)>.025)continue;const d=e<c.min.x?c.min.x:e>c.max.x?c.max.x:e,h=t<c.min.z?c.min.z:t>c.max.z?c.max.z:t,u=e-d,f=t-h;if(u*u+f*f<o)return!0}return!1}computeSafeLeanFraction(e,t,i,n,s,o){const r=$2;let l=1;for(let c=0;c<o.length;c++){const d=o[c];if(d.blocksMovement===!1)continue;const h=d.box;if(t<=h.min.y-r||t>=h.max.y+r)continue;const u=h.min.x-r,f=h.max.x+r,g=h.min.z-r,v=h.max.z+r;if(e>=u&&e<=f&&i>=g&&i<=v){const b=e<h.min.x?h.min.x:e>h.max.x?h.max.x:e,w=i<h.min.z?h.min.z:i>h.max.z?h.max.z:i,P=b-e,_=w-i;if(n*P+s*_>1e-6||P===0&&_===0)return 0;continue}let m,p;if(Math.abs(n)<1e-8){if(e<u||e>f)continue;m=-1/0,p=1/0}else{const b=1/n,w=(u-e)*b,P=(f-e)*b;m=w<P?w:P,p=w<P?P:w}let M,x;if(Math.abs(s)<1e-8){if(i<g||i>v)continue;M=-1/0,x=1/0}else{const b=1/s,w=(g-i)*b,P=(v-i)*b;M=w<P?w:P,x=w<P?P:w}const y=m>M?m:M,E=p<x?p:x;if(E>=0&&y<=E&&y>=0&&y<l&&(l=y,l<=0))return 0}return l}updateCameraTransform(e,t,i,n){let s=na,o=11.5;this.isAlive?this.stance==="sliding"?(s=px,o=19):this.stance==="crouching"&&(s=fx,o=13.5):(s=mx,o=6);const r=1-Math.exp(-o*e);this.currentEyeHeight+=(s-this.currentEyeHeight)*r;const l=Math.hypot(this.velocity.x,this.velocity.z),c=this.isAlive&&this.isGrounded&&!this.isVaulting&&this.stance!=="sliding"&&l>.45,d=c?Math.min(1,l/2.2):0;if(this.bobBlend+=(d-this.bobBlend)*(1-Math.exp(-10*e)),c){const Me=.8+l*.28,Ae=this.bobPhase;this.bobPhase+=e*Me*Math.PI;const it=Math.floor((Ae+Math.PI*.5)/Math.PI);Math.floor((this.bobPhase+Math.PI*.5)/Math.PI)!==it&&l>.65&&i.playFootstep(this.groundSurface,this.isSprinting)}const h=n?.2:1,u=this.isSprinting?1.55:this.stance==="crouching"?.65:1,f=.022*u*h*this.bobBlend,g=.014*u*h*this.bobBlend,v=.0055*u*h*this.bobBlend,m=Math.cos(this.bobPhase*2)*f,p=Math.sin(this.bobPhase)*g,M=Math.sin(this.bobPhase)*v,x=this.trauma*this.trauma;let y=0,E=0,b=0,w=0,P=0;if(x>1e-5){const Me=this.elapsedTime*34;y=x*.042*(Math.sin(Me*1.13+.7)*.65+Math.sin(Me*2.71+1.9)*.35),E=x*.036*(Math.sin(Me*1.37+2.4)*.65+Math.cos(Me*2.43+.5)*.35),b=x*.056*(Math.sin(Me*.97+4.1)*.65+Math.sin(Me*2.19+3.2)*.35),w=x*.014*Math.sin(Me*1.83+1.1),P=x*.014*Math.cos(Me*2.11+2.7)}const _=Math.cos(this.yaw),S=-Math.sin(this.yaw),C=p+w,L=this.position.x+_*C,I=this.position.y+this.currentEyeHeight+this.vaultEyeOffset+this.stepSmoothOffset+this.landingDip+m+P,U=this.position.z+S*C,N=this.getLeanInput(),O=Math.sign(N!==0?N:this.leanAmount);let G=1;O!==0&&(G=this.computeSafeLeanFraction(L,I,U,_*O*yl,S*O*yl,t));const B=N*G,j=1-Math.exp(-12*e);if(this.leanAmount+=(B-this.leanAmount)*j,N===0&&Math.abs(this.leanAmount)<1e-4&&(this.leanAmount=0),O!==0&&Math.sign(this.leanAmount)===O){const Me=O*G;O>0&&this.leanAmount>Me?this.leanAmount=Me:O<0&&this.leanAmount<Me&&(this.leanAmount=Me)}const re=this.leanAmount*yl,oe=-this.leanAmount*Z2,we=this.getMoveStrafe();let Fe=0;this.isAlive?this.isVaulting?Fe=this.vaultRollOffset:this.stance==="sliding"?Fe=this.slideRollSign*K2:Fe=oe-we*(n?.005:.015)+M:Fe=.24,this.roll+=(Fe-this.roll)*(1-Math.exp(-12.5*e));let Y=0,se=0;if(this.adsBlend>1e-4&&this.isAlive){const Me=this.elapsedTime*1.45,Ae=this.stance==="crouching"?.78:1,it=rx*this.adsBlend*Ae*(1-lx*this.breathSteadyBlend);se=it*(Math.sin(Me)*.72+Math.sin(Me*.53+1.3)*.28),Y=it*(Math.sin(Me*2+.4)*.65+Math.cos(Me*.87+.8)*.35)}this.eyePosition.set(L+_*re,I,U+S*re);const ce=pi.clamp(this.pitch+this.recoilPitch+this.flinchPitch+y+Y+this.vaultPitchOffset,-zd,zd),me=this.yaw+this.recoilYaw+E+se,be=this.roll+this.flinchRoll+b;this.camera.rotation.order="YXZ",this.camera.position.copy(this.eyePosition),this.camera.rotation.set(ce,me,be,"YXZ")}applyOverrideCamera(){this.camera.up.set(0,1,0),this.camera.rotation.order="YXZ",this.camera.position.copy(this.overridePos),this.camera.lookAt(this.overrideLookAt),this.camera.rotation.z=0,this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x,this.roll=0,this.eyePosition.copy(this.overridePos),this.position.set(this.overridePos.x,Math.max(0,this.overridePos.y-na),this.overridePos.z)}syncAudioListener(e){this.camForward.set(0,0,-1).applyQuaternion(this.camera.quaternion),this.camUp.set(0,1,0).applyQuaternion(this.camera.quaternion),e.updateListener(this.camera.position,this.camForward,this.camUp)}}const Ec=.42,Xu=.104,bx=.015,ir=.0635,Si={m4a1:{id:"m4a1",name:"M4A1 SOPMOD",caliber:"5.56×45MM NATO",defaultFireMode:"AUTO",canToggleFireMode:!0,rpm:750,magSize:30,startReserve:150,maxReserve:180,damage:34,range:140,adsSpeed:21.5,adsFovScale:.72,reloadDuration:2.1,reloadMagOutAt:.22,reloadMagInAt:.66,reloadBoltAt:.84,equipDuration:.34,hipSpread:.022,adsSpread:.0018,moveSpreadBonus:.015,spreadPerShot:.0046,maxSpread:.058,spreadRecovery:.09,recoilPitch:.0115,recoilYawRange:.0062,viewKickZ:.026,viewKickPitch:.044,viewKickRoll:.032,hipPos:new T(.106,-.082,-.175),hipRot:new Ii(.012,.026,-.016),adsPos:new T(0,-Xu*Ec,-.118),sprintPosOffset:new T(-.072,-.022,.032),sprintRotOffset:new Ii(.42,.64,.44)},m19:{id:"m19",name:"M19 TACTICAL",caliber:"9×19MM PARA",defaultFireMode:"SEMI",canToggleFireMode:!1,rpm:420,magSize:15,startReserve:75,maxReserve:90,damage:28,range:85,adsSpeed:31.5,adsFovScale:.84,reloadDuration:1.5,reloadMagOutAt:.2,reloadMagInAt:.64,reloadBoltAt:.84,equipDuration:.2,hipSpread:.017,adsSpread:.0022,moveSpreadBonus:.01,spreadPerShot:.0055,maxSpread:.046,spreadRecovery:.115,recoilPitch:.0145,recoilYawRange:.0048,viewKickZ:.028,viewKickPitch:.09,viewKickRoll:.022,hipPos:new T(.094,-.092,-.232),hipRot:new Ii(.016,.034,-.015),adsPos:new T(0,-ir*Ec,-.214),sprintPosOffset:new T(-.048,-.024,.036),sprintRotOffset:new Ii(.38,.46,.34)}};function si(a,e,t){return a<e?e:a>t?t:a}function _i(a,e,t){return a+(e-a)*t}function dn(a,e,t){const i=si((t-a)/(e-a),0,1);return i*i*(3-2*i)}function qo(a){let e=a>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Sl(a,e){const t=a.width,i=a.height,s=a.getContext("2d").getImageData(0,0,t,i).data,o=document.createElement("canvas");o.width=t,o.height=i;const r=o.getContext("2d"),l=r.createImageData(t,i),c=l.data,d=(h,u)=>{const f=(h%t+t)%t,g=(u%i+i)%i;return s[(g*t+f)*4]/255};for(let h=0;h<i;h++)for(let u=0;u<t;u++){const f=d(u-1,h-1),g=d(u,h-1),v=d(u+1,h-1),m=d(u-1,h),p=d(u+1,h),M=d(u-1,h+1),x=d(u,h+1),y=d(u+1,h+1),E=-f+v-2*m+2*p-M+y,b=-f-2*g-v+M+2*x+y;let w=-E*e,P=b*e,_=1;const S=1/Math.sqrt(w*w+P*P+_*_);w*=S,P*=S,_*=S;const C=(h*t+u)*4;c[C]=si((w*.5+.5)*255,0,255)|0,c[C+1]=si((P*.5+.5)*255,0,255)|0,c[C+2]=si((_*.5+.5)*255,0,255)|0,c[C+3]=255}return r.putImageData(l,0,0),o}function Yo(a,e=12){const t=a.getAttribute("uv");if(t){for(let i=0;i<t.count;i++)t.setXY(i,t.getX(i)*e,t.getY(i)*e);t.needsUpdate=!0}}function wx(a){const i=[],n=[],s=[];for(let l=0;l<=14;l++){const c=l/14,d=c*a,h=Math.exp(-Math.pow((c-.08)/.06,2))*.0055,u=Math.sin(c*Math.PI*.85)*.0085,f=_i(.043,.06,c)+u+h,g=_i(.037,.052,c)+u*.85+h;for(let v=0;v<=16;v++){const m=v/16,p=m*Math.PI*2,M=Math.sin(p*3+c*2.2)*.003+Math.sin(p*5-c*3.4)*.0018,x=Math.exp(-c*4.5)*Math.sin(c*26+p*2)*.002,y=(M+x)*dn(0,.14,c),E=Math.cos(p)*(f+y),b=Math.sin(p)*(g+y);i.push(E,d,b),n.push(m*2,c*2.4)}}const o=17;for(let l=0;l<14;l++)for(let c=0;c<16;c++){const d=l*o+c,h=d+1,u=d+o,f=u+1;s.push(d,u,h),s.push(h,u,f)}const r=new ui;return r.setAttribute("position",new Dt(i,3)),r.setAttribute("uv",new Dt(n,2)),r.setIndex(s),r.computeVertexNormals(),r}function Tx(){const a=[],e=[],t=(Ze,Rt=1,Jt=1,oi=!1)=>{const It=new di(Ze);return It.wrapS=Tn,It.wrapT=Tn,It.repeat.set(Rt,Jt),It.anisotropy=4,oi&&(It.colorSpace=Lt),It.needsUpdate=!0,a.push(It),It},n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=document.createElement("canvas");o.width=256,o.height=256;const r=o.getContext("2d"),l=document.createElement("canvas");l.width=256,l.height=256;const c=l.getContext("2d"),d=qo(4109);s.fillStyle="#343c48",s.fillRect(0,0,256,256),r.fillStyle="rgb(117,117,117)",r.fillRect(0,0,256,256),c.fillStyle="rgb(128,128,128)",c.fillRect(0,0,256,256);const h=s.getImageData(0,0,256,256),u=r.getImageData(0,0,256,256),f=c.getImageData(0,0,256,256),g=h.data,v=u.data,m=f.data;for(let Ze=0;Ze<256;Ze++){const Rt=(d()-.5)*4;for(let Jt=0;Jt<256;Jt++){const oi=(d()-.5)*14+Rt,It=(Ze*256+Jt)*4;g[It]=si(52+oi*.55,38,68)|0,g[It+1]=si(60+oi*.62,44,78)|0,g[It+2]=si(72+oi*.7,54,92)|0,g[It+3]=255;const gi=si(117-oi*1.15,97,138)|0;v[It]=gi,v[It+1]=gi,v[It+2]=gi,v[It+3]=255;const Ht=si(128+oi*1.45,108,148)|0;m[It]=Ht,m[It+1]=Ht,m[It+2]=Ht,m[It+3]=255}}s.putImageData(h,0,0),r.putImageData(u,0,0),c.putImageData(f,0,0);for(let Ze=0;Ze<650;Ze++){const Rt=d()*256|0,Jt=d()*256|0,oi=d()>.75;s.fillStyle=oi?"rgba(116,128,144,0.12)":"rgba(22,26,32,0.14)",s.fillRect(Rt,Jt,2+(d()*4|0),1)}const p=t(n,2,2,!0),M=t(o,2,2,!1),x=t(Sl(l,.42),2,2,!1),y=128,E=document.createElement("canvas");E.width=y,E.height=y;const b=E.getContext("2d"),w=qo(9917),P=b.createImageData(y,y),_=P.data;for(let Ze=0;Ze<y;Ze++)for(let Rt=0;Rt<y;Rt++){const Jt=Rt&1^Ze&1?6:-6,oi=(w()-.5)*30,It=si(128+Jt+oi,92,164)|0,gi=(Ze*y+Rt)*4;_[gi]=It,_[gi+1]=It,_[gi+2]=It,_[gi+3]=255}b.putImageData(P,0,0);const S=t(Sl(E,.55),4,4,!1),C=document.createElement("canvas");C.width=128,C.height=128;const L=C.getContext("2d"),I=qo(7331);L.fillStyle="#525c6a",L.fillRect(0,0,128,128);for(let Ze=0;Ze<128;Ze++){const Rt=si(82+(I()-.5)*14,68,98)|0;L.fillStyle=`rgb(${Rt},${Rt+8},${Rt+18})`,L.fillRect(0,Ze,128,1)}const U=t(C,2,2,!0),N=256,O=document.createElement("canvas");O.width=N,O.height=N;const G=O.getContext("2d"),B=qo(8423);G.fillStyle="#14181d",G.fillRect(0,0,N,N);const j=["#14181d","#1b2027","#101318","#20262e"];for(let Ze=0;Ze<42;Ze++){G.fillStyle=j[B()*j.length|0];const Rt=B()*N,Jt=B()*N,oi=18+B()*34,It=10+B()*22,gi=B()*Math.PI;for(const Ht of[-N,0,N])for(const Ne of[-N,0,N])G.save(),G.translate(Rt+Ht,Jt+Ne),G.rotate(gi),G.beginPath(),G.ellipse(0,0,oi,It,0,0,Math.PI*2),G.fill(),G.restore()}const re=document.createElement("canvas");re.width=N,re.height=N;const oe=re.getContext("2d");oe.fillStyle="rgb(118,118,118)",oe.fillRect(0,0,N,N);for(let Ze=0;Ze<N;Ze+=4)for(let Rt=0;Rt<N;Rt+=4){const Jt=(Rt+Ze)/4&1;oe.fillStyle=Jt?"rgb(148,148,148)":"rgb(96,96,96)",oe.fillRect(Rt,Ze,3,3)}oe.strokeStyle="rgb(186,186,186)",oe.lineWidth=1,G.strokeStyle="rgba(255,255,255,0.035)",G.lineWidth=1;for(let Ze=0;Ze<N;Ze+=16)oe.beginPath(),oe.moveTo(Ze,0),oe.lineTo(Ze,N),oe.moveTo(0,Ze),oe.lineTo(N,Ze),oe.stroke(),G.beginPath(),G.moveTo(Ze,0),G.lineTo(Ze,N),G.moveTo(0,Ze),G.lineTo(N,Ze),G.stroke();const we=t(O,2,2,!0),Fe=t(Sl(re,1.85),3,3,!1),Y=256,se=document.createElement("canvas");se.width=Y,se.height=Y;const ce=se.getContext("2d");ce.clearRect(0,0,Y,Y);const me=Y*.5,be=Y*.5,Me=68;ce.save(),ce.strokeStyle="rgba(255, 36, 22, 0.24)",ce.lineWidth=5.5,ce.beginPath(),ce.arc(me,be,Me,0,Math.PI*2),ce.stroke(),ce.strokeStyle="rgba(255, 58, 40, 0.98)",ce.lineWidth=2;const Ae=.08;for(let Ze=0;Ze<4;Ze++){const Rt=Ze*(Math.PI*.5)+Ae,Jt=(Ze+1)*(Math.PI*.5)-Ae;ce.beginPath(),ce.arc(me,be,Me,Rt,Jt),ce.stroke()}ce.strokeStyle="rgba(255, 76, 52, 1.0)",ce.lineWidth=2,ce.lineCap="round";const it=Me-13,ee=Me+9,ae=[[0,-1],[1,0],[0,1],[-1,0]];for(const[Ze,Rt]of ae)ce.beginPath(),ce.moveTo(me+Ze*it,be+Rt*it),ce.lineTo(me+Ze*ee,be+Rt*ee),ce.stroke();const k=ce.createRadialGradient(me,be,0,me,be,9.5);k.addColorStop(0,"rgba(255, 232, 218, 1.0)"),k.addColorStop(.32,"rgba(255, 52, 34, 0.98)"),k.addColorStop(.62,"rgba(255, 24, 16, 0.32)"),k.addColorStop(1,"rgba(255, 14, 10, 0.0)"),ce.fillStyle=k,ce.beginPath(),ce.arc(me,be,9.5,0,Math.PI*2),ce.fill(),ce.fillStyle="rgba(255, 244, 236, 1.0)",ce.beginPath(),ce.arc(me,be,2.25,0,Math.PI*2),ce.fill(),ce.restore();const Le=new di(se);Le.colorSpace=Lt,Le.needsUpdate=!0,a.push(Le);const xe=document.createElement("canvas");xe.width=64,xe.height=128;const Te=xe.getContext("2d");Te.clearRect(0,0,64,128);const ye=Te.createLinearGradient(0,0,0,128);ye.addColorStop(0,"rgba(90, 255, 145, 0.85)"),ye.addColorStop(.15,"rgba(56, 255, 118, 0.48)"),ye.addColorStop(.58,"rgba(40, 240, 100, 0.12)"),ye.addColorStop(1,"rgba(24, 220, 90, 0.0)"),Te.fillStyle=ye,Te.fillRect(0,0,64,128),Te.globalCompositeOperation="destination-in";const $e=Te.createLinearGradient(0,0,64,0);$e.addColorStop(0,"rgba(255,255,255,0)"),$e.addColorStop(.38,"rgba(255,255,255,0.45)"),$e.addColorStop(.5,"rgba(255,255,255,1)"),$e.addColorStop(.62,"rgba(255,255,255,0.45)"),$e.addColorStop(1,"rgba(255,255,255,0)"),Te.fillStyle=$e,Te.fillRect(0,0,64,128);const Ce=new di(xe);Ce.colorSpace=Lt,Ce.needsUpdate=!0,a.push(Ce);const D=Ze=>(e.push(Ze),Ze),R=D(new Ue({color:16777215,map:p,roughnessMap:M,normalMap:x,normalScale:new ie(.14,.14),metalness:.58,roughness:1,envMapIntensity:.82})),Z=D(new Ue({color:2501685,roughnessMap:M,normalMap:x,normalScale:new ie(.14,.14),metalness:.54,roughness:1,envMapIntensity:.72})),de=D(new Ue({color:3423304,roughnessMap:M,normalMap:x,normalScale:new ie(.14,.14),metalness:.58,roughness:1,envMapIntensity:.82})),he=D(new Ue({color:6450816,roughness:.38,metalness:.66,envMapIntensity:.9})),le=D(new Ue({color:2369582,normalMap:S,normalScale:new ie(.12,.12),metalness:.02,roughness:.88,envMapIntensity:.3})),Ye=D(new Ue({color:6313027,normalMap:S,normalScale:new ie(.12,.12),metalness:.02,roughness:.88,envMapIntensity:.3})),Ee=D(new Ue({color:16777215,map:U,normalMap:x,normalScale:new ie(.14,.14),metalness:.76,roughness:.3,envMapIntensity:1})),Ie=D(new Ue({color:8424346,metalness:.84,roughness:.26,envMapIntensity:1.15})),ft=D(new Ue({color:13936204,metalness:.86,roughness:.28,envMapIntensity:1.15})),J=document.createElement("canvas");J.width=64,J.height=128;const _e=J.getContext("2d"),ke=_e.createLinearGradient(0,0,0,128);ke.addColorStop(0,"#181a20"),ke.addColorStop(.26,"#2e3148"),ke.addColorStop(.55,"#4c4648"),ke.addColorStop(1,"#4d5766"),_e.fillStyle=ke,_e.fillRect(0,0,64,128);const Qe=t(J,1,1,!0),fe=D(new Ue({color:16777215,map:Qe,normalMap:x,normalScale:new ie(.14,.14),metalness:.78,roughness:.34,envMapIntensity:1.05})),Ve=D(new Ue({color:12086590,metalness:.86,roughness:.28,envMapIntensity:1.1})),ht=D(new Ue({color:13128738,metalness:.04,roughness:.72})),_t=D(new Ue({color:1447964,transparent:!0,opacity:.42,roughness:.18,metalness:.1,depthWrite:!1})),W=document.createElement("canvas");W.width=512,W.height=256;const ge=W.getContext("2d");ge.clearRect(0,0,512,256),ge.strokeStyle="rgba(186, 198, 214, 0.62)",ge.fillStyle="rgba(186, 198, 214, 0.56)",ge.lineWidth=3,ge.beginPath();for(let Ze=0;Ze<6;Ze++){const Rt=Ze/6*Math.PI*2-Math.PI*.5,Jt=78+Math.cos(Rt)*32,oi=128+Math.sin(Rt)*32;Ze===0?ge.moveTo(Jt,oi):ge.lineTo(Jt,oi)}ge.closePath(),ge.stroke(),ge.beginPath(),ge.moveTo(64,128),ge.lineTo(92,128),ge.moveTo(78,114),ge.lineTo(78,142),ge.stroke(),ge.font="700 22px monospace",ge.fillText("BLACKOUT DEFENSE",128,92),ge.font="600 17px monospace",ge.fillStyle="rgba(176, 190, 206, 0.54)",ge.fillText("M4A1 SOPMOD // CAL. 5.56MM",128,122),ge.font="500 15px monospace",ge.fillText("S/N BK-04719",128,150),ge.font="700 14px monospace",ge.fillStyle="rgba(196, 208, 222, 0.68)",ge.fillText("SAFE",382,186),ge.fillText("SEMI",416,120),ge.fillStyle="rgba(215, 90, 72, 0.72)",ge.fillText("AUTO",456,186);const te=new di(W);te.colorSpace=Lt,te.anisotropy=4,te.needsUpdate=!0,a.push(te);const ue=D(new hi({map:te,transparent:!0,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),ze=D(new Ue({color:14166048,emissive:6950924,emissiveIntensity:.55,roughness:.35,metalness:.15})),De=document.createElement("canvas");De.width=128,De.height=128;const st=De.getContext("2d");st.fillStyle="#20242a",st.fillRect(0,0,128,128),st.strokeStyle="rgba(84, 92, 102, 0.42)",st.lineWidth=1.2,st.setLineDash([4,3]);for(const Ze of[26,32,96,102])st.beginPath(),st.moveTo(Ze,0),st.lineTo(Ze,128),st.stroke();const Gt=t(De,1,1,!0),ai=D(new Ue({color:16777215,map:Gt,normalMap:Fe,normalScale:new ie(.55,.55),metalness:0,roughness:.94,envMapIntensity:.2})),Pt=D(new Ue({color:2500652,normalMap:S,normalScale:new ie(.22,.22),metalness:0,roughness:.96,envMapIntensity:.16})),Ei=D(new Ue({color:1975082,normalMap:Fe,normalScale:new ie(.32,.32),metalness:.04,roughness:.8,envMapIntensity:.24})),Ni=D(new Ue({color:1316636,normalMap:Fe,normalScale:new ie(.28,.28),metalness:0,roughness:.88,envMapIntensity:.22})),mi=D(new Ue({color:16777215,map:we,normalMap:Fe,normalScale:new ie(.65,.65),metalness:0,roughness:.95,envMapIntensity:.2})),pn=D(new Ue({color:4113590,transparent:!0,opacity:.1,roughness:.04,metalness:.14,depthWrite:!1,side:bi})),Vi=D(new hi({map:Le,color:new Ke(2.1,.24,.16),transparent:!0,opacity:1,blending:Ri,depthWrite:!1,side:bi,toneMapped:!1})),sn=D(new hi({color:new Ke(.32,2.5,.64),toneMapped:!1})),an=D(new hi({color:new Ke(.3,2.4,.72),toneMapped:!1})),$i=D(new hi({map:Ce,color:new Ke(.4,1.75,.72),transparent:!0,opacity:.09,blending:Ri,depthWrite:!1,depthTest:!0,side:bi,toneMapped:!1})),En=D(new Ue({color:13623536,emissive:9418968,emissiveIntensity:.55,roughness:.08,metalness:.2})),Bn=D(new Ue({color:724241,roughness:.92,metalness:.12}));return{anodizedAlum:R,anodizedDark:Z,opticHoodMat:de,edgeWearAccent:he,polymerBlack:le,polymerFde:Ye,gunmetalSteel:Ee,heatBluedSteel:fe,boltChrome:Ie,brassAccent:ft,copperTip:Ve,orangeFollower:ht,pmagWindow:_t,receiverEngraving:ue,crimsonIndicator:ze,gloveFabric:ai,glovePalm:Pt,knuckleCarbon:Ei,neopreneSeal:Ni,sleeveFabric:mi,opticLens:pn,holoReticle:Vi,tritiumGlow:sn,laserEmitterGlow:an,laserBeamMat:$i,flashlightLens:En,darkCavity:Bn,textures:a,materials:e}}class Ex{camera;viewmodelRoot;animPivot;weaponScaleGroup;matSet;geometries=[];rigs;ammoState;activeWeapon="m4a1";pendingWeapon=null;triggerDown=!1;semiConsumed=!1;dryFirePlayed=!1;adsRequested=!1;fireCooldown=0;firePoseHoldTimer=0;isReloading=!1;reloadTimer=0;reloadStageMagOut=!1;reloadStageMagIn=!1;reloadStageBolt=!1;isSwitching=!1;switchTimer=0;switchSwapped=!1;adsFactor=0;sprintFactor=0;slideFactor=0;leanFactor=0;breathSteadyFactor=0;wasAdsEngaged=!1;currentSpread=Si.m4a1.hipSpread;recoilZ=0;recoilPitch=0;recoilRoll=0;recoilYaw=0;recoilZVel=0;recoilPitchVel=0;boltKick=0;pendingRecoilPitch=0;pendingRecoilYaw=0;swayX=0;swayY=0;swayRoll=0;bobPhase=0;bobWeight=0;idleTime=0;landDip=0;landDipVel=0;wasGrounded=!0;tmpVecA=new T;tmpQuat=new Li;tmpRotQuat=new Li;tmpCamRight=new T;tmpCamUp=new T;tmpCamForward=new T;constructor(e){this.camera=e,this.matSet=Tx(),this.viewmodelRoot=new nt,this.viewmodelRoot.name="WeaponViewmodelRoot",this.camera.add(this.viewmodelRoot);const t=new kn(9422591,.42,1.5,2);t.position.set(-.2,.19,-.11),this.viewmodelRoot.add(t);const i=new kn(16763788,.26,1.35,2);i.position.set(.22,.06,-.26),this.viewmodelRoot.add(i),this.animPivot=new nt,this.animPivot.name="WeaponAnimPivot",this.viewmodelRoot.add(this.animPivot),this.weaponScaleGroup=new nt,this.weaponScaleGroup.name="WeaponScaleRig",this.weaponScaleGroup.scale.setScalar(Ec),this.animPivot.add(this.weaponScaleGroup),this.ammoState={m4a1:{fireMode:Si.m4a1.defaultFireMode,ammoInMag:Si.m4a1.magSize,ammoReserve:Si.m4a1.startReserve},m19:{fireMode:Si.m19.defaultFireMode,ammoInMag:Si.m19.magSize,ammoReserve:Si.m19.startReserve}};const n=this.buildM4A1(),s=this.buildM19();n.root.visible=!0,s.root.visible=!1,this.weaponScaleGroup.add(n.root),this.weaponScaleGroup.add(s.root),this.rigs={m4a1:n,m19:s},this.applyPoseToTransform(),this.viewmodelRoot.updateMatrixWorld(!0)}trackGeo(e){return this.geometries.push(e),e}makeBox(e,t,i,n,s=0,o=0,r=0,l=0,c=0,d=0){const h=new z(this.trackGeo(new Xe(e,t,i)),n);return h.position.set(s,o,r),(l!==0||c!==0||d!==0)&&h.rotation.set(l,c,d),h}makeCyl(e,t,i,n,s,o=0,r=0,l=0,c=0,d=0,h=0){const u=new z(this.trackGeo(new Qt(e,t,i,n)),s);return u.position.set(o,r,l),(c!==0||d!==0||h!==0)&&u.rotation.set(c,d,h),u}makeCapsule(e,t,i,n=0,s=0,o=0,r=0,l=0,c=0,d=1,h=1,u=1){const f=new z(this.trackGeo(new xr(e,t,5,10)),i);return f.position.set(n,s,o),(r!==0||l!==0||c!==0)&&f.rotation.set(r,l,c),(d!==1||h!==1||u!==1)&&f.scale.set(d,h,u),f}makeExtruded(e,t,i,n,s,o=!0,r=12){const l=this.trackGeo(new us(e,{depth:t,bevelEnabled:i>0&&n>0,bevelThickness:i,bevelSize:n,bevelSegments:2,curveSegments:12}));return Yo(l,r),o&&l.translate(0,0,-t*.5),new z(l,s)}buildTacticalGlovedHand(e){const t=this.matSet,i=e.side==="right"?1:-1,n=new nt;n.position.set(...e.palmPos),n.rotation.set(...e.palmRot);const s=this.makeCapsule(.017,.024,t.gloveFabric,0,0,0,0,0,0,.9,1,1.25);n.add(s);const o=this.makeCapsule(.013,.02,t.glovePalm,-i*.009,-.002,-.003,0,0,0,.55,1,1.1);n.add(o),n.add(this.makeCapsule(.012,.015,t.gloveFabric,-i*.008,.014,.007,.45,0,i*.35)),n.add(this.makeCapsule(.0062,.038,t.knuckleCarbon,i*.0135,.002,-.017,0,0,0,.62,1,1.12));const r=[[.006,.006,.017],[-.008,.0058,.016],[-.021,.0052,.014]];for(const[f,g,v]of r)n.add(this.makeCapsule(g,v,t.gloveFabric,-i*.009,f,-.026,Math.PI*.5,0,i*.42)),n.add(this.makeCapsule(g*.92,v*.95,t.glovePalm,-i*.024,f,-.022,Math.PI*.5,0,i*1.24));e.triggerFinger?(n.add(this.makeCapsule(.006,.026,t.gloveFabric,-i*.006,.019,-.04,Math.PI*.52,0,-i*.16)),n.add(this.makeCapsule(.0054,.017,t.glovePalm,-i*.014,.018,-.062,Math.PI*.5,0,-i*.5))):(n.add(this.makeCapsule(.0062,.018,t.gloveFabric,-i*.009,.019,-.027,Math.PI*.5,0,i*.36)),n.add(this.makeCapsule(.0058,.016,t.glovePalm,-i*.024,.019,-.022,Math.PI*.5,0,i*1.18))),e.supportGrip?(n.add(this.makeCapsule(.0068,.019,t.gloveFabric,-i*.005,.025,-.015,Math.PI*.44,0,-i*.2)),n.add(this.makeCapsule(.0062,.016,t.gloveFabric,-i*.008,.029,-.036,Math.PI*.48,0,-i*.24))):(n.add(this.makeCapsule(.007,.02,t.gloveFabric,-i*.01,.028,-.011,Math.PI*.46,0,-i*.36)),n.add(this.makeCapsule(.0064,.015,t.gloveFabric,-i*.022,.029,-.031,Math.PI*.5,0,-i*.72)));const l=new T(...e.forearmDir).normalize(),c=new Li().setFromUnitVectors(new T(0,1,0),l),d=new nt;d.position.set(i*.002,-.004,.024),d.quaternion.copy(c),d.add(this.makeCapsule(.027,.024,t.neopreneSeal,0,.012,0,0,0,0,1.08,1,.92)),d.add(this.makeCyl(.031,.03,.006,14,t.neopreneSeal,0,.003,0)),d.add(this.makeCyl(.035,.033,.009,14,t.neopreneSeal,0,.02,0)),d.add(this.makeCapsule(.034,.012,t.gloveFabric,0,.014,0,0,0,0,1.12,1,.94)),d.add(this.makeBox(.018,.012,.0055,t.knuckleCarbon,i*.034,.014,.003,0,i*.28,0)),d.add(this.makeBox(.005,.015,.0085,t.anodizedDark,i*.037,.014,-.006,0,i*.28,0));const h=this.trackGeo(wx(e.forearmLen)),u=new z(h,t.sleeveFabric);return u.position.set(0,.022,0),d.add(u),n.add(d),n}buildM4A1(){const e=this.matSet,t=new nt;t.name="M4A1_SOPMOD";const i=new Rn;i.moveTo(-.0215,.005),i.lineTo(.0215,.005),i.lineTo(.0235,.038),i.lineTo(.0165,.054),i.lineTo(-.0165,.054),i.lineTo(-.0235,.038),i.closePath();const n=this.trackGeo(new us(i,{depth:.214,bevelEnabled:!0,bevelThickness:.0024,bevelSize:.0018,bevelSegments:2}));Yo(n,12),n.translate(0,0,-.11),t.add(new z(n,e.anodizedAlum)),t.add(this.makeBox(.0018,.0018,.21,e.edgeWearAccent,-.023,.038,-.003)),t.add(this.makeBox(.0018,.0018,.21,e.edgeWearAccent,.023,.038,-.003)),t.add(this.makeBox(.0225,.0072,.212,e.anodizedDark,0,.0575,-.004)),t.add(this.makeBox(.006,.02,.072,e.darkCavity,.022,.032,-.014)),t.add(this.makeBox(.003,.014,.072,e.anodizedDark,.0238,.014,-.014,0,0,-.14)),t.add(this.makeCyl(.0014,.0014,.076,8,e.boltChrome,.0235,.0215,-.014,Math.PI*.5,0,0)),t.add(this.makeCyl(.0024,.0024,.009,8,e.gunmetalSteel,.0235,.0215,-.014,Math.PI*.5,0,0)),t.add(this.makeBox(.0075,.019,.015,e.anodizedAlum,.0235,.034,.032,0,.36,0)),t.add(this.makeCyl(.0048,.0055,.022,10,e.anodizedAlum,.0218,.028,.068,Math.PI*.46,0,-.24)),t.add(this.makeCyl(.0044,.0044,.007,10,e.gunmetalSteel,.0252,.026,.078,Math.PI*.46,0,-.24));const s=new nt;s.position.set(.0185,.032,-.014),s.add(this.makeBox(.008,.016,.064,e.boltChrome,0,0,0)),s.add(this.makeBox(.0092,.0048,.011,e.anodizedDark,.001,.001,-.014)),s.add(this.makeBox(.0092,.0048,.011,e.anodizedDark,.001,.001,.006)),t.add(s),t.add(this.makeBox(.035,.0075,.011,e.anodizedDark,0,.045,.107)),t.add(this.makeBox(.038,.034,.194,e.anodizedAlum,0,-.012,.005)),t.add(this.makeBox(.041,.048,.078,e.anodizedAlum,0,-.025,-.056)),t.add(this.makeBox(.045,.01,.084,e.anodizedDark,0,-.048,-.056));const o=this.trackGeo(new jt(.168,.032)),r=new z(o,e.receiverEngraving);r.position.set(-.0196,-.011,.002),r.rotation.y=-Math.PI*.5,r.renderOrder=3,t.add(r);const l=new z(o,e.receiverEngraving);l.position.set(.0196,-.011,.002),l.rotation.y=Math.PI*.5,l.renderOrder=3,t.add(l);for(const[ee,ae]of[[-.002,-.095],[.002,.092]])t.add(this.makeCyl(.0044,.0044,.043,12,e.gunmetalSteel,0,ee,ae,0,0,Math.PI*.5)),t.add(this.makeCyl(.002,.002,.045,10,e.anodizedDark,0,ee,ae,0,0,Math.PI*.5));t.add(this.makeBox(.0045,.022,.009,e.gunmetalSteel,-.0205,.003,-.026)),t.add(this.makeBox(.0055,.009,.014,e.anodizedDark,-.021,.011,-.026)),t.add(this.makeBox(.0052,.007,.011,e.anodizedDark,-.021,-.006,-.026)),t.add(this.makeBox(.0042,.017,.028,e.anodizedAlum,.0202,-.016,-.036)),t.add(this.makeBox(.0056,.0095,.014,e.gunmetalSteel,.0212,-.016,-.036)),t.add(this.makeBox(.006,.0018,.012,e.anodizedDark,.0214,-.014,-.036)),t.add(this.makeBox(.006,.0018,.012,e.anodizedDark,.0214,-.018,-.036));const c=new nt;c.position.set(-.0205,-.01,.062),c.add(this.makeCyl(.0048,.0048,.006,10,e.gunmetalSteel,0,0,0,0,0,Math.PI*.5)),c.add(this.makeBox(.0048,.0058,.018,e.gunmetalSteel,-.002,0,-.009)),c.rotation.x=.65,t.add(c),t.add(this.makeBox(.015,.0055,.062,e.anodizedDark,0,-.052,.012,.08,0,0)),t.add(this.makeBox(.015,.022,.0055,e.anodizedDark,0,-.04,-.018)),t.add(this.makeBox(.0058,.025,.0075,e.gunmetalSteel,0,-.036,.018,.24,0,0));const d=new Rn;d.moveTo(.05,-.024),d.lineTo(.098,-.024),d.lineTo(.126,-.128),d.lineTo(.078,-.134),d.lineTo(.052,-.052),d.closePath();const h=this.makeExtruded(d,.031,.003,.003,e.polymerBlack,!0);h.rotation.y=-Math.PI*.5,t.add(h),t.add(this.makeBox(.034,.009,.05,e.polymerFde,0,-.133,.102,.14,0,0));const u=new nt;u.add(this.makeCyl(.0195,.0195,.016,12,e.anodizedDark,0,.014,.114,Math.PI*.5,0,0)),u.add(this.makeCyl(.015,.015,.165,14,e.anodizedDark,0,.014,.2,Math.PI*.5,0,0)),u.add(this.makeBox(.042,.042,.135,e.polymerBlack,0,.008,.235)),u.add(this.makeBox(.044,.024,.115,e.polymerBlack,0,.016,.24)),u.add(this.makeBox(.034,.068,.095,e.polymerBlack,0,-.024,.258,-.16,0,0)),t.add(u),t.add(this.makeCyl(.0235,.0235,.024,12,e.anodizedDark,0,.024,-.122,Math.PI*.5,0,0)),t.add(this.makeCyl(.0185,.0185,.278,8,e.darkCavity,0,.024,-.26,Math.PI*.5,Math.PI/8,0)),t.add(this.makeBox(.024,.013,.282,e.anodizedAlum,0,.0545,-.26)),t.add(this.makeBox(.023,.012,.282,e.anodizedAlum,0,-.007,-.26)),t.add(this.makeBox(.0105,.025,.282,e.anodizedAlum,-.0215,.024,-.26)),t.add(this.makeBox(.0105,.025,.282,e.anodizedAlum,.0215,.024,-.26));const f=[[-.0168,.043,Math.PI*.25],[.0168,.043,-Math.PI*.25],[-.0168,.005,-Math.PI*.25],[.0168,.005,Math.PI*.25]];for(const[ee,ae,k]of f)t.add(this.makeBox(.0078,.0135,.28,e.anodizedDark,ee,ae,-.26,0,0,k));for(let ee=0;ee<6;ee++){const ae=-.155-ee*.043;t.add(this.makeBox(.049,.0085,.01,e.anodizedDark,0,.024,ae))}t.add(this.makeBox(.0028,.018,.142,e.polymerBlack,-.0216,.024,-.26)),t.add(this.makeBox(.0028,.018,.142,e.polymerBlack,.0216,.024,-.26)),t.add(this.makeBox(.0032,.009,.124,e.polymerFde,-.0218,.024,-.26)),t.add(this.makeBox(.0032,.009,.124,e.polymerFde,.0218,.024,-.26));for(let ee=0;ee<7;ee++){const ae=-.2-ee*.0195;t.add(this.makeBox(.0036,.015,.0042,e.anodizedDark,-.0219,.024,ae)),t.add(this.makeBox(.0036,.015,.0042,e.anodizedDark,.0219,.024,ae))}const g=this.trackGeo(new Xe(.024,.003,.0068)),v=27,m=new Qn(g,e.anodizedAlum,v),p=new Nt;for(let ee=0;ee<v;ee++){const ae=.068-ee*.0172;p.makeTranslation(0,.0622,ae),m.setMatrixAt(ee,p)}m.instanceMatrix.needsUpdate=!0,t.add(m),t.add(this.makeBox(.022,.009,.022,e.anodizedDark,0,.066,-.386)),t.add(this.makeCyl(.0094,.0102,.4,16,e.gunmetalSteel,0,.024,-.308,Math.PI*.5,0,0)),t.add(this.makeCyl(.0028,.0028,.28,8,e.boltChrome,0,.043,-.252,Math.PI*.5,0,0)),t.add(this.makeBox(.021,.027,.026,e.anodizedDark,0,.032,-.408)),t.add(this.makeCyl(.014,.013,.02,14,e.anodizedDark,0,.024,-.496,Math.PI*.5,0,0)),t.add(this.makeCyl(.0155,.0155,.082,16,e.heatBluedSteel,0,.024,-.544,-Math.PI*.5,0,0));for(let ee=0;ee<3;ee++){const ae=-.52-ee*.02;t.add(this.makeBox(.033,.01,.0085,e.darkCavity,0,.024,ae)),t.add(this.makeBox(.0075,.011,.0068,e.darkCavity,0,.0345,ae))}t.add(this.makeCyl(.0128,.015,.009,14,e.darkCavity,0,.024,-.584,Math.PI*.5,0,0)),t.add(this.makeCyl(.0065,.0065,.005,12,e.darkCavity,0,.024,-.587,Math.PI*.5,0,0));const M=new nt;M.position.set(0,.066,-.332),M.add(this.makeBox(.03,.012,.072,e.anodizedDark,0,0,0)),M.add(this.makeBox(.022,.003,.048,e.polymerFde,0,.0064,-.004)),M.add(this.makeBox(.024,.0045,.052,e.polymerBlack,0,-.007,0)),M.add(this.makeCyl(.005,.0056,.0045,10,e.polymerBlack,.006,.0078,.014)),M.add(this.makeCyl(.0048,.0048,.011,12,e.anodizedDark,-.0075,0,-.038,Math.PI*.5,0,0)),M.add(this.makeCyl(.0042,.0042,.011,12,e.anodizedDark,.0085,5e-4,-.038,Math.PI*.5,0,0)),M.add(this.makeCyl(.0024,.0024,.004,10,e.laserEmitterGlow,.0085,5e-4,-.044,Math.PI*.5,0,0));const x=new nt;x.position.set(.0085,5e-4,-.045);const y=2.2,E=this.trackGeo(new jt(.0028,y));E.rotateX(Math.PI*.5),E.translate(0,0,-y*.5);const b=new z(E,e.laserBeamMat),w=new z(E,e.laserBeamMat);w.rotation.z=Math.PI*.5,x.add(b,w),M.add(x),t.add(M);const P=new nt;P.position.set(0,.064,bx),P.add(this.makeBox(.03,.012,.08,e.anodizedDark,0,.006,-.006)),P.add(this.makeBox(.0026,.005,.02,e.anodizedDark,-.016,.006,-.004)),P.add(this.makeBox(.036,.017,.026,e.opticHoodMat,0,.0125,-.031)),P.add(this.makeCyl(.0068,.0068,.014,12,e.anodizedDark,.014,.013,-.031,0,0,Math.PI*.5)),P.add(this.makeBox(.026,.01,.009,e.polymerBlack,0,.01,.035));const _=Xu-.064,S=.048,C=.005,L=new Rn;L.moveTo(-.0242,.018),L.lineTo(-.0242,.056),L.quadraticCurveTo(-.0242,.0648,-.0148,.0648),L.lineTo(.0148,.0648),L.quadraticCurveTo(.0242,.0648,.0242,.056),L.lineTo(.0242,.018),L.lineTo(.0204,.018),L.lineTo(.0204,.0542),L.quadraticCurveTo(.0204,.061,.0132,.061),L.lineTo(-.0132,.061),L.quadraticCurveTo(-.0204,.061,-.0204,.0542),L.lineTo(-.0204,.018),L.closePath();const I=this.makeExtruded(L,S,.0011,9e-4,e.opticHoodMat,!0);I.position.set(0,0,C),P.add(I),P.add(this.makeBox(.028,.0014,S-.006,e.edgeWearAccent,0,.0656,C));const U=new Rn;U.moveTo(-.0202,.0195),U.lineTo(-.0202,.0598),U.lineTo(.0202,.0598),U.lineTo(.0202,.0195),U.closePath();const N=new ur;N.moveTo(-.0184,.0218),N.lineTo(.0184,.0218),N.lineTo(.0184,.058),N.lineTo(-.0184,.058),N.closePath(),U.holes.push(N);const O=this.makeExtruded(U,.038,4e-4,4e-4,e.anodizedDark,!0);O.position.set(0,0,C),P.add(O);for(const ee of[-.004,.014])P.add(this.makeCyl(.0032,.0032,.0022,12,e.anodizedDark,.0244,.036,ee,0,0,Math.PI*.5)),P.add(this.makeBox(.001,.004,.001,e.brassAccent,.0254,.036,ee,.65,0,0));const G=new z(this.trackGeo(new jt(.0365,.0355)),e.opticLens);G.position.set(0,_,C-.007),P.add(G);const B=new z(this.trackGeo(new jt(.022,.022)),e.holoReticle);B.position.set(0,_,0),B.renderOrder=10,P.add(B),t.add(P);const j=new nt,re=new T(0,-.045,-.056);j.position.copy(re);const oe=new Rn;oe.moveTo(-.031,.024),oe.lineTo(.031,.024),oe.lineTo(.026,-.058),oe.lineTo(.011,-.142),oe.lineTo(-.049,-.132),oe.lineTo(-.034,-.052),oe.closePath();const we=this.makeExtruded(oe,.025,.0022,.0022,e.polymerBlack,!0);we.rotation.y=-Math.PI*.5,j.add(we);for(let ee=0;ee<4;ee++){const ae=-.028-ee*.026,k=-ee*.005;j.add(this.makeBox(.029,.006,.058,e.polymerBlack,0,ae,k,.14,0,0))}j.add(this.makeBox(.0265,.052,.017,e.darkCavity,0,-.074,-.006,.14,0,0));for(let ee=0;ee<5;ee++){const ae=-.055-ee*.0082,k=-.003-ee*.0012;j.add(this.makeCyl(.0026,.0028,.0274,8,e.brassAccent,0,ae,k+.0025,0,0,Math.PI*.5)),j.add(this.makeCyl(.0021,.0025,.0272,8,e.copperTip,0,ae-5e-4,k-.0035,0,0,Math.PI*.5))}j.add(this.makeBox(.0276,.0045,.012,e.orangeFollower,0,-.095,-.009,.14,0,0));const Fe=this.trackGeo(new jt(.016,.05)),Y=new z(Fe,e.pmagWindow);Y.position.set(-.0144,-.074,-.006),Y.rotation.set(.14,-Math.PI*.5,0);const se=new z(Fe,e.pmagWindow);se.position.set(.0144,-.074,-.006),se.rotation.set(.14,Math.PI*.5,0),j.add(Y,se),j.add(this.makeBox(.03,.011,.064,e.polymerBlack,0,-.142,-.018,.16,0,0)),t.add(j),t.add(this.makeBox(.024,.011,.044,e.polymerBlack,0,-.015,-.26)),t.add(this.makeBox(.023,.074,.031,e.polymerBlack,0,-.053,-.264,-.14,0,0)),t.add(this.makeBox(.024,.009,.034,e.anodizedDark,0,-.091,-.269,-.14,0,0));const ce=this.buildTacticalGlovedHand({side:"right",palmPos:[.023,-.076,.088],palmRot:[.2,-.12,-.08],forearmDir:[.42,-.42,.8],forearmLen:.36,triggerFinger:!0});t.add(ce);const me=new T(-.016,-.068,-.264),be=.16,Me=this.buildTacticalGlovedHand({side:"left",palmPos:[me.x,me.y,me.z],palmRot:[.08,.14,be],forearmDir:[-.86,-.42,.38],forearmLen:.48,supportGrip:!0});t.add(Me);const Ae=new Bt;Ae.position.set(0,.024,-.59),t.add(Ae);const it=new Bt;return it.position.set(.034,.033,-.012),t.add(it),{root:t,magGroup:j,magRestPos:re,magEjectAxis:new T(0,-1,-.16).normalize(),boltOrSlideGroup:s,boltRestZ:-.014,boltTravelZ:.044,locksBackOnEmpty:!1,stockGroup:u,leftHandGroup:Me,leftHandRestPos:me,leftHandRestRotZ:be,tuckLeftHandInAds:!0,selectorMesh:c,laserBeam:x,muzzleAnchor:Ae,ejectionAnchor:it,ejectionLocalDir:new T(.86,.44,.24).normalize()}}buildM19(){const e=this.matSet,t=new nt;t.name="M19_TACTICAL";const i=new nt;i.position.set(0,0,0);const n=new Rn;n.moveTo(-.017,.018),n.lineTo(.017,.018),n.lineTo(.017,.046),n.lineTo(.012,.056),n.lineTo(-.012,.056),n.lineTo(-.017,.046),n.closePath();const s=this.trackGeo(new us(n,{depth:.062,bevelEnabled:!0,bevelThickness:.0015,bevelSize:.0012,bevelSegments:2}));Yo(s,12),s.translate(0,0,-.002),i.add(new z(s,e.anodizedAlum));const o=this.trackGeo(new us(n,{depth:.16,bevelEnabled:!0,bevelThickness:.0015,bevelSize:.0012,bevelSegments:2}));Yo(o,12),o.translate(0,0,-.214),i.add(new z(o,e.anodizedAlum)),i.add(this.makeBox(.0016,.0016,.156,e.edgeWearAccent,-.012,.056,-.134)),i.add(this.makeBox(.0016,.0016,.156,e.edgeWearAccent,.012,.056,-.134));for(const b of[-.118,-.168])i.add(this.makeBox(.014,.0028,.026,e.darkCavity,0,.0562,b)),i.add(this.makeBox(.009,.0032,.02,e.boltChrome,0,.0558,b)),i.add(this.makeBox(.003,.009,.024,e.darkCavity,-.0168,.044,b,0,0,.38)),i.add(this.makeBox(.003,.009,.024,e.darkCavity,.0168,.044,b,0,0,-.38)),i.add(this.makeBox(.0034,.0055,.018,e.gunmetalSteel,-.0165,.044,b,0,0,.38)),i.add(this.makeBox(.0034,.0055,.018,e.gunmetalSteel,.0165,.044,b,0,0,-.38));i.add(this.makeBox(.006,.036,.054,e.anodizedAlum,-.0145,.036,-.027)),i.add(this.makeBox(.005,.012,.054,e.anodizedAlum,.0148,.024,-.027)),i.add(this.makeBox(.004,.007,.026,e.gunmetalSteel,.0165,.041,.006)),i.add(this.makeBox(.022,.024,.005,e.anodizedDark,0,.036,.0615));const r=this.trackGeo(new Xe(.037,.023,.0032)),l=new Qn(r,e.anodizedDark,12),c=new Nt,d=new Li().setFromEuler(new Ii(.16,0,0)),h=new T(1,1,1),u=new T;for(let b=0;b<7;b++)u.set(0,.034,.046-b*.0072),c.compose(u,d,h),l.setMatrixAt(b,c);for(let b=0;b<5;b++)u.set(0,.034,-.158-b*.0075),c.compose(u,d,h),l.setMatrixAt(7+b,c);l.instanceMatrix.needsUpdate=!0,i.add(l),i.add(this.makeBox(.032,.0035,.012,e.anodizedDark,0,.0575,.044)),i.add(this.makeBox(.0095,.0115,.01,e.anodizedDark,-.0115,.063,.044)),i.add(this.makeBox(.0095,.0115,.01,e.anodizedDark,.0115,.063,.044)),i.add(this.makeCyl(.0021,.0021,.0025,10,e.tritiumGlow,-.0115,ir,.049,Math.PI*.5,0,0)),i.add(this.makeCyl(.0021,.0021,.0025,10,e.tritiumGlow,.0115,ir,.049,Math.PI*.5,0,0)),i.add(this.makeBox(.0052,.0125,.012,e.anodizedDark,0,.0625,-.204)),i.add(this.makeCyl(.0023,.0023,.0028,10,e.tritiumGlow,0,ir,-.198,Math.PI*.5,0,0)),t.add(i),t.add(this.makeBox(.023,.024,.056,e.boltChrome,0,.041,-.027)),t.add(this.makeBox(.0048,.0032,.011,e.crimsonIndicator,0,.054,-.004)),t.add(this.makeCyl(.0085,.0085,.215,14,e.gunmetalSteel,0,.038,-.125,Math.PI*.5,0,0)),t.add(this.makeCyl(.0102,.0102,.022,14,e.heatBluedSteel,0,.038,-.229,-Math.PI*.5,0,0)),t.add(this.makeCyl(.0058,.0058,.005,12,e.darkCavity,0,.038,-.24,Math.PI*.5,0,0)),t.add(this.makeCyl(.0046,.0046,.145,10,e.boltChrome,0,.021,-.142,Math.PI*.5,0,0)),t.add(this.makeBox(.033,.022,.258,e.polymerBlack,0,.008,-.072)),t.add(this.makeBox(.024,.011,.032,e.polymerBlack,0,.014,.066,-.22,0,0)),t.add(this.makeCapsule(.0055,.014,e.polymerBlack,0,.016,.08,0,0,Math.PI*.5));const f=new Rn;f.moveTo(.058,.015),f.lineTo(.002,.015),f.lineTo(-.014,-.002),f.lineTo(.006,-.118),f.lineTo(.068,-.128),f.lineTo(.078,-.004),f.closePath();const g=this.makeExtruded(f,.03,.0025,.0025,e.polymerBlack,!0);g.rotation.y=-Math.PI*.5,t.add(g),t.add(this.makeBox(.031,.095,.014,e.polymerFde,0,-.058,.072,-.16,0,0)),t.add(this.makeBox(.039,.013,.068,e.anodizedDark,0,-.124,.036,.14,0,0)),t.add(this.makeBox(.015,.006,.064,e.polymerBlack,0,-.034,-.048)),t.add(this.makeBox(.015,.036,.007,e.polymerBlack,0,-.016,-.078,-.18,0,0)),t.add(this.makeBox(.0065,.024,.008,e.anodizedDark,0,-.014,-.034,.25,0,0)),t.add(this.makeBox(.0026,.019,.005,e.gunmetalSteel,0,-.015,-.038,.22,0,0)),t.add(this.makeBox(.005,.007,.034,e.gunmetalSteel,-.019,.016,-.022)),t.add(this.makeBox(.006,.009,.016,e.gunmetalSteel,-.019,.012,-.072)),t.add(this.makeBox(.0055,.012,.013,e.anodizedDark,-.0185,-.014,.006)),t.add(this.makeBox(.0062,.0022,.011,e.gunmetalSteel,-.0188,-.0115,.006)),t.add(this.makeBox(.0062,.0022,.011,e.gunmetalSteel,-.0188,-.0165,.006));const v=new nt;v.position.set(0,-.015,-.152),v.add(this.makeBox(.034,.022,.078,e.anodizedDark,0,0,.006)),v.add(this.makeCyl(.0155,.0145,.034,14,e.anodizedAlum,0,-.001,-.048,Math.PI*.5,0,0)),v.add(this.makeCyl(.0125,.0125,.004,14,e.flashlightLens,0,-.001,-.065,Math.PI*.5,0,0)),v.add(this.makeBox(.038,.009,.016,e.polymerBlack,0,.002,.05)),t.add(v);const m=new nt,p=new T(0,-.132,.038);m.position.copy(p),m.add(this.makeBox(.022,.115,.042,e.gunmetalSteel,0,.064,-.012,.17,0,0)),m.add(this.makeBox(.033,.02,.062,e.polymerFde,0,.002,.002,.15,0,0)),t.add(m);const M=this.buildTacticalGlovedHand({side:"right",palmPos:[.022,-.056,.044],palmRot:[.22,-.16,-.06],forearmDir:[.46,-.44,.78],forearmLen:.44,triggerFinger:!0});t.add(M);const x=this.buildTacticalGlovedHand({side:"left",palmPos:[-.022,-.06,.018],palmRot:[.14,.22,.14],forearmDir:[-.62,-.44,.65],forearmLen:.44,supportGrip:!0});t.add(x);const y=new Bt;y.position.set(0,.038,-.245),t.add(y);const E=new Bt;return E.position.set(.026,.046,-.024),t.add(E),{root:t,magGroup:m,magRestPos:p,magEjectAxis:new T(0,-1,.18).normalize(),boltOrSlideGroup:i,boltRestZ:0,boltTravelZ:.042,locksBackOnEmpty:!0,muzzleAnchor:y,ejectionAnchor:E,ejectionLocalDir:new T(.78,.56,.24).normalize()}}setTriggerDown(e){e||(this.semiConsumed=!1,this.dryFirePlayed=!1),this.triggerDown=e}setADS(e){this.adsRequested=e}triggerReload(){if(this.isReloading||this.isSwitching)return;const e=Si[this.activeWeapon],t=this.ammoState[this.activeWeapon];t.ammoInMag>=e.magSize||t.ammoReserve<=0||(this.isReloading=!0,this.reloadTimer=0,this.reloadStageMagOut=!1,this.reloadStageMagIn=!1,this.reloadStageBolt=!1)}switchWeapon(e){e===this.activeWeapon&&!this.isSwitching||this.isSwitching&&this.pendingWeapon===e||(this.cancelReload(),this.pendingWeapon=e,this.isSwitching=!0,this.switchTimer=0,this.switchSwapped=!1)}toggleFireMode(){if(!Si[this.activeWeapon].canToggleFireMode)return;const t=this.ammoState[this.activeWeapon];t.fireMode=t.fireMode==="AUTO"?"SEMI":"AUTO";const i=this.rigs[this.activeWeapon];i.selectorMesh&&(i.selectorMesh.rotation.x=t.fireMode==="AUTO"?.65:.1)}addLookDelta(e,t){const i=1-.82*this.adsFactor;this.swayX=si(this.swayX-e*14e-5*i,-.022,.022),this.swayY=si(this.swayY+t*12e-5*i,-.018,.018),this.swayRoll=si(this.swayRoll-e*55e-5*i,-.085,.085)}consumeRecoilKick(){const e={pitch:this.pendingRecoilPitch,yaw:this.pendingRecoilYaw};return this.pendingRecoilPitch=0,this.pendingRecoilYaw=0,e}getHUDState(){const e=Si[this.activeWeapon],t=this.ammoState[this.activeWeapon];return{id:this.activeWeapon,name:e.name,caliber:e.caliber,fireMode:t.fireMode,ammoInMag:t.ammoInMag,magSize:e.magSize,ammoReserve:t.ammoReserve,isReloading:this.isReloading,reloadProgress:this.isReloading?si(this.reloadTimer/e.reloadDuration,0,1):0,adsFactor:this.adsFactor,spread:this.currentSpread,isSwitching:this.isSwitching}}getTargetFOV(e){const t=Si[this.activeWeapon],i=e*t.adsFovScale,n=dn(0,1,this.adsFactor);return _i(e,i,n)}getMuzzleWorldPosition(e=new T){return this.viewmodelRoot.updateMatrixWorld(!0),this.rigs[this.activeWeapon].muzzleAnchor.getWorldPosition(e)}setQAMode(e){if(e.weapon&&e.weapon!==this.activeWeapon&&(this.cancelReload(),this.isSwitching=!1,this.pendingWeapon=null,this.rigs[this.activeWeapon].root.visible=!1,this.activeWeapon=e.weapon,this.rigs[this.activeWeapon].root.visible=!0),typeof e.ads=="number"){const t=si(e.ads,0,1);this.adsFactor=t,this.adsRequested=t>.5}if(this.cancelReload(),this.isSwitching=!1,this.sprintFactor=0,this.slideFactor=0,this.leanFactor=0,this.breathSteadyFactor=0,this.wasAdsEngaged=this.adsRequested,this.swayX=0,this.swayY=0,this.swayRoll=0,this.bobWeight=0,this.bobPhase=0,this.idleTime=0,this.landDip=0,this.landDipVel=0,e.firingPose){const t=Si[this.activeWeapon];this.recoilZ=t.viewKickZ*.72,this.recoilPitch=t.viewKickPitch*.65,this.recoilRoll=t.viewKickRoll*.35,this.recoilYaw=.004,this.boltKick=.85}else this.recoilZ=0,this.recoilPitch=0,this.recoilRoll=0,this.recoilYaw=0,this.boltKick=0;this.applyPoseToTransform(),this.viewmodelRoot.updateMatrixWorld(!0)}resetAmmo(){this.cancelReload();for(const e of["m4a1","m19"]){const t=Si[e];this.ammoState[e].ammoInMag=t.magSize,this.ammoState[e].ammoReserve=t.startReserve}this.fireCooldown=0,this.boltKick=0,this.applyPoseToTransform()}cancelReload(){if(!this.isReloading)return;this.isReloading=!1,this.reloadTimer=0;const e=this.rigs[this.activeWeapon];e.magGroup.position.copy(e.magRestPos),e.magGroup.rotation.set(0,0,0),e.magGroup.visible=!0}update(e,t,i){const n=Math.min(e,.05);this.idleTime+=n,this.fireCooldown>0&&(this.fireCooldown=Math.max(0,this.fireCooldown-n)),this.firePoseHoldTimer>0&&(this.firePoseHoldTimer=Math.max(0,this.firePoseHoldTimer-n)),t.isGrounded&&!this.wasGrounded&&(this.landDipVel-=.14),this.wasGrounded=t.isGrounded;const s=-110*this.landDip-18*this.landDipVel;if(this.landDipVel+=s*n,this.landDip=si(this.landDip+this.landDipVel*n,-.025,.015),this.isSwitching&&this.pendingWeapon){const C=Si[this.pendingWeapon].equipDuration;this.switchTimer+=n;const L=si(this.switchTimer/C,0,1);!this.switchSwapped&&L>=.5&&(this.switchSwapped=!0,this.rigs[this.activeWeapon].root.visible=!1,this.activeWeapon=this.pendingWeapon,this.rigs[this.activeWeapon].root.visible=!0,this.currentSpread=Si[this.activeWeapon].hipSpread),L>=1&&(this.isSwitching=!1,this.pendingWeapon=null,this.switchTimer=0)}const o=Si[this.activeWeapon],r=this.ammoState[this.activeWeapon],l=this.rigs[this.activeWeapon];if(this.isReloading){this.reloadTimer+=n;const C=si(this.reloadTimer/o.reloadDuration,0,1);if(!this.reloadStageMagOut&&C>=o.reloadMagOutAt&&(this.reloadStageMagOut=!0,i.playReload("magOut")),!this.reloadStageMagIn&&C>=o.reloadMagInAt&&(this.reloadStageMagIn=!0,i.playReload("magIn"),this.recoilPitchVel+=.35),!this.reloadStageBolt&&C>=o.reloadBoltAt){this.reloadStageBolt=!0,i.playReload("bolt"),this.boltKick=.7,this.recoilZVel-=.22;const L=o.magSize-r.ammoInMag,I=Math.min(L,r.ammoReserve);r.ammoInMag+=I,r.ammoReserve-=I}C>=1&&(this.isReloading=!1,this.reloadTimer=0,l.magGroup.position.copy(l.magRestPos),l.magGroup.rotation.set(0,0,0),l.magGroup.visible=!0)}const c=this.adsRequested&&!this.isReloading&&!this.isSwitching&&t.isAlive;c!==this.wasAdsEngaged&&(this.wasAdsEngaged=c,i.playADSFoley?.(c));const d=c?1:0;this.adsFactor=_i(this.adsFactor,d,1-Math.exp(-o.adsSpeed*n)),Math.abs(this.adsFactor-d)<5e-4&&(this.adsFactor=d);const h=t.isSprinting&&!c&&!this.isReloading&&!this.isSwitching&&this.firePoseHoldTimer<=0&&t.stance==="standing";this.sprintFactor=_i(this.sprintFactor,h?1:0,1-Math.exp(-13*n));const u=t.stance==="sliding"&&!this.isReloading;this.slideFactor=_i(this.slideFactor,u?1:0,1-Math.exp(-15*n));const f=si(t.leanAmount??0,-1,1);this.leanFactor=_i(this.leanFactor,f,1-Math.exp(-14*n));const g=c&&t.isHoldingBreath?1:0;this.breathSteadyFactor=_i(this.breathSteadyFactor,g,1-Math.exp(-10*n));const v=Math.exp(-12*n);this.swayX*=v,this.swayY*=v,this.swayRoll*=v;const p=t.isGrounded&&t.moveSpeedRatio>.06&&t.stance!=="sliding"?si(t.moveSpeedRatio,0,1.35):0;this.bobWeight=_i(this.bobWeight,p,1-Math.exp(-11*n));const M=t.isSprinting?12.2:t.stance==="crouching"?6.8:9.4;this.bobWeight>.01&&(this.bobPhase+=n*M);const x=-290*this.recoilZ-26*this.recoilZVel;this.recoilZVel+=x*n,this.recoilZ=si(this.recoilZ+this.recoilZVel*n,-.008,.065);const y=-250*this.recoilPitch-24*this.recoilPitchVel;this.recoilPitchVel+=y*n,this.recoilPitch=si(this.recoilPitch+this.recoilPitchVel*n,-.02,.22);const E=Math.exp(-20*n);this.recoilRoll*=E,this.recoilYaw*=E,l.locksBackOnEmpty&&r.ammoInMag===0&&!this.reloadStageBolt?this.boltKick=_i(this.boltKick,.96,1-Math.exp(-32*n)):this.boltKick=Math.max(0,this.boltKick-n*14.5);const w=_i(o.hipSpread,o.adsSpread,dn(0,1,this.adsFactor)),P=(t.isGrounded?t.moveSpeedRatio:1.35)*o.moveSpreadBonus*(1-.72*this.adsFactor),_=w+P;this.currentSpread>_?this.currentSpread=Math.max(_,this.currentSpread-o.spreadRecovery*n):this.currentSpread=_i(this.currentSpread,_,1-Math.exp(-16*n)),this.applyPoseToTransform(),this.viewmodelRoot.updateMatrixWorld(!0);let S=null;return this.triggerDown&&t.isAlive&&!this.isReloading&&!this.isSwitching&&this.fireCooldown<=0&&(r.fireMode==="SEMI"&&this.semiConsumed||(r.ammoInMag>0?(S=this.fireShot(t,i),r.fireMode==="SEMI"&&(this.semiConsumed=!0)):this.dryFirePlayed||(this.dryFirePlayed=!0,i.playDryFire(),r.ammoReserve>0&&this.triggerReload()))),S}fireShot(e,t){const i=Si[this.activeWeapon],n=this.ammoState[this.activeWeapon],s=this.rigs[this.activeWeapon];n.ammoInMag=Math.max(0,n.ammoInMag-1),this.fireCooldown=60/i.rpm,this.firePoseHoldTimer=.28;const o=1-.42*this.adsFactor;this.recoilZVel+=i.viewKickZ*26*(.72+.28*o),this.recoilPitchVel+=i.viewKickPitch*22*o,this.recoilRoll+=(Math.random()*2-1)*i.viewKickRoll*o,this.recoilYaw+=(Math.random()*2-1)*.012*o,this.boltKick=1;const r=e.stance==="crouching"?.8:1,l=1-.28*this.adsFactor;this.pendingRecoilPitch+=i.recoilPitch*r*l,this.pendingRecoilYaw+=(Math.random()*2-1)*i.recoilYawRange*r*l,this.camera.updateMatrixWorld(!0);const c=this.camera.getWorldPosition(new T);this.camera.getWorldQuaternion(this.tmpQuat),this.tmpCamForward.set(0,0,-1).applyQuaternion(this.tmpQuat).normalize(),this.tmpCamRight.set(1,0,0).applyQuaternion(this.tmpQuat).normalize(),this.tmpCamUp.set(0,1,0).applyQuaternion(this.tmpQuat).normalize();const d=this.currentSpread,h=Math.random()*Math.PI*2,u=Math.sqrt(Math.random())*d,f=this.tmpCamForward.clone().addScaledVector(this.tmpCamRight,Math.cos(h)*u).addScaledVector(this.tmpCamUp,Math.sin(h)*u).normalize();this.currentSpread=Math.min(i.maxSpread,this.currentSpread+i.spreadPerShot),this.viewmodelRoot.updateMatrixWorld(!0);const g=s.muzzleAnchor.getWorldPosition(new T),v=s.ejectionAnchor.getWorldPosition(new T);s.root.getWorldQuaternion(this.tmpRotQuat);const m=s.ejectionLocalDir.clone().applyQuaternion(this.tmpRotQuat).normalize();return t.playGunshot(this.activeWeapon,g,!0),n.ammoInMag<=5&&t.playLowAmmoClick?.(),{weaponId:this.activeWeapon,origin:c,direction:f,muzzleWorldPos:g,ejectionWorldPos:v,ejectionWorldDir:m,damage:i.damage,range:i.range}}applyPoseToTransform(){const e=Si[this.activeWeapon],t=this.rigs[this.activeWeapon],i=dn(0,1,this.adsFactor),n=1-i;let s=_i(e.hipPos.x,e.adsPos.x,i),o=_i(e.hipPos.y,e.adsPos.y,i),r=_i(e.hipPos.z,e.adsPos.z,i),l=_i(e.hipRot.x,0,i),c=_i(e.hipRot.y,0,i),d=_i(e.hipRot.z,0,i);if(this.sprintFactor>.001){const M=dn(0,1,this.sprintFactor)*n;s+=e.sprintPosOffset.x*M,o+=e.sprintPosOffset.y*M,r+=e.sprintPosOffset.z*M,l+=e.sprintRotOffset.x*M,c+=e.sprintRotOffset.y*M,d+=e.sprintRotOffset.z*M}if(this.slideFactor>.001){const M=dn(0,1,this.slideFactor)*(1-.65*i);s-=.022*M,o-=.018*M,d+=.245*M}if(Math.abs(this.leanFactor)>.001&&(d-=this.leanFactor*.0785,s+=this.leanFactor*.0085*(1-.55*i)),this.isReloading){const M=si(this.reloadTimer/e.reloadDuration,0,1),x=dn(0,.16,M),y=1-dn(.86,1,M),E=x*y;if(s-=.032*E,o+=.014*E,r+=.018*E,l+=.17*E,c+=.14*E,d-=.49*E,M>=e.reloadMagInAt&&M<e.reloadMagInAt+.1){const P=Math.sin((M-e.reloadMagInAt)/.1*Math.PI);o+=.012*P,l+=.06*P}if(M>=e.reloadBoltAt&&M<e.reloadBoltAt+.1){const P=Math.sin((M-e.reloadBoltAt)/.1*Math.PI);d+=.1*P,r+=.012*P}let b=0,w=!0;M<e.reloadMagOutAt?b=0:M<.4?b=dn(e.reloadMagOutAt,.4,M):M<.54?(b=1,w=!1):M<e.reloadMagInAt?b=1-dn(.54,e.reloadMagInAt,M):b=0,t.magGroup.visible=w,this.tmpVecA.copy(t.magRestPos).addScaledVector(t.magEjectAxis,b*.28),t.magGroup.position.copy(this.tmpVecA),t.magGroup.rotation.set(b*.25,0,-b*.18)}else t.magGroup.visible=!0,t.magGroup.position.copy(t.magRestPos),t.magGroup.rotation.set(0,0,0);if(this.isSwitching&&this.pendingWeapon){const M=Si[this.pendingWeapon].equipDuration,x=si(this.switchTimer/M,0,1),y=x<.5?dn(0,.5,x):1-dn(.5,1,x);o-=.16*y,r+=.045*y,l-=.62*y,d-=.25*y}const h=1-.88*i,u=1-.8*this.breathSteadyFactor,f=1+.7*this.sprintFactor,g=Math.cos(this.bobPhase)*.0085*this.bobWeight*h*f,v=Math.abs(Math.sin(this.bobPhase))*-.0095*this.bobWeight*h*f,m=Math.sin(this.idleTime*1.9)*.0014*(1-.82*i)*u,p=Math.cos(this.idleTime*.95)*9e-4*(1-.85*i)*u;s+=g+p+this.swayX*u,o+=v+m+this.swayY*u+this.landDip*(1-.72*i),d+=this.swayRoll*u+g*1.6,r+=this.recoilZ,l+=this.recoilPitch,c+=this.recoilYaw,d+=this.recoilRoll,this.animPivot.position.set(s,o,r),this.animPivot.rotation.set(l,c,d),t.boltOrSlideGroup.position.z=t.boltRestZ+this.boltKick*t.boltTravelZ,t.stockGroup&&(t.stockGroup.visible=i<.65),t.tuckLeftHandInAds&&t.leftHandGroup&&t.leftHandRestPos&&(t.leftHandGroup.position.set(t.leftHandRestPos.x,t.leftHandRestPos.y-.084*i,t.leftHandRestPos.z+.03*i),t.leftHandGroup.rotation.z=(t.leftHandRestRotZ??0)-.18*i),t.laserBeam&&(t.laserBeam.visible=!this.isReloading&&!this.isSwitching&&i<.96,this.matSet.laserBeamMat.opacity=_i(.09,.01,i))}dispose(){this.camera.remove(this.viewmodelRoot);for(const e of this.geometries)e.dispose();this.geometries.length=0;for(const e of this.matSet.materials)e.dispose();this.matSet.materials.length=0;for(const e of this.matSet.textures)e.dispose();this.matSet.textures.length=0}}const Ax=8,Cx=48,Rx=36,Px=140,Dx=96,Od=80,_l=260,kx=.006,Vd=-9.81;function bl(a,e,t){return a<e?e:a>t?t:a}function vt(a,e){return a+Math.random()*(e-a)}function Lx(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),i=256*.5,n=256*.5;t.clearRect(0,0,256,256);const s=t.createRadialGradient(i,n,2,i,n,256*.32);s.addColorStop(0,"rgba(255, 248, 224, 0.96)"),s.addColorStop(.24,"rgba(255, 190, 88, 0.72)"),s.addColorStop(.55,"rgba(255, 108, 24, 0.24)"),s.addColorStop(1,"rgba(180, 32, 0, 0.0)"),t.fillStyle=s,t.fillRect(0,0,256,256),t.save(),t.translate(i,n);const o=[.02,1.02,2.12,Math.PI+.02,4.18,5.26];for(let c=0;c<o.length;c++){t.save(),t.rotate(o[c]);const d=c===0||c===3||c===1||c===4,h=d?256*.44:256*.31,u=d?5.2:3.8,f=t.createLinearGradient(0,0,h,0);f.addColorStop(0,"rgba(255, 252, 232, 0.98)"),f.addColorStop(.26,"rgba(255, 198, 86, 0.86)"),f.addColorStop(.62,"rgba(248, 106, 22, 0.38)"),f.addColorStop(1,"rgba(220, 48, 4, 0.0)"),t.fillStyle=f,t.beginPath(),t.moveTo(0,-u),t.quadraticCurveTo(h*.38,-u*.65,h,0),t.quadraticCurveTo(h*.38,u*.65,0,u),t.closePath(),t.fill(),t.restore()}const r=t.createRadialGradient(0,0,0,0,0,16);r.addColorStop(0,"rgba(255, 255, 248, 1.0)"),r.addColorStop(.45,"rgba(255, 230, 155, 0.92)"),r.addColorStop(1,"rgba(255, 150, 40, 0.0)"),t.fillStyle=r,t.beginPath(),t.arc(0,0,16,0,Math.PI*2),t.fill(),t.restore();const l=new di(e);return l.colorSpace=Lt,l.needsUpdate=!0,l}function Ix(){const t=document.createElement("canvas");t.width=128,t.height=256;const i=t.getContext("2d");i.clearRect(0,0,128,256);const n=128*.5,s=i.createLinearGradient(0,8,0,256*.92);s.addColorStop(0,"rgba(255, 252, 232, 0.98)"),s.addColorStop(.2,"rgba(255, 206, 98, 0.88)"),s.addColorStop(.55,"rgba(250, 112, 24, 0.42)"),s.addColorStop(1,"rgba(195, 38, 4, 0.0)"),i.fillStyle=s,i.beginPath(),i.moveTo(n,6),i.quadraticCurveTo(n+26,52,n+8,256*.78),i.lineTo(n,256*.94),i.lineTo(n-8,256*.78),i.quadraticCurveTo(n-26,52,n,6),i.closePath(),i.fill();const o=new di(t);return o.colorSpace=Lt,o.needsUpdate=!0,o}function zx(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=[[64,64,52,.72],[48,56,36,.55],[80,58,34,.52],[62,46,34,.5],[66,78,36,.48],[52,74,28,.42]];for(const[s,o,r,l]of i){const c=t.createRadialGradient(s,o,r*.08,s,o,r);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.55,`rgba(235,235,235,${l*.45})`),c.addColorStop(1,"rgba(220,220,220,0)"),t.fillStyle=c,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const n=new di(e);return n.colorSpace=Lt,n.needsUpdate=!0,n}function Nx(){const t=document.createElement("canvas");t.width=32,t.height=128;const i=t.getContext("2d");i.clearRect(0,0,32,128);const n=i.createLinearGradient(0,0,0,128);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.16,"rgba(255, 245, 210, 0.92)"),n.addColorStop(.55,"rgba(255, 220, 150, 0.35)"),n.addColorStop(1,"rgba(255, 180, 100, 0.0)"),i.fillStyle=n,i.fillRect(0,0,32,128),i.globalCompositeOperation="destination-in";const s=i.createLinearGradient(0,0,32,0);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.35,"rgba(255,255,255,0.6)"),s.addColorStop(.5,"rgba(255,255,255,1)"),s.addColorStop(.65,"rgba(255,255,255,0.6)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,32,128);const o=new di(t);return o.colorSpace=Lt,o.needsUpdate=!0,o}function wl(a){const t=document.createElement("canvas");t.width=128,t.height=128;const i=t.getContext("2d"),n=128*.5,s=128*.5;if(i.clearRect(0,0,128,128),a==="concrete"){const r=i.createRadialGradient(n,s,10,n,s,56);r.addColorStop(0,"rgba(12, 12, 14, 0.85)"),r.addColorStop(.45,"rgba(32, 30, 28, 0.45)"),r.addColorStop(1,"rgba(32, 30, 28, 0)"),i.fillStyle=r,i.beginPath(),i.arc(n,s,56,0,Math.PI*2),i.fill(),i.fillStyle="rgba(155, 152, 146, 0.72)",i.beginPath();const l=14;for(let d=0;d<l;d++){const h=d/l*Math.PI*2,u=20+d*19%13,f=n+Math.cos(h)*u,g=s+Math.sin(h)*u;d===0?i.moveTo(f,g):i.lineTo(f,g)}i.closePath(),i.fill(),i.strokeStyle="rgba(14, 14, 16, 0.75)",i.lineWidth=1.6;for(let d=0;d<7;d++){const h=d/7*Math.PI*2+.25,u=34+d%3*10;i.beginPath(),i.moveTo(n+Math.cos(h)*10,s+Math.sin(h)*10),i.lineTo(n+Math.cos(h+.08)*(u*.55),s+Math.sin(h+.08)*(u*.55)),i.lineTo(n+Math.cos(h)*u,s+Math.sin(h)*u),i.stroke()}const c=i.createRadialGradient(n,s,2,n,s,15);c.addColorStop(0,"rgba(4, 4, 6, 1)"),c.addColorStop(.7,"rgba(16, 16, 18, 0.96)"),c.addColorStop(1,"rgba(26, 26, 28, 0)"),i.fillStyle=c,i.beginPath(),i.arc(n,s,15,0,Math.PI*2),i.fill()}else if(a==="metal"){const r=i.createRadialGradient(n,s,8,n,s,48);r.addColorStop(0,"rgba(10, 12, 16, 0.92)"),r.addColorStop(.55,"rgba(28, 30, 34, 0.45)"),r.addColorStop(1,"rgba(20, 22, 26, 0)"),i.fillStyle=r,i.beginPath(),i.arc(n,s,48,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(218, 228, 240, 0.88)",i.lineWidth=3.5,i.beginPath(),i.arc(n,s,15,0,Math.PI*2),i.stroke(),i.fillStyle="rgba(5, 6, 9, 0.98)",i.beginPath(),i.arc(n,s,12,0,Math.PI*2),i.fill()}else{const r=i.createRadialGradient(n,s,6,n,s,42);r.addColorStop(0,"rgba(18, 12, 8, 0.9)"),r.addColorStop(1,"rgba(28, 18, 10, 0)"),i.fillStyle=r,i.beginPath(),i.arc(n,s,42,0,Math.PI*2),i.fill(),i.fillStyle="rgba(176, 128, 76, 0.82)";for(let l=0;l<8;l++){const c=l/8*Math.PI*2;i.save(),i.translate(n,s),i.rotate(c),i.beginPath(),i.moveTo(8,-3),i.lineTo(30+l%3*7,0),i.lineTo(8,3),i.closePath(),i.fill(),i.restore()}i.fillStyle="rgba(10, 7, 5, 0.98)",i.beginPath(),i.arc(n,s,12,0,Math.PI*2),i.fill()}const o=new di(t);return o.colorSpace=Lt,o.needsUpdate=!0,o}class Fx{scene;root;textures=[];geometries=[];materials=[];decalMaterials;muzzlePool=[];tracerPool=[];shellPool=[];sparkPool=[];puffPool=[];decalRing=[];decalCursor=0;playerMuzzleLight;playerLightTimer=0;playerLightDuration=.045;playerLightPeak=2.1;playerLightPreviewHold=0;enemyMuzzleLight;enemyLightTimer=0;enemyLightDuration=.045;barrelSmokeTimer=0;barrelSmokeEmitAccum=0;lastPlayerMuzzlePos=new T;lastPlayerMuzzleDir=new T(0,0,-1);tmpVecA=new T;tmpVecB=new T;tmpVecC=new T;tmpRight=new T;tmpUp=new T;tmpNormal=new T;tmpWorldUp=new T(0,1,0);tmpForwardZ=new T(0,0,1);tmpNegZ=new T(0,0,-1);tmpQuat=new Li;tmpRollQuat=new Li;constructor(e){this.scene=e,this.root=new nt,this.root.name="BallisticsVFXRoot",this.scene.add(this.root);const t=this.trackTex(Lx()),i=this.trackTex(Ix()),n=this.trackTex(zx()),s=this.trackTex(Nx()),o=this.trackTex(wl("concrete")),r=this.trackTex(wl("metal")),l=this.trackTex(wl("wood")),c=this.trackGeo(new jt(.11,.22));c.rotateX(Math.PI*.5),c.translate(0,0,-.11);const d=this.trackGeo(new jt(1,1));d.rotateX(Math.PI*.5),d.translate(0,0,-.5);const h=this.trackGeo(new Qt(.0046,.0052,.022,8));h.rotateX(Math.PI*.5);const u=this.trackMat(new Ue({color:15119700,metalness:.92,roughness:.2,envMapIntensity:1.5})),f=this.trackGeo(new jt(1,1));f.rotateX(Math.PI*.5);const g=this.trackGeo(new jt(1,1));this.decalMaterials={concrete:this.trackMat(new hi({map:o,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),metal:this.trackMat(new hi({map:r,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),wood:this.trackMat(new hi({map:l,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))},this.playerMuzzleLight=new kn(16754756,0,8.5,2),this.root.add(this.playerMuzzleLight),this.enemyMuzzleLight=new kn(16749624,0,7.5,2),this.root.add(this.enemyMuzzleLight);for(let v=0;v<Ax;v++){const m=new nt;m.visible=!1;const p=this.trackMat(new rr({map:t,color:new Ke(1.55,1.06,.46),transparent:!0,opacity:1,blending:Ri,depthWrite:!1,toneMapped:!1})),M=new xc(p);m.add(M);const x=this.trackMat(new hi({map:i,color:new Ke(1.45,.88,.32),transparent:!0,opacity:.92,blending:Ri,depthWrite:!1,side:bi,toneMapped:!1})),y=new nt,E=new z(c,x),b=new z(c,x);b.rotation.z=Math.PI*.5,y.add(E,b),m.add(y),this.root.add(m),this.muzzlePool.push({group:m,starSprite:M,starMat:p,finsGroup:y,finMat:x,active:!1,age:0,maxLife:.048,baseScale:.13,previewHold:!1})}for(let v=0;v<Cx;v++){const m=this.trackMat(new hi({map:s,color:new Ke(2,1.72,1.05),transparent:!0,opacity:.92,blending:Ri,depthWrite:!1,side:bi,toneMapped:!1})),p=new nt,M=new z(d,m),x=new z(d,m);x.rotation.z=Math.PI*.5,p.add(M,x),p.visible=!1,this.root.add(p),this.tracerPool.push({mesh:p,mat:m,active:!1,start:new T,end:new T,dir:new T,totalDist:0,traveled:0,speed:_l,segmentLen:3.2,width:.018,previewHold:!1,previewTimer:0})}for(let v=0;v<Rx;v++){const m=new z(h,u);m.visible=!1,this.root.add(m),this.shellPool.push({mesh:m,active:!1,vel:new T,angVel:new T,age:0,maxLife:4,bounces:0,settled:!1,previewHold:!1})}for(let v=0;v<Px;v++){const m=this.trackMat(new hi({map:s,color:new Ke(2.2,1.48,.58),transparent:!0,opacity:1,blending:Ri,depthWrite:!1,side:bi,toneMapped:!1})),p=new nt,M=new z(f,m),x=new z(f,m);x.rotation.z=Math.PI*.5,p.add(M,x),p.visible=!1,this.root.add(p),this.sparkPool.push({mesh:p,mat:m,active:!1,vel:new T,age:0,maxLife:.3,gravityScale:1,drag:2.2,baseWidth:.01,lengthMult:.028,isAdditive:!0,previewHold:!1})}for(let v=0;v<Dx;v++){const m=this.trackMat(new rr({map:n,color:12765392,transparent:!0,opacity:.4,depthWrite:!1})),p=new xc(m);p.visible=!1,this.root.add(p),this.puffPool.push({sprite:p,mat:m,active:!1,vel:new T,age:0,maxLife:.55,startScale:.12,endScale:.45,startOpacity:.4,rotSpeed:0,drag:3.5,buoyancy:.4,previewHold:!1})}for(let v=0;v<Od;v++){const m=new z(g,this.decalMaterials.concrete);m.visible=!1,m.renderOrder=2,this.root.add(m),this.decalRing.push({mesh:m,active:!1})}}trackTex(e){return this.textures.push(e),e}trackGeo(e){return this.geometries.push(e),e}trackMat(e){return this.materials.push(e),e}spawnPlayerShot(e,t,i){const n=e.weaponId==="m4a1";this.spawnMuzzleFlash(e.muzzleWorldPos,e.direction,n?.13:.095,!0,!1),t&&t.hit?this.tmpVecA.copy(t.point):this.tmpVecA.copy(e.origin).addScaledVector(e.direction,Math.min(e.range,95)),this.spawnTracer(e.muzzleWorldPos,this.tmpVecA,!0,!1),this.spawnShellCasing(e.ejectionWorldPos,e.ejectionWorldDir),i?.playShellClink(.32),this.lastPlayerMuzzlePos.copy(e.muzzleWorldPos),this.lastPlayerMuzzleDir.copy(e.direction),this.barrelSmokeTimer=.45,this.barrelSmokeEmitAccum=.04,t&&t.hit&&this.spawnImpact(t.point,t.normal,t.surface)}spawnEnemyShot(e,t,i,n){this.tmpVecB.subVectors(t,e.muzzlePos);const s=this.tmpVecB.length();s>.001?this.tmpVecB.multiplyScalar(1/s):this.tmpVecB.set(0,0,-1),this.spawnMuzzleFlash(e.muzzlePos,this.tmpVecB,.28,!1,!1),this.spawnTracer(e.muzzlePos,t,!1,!1),!e.hitPlayer&&n&&(i&&i.lengthSq()>.01?this.tmpNormal.copy(i).normalize():this.tmpNormal.copy(this.tmpVecB).negate(),this.spawnImpact(t,this.tmpNormal,n))}spawnMuzzlePreview(e,t){this.tmpVecB.copy(t).normalize();for(let l=0;l<this.sparkPool.length;l++)this.sparkPool[l].previewHold&&(this.sparkPool[l].active=!1,this.sparkPool[l].previewHold=!1,this.sparkPool[l].mesh.visible=!1);for(let l=0;l<this.puffPool.length;l++)this.puffPool[l].previewHold&&(this.puffPool[l].active=!1,this.puffPool[l].previewHold=!1,this.puffPool[l].sprite.visible=!1);this.spawnMuzzleFlash(e,this.tmpVecB,.13,!0,!0),this.playerMuzzleLight.position.copy(e).addScaledVector(this.tmpVecB,.45),this.playerMuzzleLight.intensity=this.playerLightPeak,this.playerLightPreviewHold=1.6,this.tmpVecA.copy(e).addScaledVector(this.tmpVecB,.18),this.tmpVecC.copy(e).addScaledVector(this.tmpVecB,11.5),this.spawnTracer(this.tmpVecA,this.tmpVecC,!0,!0),this.tmpRight.crossVectors(this.tmpVecB,this.tmpWorldUp),this.tmpRight.lengthSq()<1e-4?this.tmpRight.set(1,0,0):this.tmpRight.normalize(),this.tmpUp.crossVectors(this.tmpRight,this.tmpVecB).normalize();const i=this.shellPool[0];i.active=!0,i.previewHold=!0,i.age=0,i.maxLife=1.6,i.settled=!1,i.bounces=0,i.vel.set(0,0,0),i.angVel.set(0,0,0),i.mesh.position.copy(e).addScaledVector(this.tmpVecB,-.145).addScaledVector(this.tmpRight,.072).addScaledVector(this.tmpUp,.036),i.mesh.rotation.set(.62,.45,1.18),i.mesh.scale.setScalar(.54),i.mesh.visible=!0;const n=[[.24,.055,.035,6.2],[.36,-.048,.028,7.1],[.52,.085,-.022,7.8],[.72,-.062,-.042,8.2],[.95,.032,.068,8.6],[1.18,-.025,.045,7.4]];for(let l=0;l<n.length;l++){const c=this.acquireSpark();if(!c)break;const[d,h,u,f]=n[l];c.active=!0,c.age=0,c.maxLife=1.6,c.previewHold=!0,c.gravityScale=.4,c.drag=1.5,c.baseWidth=.0065,c.lengthMult=.015,c.isAdditive=!0,c.mat.blending=Ri,c.mat.toneMapped=!1,c.mat.color.setRGB(1.9,1.28,.52),c.mat.opacity=.9,c.vel.copy(this.tmpVecB).multiplyScalar(f).addScaledVector(this.tmpRight,h*16).addScaledVector(this.tmpUp,u*16),c.mesh.position.copy(e).addScaledVector(this.tmpVecB,d).addScaledVector(this.tmpRight,h).addScaledVector(this.tmpUp,u),this.orientSparkMesh(c),c.mesh.visible=!0}this.tmpVecC.copy(e).addScaledVector(this.tmpVecB,7.8);const s=[[.24,.32,6.5],[-.28,.25,7.2],[.36,-.08,6.8],[-.22,.42,7.6],[.14,.48,8],[-.38,.12,6.4],[.3,.18,7.4],[-.12,-.18,5.8]];for(let l=0;l<s.length;l++){const c=this.acquireSpark();if(!c)break;const[d,h,u]=s[l];c.active=!0,c.age=0,c.maxLife=1.6,c.previewHold=!0,c.gravityScale=1,c.drag=1.8,c.baseWidth=.014,c.lengthMult=.036,c.isAdditive=!0,c.mat.blending=Ri,c.mat.toneMapped=!1,c.mat.color.setRGB(2.4,1.52,.58),c.mat.opacity=.95,c.vel.copy(this.tmpVecB).multiplyScalar(-u*.45).addScaledVector(this.tmpRight,d*u*1.4).addScaledVector(this.tmpUp,h*u*1.4),c.mesh.position.copy(this.tmpVecC).addScaledVector(this.tmpRight,d*.65).addScaledVector(this.tmpUp,h*.65),this.orientSparkMesh(c),c.mesh.visible=!0}const o=[[0,.08,.52,.34],[-.22,.24,.68,.24]];for(let l=0;l<o.length;l++){const c=this.acquirePuff();if(!c)break;const[d,h,u,f]=o[l];c.active=!0,c.age=.1,c.maxLife=1.6,c.previewHold=!0,c.startScale=u,c.endScale=u,c.startOpacity=f,c.vel.set(0,.3,0),c.drag=2.5,c.buoyancy=.25,c.rotSpeed=.3,c.mat.color.setHex(12896720),c.mat.opacity=f,c.mat.rotation=.6+l*1.5,c.sprite.position.copy(this.tmpVecC).addScaledVector(this.tmpRight,d).addScaledVector(this.tmpUp,h),c.sprite.scale.setScalar(u),c.sprite.visible=!0}const r=[[.14,.042,.01,.14,.2],[.24,.095,.025,.22,.13]];for(let l=0;l<r.length;l++){const c=this.acquirePuff();if(!c)break;const[d,h,u,f,g]=r[l];c.active=!0,c.age=.1,c.maxLife=1.6,c.previewHold=!0,c.startScale=f,c.endScale=f*1.4,c.startOpacity=g,c.vel.set(.04,.28,0),c.drag=2,c.buoyancy=.22,c.rotSpeed=.4,c.mat.color.setHex(12371668),c.mat.opacity=g,c.mat.rotation=.8+l*1.1,c.sprite.position.copy(e).addScaledVector(this.tmpVecB,d).addScaledVector(this.tmpUp,h).addScaledVector(this.tmpRight,u),c.sprite.scale.setScalar(f),c.sprite.visible=!0}}spawnMuzzleFlash(e,t,i,n,s){let o;if(s)o=this.muzzlePool[0];else{o=this.muzzlePool[1];let r=-1;for(let l=1;l<this.muzzlePool.length;l++){const c=this.muzzlePool[l];if(!c.active){o=c;break}c.age>r&&(r=c.age,o=c)}}if(o.active=!0,o.age=0,o.maxLife=s?1.6:.048,o.baseScale=s?i:i*vt(.9,1.12),o.previewHold=s,o.group.position.copy(e),this.tmpQuat.setFromUnitVectors(this.tmpNegZ,t),o.group.quaternion.copy(this.tmpQuat),o.starMat.rotation=s?.35:Math.random()*Math.PI*2,o.starMat.opacity=1,o.starSprite.scale.setScalar(o.baseScale),o.finsGroup.rotation.z=s?.42:Math.random()*Math.PI,o.finsGroup.scale.setScalar(o.baseScale*1.35),o.finMat.opacity=.9,o.group.visible=!0,n?(this.playerMuzzleLight.position.copy(e).addScaledVector(t,.45),this.playerMuzzleLight.intensity=this.playerLightPeak,this.playerLightTimer=this.playerLightDuration):(this.enemyMuzzleLight.position.copy(e).addScaledVector(t,.25),this.enemyMuzzleLight.intensity=3.8,this.enemyLightTimer=this.enemyLightDuration),!s){const r=n?2:1;for(let l=0;l<r;l++){const c=this.acquirePuff();if(!c)break;c.active=!0,c.age=0,c.maxLife=vt(.36,.58),c.previewHold=!1,c.startScale=n?.055:.13,c.endScale=n?.22:.42,c.startOpacity=n?.18:.24,c.drag=4.2,c.buoyancy=.52,c.rotSpeed=vt(-1.8,1.8),c.mat.color.setHex(12897752),c.mat.opacity=c.startOpacity,c.mat.rotation=Math.random()*Math.PI*2,c.sprite.position.copy(e).addScaledVector(t,.05+l*.07),c.vel.copy(t).multiplyScalar(vt(.45,1.1)).add(this.tmpVecC.set(vt(-.16,.16),vt(.12,.28),vt(-.16,.16))),c.sprite.scale.setScalar(c.startScale),c.sprite.visible=!0}}}spawnTracer(e,t,i,n){let s;if(n)s=this.tracerPool[0];else{s=this.tracerPool[1];let r=-1;for(let l=1;l<this.tracerPool.length;l++){const c=this.tracerPool[l];if(!c.active){s=c;break}c.traveled>r&&(r=c.traveled,s=c)}}s.start.copy(e),s.end.copy(t),s.dir.subVectors(t,e);const o=s.dir.length();o<.25||(s.dir.multiplyScalar(1/o),s.active=!0,s.totalDist=o,s.traveled=n?Math.min(o*.72,6.2):.45,s.speed=i?_l:_l*.85,s.segmentLen=n?5.2:i?3.2:4,s.width=i?.017:.028,s.previewHold=n,s.previewTimer=n?1.6:0,i?(s.mat.color.setRGB(1.95,1.68,.98),s.mat.opacity=.9):(s.mat.color.setRGB(2.6,.66,.24),s.mat.opacity=.95),this.tmpQuat.setFromUnitVectors(this.tmpForwardZ,s.dir),s.mesh.quaternion.copy(this.tmpQuat),this.updateTracerGeometryTransform(s),s.mesh.visible=!0)}updateTracerGeometryTransform(e){const t=Math.min(e.traveled,e.totalDist),i=Math.max(0,e.traveled-e.segmentLen),n=t-i;if(n<=.02){e.mesh.visible=!1;return}e.mesh.position.copy(e.start).addScaledVector(e.dir,t),e.mesh.scale.set(e.width,e.width,n),e.mesh.visible=!0}spawnShellCasing(e,t){let i=this.shellPool[1],n=-1;for(let o=1;o<this.shellPool.length;o++){const r=this.shellPool[o];if(!r.active){i=r;break}r.age>n&&(n=r.age,i=r)}i.active=!0,i.previewHold=!1,i.age=0,i.maxLife=vt(3.2,4.4),i.bounces=0,i.settled=!1,i.mesh.position.copy(e),i.mesh.rotation.set(vt(0,6.28),vt(0,6.28),vt(0,6.28)),i.mesh.scale.setScalar(1),i.mesh.visible=!0;const s=vt(2.4,3.4);i.vel.copy(t).multiplyScalar(s).add(this.tmpVecC.set(vt(-.35,.35),vt(.25,.75),vt(-.35,.35))),i.angVel.set(vt(-28,28),vt(-26,26),vt(-28,28))}spawnImpact(e,t,i){this.tmpNormal.copy(t).normalize(),i==="metal"?(this.spawnSparkBurst(e,this.tmpNormal,16,{r:2.4,g:1.55,b:.62,speedMin:3.8,speedMax:10.5,spread:.95,lifeMin:.18,lifeMax:.44,gravity:1.15,width:.012,lengthMult:.032,additive:!0}),this.spawnPuffBurst(e,this.tmpNormal,2,{color:10134190,startScale:.08,endScale:.36,opacity:.28,lifeMin:.25,lifeMax:.45,speedMin:.4,speedMax:1.2,buoyancy:.6}),this.spawnDecal(e,this.tmpNormal,"metal",vt(.065,.095))):i==="concrete"||i==="asphalt"?(this.spawnPuffBurst(e,this.tmpNormal,4,{color:i==="asphalt"?7106680:12106946,startScale:.11,endScale:.56,opacity:.48,lifeMin:.42,lifeMax:.75,speedMin:.55,speedMax:1.9,buoyancy:.45}),this.spawnSparkBurst(e,this.tmpNormal,7,{r:2,g:1.38,b:.62,speedMin:2.4,speedMax:6.8,spread:.88,lifeMin:.12,lifeMax:.28,gravity:1.35,width:.01,lengthMult:.024,additive:!0}),this.spawnSparkBurst(e,this.tmpNormal,5,{r:.28,g:.27,b:.26,speedMin:1.8,speedMax:5.2,spread:.95,lifeMin:.2,lifeMax:.42,gravity:1.5,width:.018,lengthMult:.012,additive:!1}),this.spawnDecal(e,this.tmpNormal,"concrete",vt(.095,.145))):i==="wood"?(this.spawnSparkBurst(e,this.tmpNormal,9,{r:.85,g:.58,b:.3,speedMin:2.2,speedMax:6.4,spread:.92,lifeMin:.22,lifeMax:.46,gravity:1.25,width:.015,lengthMult:.024,additive:!1}),this.spawnPuffBurst(e,this.tmpNormal,3,{color:12162152,startScale:.09,endScale:.42,opacity:.42,lifeMin:.35,lifeMax:.62,speedMin:.45,speedMax:1.5,buoyancy:.3}),this.spawnDecal(e,this.tmpNormal,"wood",vt(.085,.125))):(this.spawnSparkBurst(e,this.tmpNormal,11,{r:.92,g:.08,b:.11,speedMin:2.2,speedMax:6.2,spread:.98,lifeMin:.16,lifeMax:.34,gravity:1.3,width:.02,lengthMult:.028,additive:!1}),this.spawnPuffBurst(e,this.tmpNormal,5,{color:10752025,startScale:.1,endScale:.44,opacity:.65,lifeMin:.24,lifeMax:.44,speedMin:.6,speedMax:2.2,buoyancy:-.2}))}spawnSparkBurst(e,t,i,n){for(let s=0;s<i;s++){const o=this.acquireSpark();if(!o)break;o.active=!0,o.age=0,o.maxLife=vt(n.lifeMin,n.lifeMax),o.gravityScale=n.gravity,o.drag=n.additive?1.8:2.6,o.baseWidth=n.width*vt(.8,1.3),o.lengthMult=n.lengthMult,o.isAdditive=n.additive,o.previewHold=!1,o.mat.blending=n.additive?Ri:Ls,o.mat.toneMapped=!n.additive,o.mat.color.setRGB(n.r,n.g,n.b),o.mat.opacity=1,o.vel.set(vt(-1,1),vt(-1,1),vt(-1,1)).normalize().multiplyScalar(n.spread).add(t).normalize().multiplyScalar(vt(n.speedMin,n.speedMax)),o.mesh.position.copy(e).addScaledVector(t,.018),this.orientSparkMesh(o),o.mesh.visible=!0}}spawnPuffBurst(e,t,i,n){for(let s=0;s<i;s++){const o=this.acquirePuff();if(!o)break;o.active=!0,o.age=0,o.maxLife=vt(n.lifeMin,n.lifeMax),o.previewHold=!1,o.startScale=n.startScale*vt(.85,1.2),o.endScale=n.endScale*vt(.85,1.25),o.startOpacity=n.opacity*vt(.85,1.15),o.rotSpeed=vt(-1.8,1.8),o.drag=4.2,o.buoyancy=n.buoyancy,o.mat.color.setHex(n.color),o.mat.opacity=o.startOpacity,o.mat.rotation=Math.random()*Math.PI*2,o.vel.set(vt(-.85,.85),vt(-.5,.9),vt(-.85,.85)).add(t).normalize().multiplyScalar(vt(n.speedMin,n.speedMax)),o.sprite.position.copy(e).addScaledVector(t,.035),o.sprite.scale.setScalar(o.startScale),o.sprite.visible=!0}}spawnDecal(e,t,i,n){const s=this.decalRing[this.decalCursor];this.decalCursor=(this.decalCursor+1)%Od,s.active=!0,s.mesh.material=this.decalMaterials[i],s.mesh.position.copy(e).addScaledVector(t,kx),this.tmpQuat.setFromUnitVectors(this.tmpForwardZ,t),this.tmpRollQuat.setFromAxisAngle(t,Math.random()*Math.PI*2),s.mesh.quaternion.copy(this.tmpRollQuat).multiply(this.tmpQuat),s.mesh.scale.set(n,n,1),s.mesh.visible=!0}acquireSpark(){let e=this.sparkPool[0],t=-1;for(let i=0;i<this.sparkPool.length;i++){const n=this.sparkPool[i];if(!n.active)return n;if(!n.previewHold){const s=n.age/n.maxLife;s>t&&(t=s,e=n)}}return e}acquirePuff(){let e=this.puffPool[0],t=-1;for(let i=0;i<this.puffPool.length;i++){const n=this.puffPool[i];if(!n.active)return n;if(!n.previewHold){const s=n.age/n.maxLife;s>t&&(t=s,e=n)}}return e}orientSparkMesh(e){const t=e.vel.length();t>.05&&(this.tmpVecC.copy(e.vel).multiplyScalar(1/t),this.tmpQuat.setFromUnitVectors(this.tmpForwardZ,this.tmpVecC),e.mesh.quaternion.copy(this.tmpQuat));const i=bl(t*e.lengthMult,e.baseWidth*1.4,.36);e.mesh.scale.set(e.baseWidth,e.baseWidth,i)}update(e){const t=Math.min(e,.05);if(this.playerLightPreviewHold>0)this.playerLightPreviewHold=Math.max(0,this.playerLightPreviewHold-t),this.playerLightPreviewHold===0&&(this.playerMuzzleLight.intensity=0);else if(this.playerLightTimer>0){this.playerLightTimer=Math.max(0,this.playerLightTimer-t);const i=this.playerLightTimer/this.playerLightDuration;this.playerMuzzleLight.intensity=this.playerLightPeak*i*i}else this.playerMuzzleLight.intensity!==0&&(this.playerMuzzleLight.intensity=0);if(this.enemyLightTimer>0){this.enemyLightTimer=Math.max(0,this.enemyLightTimer-t);const i=this.enemyLightTimer/this.enemyLightDuration;this.enemyMuzzleLight.intensity=3.8*i*i}else this.enemyMuzzleLight.intensity!==0&&(this.enemyMuzzleLight.intensity=0);for(let i=0;i<this.muzzlePool.length;i++){const n=this.muzzlePool[i];if(!n.active)continue;if(n.age+=t,n.age>=n.maxLife){n.active=!1,n.previewHold=!1,n.group.visible=!1;continue}if(n.previewHold){n.starMat.opacity=1,n.finMat.opacity=.9;continue}const s=n.age/n.maxLife,o=s<.25?.78+s:1-(s-.25)/.75,r=bl(o,0,1);n.starMat.opacity=r,n.finMat.opacity=r*.88,n.starSprite.scale.setScalar(n.baseScale*(.85+.28*(1-s))),n.finsGroup.scale.setScalar(n.baseScale*1.35*(.82+.32*(1-s)))}for(let i=0;i<this.tracerPool.length;i++){const n=this.tracerPool[i];if(n.active){if(n.previewHold){n.previewTimer-=t,n.previewTimer<=0&&(n.active=!1,n.previewHold=!1,n.mesh.visible=!1);continue}if(n.traveled+=n.speed*t,n.traveled-n.segmentLen>=n.totalDist){n.active=!1,n.mesh.visible=!1;continue}this.updateTracerGeometryTransform(n)}}for(let i=0;i<this.shellPool.length;i++){const n=this.shellPool[i];if(!n.active)continue;if(n.age+=t,n.age>=n.maxLife){n.active=!1,n.previewHold=!1,n.mesh.visible=!1;continue}if(n.previewHold)continue;n.settled||(n.vel.y+=Vd*t,n.mesh.position.addScaledVector(n.vel,t),n.mesh.rotation.x+=n.angVel.x*t,n.mesh.rotation.y+=n.angVel.y*t,n.mesh.rotation.z+=n.angVel.z*t,n.mesh.position.y<=.01&&(n.mesh.position.y=.01,n.bounces++,Math.abs(n.vel.y)<.35||n.bounces>=4?(n.vel.set(0,0,0),n.angVel.set(0,0,0),n.mesh.rotation.x=0,n.mesh.rotation.z=0,n.settled=!0):(n.vel.y=-n.vel.y*.38,n.vel.x*=.62,n.vel.z*=.62,n.angVel.multiplyScalar(.58))));const s=n.maxLife-n.age;s<.55&&n.mesh.scale.setScalar(bl(s/.55,.01,1))}for(let i=0;i<this.sparkPool.length;i++){const n=this.sparkPool[i];if(!n.active)continue;if(n.age+=t,n.age>=n.maxLife){n.active=!1,n.previewHold=!1,n.mesh.visible=!1;continue}if(n.previewHold)continue;const s=Math.exp(-n.drag*t);n.vel.multiplyScalar(s),n.vel.y+=Vd*n.gravityScale*t,n.mesh.position.addScaledVector(n.vel,t),n.mesh.position.y<.015&&n.vel.y<0&&(n.mesh.position.y=.015,n.vel.y=-n.vel.y*.42,n.vel.x*=.72,n.vel.z*=.72);const o=n.age/n.maxLife;n.mat.opacity=1-o*o,this.orientSparkMesh(n)}for(let i=0;i<this.puffPool.length;i++){const n=this.puffPool[i];if(!n.active)continue;if(n.age+=t,n.age>=n.maxLife){n.active=!1,n.previewHold=!1,n.sprite.visible=!1;continue}if(n.previewHold)continue;const s=Math.exp(-n.drag*t);n.vel.multiplyScalar(s),n.vel.y+=n.buoyancy*t,n.sprite.position.addScaledVector(n.vel,t),n.mat.rotation+=n.rotSpeed*t;const o=n.age/n.maxLife,r=1-(1-o)*(1-o),l=n.startScale+(n.endScale-n.startScale)*r;n.sprite.scale.setScalar(l),n.mat.opacity=n.startOpacity*(1-o)}if(this.barrelSmokeTimer>0&&(this.barrelSmokeTimer=Math.max(0,this.barrelSmokeTimer-t),this.barrelSmokeEmitAccum-=t,this.barrelSmokeEmitAccum<=0)){this.barrelSmokeEmitAccum=.11;const i=this.acquirePuff();i&&(i.active=!0,i.age=0,i.maxLife=vt(.42,.65),i.previewHold=!1,i.startScale=.045,i.endScale=.19,i.startOpacity=.13*(this.barrelSmokeTimer/.45+.25),i.drag=3.2,i.buoyancy=.42,i.rotSpeed=vt(-1.4,1.4),i.mat.color.setHex(12897752),i.mat.opacity=i.startOpacity,i.mat.rotation=Math.random()*Math.PI*2,i.sprite.position.copy(this.lastPlayerMuzzlePos).addScaledVector(this.lastPlayerMuzzleDir,.03).add(this.tmpVecC.set(vt(-.015,.015),.02,vt(-.015,.015))),i.vel.set(vt(-.08,.08),vt(.22,.38),vt(-.08,.08)),i.sprite.scale.setScalar(i.startScale),i.sprite.visible=!0)}}dispose(){this.scene.remove(this.root);for(const e of this.geometries)e.dispose();this.geometries.length=0;for(const e of this.materials)e.dispose();this.materials.length=0;for(const e of this.textures)e.dispose();this.textures.length=0}}const Gd=["SHADOW-1","VIPER-2","PHANTOM-3","REAPER-4","SPECTRE-5","JACKAL-6","KRAKEN-7","WRAITH-8","COBALT-9","RAVEN-10","BANSHEE-11","NOMAD-12","SCORPION-13","TALON-14","DART-15","ZERO-16"],cn=.42,Hd=8,Tl=24,El=4.5,Wd=6,Ux=3,Al=.295,Xd=.285;function Ko(a){let e=a>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ft(a,e,t){return a<e?e:a>t?t:a}function St(a,e,t){return a+(e-a)*t}function Wt(a,e,t,i){return St(a,e,1-Math.exp(-t*i))}function qu(a){for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;return a}function Bx(a,e,t,i){const n=qu(e-a);return a+n*(1-Math.exp(-9.5*i))}function Cl(a,e){const t=a.width,i=a.height,s=a.getContext("2d").getImageData(0,0,t,i).data,o=document.createElement("canvas");o.width=t,o.height=i;const r=o.getContext("2d"),l=r.createImageData(t,i),c=l.data,d=(h,u)=>{const f=(h+t)%t,g=(u+i)%i;return s[(g*t+f)*4]/255};for(let h=0;h<i;h++)for(let u=0;u<t;u++){const f=d(u-1,h),g=d(u+1,h),v=d(u,h-1),m=d(u,h+1),p=(f-g)*e,M=(v-m)*e,x=1,y=1/Math.hypot(p,M,x),E=(h*t+u)*4;c[E]=Math.round((p*y*.5+.5)*255),c[E+1]=Math.round((M*y*.5+.5)*255),c[E+2]=Math.round((x*y*.5+.5)*255),c[E+3]=255}return r.putImageData(l,0,0),o}function Ox(){const a=[],e=[],t=[],i=(J,_e,ke=1,Qe=1)=>{const fe=new di(J);return fe.wrapS=Tn,fe.wrapT=Tn,fe.repeat.set(ke,Qe),fe.colorSpace=_e?Lt:_n,fe.anisotropy=4,fe.needsUpdate=!0,a.push(fe),fe},s=document.createElement("canvas");s.width=512,s.height=512;const o=s.getContext("2d"),r=Ko(48271);o.fillStyle="#242726",o.fillRect(0,0,512,512);const l=["#242726","#333734","#424641","#1b1e1d","#4b4e48","#2c302d"];for(let J=0;J<195;J++){o.fillStyle=l[Math.floor(r()*l.length)],o.beginPath();const _e=r()*512,ke=r()*512,Qe=18+r()*52,fe=10+r()*32,Ve=7,ht=r()*Math.PI;for(let _t=0;_t<Ve;_t++){const W=_t/Ve*Math.PI*2+ht,ge=.65+r()*.55,te=_e+Math.cos(W)*Qe*ge,ue=ke+Math.sin(W)*fe*ge;_t===0?o.moveTo(te,ue):o.lineTo(te,ue)}o.closePath(),o.fill()}const c=document.createElement("canvas");c.width=512,c.height=512;const d=c.getContext("2d");d.fillStyle="#808080",d.fillRect(0,0,512,512),o.strokeStyle="rgba(255,255,255,0.045)",o.lineWidth=1,d.strokeStyle="#9c9c9c",d.lineWidth=1;for(let J=0;J<512;J+=8)o.beginPath(),o.moveTo(J,0),o.lineTo(J,512),o.moveTo(0,J),o.lineTo(512,J),o.stroke(),d.beginPath(),d.moveTo(J,0),d.lineTo(J,512),d.moveTo(0,J),d.lineTo(512,J),d.stroke();for(let J=0;J<24;J++){const _e=r()*512;d.strokeStyle=J%2===0?"rgba(65,65,65,0.4)":"rgba(185,185,185,0.35)",d.lineWidth=2+r()*4,d.beginPath(),d.moveTo(0,_e),d.bezierCurveTo(512*.33,_e+(r()-.5)*32,512*.66,_e+(r()-.5)*32,512,_e+(r()-.5)*18),d.stroke()}const h=Cl(c,2.2),u=i(s,!0,2,2),f=i(h,!1,2,2),g=512,v=document.createElement("canvas");v.width=g,v.height=g;const m=v.getContext("2d"),p=document.createElement("canvas");p.width=g,p.height=g;const M=p.getContext("2d"),x=Ko(99103);m.fillStyle="#5a5244",m.fillRect(0,0,g,g),M.fillStyle="#707070",M.fillRect(0,0,g,g);for(let J=0;J<6500;J++){const _e=x()*g,ke=x()*g,Qe=Math.floor((x()-.5)*26);m.fillStyle=`rgb(${90+Qe},${83+Qe},${70+Qe})`,m.fillRect(_e,ke,2,2);const fe=104+Math.floor(x()*28);M.fillStyle=`rgb(${fe},${fe},${fe})`,M.fillRect(_e,ke,2,2)}for(let J=26;J<g;J+=54){m.fillStyle="#686051",m.fillRect(0,J,g,26),m.fillStyle="#332f28",m.fillRect(0,J+26,g,5),m.fillStyle="rgba(255,245,220,0.09)",m.fillRect(0,J,g,2),M.fillStyle="#cdcdcd",M.fillRect(0,J,g,26),M.fillStyle="#343434",M.fillRect(0,J+26,g,5);for(let _e=22;_e<g;_e+=48)m.fillStyle="#474136",m.fillRect(_e,J+2,5,22),M.fillStyle="#f2f2f2",M.fillRect(_e,J+2,5,22)}const y=Cl(p,3.1),E=i(v,!0,1,1),b=i(y,!1,1,1),w=256,P=document.createElement("canvas");P.width=w,P.height=w;const _=P.getContext("2d"),S=document.createElement("canvas");S.width=w,S.height=w;const C=S.getContext("2d"),L=Ko(13371);_.fillStyle="#4a5045",_.fillRect(0,0,w,w),C.fillStyle="#808080",C.fillRect(0,0,w,w);for(let J=0;J<4200;J++){const _e=L()*w,ke=L()*w,Qe=Math.floor((L()-.5)*24);_.fillStyle=`rgb(${74+Qe},${80+Qe},${69+Qe})`,_.fillRect(_e,ke,2,2);const fe=112+Math.floor(L()*30);C.fillStyle=`rgb(${fe},${fe},${fe})`,C.fillRect(_e,ke,2,2)}_.fillStyle="#3b4037",_.fillRect(14,92,58,70),_.fillRect(184,92,58,70),_.strokeStyle="rgba(210,205,185,0.14)",_.lineWidth=2,_.beginPath(),_.moveTo(0,128),_.lineTo(w,128),_.stroke();const I=Cl(S,2),U=i(P,!0,1,1),N=i(I,!1,1,1),O=128,G=document.createElement("canvas");G.width=O,G.height=O;const B=G.getContext("2d"),j=O/2,re=B.createRadialGradient(j,j,2,j,j,j*.85);re.addColorStop(0,"rgba(255, 255, 245, 1.0)"),re.addColorStop(.2,"rgba(255, 206, 108, 0.96)"),re.addColorStop(.5,"rgba(255, 118, 28, 0.52)"),re.addColorStop(1,"rgba(255, 60, 0, 0.0)"),B.fillStyle=re,B.fillRect(0,0,O,O),B.save(),B.translate(j,j);const oe=6;for(let J=0;J<oe;J++){const _e=J/oe*Math.PI*2+.15;B.save(),B.rotate(_e);const ke=B.createLinearGradient(0,0,j*.92,0);ke.addColorStop(0,"rgba(255,248,218,0.95)"),ke.addColorStop(.42,"rgba(255,148,44,0.62)"),ke.addColorStop(1,"rgba(255,70,10,0)"),B.fillStyle=ke,B.beginPath(),B.moveTo(0,-4.5),B.lineTo(j*(.72+J%2*.2),0),B.lineTo(0,4.5),B.closePath(),B.fill(),B.restore()}B.restore();const we=new di(G);we.colorSpace=Lt,we.needsUpdate=!0,a.push(we);const Fe=document.createElement("canvas");Fe.width=8,Fe.height=128;const Y=Fe.getContext("2d"),se=Y.createLinearGradient(0,0,0,128);se.addColorStop(0,"rgba(255, 42, 42, 0.0)"),se.addColorStop(.28,"rgba(255, 42, 42, 0.24)"),se.addColorStop(.7,"rgba(255, 46, 46, 0.78)"),se.addColorStop(1,"rgba(255, 86, 68, 1.0)"),Y.fillStyle=se,Y.fillRect(0,0,8,128);const ce=new di(Fe);ce.colorSpace=Lt,ce.wrapS=ki,ce.wrapT=ki,ce.needsUpdate=!0,a.push(ce);const me=document.createElement("canvas");me.width=128,me.height=64;const be=me.getContext("2d");be.fillStyle="#252724",be.fillRect(0,0,128,64),be.strokeStyle="#3b3c36",be.lineWidth=4,be.strokeRect(3,3,122,58);for(let J=0;J<7;J++)be.fillStyle=J%2===0?"#5c5749":"#2a2c29",be.fillRect(8,8+J*7,112,5);be.fillStyle="#222522",be.fillRect(8,8,48,28),be.fillStyle="#736d5d";for(let J=0;J<3;J++)for(let _e=0;_e<4;_e++)be.fillRect(13+_e*10,12+J*8,5,4);const Me=new di(me);Me.colorSpace=Lt,Me.needsUpdate=!0,a.push(Me);const Ae=document.createElement("canvas");Ae.width=128,Ae.height=128;const it=Ae.getContext("2d"),ee=Ko(77213);for(let J=0;J<6;J++){const _e=64+(ee()-.5)*26,ke=64+(ee()-.5)*26,Qe=28+ee()*24,fe=it.createRadialGradient(_e,ke,2,_e,ke,Qe);fe.addColorStop(0,"rgba(215, 224, 232, 0.42)"),fe.addColorStop(.5,"rgba(180, 194, 206, 0.22)"),fe.addColorStop(1,"rgba(160, 175, 190, 0.0)"),it.fillStyle=fe,it.fillRect(0,0,128,128)}const ae=new di(Ae);ae.colorSpace=Lt,ae.needsUpdate=!0,a.push(ae);const k=new Ue({map:u,normalMap:f,normalScale:new ie(.85,.85),roughness:.94,metalness:0,envMapIntensity:.35}),Le=new Ue({map:E,normalMap:b,normalScale:new ie(1.2,1.2),roughness:.88,metalness:.02,envMapIntensity:.38}),xe=new Ue({color:6445384,normalMap:b,normalScale:new ie(.75,.75),roughness:.88,metalness:.02,envMapIntensity:.38}),Te=new Ue({map:U,normalMap:N,normalScale:new ie(.85,.85),roughness:.86,metalness:.03,envMapIntensity:.38}),ye=new Ue({color:2764338,roughness:.72,metalness:.12,envMapIntensity:.42}),$e=new Ue({color:2106151,roughness:.94,metalness:0,envMapIntensity:.32}),Ce=new Ue({color:2303787,normalMap:f,normalScale:new ie(.85,.85),roughness:.94,metalness:0,envMapIntensity:.32}),D=new Ue({color:3486252,roughness:.86,metalness:.04,envMapIntensity:.38}),R=new Ue({color:6121333,roughness:.34,metalness:.74}),Z=new Ue({color:1448221,roughness:.78,metalness:.12}),de=new Ue({color:4871008,roughness:.34,metalness:.78}),he=new Ue({color:8022352,roughness:.56,metalness:.12}),le=new Ue({color:2435632,roughness:.64,metalness:.16}),Ye=new Ue({color:1581612,emissive:13379110,emissiveIntensity:.9,roughness:.14,metalness:.5}),Ee=new Ue({map:Me,roughness:.88,metalness:.05,envMapIntensity:.38}),Ie=new Ue({color:1579548,roughness:.9,metalness:.04,envMapIntensity:.3}),ft=new hi({colorWrite:!1,depthWrite:!1,transparent:!0,opacity:0});return t.push(k,Le,xe,Te,ye,$e,Ce,D,R,Z,de,he,le,Ye,Ee,Ie,ft),{textures:a,geometries:e,geoCache:new Map,materials:t,camoMat:k,vestMat:Le,pouchTanMat:xe,helmetCoverMat:Te,darkGearMat:ye,balaclavaMat:$e,shemaghMat:Ce,bootMat:D,nvgTitaniumMat:R,nvgHoodMat:Z,rifleMetalMat:de,rifleFdeMat:he,riflePolymerMat:le,opticGlassMat:Ye,patchMat:Ee,slingMat:Ie,hitboxMat:ft,muzzleFlashTex:we,laserAlphaTex:ce,smokeTex:ae}}function qd(a,e,t){const i=a*.5,n=e*.5,s=i*.68,o=n*.42,r=new Rn;r.moveTo(-i,-n),r.lineTo(i,-n),r.lineTo(i,o),r.lineTo(s,n),r.lineTo(-s,n),r.lineTo(-i,o),r.closePath();const l=new us(r,{depth:t,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:2,curveSegments:2});return l.center(),l}class Vx{scene;map;assets;movementColliders;enemies=[];enemyMap=new Map;occupiedCover=new Set;pendingSpawns=[];muzzleLights=[];enemySmoke=[];smokeCursor=0;currentWave=0;totalInWave=0;nextEnemySerial=1;qaMode=!1;lastPlayerPos=new T;disposed=!1;_v1=new T;_v2=new T;_v3=new T;_v4=new T;_slingStart=new T(.118,.432,.156);_slingEnd=new T;_slingMid=new T;_dir=new T;_muzzlePos=new T;_eyePos=new T;_raycaster=new Zc;_activeHitboxes=[];_qPelvis=new Li;_qTorso=new Li;_qParent=new Li;_qAimed=new Li;_qLowReady=new Li;_qDesiredRifle=new Li;_eulerTmp=new Ii(0,0,0,"XYZ");_ikTarget=new T;_ikD=new T;_ikU=new T;_ikP=new T;_ikElbow=new T;_ikUpperDir=new T;_ikLowerDir=new T;_ikX=new T;_ikY=new T;_ikZ=new T;_ikMat=new Nt;_poleRight=new T(-.68,-.7,-.22);_poleLeft=new T(.65,-.72,-.2);constructor(e,t){this.scene=e,this.map=t,this.assets=Ox(),this.lastPlayerPos.copy(t.playerSpawn.position),this.movementColliders=t.colliders.filter(i=>i.blocksMovement!==!1&&i.box.max.y>.32&&i.box.min.y<1.85);for(let i=0;i<2;i++){const n=new kn(16747571,0,7,2);n.position.set(0,-20,0),n.castShadow=!1,this.scene.add(n),this.muzzleLights.push(n)}for(let i=0;i<24;i++){const n=new rr({map:this.assets.smokeTex,color:11714764,transparent:!0,opacity:0,depthWrite:!1}),s=new xc(n);s.visible=!1,s.position.set(0,-30,0),this.scene.add(s),this.enemySmoke.push({sprite:s,mat:n,velocity:new T,age:0,life:.85,startScale:.08,endScale:.28,baseOpacity:.22,active:!1})}}startWave(e){this.qaMode=!1,this.clearAllEnemies(),this.pendingSpawns.length=0,this.currentWave=Math.max(1,Math.floor(e)),this.totalInWave=Math.min(12,4+this.currentWave*2);const t=Math.min(this.totalInWave,8),i=this.pickWaveSpawnPositions(t);for(let n=0;n<t;n++){const s=i[n];this.spawnOperator(s,this.lastPlayerPos,this.currentWave,n,!1)}for(let n=t;n<this.totalInWave;n++)this.pendingSpawns.push({delay:2+(n-t)*2.4,wave:this.currentWave,callsignIndex:n})}spawnQAShowcase(e){this.qaMode=!0,this.clearAllEnemies(),this.pendingSpawns.length=0,this.currentWave=1,this.totalInWave=e.length;for(let t=0;t<e.length;t++){const i=e[t],n=this.spawnOperator(i.pos,i.lookAt,1,t,!0);n.qaCrouching=!!i.crouching,n.qaFiring=!!i.firing,n.crouchBlend=n.qaCrouching?1:0,n.aimBlend=1,n.moveBlend=0,n.peekLean=0,n.muzzleFlashTimer=n.qaFiring?1:0;const s=i.lookAt.x-i.pos.x,o=i.lookAt.z-i.pos.z;n.yaw=Math.atan2(s,o),n.targetYaw=n.yaw,n.rig.root.position.set(n.position.x,n.baseY,n.position.z),n.rig.root.rotation.set(0,n.yaw,0);const r=Math.max(.2,Math.hypot(s,o)),l=n.baseY+(n.qaCrouching?1.02:1.38),c=i.lookAt.y-.3-l;if(n.qaAimPitch=Ft(-Math.atan2(c,r),-.35,.35),this.applyArticulatedPose(n,0,n.qaAimPitch),n.rig.root.updateMatrixWorld(!0),n.qaFiring){n.rig.muzzleFlashGroup.visible=!0,n.rig.muzzleFlashGroup.scale.setScalar(1),n.rig.laserBeam.visible=!0;const d=i.pos.distanceTo(i.lookAt);this.updateLaserLength(n,d),n.rig.muzzleNode.getWorldPosition(this._muzzlePos),this.spawnMuzzleSmoke(this._muzzlePos,2,.2)}else n.rig.muzzleFlashGroup.visible=!1,n.rig.laserBeam.visible=!1,n.rig.laserDot.visible=!1}this.refreshMuzzleLights(0)}getHitboxMeshes(){this._activeHitboxes.length=0;for(let e=0;e<this.enemies.length;e++){const t=this.enemies[e];if(t.state==="DEAD")continue;const i=t.rig.hitboxes;for(let n=0;n<i.length;n++)this._activeHitboxes.push(i[n])}return this._activeHitboxes}applyHit(e,t,i,n){const s=this.enemyMap.get(e);if(!s||s.state==="DEAD")return{damageDealt:0,killed:!1,enemyName:s?s.name:"HOSTILE"};const r=Math.max(1,Math.round(i*(t==="head"?3.25:t==="torso"?1:.75)));s.hp=Math.max(0,s.hp-r),this._dir.copy(n),this._dir.y=0,this._dir.lengthSq()>1e-6?this._dir.normalize():this._dir.set(0,0,-1);const l=Math.sin(s.yaw),c=Math.cos(s.yaw),d=this._dir.x*l+this._dir.z*c,h=this._dir.x*c-this._dir.z*l;if(s.hp<=0)return t==="head"&&(s.headSparkTimer=.095,s.rig.headSparkGroup.visible=!0),this.killOperator(s,d,h),{damageDealt:r,killed:!0,enemyName:s.name};s.flinchZone=t,s.flinchDuration=t==="head"?.34:t==="torso"?.28:.24,s.flinchTimer=s.flinchDuration;const u=d<=0?-1:1;if(t==="head"?(s.flinchPitch=-.58,s.flinchRoll=Ft(-h*.34,-.36,.36),s.flinchYaw=Ft(-h*.22,-.25,.25),s.headSparkTimer=.095,s.rig.headSparkGroup.visible=!0):t==="torso"?(s.flinchPitch=u*.36,s.flinchRoll=Ft(-h*.22,-.24,.24),s.flinchYaw=Ft(-h*.14,-.18,.18)):(s.flinchPitch=u*.12,s.flinchRoll=Ft(-h*.34,-.36,.36),s.flinchYaw=(h>=0?-1:1)*.38),!this.qaMode){if(s.state==="ADVANCE"||s.state==="FLANK"||s.state==="SEEK_COVER"){const f=h>=0?-1:1;s.evadeStrafeDir.set(-this._dir.z*f,0,this._dir.x*f),s.evadeStrafeDir.lengthSq()>1e-4&&s.evadeStrafeDir.normalize(),s.evadeTimer=.78,s.state!=="SEEK_COVER"&&this.transitionToSeekCover(s,this.lastPlayerPos)}else if(s.state==="PEEK_FIRE"&&s.hp<s.maxHp*.68)if(s.burstRemaining=0,s.coverIndex>=0)s.state="IN_COVER",s.stateTimer=.95+Math.random()*.85;else{s.evadeTimer=.72;const f=Math.random()<.5?-1:1;s.evadeStrafeDir.set(-this._dir.z*f,0,this._dir.x*f),this.transitionToSeekCover(s,this.lastPlayerPos)}}return{damageDealt:r,killed:!1,enemyName:s.name}}update(e,t,i,n){const s=Math.min(e,.05),o=[];if(this.lastPlayerPos.copy(i.position),!this.qaMode&&this.pendingSpawns.length>0){const l=this.countActiveAlive();for(let c=this.pendingSpawns.length-1;c>=0;c--){const d=this.pendingSpawns[c];if(d.delay-=s,d.delay<=0&&l<9){const h=this.pickWaveSpawnPositions(1);this.spawnOperator(h[0],i.position,d.wave,d.callsignIndex,!1),this.pendingSpawns.splice(c,1);break}}}let r=0;for(let l=0;l<this.enemies.length;l++){const c=this.enemies[l];c.state==="PEEK_FIRE"&&c.burstRemaining>0&&r++}for(let l=this.enemies.length-1;l>=0;l--){const c=this.enemies[l];if(c.state==="DEAD"){this.updateDeadOperator(c,s)&&this.removeOperatorAtIndex(l);continue}if(this.qaMode){if(c.qaFiring){c.rig.muzzleFlashGroup.visible=!0;const p=.94+Math.sin(t*32+l)*.12;c.rig.muzzleFlashGroup.scale.setScalar(p),c.rig.muzzleFlashGroup.rotation.z=t*14+l}this.applyArticulatedPose(c,t,c.qaAimPitch);continue}if(c.flinchTimer>0&&(c.flinchTimer=Math.max(0,c.flinchTimer-s)),c.evadeTimer>0&&(c.evadeTimer=Math.max(0,c.evadeTimer-s)),c.headSparkTimer>0){if(c.headSparkTimer=Math.max(0,c.headSparkTimer-s),c.rig.headSparkGroup.visible=c.headSparkTimer>0,c.headSparkTimer>0){const p=.65+c.headSparkTimer/.095*.6;c.rig.headSparkGroup.scale.setScalar(p),c.rig.headSparkGroup.rotation.z+=s*38}}else c.rig.headSparkGroup.visible=!1;if(c.recoilKick>0&&(c.recoilKick=Wt(c.recoilKick,0,18,s)),c.muzzleFlashTimer>0){if(c.muzzleFlashTimer=Math.max(0,c.muzzleFlashTimer-s),c.rig.muzzleFlashGroup.visible=c.muzzleFlashTimer>0,c.muzzleFlashTimer>0){const p=.72+c.muzzleFlashTimer/.06*.42;c.rig.muzzleFlashGroup.scale.setScalar(p),c.rig.muzzleFlashGroup.rotation.z+=s*45}}else c.rig.muzzleFlashGroup.visible=!1;c.losCheckTimer-=s,c.losCheckTimer<=0&&(c.losCheckTimer=.14+Math.random()*.08,c.hasLOS=this.checkLineOfSight(c,i,n));const d=this.updateOperatorAI(c,s,i,n,r<Ux);d&&(o.push(d),r++),c.rig.root.position.set(c.position.x,c.baseY,c.position.z),c.rig.root.rotation.set(0,c.yaw,0);const h=i.eyePosition.x-c.position.x,u=i.eyePosition.z-c.position.z,f=Math.max(.3,Math.hypot(h,u)),g=c.baseY+St(1.38,1.02,c.crouchBlend),v=i.eyePosition.y-.3,m=Ft(-Math.atan2(v-g,f),-.35,.35);this.applyArticulatedPose(c,t,m)}return this.updateMuzzleSmoke(s),this.refreshMuzzleLights(t),o}getWaveState(){const e=this.countActiveAlive()+this.pendingSpawns.length;return{wave:this.currentWave,alive:e,totalInWave:this.totalInWave,waveCleared:this.currentWave>0&&e===0}}getActiveTargets(){const e=[];for(let t=0;t<this.enemies.length;t++){const i=this.enemies[t];if(i.state==="DEAD"||i.hp<=0)continue;const n=St(1.66,1.18,i.crouchBlend),s=St(1.32,.94,i.crouchBlend);e.push({id:i.id,name:i.name,pos:i.position.clone(),headPos:new T(i.position.x,i.baseY+n,i.position.z),chestPos:new T(i.position.x,i.baseY+s,i.position.z),hp:i.hp})}return e}reset(){this.qaMode=!1,this.clearAllEnemies(),this.pendingSpawns.length=0,this.currentWave=0,this.totalInWave=0;for(const e of this.muzzleLights)e.intensity=0;for(const e of this.enemySmoke)e.active=!1,e.sprite.visible=!1,e.mat.opacity=0}dispose(){if(!this.disposed){this.disposed=!0,this.reset();for(const e of this.muzzleLights)this.scene.remove(e);this.muzzleLights.length=0;for(const e of this.enemySmoke)this.scene.remove(e.sprite),e.mat.dispose();this.enemySmoke.length=0;for(const e of this.assets.geometries)e.dispose();for(const e of this.assets.materials)e.dispose();for(const e of this.assets.textures)e.dispose()}}updateOperatorAI(e,t,i,n,s){e.stateTimer-=t;const o=i.position.x-e.position.x,r=i.position.z-e.position.z,l=Math.hypot(o,r),c=Math.atan2(o,r);let d=0,h=.55,u=0,f=!1,g=null;if(!i.isAlive)return e.velocity.multiplyScalar(Math.exp(-8*t)),e.moveSpeed=Math.hypot(e.velocity.x,e.velocity.z),e.rig.laserBeam.visible=!1,e.rig.laserDot.visible=!1,e.crouchBlend=Wt(e.crouchBlend,0,7,t),e.aimBlend=Wt(e.aimBlend,.75,6,t),e.peekLean=Wt(e.peekLean,0,8,t),null;switch(e.state){case"ADVANCE":{h=e.hasLOS&&l<22?.92:.35,this.steerToward(e,e.targetPos,e.preferredSpeed,t),e.hasLOS&&l<16&&l>5?e.targetYaw=c:e.moveSpeed>.35&&(e.targetYaw=Math.atan2(e.velocity.x,e.velocity.z));const m=Math.hypot(e.targetPos.x-e.position.x,e.targetPos.z-e.position.z);l<=Tl&&e.hasLOS&&Math.random()<.04?this.transitionToPeekFire(e,c):(m<1.8||l<17.5||e.stateTimer<=0)&&(this.transitionToSeekCover(e,i.position)||(e.hasLOS&&l<26?this.transitionToPeekFire(e,c):(e.targetPos.copy(i.position),e.stateTimer=2.4)));break}case"SEEK_COVER":{const m=e.evadeTimer>0;h=m?.22:.35,d=m?.36:0;const p=e.preferredSpeed*(m?1.28:1.06);this.steerToward(e,e.targetPos,p,t),e.moveSpeed>.35&&(e.targetYaw=Math.atan2(e.velocity.x,e.velocity.z)),Math.hypot(e.targetPos.x-e.position.x,e.targetPos.z-e.position.z)<.72?(e.velocity.set(0,0,0),e.moveSpeed=0,e.state="IN_COVER",e.stateTimer=.85+Math.random()*1.15,e.targetYaw=c):e.stateTimer<=0&&(this.releaseCover(e),e.hasLOS&&l<25?this.transitionToPeekFire(e,c):this.transitionToFlank(e,i.position));break}case"IN_COVER":{e.velocity.multiplyScalar(Math.exp(-12*t)),e.moveSpeed=Math.hypot(e.velocity.x,e.velocity.z),e.targetYaw=c;const m=e.coverIndex>=0?this.map.coverPoints[e.coverIndex]:null;d=m&&m.height==="low"?1:.45,h=.72;let p=!1;m&&(this._v1.set(i.position.x-m.position.x,0,i.position.z-m.position.z).normalize(),p=m.coverNormal.x*this._v1.x+m.coverNormal.z*this._v1.z<.15&&l>4.5&&l<30),p?e.stateTimer<=0&&(s||Math.random()<.55?this.transitionToPeekFire(e,c):this.transitionToFlank(e,i.position)):(this.releaseCover(e),l<7.5&&e.hasLOS?this.transitionToPeekFire(e,c):this.transitionToSeekCover(e,i.position));break}case"PEEK_FIRE":{e.velocity.multiplyScalar(Math.exp(-10*t)),e.moveSpeed=Math.hypot(e.velocity.x,e.velocity.z),e.targetYaw=c;const m=e.coverIndex>=0?this.map.coverPoints[e.coverIndex]:null;m&&m.height==="high"?(d=.1,u=e.peekSide):(d=.05,u=e.peekSide*.35),h=1;const p=this.checkLineOfSight(e,i,n);if(e.hasLOS=p,!p){e.burstRemaining=0,e.stateTimer<1.2&&(this.releaseCover(e),this.transitionToFlank(e,i.position));break}f=!0,e.telegraphTimer>0?e.telegraphTimer-=t:e.burstRemaining>0?(e.shotCooldown-=t,e.shotCooldown<=0&&(g=this.fireOperatorRound(e,i,n),e.burstRemaining--,e.shotIndexInBurst++,e.shotCooldown=.11+Math.random()*.035)):e.coverIndex>=0&&Math.random()<.68&&l>6.5?(e.state="IN_COVER",e.stateTimer=1.1+Math.random()*1.2):(this.releaseCover(e),Math.random()<.55?this.transitionToFlank(e,i.position):this.transitionToSeekCover(e,i.position));break}case"FLANK":{h=e.hasLOS&&l<18?.85:.38,this.steerToward(e,e.targetPos,e.preferredSpeed*1.08,t),e.hasLOS&&l<14?e.targetYaw=c:e.moveSpeed>.35&&(e.targetYaw=Math.atan2(e.velocity.x,e.velocity.z)),(Math.hypot(e.targetPos.x-e.position.x,e.targetPos.z-e.position.z)<1.4||e.stateTimer<=0)&&(e.hasLOS&&l<24?this.transitionToPeekFire(e,c):this.transitionToSeekCover(e,i.position)||(e.state="ADVANCE",e.targetPos.copy(i.position),e.stateTimer=3));break}}e.yaw=Bx(e.yaw,e.targetYaw,9.5,t),e.crouchBlend=Wt(e.crouchBlend,d,8.5,t),e.aimBlend=Wt(e.aimBlend,h,10,t),e.peekLean=Wt(e.peekLean,u,9,t);const v=Ft(e.moveSpeed/3,0,1);return e.moveBlend=Wt(e.moveBlend,v,10,t),e.moveSpeed>.15&&(e.stridePhase+=e.moveSpeed*t*2.35),e.rig.laserBeam.visible=f,f?this.updateLaserLength(e,l):e.rig.laserDot.visible=!1,g}transitionToPeekFire(e,t){e.state="PEEK_FIRE",e.telegraphTimer=.32+Math.random()*.1,e.burstRemaining=3+(Math.random()<.45?1:0),e.shotIndexInBurst=0,e.shotCooldown=0,e.stateTimer=2.6,e.targetYaw=t,e.peekSide=Math.random()<.5?-1:1}transitionToSeekCover(e,t){this.releaseCover(e);const i=this.findBestCoverPoint(e,t,!1);if(i<0)return!1;const n=this.map.coverPoints[i];return this.occupiedCover.add(i),e.coverIndex=i,e.targetPos.copy(n.position),e.state="SEEK_COVER",e.stateTimer=4.2,!0}transitionToFlank(e,t){this.releaseCover(e);const i=this.findBestCoverPoint(e,t,!0);if(i>=0){const f=this.map.coverPoints[i];this.occupiedCover.add(i),e.coverIndex=i,e.targetPos.copy(f.position),e.state="FLANK",e.stateTimer=4;return}const n=e.position.x-t.x,s=e.position.z-t.z,o=Math.atan2(s,n),r=Math.random()<.5?1:-1,l=o+r*(.65+Math.random()*.45),c=Ft(Math.hypot(n,s),9.5,18),d=this.map.bounds,h=Ft(t.x+Math.cos(l)*c,d.min.x+1.4,d.max.x-1.4),u=Ft(t.z+Math.sin(l)*c,d.min.z+1.4,d.max.z-1.4);e.targetPos.set(h,0,u),e.state="FLANK",e.stateTimer=3.6}releaseCover(e){e.coverIndex>=0&&(this.occupiedCover.delete(e.coverIndex),e.coverIndex=-1)}findBestCoverPoint(e,t,i){const n=this.map.coverPoints;if(n.length===0)return-1;const s=e.position.x-t.x,o=e.position.z-t.z,r=Math.atan2(o,s);let l=-1,c=-1e9;for(let d=0;d<n.length;d++){if(this.occupiedCover.has(d))continue;const h=n[d],u=t.x-h.position.x,f=t.z-h.position.z,g=Math.hypot(u,f);if(g<4.5||g>32)continue;const v=1/g,m=u*v,p=f*v,M=h.coverNormal.x*m+h.coverNormal.z*p;let x=0;M<-.15?x+=36+-M*24:x-=22+M*20,g>=Hd&&g<=Tl?x+=18-Math.abs(g-14.5)*.7:x-=Math.min(Math.abs(g-Hd),Math.abs(g-Tl))*2.2;const y=Math.hypot(h.position.x-e.position.x,h.position.z-e.position.z);if(x-=y*.95,i){const E=Math.atan2(-f,-u),b=Math.abs(qu(E-r));b>.45&&b<1.95&&(x+=24),y<3.5&&(x-=18)}x+=Math.random()*4.5,x>c&&(c=x,l=d)}return c>-10?l:-1}steerToward(e,t,i,n){if(e.stuckTimer+=n,e.stuckTimer>1.05){const g=Math.hypot(e.position.x-e.stuckAnchor.x,e.position.z-e.stuckAnchor.z);if(e.stuckAnchor.copy(e.position),e.stuckTimer=0,g<.28){const v=t.x-e.position.x,m=t.z-e.position.z,p=Math.max(.01,Math.hypot(v,m)),M=Math.random()<.5?1:-1;e.escapeDir.set(-m/p*M,0,v/p*M),e.escapeTimer=.65}}const s=this._v1.set(t.x-e.position.x,0,t.z-e.position.z),o=s.length();if(o<.05){e.velocity.multiplyScalar(Math.exp(-10*n)),e.moveSpeed=Math.hypot(e.velocity.x,e.velocity.z);return}if(s.divideScalar(o),e.escapeTimer>0)e.escapeTimer-=n,s.addScaledVector(e.escapeDir,1.35).normalize();else if(e.evadeTimer>0&&o>1.8){const g=Ft(e.evadeTimer/.78,0,1)*.55;s.addScaledVector(e.evadeStrafeDir,g).normalize()}const r=this._v2.set(0,0,0),l=.95,c=e.position.x,d=e.position.z;for(let g=0;g<this.movementColliders.length;g++){const v=this.movementColliders[g].box,m=Ft(c,v.min.x,v.max.x),p=Ft(d,v.min.z,v.max.z),M=c-m,x=d-p,y=M*M+x*x,E=cn+l;if(y<E*E&&y>1e-6){const b=Math.sqrt(y),w=(1-b/E)*1.85,P=M/b,_=x/b;r.x+=P*w,r.z+=_*w;const S=-_,C=P,L=S*s.x+C*s.z>=0?1:-1;r.x+=S*L*w*.75,r.z+=C*L*w*.75}}for(let g=0;g<this.enemies.length;g++){const v=this.enemies[g];if(v===e||v.state==="DEAD")continue;const m=c-v.position.x,p=d-v.position.z,M=m*m+p*p,x=1.15;if(M<x*x&&M>1e-5){const y=Math.sqrt(M),E=(1-y/x)*2.1;r.x+=m/y*E,r.z+=p/y*E}}s.add(r),s.lengthSq()>1e-5&&s.normalize();const h=o<1.3?i*Ft(o/1.3,.35,1):i,u=s.x*h,f=s.z*h;e.velocity.x=Wt(e.velocity.x,u,8,n),e.velocity.z=Wt(e.velocity.z,f,8,n),e.position.x+=e.velocity.x*n,e.position.z+=e.velocity.z*n,this.resolveCollisions(e.position),e.moveSpeed=Math.hypot(e.velocity.x,e.velocity.z)}resolveCollisions(e){const t=this.map.bounds;e.x=Ft(e.x,t.min.x+cn+.25,t.max.x-cn-.25),e.z=Ft(e.z,t.min.z+cn+.25,t.max.z-cn-.25);for(let i=0;i<2;i++)for(let n=0;n<this.movementColliders.length;n++){const s=this.movementColliders[n].box,o=Ft(e.x,s.min.x,s.max.x),r=Ft(e.z,s.min.z,s.max.z),l=e.x-o,c=e.z-r,d=l*l+c*c;if(d<cn*cn)if(d>1e-6){const h=Math.sqrt(d),u=cn-h;e.x+=l/h*u,e.z+=c/h*u}else{const h=Math.abs(e.x-s.min.x),u=Math.abs(s.max.x-e.x),f=Math.abs(e.z-s.min.z),g=Math.abs(s.max.z-e.z),v=Math.min(h,u,f,g);v===h?e.x=s.min.x-cn:v===u?e.x=s.max.x+cn:v===f?e.z=s.min.z-cn:e.z=s.max.z+cn}}}checkLineOfSight(e,t,i){const n=e.baseY+St(1.56,1.18,e.crouchBlend);this._eyePos.set(e.position.x,n,e.position.z),this._v4.copy(t.eyePosition),this._v4.y-=.14,this._dir.subVectors(this._v4,this._eyePos);const s=this._dir.length();if(s<.5||(this._dir.divideScalar(s),this._raycaster.set(this._eyePos,this._dir),this._raycaster.near=.25,this._raycaster.far=s-.35,this._raycaster.intersectObjects(i,!0).length===0))return!0;this._dir.subVectors(t.eyePosition,this._eyePos);const r=this._dir.length();return r<.5?!0:(this._dir.divideScalar(r),this._raycaster.set(this._eyePos,this._dir),this._raycaster.near=.25,this._raycaster.far=r-.35,this._raycaster.intersectObjects(i,!0).length===0)}fireOperatorRound(e,t,i){e.rig.root.updateMatrixWorld(!0),e.rig.muzzleNode.getWorldPosition(this._muzzlePos),e.muzzleFlashTimer=.06,e.recoilKick=1,e.rig.muzzleFlashGroup.visible=!0,e.rig.muzzleFlashGroup.rotation.z=Math.random()*Math.PI*2,e.rig.muzzleFlashGroup.scale.setScalar(1),this.spawnMuzzleSmoke(this._muzzlePos,e.burstRemaining<=1?2:1,.22);const n=this._muzzlePos.distanceTo(t.eyePosition);let s=Ft(.64-n*.015,.14,.58);e.shotIndexInBurst===0?s*=.55:e.shotIndexInBurst>=2&&(s*=1.15),t.stance==="sliding"?s*=.42:t.isSprinting||t.moveSpeedRatio>.72?s*=.58:t.moveSpeedRatio<.12&&(s*=1.28),t.stance==="crouching"&&(s*=.82),s=Ft(s,.06,.72),this._v3.copy(t.eyePosition),this._v3.y-=.22,this._dir.subVectors(this._v3,this._muzzlePos);const o=Math.max(.1,this._dir.length());this._dir.divideScalar(o),this._raycaster.set(this._muzzlePos,this._dir),this._raycaster.near=.05,this._raycaster.far=o-.3;const l=!(this._raycaster.intersectObjects(i,!0).length>0)&&Math.random()<s,c=new T;if(l)c.copy(t.eyePosition),c.x+=(Math.random()-.5)*.24,c.y-=.12+Math.random()*.34,c.z+=(Math.random()-.5)*.24;else{const h=(e.shotIndexInBurst===0?.65:.48)+n*.045,u=this._v1.set(-this._dir.z,0,this._dir.x);u.lengthSq()>1e-4?u.normalize():u.set(1,0,0);const g=(Math.random()<.5?-1:1)*(.38+Math.random()*h),v=(Math.random()-.42)*h*.85,m=this._v2.copy(t.eyePosition).addScaledVector(u,g);m.y=Math.max(.2,m.y+v);const p=this._v3.subVectors(m,this._muzzlePos).normalize();this._raycaster.set(this._muzzlePos,p),this._raycaster.near=.1,this._raycaster.far=65;const M=this._raycaster.intersectObjects(i,!0);M.length>0?c.copy(M[0].point):c.copy(this._muzzlePos).addScaledVector(p,Math.min(40,n+10))}const d=l?9+Math.floor(Math.random()*4):0;return{enemyId:e.id,muzzlePos:this._muzzlePos.clone(),targetPos:c,hitPlayer:l,damage:d}}solveTwoBoneArmIK(e,t,i,n){const s=Al,o=Xd;this._ikD.subVectors(i,e.position);const r=this._ikD.length();if(r<1e-4)return;const l=Math.abs(s-o)+.025,c=s+o-.004,d=Ft(r,l,c);this._ikU.copy(this._ikD).divideScalar(r);const h=Ft((s*s+d*d-o*o)/(2*s*d),-1,1),u=Math.sqrt(Math.max(0,1-h*h)),f=n.dot(this._ikU);this._ikP.copy(n).addScaledVector(this._ikU,-f),this._ikP.lengthSq()<1e-6&&this._ikP.set(0,-1,0).addScaledVector(this._ikU,this._ikU.y),this._ikP.normalize(),this._ikElbow.copy(e.position).addScaledVector(this._ikU,s*h).addScaledVector(this._ikP,s*u),this._ikUpperDir.subVectors(this._ikElbow,e.position).normalize(),this._ikLowerDir.subVectors(i,this._ikElbow).normalize(),this._ikY.copy(this._ikUpperDir).negate();const g=this._ikLowerDir.dot(this._ikUpperDir);this._ikZ.copy(this._ikLowerDir).addScaledVector(this._ikUpperDir,-g),this._ikZ.lengthSq()<1e-6?this._ikZ.copy(this._ikP).negate():this._ikZ.normalize(),this._ikX.crossVectors(this._ikY,this._ikZ).normalize(),this._ikZ.crossVectors(this._ikX,this._ikY).normalize(),this._ikMat.makeBasis(this._ikX,this._ikY,this._ikZ),e.quaternion.setFromRotationMatrix(this._ikMat);const v=Math.acos(Ft(g,-1,1));t.rotation.set(-v,0,0)}applyArticulatedPose(e,t,i){const n=e.rig,s=e.stridePhase,o=e.moveBlend,r=e.crouchBlend,l=e.aimBlend,c=Math.abs(Math.sin(s))*.026*o*(1-r*.65),d=Math.sin(t*2.4+e.preferredSpeed*5)*.006,h=-.28,u=.34,f=.02,g=.26,v=Math.sin(s)*.56-.06,m=-Math.sin(s)*.56+.04,p=Math.max(.08,Math.cos(s-.35)*.62+.22),M=Math.max(.08,-Math.cos(s-.35)*.62+.22),x=St(h,v,o),y=St(u,p,o),E=St(f,m,o),b=St(g,M,o),w=-1.42,P=1.5,_=-.08000000000000007,S=.06,C=1.48,L=-1.12,I=St(x,w,r),U=St(y,P,r),N=St(-(x+y),_,r),O=St(E,S,r),G=St(b,C,r),B=St(-(E+b),L,r),j=St(.922,.935,o),oe=St(j,.576,r)+c;n.pelvis.position.set(e.peekLean*.16,oe,0),n.pelvis.rotation.set(St(.02*o,.04,r),Math.sin(s)*.08*o*(1-r)-l*.1,-e.peekLean*.06),n.leftHip.rotation.set(I,St(.14,.04,o)+.08*r,St(.06,.03,o)),n.leftKnee.rotation.set(U,0,0),n.leftAnkle.rotation.set(N,0,St(-.06,-.02,o)),n.rightHip.rotation.set(O,St(-.18,-.04,o)-.12*r,St(-.06,-.03,o)),n.rightKnee.rotation.set(G,0,0),n.rightAnkle.rotation.set(B,0,St(.06,.02,o));let we=0;if(e.flinchTimer>0&&e.flinchDuration>0){const k=Ft(e.flinchTimer/e.flinchDuration,0,1);we=Math.sin(k*Math.PI*.5)}const Fe=e.flinchZone==="head"?we:0,Y=e.flinchZone==="torso"?we:0,se=e.flinchZone==="limb"?we:0;n.pelvis.position.y-=Y*.032;const ce=St(.04+.08*o,.07,r),me=-e.recoilKick*.055,be=St(-Math.sin(s)*.09*o,-.22,l),Me=Y*e.flinchPitch+Fe*e.flinchPitch*.3+se*e.flinchPitch*.55,Ae=se*e.flinchYaw+Y*e.flinchYaw*.5+Fe*e.flinchYaw*.35;n.torso.position.set(0,.08+d,0),n.torso.rotation.set(ce+me+Me,be+Ae,e.peekLean*.22+e.flinchRoll*we);const it=Ft(i,-.35,.35),ee=Fe*e.flinchPitch+Y*e.flinchPitch*.45;n.head.rotation.set(-ce*.78+it*.85+ee,-(be+n.pelvis.rotation.y)*.92+Fe*e.flinchYaw*1.15,-e.peekLean*.16-e.flinchRoll*(e.flinchZone==="head"?.9:.4)*we),this._qPelvis.setFromEuler(n.pelvis.rotation),this._qTorso.setFromEuler(n.torso.rotation),this._qParent.multiplyQuaternions(this._qPelvis,this._qTorso),this._eulerTmp.set(it-e.recoilKick*.04,0,0),this._qAimed.setFromEuler(this._eulerTmp),this._eulerTmp.set(.26+Math.sin(s)*.04*o,.28,.06),this._qLowReady.setFromEuler(this._eulerTmp),this._qDesiredRifle.copy(this._qLowReady).slerp(this._qAimed,l),n.chestAimPivot.quaternion.copy(this._qParent).invert().multiply(this._qDesiredRifle),n.chestAimPivot.position.set(St(-.075,-.102,l),St(.325,.378,l),St(.145,.105,l)-e.recoilKick*.022),n.slingMesh.visible=!0,this._slingEnd.copy(n.slingSwivelAnchor.position).applyQuaternion(n.chestAimPivot.quaternion).add(n.chestAimPivot.position),this._slingMid.addVectors(this._slingStart,this._slingEnd).multiplyScalar(.5);const ae=this._slingStart.distanceTo(this._slingEnd);n.slingMesh.position.copy(this._slingMid),n.slingMesh.scale.set(1,1,Math.max(.05,ae)),this._ikUpperDir.subVectors(this._slingEnd,this._slingStart).normalize(),this._ikY.set(0,0,1),this._ikX.crossVectors(this._ikY,this._ikUpperDir),this._ikX.lengthSq()<1e-5?this._ikX.set(1,0,0):this._ikX.normalize(),this._ikY.crossVectors(this._ikUpperDir,this._ikX).normalize(),this._ikMat.makeBasis(this._ikX,this._ikY,this._ikUpperDir),n.slingMesh.quaternion.setFromRotationMatrix(this._ikMat),this._ikTarget.copy(n.gripAnchor.position).applyQuaternion(n.chestAimPivot.quaternion).add(n.chestAimPivot.position),this.solveTwoBoneArmIK(n.rightShoulder,n.rightElbow,this._ikTarget,this._poleRight),this._ikTarget.copy(n.foregripAnchor.position).applyQuaternion(n.chestAimPivot.quaternion).add(n.chestAimPivot.position),this.solveTwoBoneArmIK(n.leftShoulder,n.leftElbow,this._ikTarget,this._poleLeft)}killOperator(e,t,i){e.state="DEAD",e.deadTimer=0,e.fadingStarted=!1,e.velocity.set(0,0,0),e.moveSpeed=0,this.releaseCover(e),e.rig.laserBeam.visible=!1,e.rig.laserDot.visible=!1,e.rig.muzzleFlashGroup.visible=!1,e.rig.slingMesh.visible=!1,e.muzzleFlashTimer=0,e.collapseForward=t<=.15?-1:1,e.collapseRoll=Ft(-i*.55+(Math.random()-.5)*.3,-.65,.65),e.rifleDetached||(e.rig.root.updateMatrixWorld(!0),e.rig.root.attach(e.rig.chestAimPivot),e.rifleDetached=!0,e.droppedRifleLanded=!1,e.droppedRifleVel.set(-.55-Math.random()*.45,.85+Math.random()*.35,.55+e.collapseForward*.35))}updateDeadOperator(e,t){e.deadTimer+=t;const i=e.rig;if(e.headSparkTimer>0?(e.headSparkTimer=Math.max(0,e.headSparkTimer-t),i.headSparkGroup.visible=e.headSparkTimer>0,i.headSparkGroup.rotation.z+=t*42):i.headSparkGroup.visible=!1,e.deadTimer<.24){const l=Math.sin(e.deadTimer*95)>.15?1:0;i.nvgLensMat.emissiveIntensity=l*1.4,i.iffStrobeMat.emissiveIntensity=l*1}else i.nvgLensMat.emissiveIntensity=0,i.nvgLensMat.color.setHex(1316894),i.iffStrobeMat.emissiveIntensity=0,i.iffStrobeMat.color.setHex(2757142),i.chemlightMat.emissiveIntensity=Wt(i.chemlightMat.emissiveIntensity,.12,3,t);const n=St(.922,.576,e.crouchBlend),s=.17,o=.24,r=.74;if(e.deadTimer<=o){const l=Ft(e.deadTimer/o,0,1),c=l*l,d=Math.min(n,St(n,.52,c));i.pelvis.position.y=d,i.pelvis.position.z=St(0,e.collapseForward*.12,c),i.pelvis.rotation.x=St(i.pelvis.rotation.x,e.collapseForward*.36,Ft(c*1.1,0,1)),i.pelvis.rotation.z=St(i.pelvis.rotation.z,e.collapseRoll*.35,c),i.leftHip.rotation.x=Wt(i.leftHip.rotation.x,-.78,12,t),i.leftKnee.rotation.x=Wt(i.leftKnee.rotation.x,1.38,14,t),i.rightHip.rotation.x=Wt(i.rightHip.rotation.x,-.58,12,t),i.rightKnee.rotation.x=Wt(i.rightKnee.rotation.x,1.32,14,t),i.torso.rotation.x=Wt(i.torso.rotation.x,e.collapseForward*.32,12,t),i.head.rotation.x=Wt(i.head.rotation.x,e.collapseForward*.42,12,t)}else{const l=Ft((e.deadTimer-o)/(r-o),0,1);let c;if(l<.84){const h=l/.84;c=h*h*1.025}else{const h=(l-.84)/.16;c=1.025-.025*Math.sin(h*Math.PI*.5)}c=Ft(c,0,1);const d=Math.min(n,.52);i.pelvis.position.y=St(d,s,c),i.pelvis.position.z=St(e.collapseForward*.12,e.collapseForward*.46,c),i.pelvis.rotation.x=St(e.collapseForward*.36,e.collapseForward*(Math.PI*.48),c),i.pelvis.rotation.z=St(e.collapseRoll*.35,e.collapseRoll,c),i.torso.rotation.x=Wt(i.torso.rotation.x,e.collapseForward*.12,8,t),i.torso.rotation.y=Wt(i.torso.rotation.y,e.collapseRoll*.35,8,t),i.head.rotation.x=Wt(i.head.rotation.x,e.collapseForward*.22,8,t),i.head.rotation.z=Wt(i.head.rotation.z,e.collapseRoll*.55,8,t),i.leftHip.rotation.x=Wt(i.leftHip.rotation.x,-.22,7,t),i.leftHip.rotation.z=Wt(i.leftHip.rotation.z,.28,7,t),i.leftKnee.rotation.x=Wt(i.leftKnee.rotation.x,.44,7,t),i.rightHip.rotation.x=Wt(i.rightHip.rotation.x,-.08,7,t),i.rightHip.rotation.z=Wt(i.rightHip.rotation.z,-.24,7,t),i.rightKnee.rotation.x=Wt(i.rightKnee.rotation.x,.28,7,t)}if(this._eulerTmp.set(-.32,0,.72),this._qAimed.setFromEuler(this._eulerTmp),i.leftShoulder.quaternion.slerp(this._qAimed,1-Math.exp(-6.5*t)),i.leftElbow.rotation.x=Wt(i.leftElbow.rotation.x,-.42,6.5,t),this._eulerTmp.set(-.38,0,-.64),this._qAimed.setFromEuler(this._eulerTmp),i.rightShoulder.quaternion.slerp(this._qAimed,1-Math.exp(-6.5*t)),i.rightElbow.rotation.x=Wt(i.rightElbow.rotation.x,-.38,6.5,t),e.rifleDetached&&!e.droppedRifleLanded&&(e.droppedRifleVel.y-=10.5*t,i.chestAimPivot.position.addScaledVector(e.droppedRifleVel,t),this._eulerTmp.set(.02,.48+e.collapseRoll*.6,Math.PI*.5),this._qLowReady.setFromEuler(this._eulerTmp),i.chestAimPivot.quaternion.slerp(this._qLowReady,1-Math.exp(-9*t)),i.chestAimPivot.position.y<=.048&&(i.chestAimPivot.position.y=.048,Math.abs(e.droppedRifleVel.y)>1.1?(e.droppedRifleVel.y*=-.24,e.droppedRifleVel.x*=.45,e.droppedRifleVel.z*=.45):(e.droppedRifleVel.set(0,0,0),i.chestAimPivot.quaternion.copy(this._qLowReady),e.droppedRifleLanded=!0))),e.deadTimer>=El){e.fadingStarted||(e.fadingStarted=!0,this.beginCorpseFade(e));const c=1-Ft((e.deadTimer-El)/(Wd-El),0,1);for(let d=0;d<i.fadeMaterials.length;d++){const h=i.fadeMaterials[d];h.opacity=c}}return e.deadTimer>=Wd}beginCorpseFade(e){const t=new Map;for(let i=0;i<e.rig.visualMeshes.length;i++){const n=e.rig.visualMeshes[i];n.castShadow=!1;const s=n.material;let o=t.get(s);o||(o=s.clone(),o.transparent=!0,o.depthWrite=!1,o.opacity=1,t.set(s,o),e.rig.fadeMaterials.push(o)),n.material=o}}pickWaveSpawnPositions(e){const i=(this.map.enemySpawns.length>0?this.map.enemySpawns.map(s=>s.clone()):this.generateFallbackSpawns(e)).map(s=>{const o=Math.hypot(s.x-this.lastPlayerPos.x,s.z-this.lastPlayerPos.z),r=o>=12?30:o*2;return{pt:s,score:r+Math.random()*14}});i.sort((s,o)=>o.score-s.score);const n=[];for(let s=0;s<e;s++){const o=i[s%i.length].pt.clone();if(s>=i.length){const r=s*2.1;o.x+=Math.cos(r)*1.4,o.z+=Math.sin(r)*1.4,this.resolveCollisions(o)}n.push(o)}return n}generateFallbackSpawns(e){const t=[],i=this.map.bounds;for(let n=0;n<Math.max(e,6);n++){const s=n/Math.max(1,e),o=new T(St(i.min.x+2,i.max.x-2,n*.37%1),0,St(i.min.z+2,i.max.z-2,s));this.resolveCollisions(o),t.push(o)}return t}spawnOperator(e,t,i,n,s){const o=`enemy_${this.nextEnemySerial++}`,r=Gd[n%Gd.length],l=n%4===2?3725552:16738336,c=this.buildOperatorRig(o,l),d=e.clone(),h=Math.abs(d.y)<.08?0:d.y;d.y=0,s||this.resolveCollisions(d);const u=Math.atan2(t.x-d.x,t.z-d.z);c.root.position.set(d.x,h,d.z),c.root.rotation.set(0,u,0),this.scene.add(c.root);const f=100+Math.min(Math.max(0,i-1),5)*6,g={id:o,name:r,rig:c,hp:f,maxHp:f,state:"ADVANCE",stateTimer:1.5+Math.random()*1.5,position:d,velocity:new T,yaw:u,targetYaw:u,moveSpeed:0,stridePhase:Math.random()*Math.PI*2,moveBlend:0,crouchBlend:0,aimBlend:.6,peekLean:0,peekSide:Math.random()<.5?-1:1,coverIndex:-1,targetPos:t.clone(),telegraphTimer:.35,burstRemaining:0,shotCooldown:0,shotIndexInBurst:0,muzzleFlashTimer:0,recoilKick:0,hasLOS:!1,losCheckTimer:Math.random()*.15,flinchTimer:0,flinchDuration:.28,flinchZone:"torso",flinchPitch:0,flinchRoll:0,flinchYaw:0,headSparkTimer:0,evadeTimer:0,evadeStrafeDir:new T(1,0,0),stuckAnchor:d.clone(),stuckTimer:0,escapeTimer:0,escapeDir:new T(1,0,0),deadTimer:0,collapseForward:-1,collapseRoll:0,rifleDetached:!1,droppedRifleVel:new T,droppedRifleLanded:!1,fadingStarted:!1,qaCrouching:!1,qaFiring:!1,qaAimPitch:0,preferredSpeed:3.35+Math.random()*.75,nvgColor:l,baseY:h};return this.enemies.push(g),this.enemyMap.set(o,g),s||(n%2===0?this.transitionToSeekCover(g,this.lastPlayerPos)||(g.state="ADVANCE",g.targetPos.copy(this.lastPlayerPos)):(g.state="ADVANCE",g.targetPos.copy(this.lastPlayerPos)),this.applyArticulatedPose(g,0,0)),g}updateLaserLength(e,t){const i=e.rig.laserBeam,n=e.rig.laserDot,s=Math.max(1.2,Math.min(t-2.6,5.2));i.scale.set(1,1,s),i.position.set(.024,.044,.545+s*.5),n.position.set(.024,.044,.545+s),n.visible=t<=5.2&&.545+s>=t-.25}refreshMuzzleLights(e){let t=0;for(let i=0;i<this.enemies.length&&t<this.muzzleLights.length;i++){const n=this.enemies[i];if(n.state==="DEAD")continue;if(n.muzzleFlashTimer>0||this.qaMode&&n.qaFiring){n.rig.root.updateMatrixWorld(!0),n.rig.muzzleNode.getWorldPosition(this._muzzlePos);const o=this.muzzleLights[t++];o.position.copy(this._muzzlePos),o.intensity=this.qaMode?6.5+Math.sin(e*26+i)*1:7.5*Ft(n.muzzleFlashTimer/.055,.35,1)}}for(;t<this.muzzleLights.length;)this.muzzleLights[t++].intensity=0}countActiveAlive(){let e=0;for(let t=0;t<this.enemies.length;t++)this.enemies[t].state!=="DEAD"&&e++;return e}spawnMuzzleSmoke(e,t=1,i=.22){for(let n=0;n<t;n++){const s=this.enemySmoke[this.smokeCursor];this.smokeCursor=(this.smokeCursor+1)%this.enemySmoke.length,s.active=!0,s.age=n*.08,s.life=.78+Math.random()*.28,s.startScale=.075+Math.random()*.03,s.endScale=.26+Math.random()*.09,s.baseOpacity=i,s.velocity.set((Math.random()-.5)*.22,.42+Math.random()*.22,(Math.random()-.5)*.22),s.sprite.position.set(e.x+(Math.random()-.5)*.04,e.y+n*.045,e.z+(Math.random()-.5)*.04),s.sprite.scale.setScalar(s.startScale),s.mat.opacity=s.baseOpacity,s.sprite.visible=!0}}updateMuzzleSmoke(e){for(let t=0;t<this.enemySmoke.length;t++){const i=this.enemySmoke[t];if(!i.active)continue;if(i.age+=e,i.age>=i.life){i.active=!1,i.sprite.visible=!1,i.mat.opacity=0;continue}const n=i.age/i.life;i.sprite.position.addScaledVector(i.velocity,e),i.velocity.x*=Math.exp(-1.5*e),i.velocity.z*=Math.exp(-1.5*e);const s=St(i.startScale,i.endScale,Math.sqrt(n));i.sprite.scale.setScalar(s),i.mat.opacity=i.baseOpacity*(1-n)*(1-n)}}removeOperatorAtIndex(e){const t=this.enemies[e];this.releaseCover(t),this.scene.remove(t.rig.root),t.rig.nvgLensMat.dispose(),t.rig.iffStrobeMat.dispose(),t.rig.chemlightMat.dispose(),t.rig.muzzleFlashMat.dispose(),t.rig.laserMat.dispose();for(const i of t.rig.fadeMaterials)i.dispose();this.enemyMap.delete(t.id),this.enemies.splice(e,1)}clearAllEnemies(){for(;this.enemies.length>0;)this.removeOperatorAtIndex(this.enemies.length-1);this.occupiedCover.clear()}buildOperatorRig(e,t){const i=this.assets,n=[],s=[],o=(Ne,Pe)=>{const A=i.geoCache.get(Ne);if(A)return A;const V=Pe();return i.geoCache.set(Ne,V),i.geometries.push(V),V},r=(Ne,Pe,A)=>o(`box:${Ne}:${Pe}:${A}`,()=>new Xe(Ne,Pe,A)),l=(Ne,Pe,A,V=12)=>o(`cyl:${Ne}:${Pe}:${A}:${V}`,()=>new Qt(Ne,Pe,A,V)),c=(Ne,Pe,A=5,V=12)=>o(`cap:${Ne}:${Pe}:${A}:${V}`,()=>new xr(Ne,Pe,A,V)),d=(Ne,Pe=14,A=10,V=0,$=Math.PI*2,Q=0,H=Math.PI)=>o(`sph:${Ne}:${Pe}:${A}:${V}:${$}:${Q}:${H}`,()=>new Dn(Ne,Pe,A,V,$,Q,H)),h=(Ne,Pe)=>(Ne.castShadow=!0,Ne.receiveShadow=!0,Ne.userData={enemyId:e,hitZone:Pe,surface:"flesh"},s.push(Ne),Ne),u=(Ne,Pe,A,V,$,Q)=>{const H=new z(Pe,i.hitboxMat);return H.position.set(V,$,Q),H.castShadow=!1,H.receiveShadow=!1,H.userData={enemyId:e,hitZone:A,surface:"flesh"},Ne.add(H),n.push(H),H},f=new Ue({color:t,emissive:t,emissiveIntensity:2,roughness:.14,metalness:.3}),g=new Ue({color:13378099,emissive:16721976,emissiveIntensity:1.4,roughness:.25,metalness:.2}),v=new Ue({color:2844736,emissive:3593832,emissiveIntensity:.7,roughness:.48,metalness:.05}),m=new hi({map:i.muzzleFlashTex,color:16762480,transparent:!0,opacity:.94,blending:Ri,depthWrite:!1,side:bi}),p=new hi({map:i.laserAlphaTex,color:16722474,transparent:!0,opacity:.24,blending:Ri,depthWrite:!1,side:bi}),M=new nt;M.name=`operator_${e}`;const x=new nt;x.position.set(0,.922,0),M.add(x);const y=h(new z(l(.155,.148,.15,14),i.camoMat),"torso");y.scale.set(1.12,1,.74),x.add(y);const E=h(new z(o("sapi_groin",()=>qd(.14,.12,.022)),i.vestMat),"torso");E.position.set(0,-.055,.108),E.rotation.x=.12,x.add(E);const b=h(new z(l(.168,.166,.058,14),i.vestMat),"torso");b.scale.set(1.14,1,.78),b.position.set(0,.056,0),x.add(b);const w=h(new z(r(.068,.048,.024),i.rifleMetalMat),"torso");w.position.set(0,.056,.132),x.add(w);for(let Ne=0;Ne<2;Ne++){const Pe=h(new z(r(.036,.095,.038),i.pouchTanMat),"torso");Pe.position.set(.19,.056,.035-Ne*.048),x.add(Pe)}const P=h(new z(r(.115,.142,.064),i.vestMat),"torso");P.position.set(.118,-.004,-.134),x.add(P);const _=h(new z(r(.122,.022,.07),i.darkGearMat),"torso");_.position.set(.118,.068,-.134),x.add(_);const S=h(new z(r(.128,.096,.064),i.pouchTanMat),"torso");S.position.set(-.088,.03,-.138),x.add(S);const C=h(new z(r(.026,.102,.07),i.darkGearMat),"torso");C.position.set(-.088,.03,-.138),x.add(C);const L=h(new z(r(.032,.016,.01),g),"torso");L.position.set(-.088,.065,-.174),x.add(L);const I=new nt;I.position.set(0,.08,0),x.add(I);const U=h(new z(l(.185,.145,.44,14),i.camoMat),"torso");U.scale.set(1.16,1,.66),U.position.set(0,.23,0),I.add(U);const N=h(new z(c(.088,.29,5,10),i.camoMat),"torso");N.rotation.z=Math.PI*.5,N.scale.set(.88,1,1.15),N.position.set(0,.415,0),I.add(N);for(const Ne of[-1,1]){const Pe=h(new z(d(.082,14,10),i.camoMat),"torso");Pe.scale.set(.92,1.06,1.12),Pe.position.set(Ne*.192,.412,.006),I.add(Pe)}const O=o("sapi_main",()=>qd(.285,.34,.036)),G=h(new z(O,i.vestMat),"torso");G.position.set(0,.255,.122),G.rotation.x=-.05,I.add(G);const B=h(new z(O,i.vestMat),"torso");B.position.set(0,.255,-.122),B.rotation.x=.05,I.add(B);for(const Ne of[-1,1]){const Pe=h(new z(r(.048,.175,.235),i.vestMat),"torso");Pe.position.set(Ne*.182,.17,0),I.add(Pe);const A=h(new z(r(.072,.056,.235),i.pouchTanMat),"torso");A.position.set(Ne*.118,.46,0),I.add(A)}for(let Ne=-1;Ne<=1;Ne++){const Pe=h(new z(r(.072,.125,.048),i.pouchTanMat),"torso");Pe.position.set(Ne*.084,.165,.162),I.add(Pe);const A=h(new z(r(.054,.044,.026),i.riflePolymerMat),"torso");A.position.set(Ne*.084,.24,.162),I.add(A)}const j=h(new z(r(.168,.072,.032),i.pouchTanMat),"torso");j.position.set(0,.345,.148),I.add(j);const re=h(new z(r(.048,.024,.012),g),"torso");re.position.set(.04,.352,.167),I.add(re);const oe=h(new z(r(.052,.13,.042),i.darkGearMat),"torso");oe.position.set(.186,.25,-.048),I.add(oe);const we=h(new z(l(.0035,.0055,.34,6),i.darkGearMat),"torso");we.position.set(.194,.47,-.062),we.rotation.x=-.14,we.rotation.z=-.08,I.add(we);const Fe=h(new z(r(.24,.33,.092),i.vestMat),"torso");Fe.position.set(0,.26,-.184),I.add(Fe);const Y=h(new z(r(.19,.16,.052),i.pouchTanMat),"torso");Y.position.set(0,.18,-.244),I.add(Y);const se=h(new z(l(.0075,.0075,.115,8),v),"torso");se.position.set(-.112,.34,-.168),se.rotation.z=.22,I.add(se);const ce=h(new z(r(.022,.016,.018),i.darkGearMat),"torso");ce.position.set(-.112,.34,-.162),I.add(ce);const me=h(new z(r(.024,.005,1),i.slingMat),"torso");I.add(me);const be=h(new z(r(.032,.022,.014),i.darkGearMat),"torso");be.position.set(.118,.432,.154),I.add(be),u(I,r(.44,.58,.33),"torso",0,.22,.01);const Me=new nt;Me.position.set(0,.486,.01),I.add(Me);const Ae=h(new z(l(.062,.076,.052,12),i.shemaghMat),"head");Ae.position.set(0,.014,.004),Me.add(Ae);const it=h(new z(l(.064,.07,.034,12),i.shemaghMat),"head");it.position.set(0,.048,.005),Me.add(it);const ee=h(new z(d(.104,14,12),i.balaclavaMat),"head");ee.scale.set(.98,1.06,1.04),ee.position.set(0,.15,.004),Me.add(ee);const ae=h(new z(r(.132,.082,.074),i.darkGearMat),"head");ae.position.set(0,.112,.072),ae.rotation.x=.14,Me.add(ae);const k=h(new z(l(.022,.025,.026,8),i.rifleMetalMat),"head");k.rotation.x=Math.PI*.5,k.position.set(0,.106,.112),Me.add(k);const Le=h(new z(d(.124,16,12,0,Math.PI*2,0,Math.PI*.56),i.helmetCoverMat),"head");Le.scale.set(1.02,.94,1.13),Le.position.set(0,.168,-.004),Le.rotation.x=-.06,Me.add(Le);const xe=h(new z(r(.19,.082,.066),i.helmetCoverMat),"head");xe.position.set(0,.136,-.098),xe.rotation.x=.2,Me.add(xe);for(const Ne of[-1,1]){const Pe=h(new z(r(.02,.036,.145),i.darkGearMat),"head");Pe.position.set(Ne*.122,.172,.008),Me.add(Pe);const A=h(new z(c(.028,.044,4,8),i.pouchTanMat),"head");A.scale.set(.72,1,1.18),A.position.set(Ne*.118,.122,-.006),Me.add(A);const V=h(new z(r(.012,.052,.014),i.nvgTitaniumMat),"head");V.position.set(Ne*.126,.15,-.006),Me.add(V)}const Te=h(new z(l(.004,.004,.09,6),i.darkGearMat),"head");Te.rotation.z=Math.PI*.5,Te.rotation.y=-.58,Te.position.set(.082,.105,.058),Me.add(Te);const ye=h(new z(r(.098,.056,.044),i.pouchTanMat),"head");ye.position.set(0,.158,-.132),Me.add(ye);const $e=h(new z(r(.104,.018,.048),i.darkGearMat),"head");$e.position.set(0,.158,-.132),Me.add($e);const Ce=o("nvg_power_cable",()=>{const Ne=new hr([new T(-.045,.16,-.128),new T(-.112,.166,-.095),new T(-.128,.174,-.015),new T(-.118,.184,.078),new T(-.048,.182,.138)]);return new Ja(Ne,16,.0038,6,!1)}),D=h(new z(Ce,i.darkGearMat),"head");Me.add(D);const R=new nt;R.position.set(0,.215,.035),R.visible=!1,Me.add(R);const Z=o("head_spark_plane",()=>new jt(.14,.14)),de=new z(Z,m),he=new z(Z,m);he.rotation.y=Math.PI*.5,R.add(de,he);const le=h(new z(r(.038,.018,.054),i.darkGearMat),"head");le.position.set(0,.282,-.024),Me.add(le);const Ye=h(new z(r(.022,.012,.014),g),"head");Ye.position.set(0,.284,-.052),Me.add(Ye);const Ee=h(new z(r(.058,.054,.024),i.nvgTitaniumMat),"head");Ee.position.set(0,.214,.126),Ee.rotation.x=-.22,Me.add(Ee);const Ie=h(new z(r(.036,.055,.032),i.nvgTitaniumMat),"head");Ie.position.set(0,.194,.144),Ie.rotation.x=.25,Me.add(Ie);const ft=h(new z(r(.168,.028,.038),i.nvgTitaniumMat),"head");ft.position.set(0,.172,.145),Me.add(ft);const J=[{x:-.068,yaw:-.2,y:.166},{x:-.024,yaw:-.04,y:.168},{x:.024,yaw:.04,y:.168},{x:.068,yaw:.2,y:.166}],_e=l(.0175,.0165,.062,12),ke=l(.0195,.0182,.02,12),Qe=l(.0095,.0095,.006,10);for(const Ne of J){const Pe=new nt;Pe.position.set(Ne.x,Ne.y,.136),Pe.rotation.y=Ne.yaw,Me.add(Pe);const A=h(new z(_e,i.nvgTitaniumMat),"head");A.rotation.x=Math.PI*.5,Pe.add(A);const V=h(new z(ke,i.nvgHoodMat),"head");V.rotation.x=Math.PI*.5,V.position.set(0,0,.034),Pe.add(V);const $=h(new z(Qe,f),"head");$.rotation.x=Math.PI*.5,$.position.set(0,0,.042),Pe.add($)}u(Me,d(.168,10,8),"head",0,.168,.014);const fe=new nt;fe.position.set(-.102,.378,.105),I.add(fe);const Ve=h(new z(r(.048,.118,.135),i.rifleFdeMat),"limb");Ve.position.set(0,-.012,-.02),fe.add(Ve);const ht=h(new z(l(.018,.018,.165,8),i.rifleMetalMat),"limb");ht.rotation.x=Math.PI*.5,ht.position.set(0,.018,.06),fe.add(ht);const _t=h(new z(r(.046,.076,.215),i.rifleMetalMat),"limb");_t.position.set(0,.012,.215),fe.add(_t);const W=h(new z(r(.034,.098,.044),i.riflePolymerMat),"limb");W.position.set(0,-.056,.155),W.rotation.x=.26,fe.add(W);const ge=new Bt;ge.position.set(0,-.066,.152),fe.add(ge);const te=new Bt;te.position.set(.026,-.008,.235),fe.add(te);const ue=h(new z(r(.032,.168,.064),i.riflePolymerMat),"limb");ue.position.set(0,-.092,.268),ue.rotation.x=-.16,fe.add(ue);const ze=h(new z(r(.052,.06,.26),i.rifleFdeMat),"limb");ze.position.set(0,.018,.445),fe.add(ze);const De=h(new z(l(.015,.016,.086,8),i.riflePolymerMat),"limb");De.position.set(0,-.048,.395),fe.add(De);const st=new Bt;st.position.set(.008,-.052,.392),fe.add(st);const Gt=h(new z(l(.0115,.0125,.14,8),i.rifleMetalMat),"limb");Gt.rotation.x=Math.PI*.5,Gt.position.set(0,.018,.61),fe.add(Gt);const ai=h(new z(l(.02,.02,.145,10),i.riflePolymerMat),"limb");ai.rotation.x=Math.PI*.5,ai.position.set(0,.018,.715),fe.add(ai);const Pt=h(new z(r(.044,.048,.082),i.riflePolymerMat),"limb");Pt.position.set(0,.072,.22),fe.add(Pt);const Ei=h(new z(r(.032,.028,.008),i.opticGlassMat),"limb");Ei.position.set(0,.074,.26),fe.add(Ei);const Ni=h(new z(r(.036,.026,.074),i.rifleFdeMat),"limb");Ni.position.set(.024,.044,.505),fe.add(Ni);const mi=o("laser_z_beam_2mm",()=>{const Ne=new Qt(.001,.001,1,6,1,!0);return Ne.rotateX(Math.PI*.5),Ne}),pn=new z(mi,p);pn.visible=!1,pn.frustumCulled=!1,fe.add(pn);const Vi=new z(d(.014,6,6),p);Vi.visible=!1,fe.add(Vi);const sn=new Bt;sn.position.set(0,.018,.798),fe.add(sn);const an=new nt;an.position.copy(sn.position),an.visible=!1,fe.add(an);const $i=o("muzzle_plane_tight",()=>new jt(.22,.22)),En=new z($i,m),Bn=new z($i,m);Bn.rotation.y=Math.PI*.5;const Ze=new z($i,m);Ze.rotation.x=Math.PI*.5,an.add(En,Bn,Ze);const Rt=Ne=>{const Pe=new nt;Pe.position.set(Ne*.218,.428,0),I.add(Pe);const A=h(new z(d(.064,12,10),i.camoMat),"limb");A.scale.set(1.02,1.12,1.04),A.position.set(0,-.015,0),Pe.add(A);const V=h(new z(c(.062,.055,5,10),i.vestMat),"limb");V.scale.set(.92,1,1.06),V.position.set(Ne*.012,-.042,0),Pe.add(V);const $=h(new z(r(.008,.032,.054),i.patchMat),"limb");if($.position.set(Ne*.07,-.034,0),Pe.add($),Ne===1){const et=h(new z(r(.008,.014,.042),g),"limb");et.position.set(.071,-.062,0),Pe.add(et)}const Q=h(new z(c(.054,.205,5,12),i.camoMat),"limb");Q.position.set(0,-Al*.5,0),Pe.add(Q),u(Pe,r(.125,.3,.125),"limb",0,-.148,0);const H=new nt;H.position.set(0,-Al,0),Pe.add(H);const Se=h(new z(d(.049,10,8),i.camoMat),"limb");Se.scale.set(1,1.18,1.04),Se.position.set(0,0,.006),H.add(Se);const Re=h(new z(c(.034,.028,4,8),i.pouchTanMat),"limb");Re.scale.set(1,1,.65),Re.position.set(0,0,-.04),H.add(Re);const Oe=h(new z(c(.042,.165,5,10),i.camoMat),"limb");if(Oe.position.set(0,-.125,0),H.add(Oe),Ne===1){const et=h(new z(r(.05,.03,.05),i.darkGearMat),"limb");et.position.set(0,-.215,.008),H.add(et)}const He=h(new z(c(.034,.042,4,8),i.darkGearMat),"limb");return He.scale.set(.95,1,1.15),He.position.set(0,-Xd+.01,.005),H.add(He),u(H,r(.11,.3,.11),"limb",0,-.145,0),{shoulder:Pe,elbow:H}},Jt=Rt(1),oi=Rt(-1),It=Ne=>{const Pe=new nt;Pe.position.set(Ne*.112,0,0),x.add(Pe);const A=h(new z(d(.086,12,10),i.camoMat),"limb");A.position.set(0,-.02,0),Pe.add(A);const V=h(new z(l(.082,.072,.4,14),i.camoMat),"limb");V.position.set(0,-.215,0),Pe.add(V);const $=h(new z(r(.036,.145,.105),i.camoMat),"limb");if($.position.set(Ne*.074,-.21,.008),Pe.add($),Ne===-1){const Yt=h(new z(r(.048,.165,.095),i.darkGearMat),"limb");Yt.position.set(-.086,-.17,.015),Pe.add(Yt);const Ct=h(new z(l(.084,.08,.034,14),i.vestMat),"limb");Ct.position.set(0,-.17,0),Pe.add(Ct)}u(Pe,r(.18,.45,.18),"limb",0,-.22,0);const Q=new nt;Q.position.set(0,-.44,0),Pe.add(Q);const H=h(new z(d(.075,14,10),i.camoMat),"limb");H.scale.set(1.02,1.24,1.05),H.position.set(0,.005,-.004),Q.add(H);const Se=h(new z(l(.076,.066,.135,14),i.camoMat),"limb");Se.position.set(0,-.028,0),Q.add(Se);const Re=h(new z(c(.044,.052,4,10),i.camoMat),"limb");Re.position.set(0,.012,-.032),Q.add(Re);const Oe=h(new z(c(.044,.038,4,10),i.pouchTanMat),"limb");Oe.scale.set(1.05,1,.56),Oe.position.set(0,0,.062),Q.add(Oe);const He=h(new z(l(.066,.056,.34,14),i.camoMat),"limb");He.position.set(0,-.21,0),Q.add(He);const et=new nt;et.position.set(0,-.4,0),Q.add(et);const ut=h(new z(l(.066,.062,.075,12),i.camoMat),"limb");ut.position.set(0,.058,0),et.add(ut);const at=h(new z(l(.058,.055,.11,12),i.bootMat),"limb");at.position.set(0,.018,0),et.add(at);const Et=h(new z(r(.098,.072,.145),i.bootMat),"limb");Et.position.set(0,-.048,.012),et.add(Et);const At=h(new z(c(.046,.055,4,10),i.bootMat),"limb");At.rotation.x=Math.PI*.5,At.scale.set(1.08,1,.72),At.position.set(0,-.056,.11),et.add(At);const ii=h(new z(r(.108,.026,.258),i.darkGearMat),"limb");return ii.position.set(0,-.087,.052),et.add(ii),u(Q,r(.16,.48,.19),"limb",0,-.24,.02),{hip:Pe,knee:Q,ankle:et}},gi=It(1),Ht=It(-1);return{root:M,pelvis:x,torso:I,head:Me,chestAimPivot:fe,gripAnchor:ge,foregripAnchor:st,slingSwivelAnchor:te,slingMesh:me,headSparkGroup:R,leftShoulder:Jt.shoulder,leftElbow:Jt.elbow,rightShoulder:oi.shoulder,rightElbow:oi.elbow,leftHip:gi.hip,leftKnee:gi.knee,leftAnkle:gi.ankle,rightHip:Ht.hip,rightKnee:Ht.knee,rightAnkle:Ht.ankle,muzzleNode:sn,muzzleFlashGroup:an,laserBeam:pn,laserDot:Vi,nvgLensMat:f,iffStrobeMat:g,chemlightMat:v,muzzleFlashMat:m,laserMat:p,hitboxes:n,visualMeshes:s,fadeMaterials:[]}}}class Gx{ctx=null;initialized=!1;muted=!1;masterGain=null;mediaDest=null;muffleFilter=null;compressor=null;dryBus=null;reverbSend=null;convolver=null;reverbWetGain=null;reverbFilter=null;ambientGain=null;ambientNodes=[];ambientSources=[];ambientStarted=!1;thunderTimerId=null;lowHealthMuffle=0;nextHeartbeatTime=0;whiteNoiseBuffer=null;pinkNoiseBuffer=null;crackleNoiseBuffer=null;softClipCurve=null;hardClipCurve=null;listenerPos=new T;stepParity=0;masterVolume=.86;ambientVolume=.045;reverbWetLevel=.42;init(){if(this.initialized)return;const e=typeof window<"u"?window.AudioContext||window.webkitAudioContext:void 0;if(e)try{const t=new e;this.ctx=t;const i=t.createDynamicsCompressor();i.threshold.setValueAtTime(-12,t.currentTime),i.knee.setValueAtTime(14,t.currentTime),i.ratio.setValueAtTime(4.5,t.currentTime),i.attack.setValueAtTime(.002,t.currentTime),i.release.setValueAtTime(.11,t.currentTime);const n=t.createGain();n.gain.setValueAtTime(this.muted?0:this.masterVolume,t.currentTime);const s=t.createGain();s.gain.setValueAtTime(.95,t.currentTime);const o=t.createGain();o.gain.setValueAtTime(1,t.currentTime);const r=t.createConvolver();r.normalize=!0,r.buffer=this.buildCourtyardImpulseResponse(t);const l=t.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(190,t.currentTime),l.Q.setValueAtTime(.7,t.currentTime);const c=t.createGain();c.gain.setValueAtTime(this.reverbWetLevel,t.currentTime);const d=t.createGain();d.gain.setValueAtTime(0,t.currentTime);const h=t.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(18e3,t.currentTime),h.Q.setValueAtTime(.7,t.currentTime),s.connect(i),o.connect(r),r.connect(l),l.connect(c),c.connect(i),i.connect(h),d.connect(h),h.connect(n),n.connect(t.destination),typeof t.createMediaStreamDestination=="function"&&(this.mediaDest=t.createMediaStreamDestination(),n.connect(this.mediaDest)),this.compressor=i,this.muffleFilter=h,this.masterGain=n,this.dryBus=s,this.reverbSend=o,this.convolver=r,this.reverbFilter=l,this.reverbWetGain=c,this.ambientGain=d,this.whiteNoiseBuffer=this.buildWhiteNoiseBuffer(t,2),this.pinkNoiseBuffer=this.buildPinkNoiseBuffer(t,3.5),this.crackleNoiseBuffer=this.buildCrackleNoiseBuffer(t,2.5),this.softClipCurve=this.buildSaturationCurve(2.6,!1),this.hardClipCurve=this.buildSaturationCurve(5.2,!0),this.initialized=!0,t.state==="running"&&this.ensureAmbientStarted()}catch{this.ctx=null,this.initialized=!1}}resume(){this.initialized||this.init();const e=this.ctx;e&&(e.state==="suspended"?e.resume().then(()=>{this.ensureAmbientStarted(),this.syncAmbientVolume()}).catch(()=>{}):e.state==="running"&&(this.ensureAmbientStarted(),this.syncAmbientVolume()))}setMuted(e){this.muted=e;const t=this.ctx;if(!t||!this.masterGain)return;const i=t.currentTime;this.masterGain.gain.cancelScheduledValues(i),this.masterGain.gain.setTargetAtTime(e?0:this.masterVolume,i,.025),this.syncAmbientVolume()}isMuted(){return this.muted}getAudioStream(){return this.mediaDest?this.mediaDest.stream:null}updateListener(e,t,i){this.listenerPos.copy(e);const n=this.ctx;if(!n)return;const s=n.listener,o=n.currentTime;s.positionX?(s.positionX.setValueAtTime(e.x,o),s.positionY.setValueAtTime(e.y,o),s.positionZ.setValueAtTime(e.z,o)):"setPosition"in s&&s.setPosition(e.x,e.y,e.z),s.forwardX?(s.forwardX.setValueAtTime(t.x,o),s.forwardY.setValueAtTime(t.y,o),s.forwardZ.setValueAtTime(t.z,o),s.upX.setValueAtTime(i.x,o),s.upY.setValueAtTime(i.y,o),s.upZ.setValueAtTime(i.z,o)):"setOrientation"in s&&s.setOrientation(t.x,t.y,t.z,i.x,i.y,i.z)}playGunshot(e,t,i=!0){const n=this.readyContext();if(!n||!this.dryBus||!this.reverbSend||!this.whiteNoiseBuffer)return;const s=n.currentTime,o=1+(Math.random()*2-1)*.04,r=!i&&t!==void 0;let l=this.dryBus,c=e==="m4a1"?.72:.48,d=[];if(r&&t){const u=this.listenerPos.distanceTo(t),f=this.createPanner(n,t),g=n.createBiquadFilter();g.type="lowpass";const v=Math.max(2100,14e3*Math.exp(-u*.042));g.frequency.setValueAtTime(v,s),g.Q.setValueAtTime(.6,s),g.connect(f),f.connect(this.dryBus);const m=n.createGain(),p=Math.min(1.15,(e==="m4a1"?.65:.42)+u*.015);m.gain.setValueAtTime(p,s),f.connect(m),m.connect(this.reverbSend),l=g,c=0,d=[g,f,m]}const h=n.createGain();if(h.gain.setValueAtTime(i?.92:.85,s),h.connect(l),c>0){const u=n.createGain();u.gain.setValueAtTime(c,s),h.connect(u),u.connect(this.reverbSend),d.push(u)}if(e==="m4a1"){const u=this.createNoiseSource(n,this.whiteNoiseBuffer),f=n.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(3400*o,s),f.Q.setValueAtTime(.85,s);const g=n.createGain();if(g.gain.setValueAtTime(.001,s),g.gain.linearRampToValueAtTime(1.15,s+.0012),g.gain.exponentialRampToValueAtTime(.001,s+.016),u.connect(f),f.connect(g),g.connect(h),this.startRandomNoise(u,s,.025),i){const w=n.createOscillator();w.type="triangle",w.frequency.setValueAtTime(5200*o,s),w.frequency.exponentialRampToValueAtTime(2100*o,s+.014);const P=n.createGain();P.gain.setValueAtTime(.14,s),P.gain.exponentialRampToValueAtTime(8e-4,s+.016),w.connect(P),P.connect(h),w.start(s),w.stop(s+.02)}const v=n.createOscillator();v.type="sine",v.frequency.setValueAtTime(145*o,s),v.frequency.exponentialRampToValueAtTime(42*o,s+.085);const m=n.createWaveShaper();this.softClipCurve&&(m.curve=this.softClipCurve,m.oversample="2x");const p=n.createBiquadFilter();p.type="lowpass",p.frequency.setValueAtTime(360,s);const M=n.createGain();M.gain.setValueAtTime(.001,s),M.gain.linearRampToValueAtTime(i?.98:.72,s+.0025),M.gain.exponentialRampToValueAtTime(.001,s+.098),v.connect(m),m.connect(p),p.connect(M),M.connect(h),v.start(s),v.stop(s+.11);const x=this.createNoiseSource(n,this.whiteNoiseBuffer),y=n.createBiquadFilter();y.type="bandpass",y.frequency.setValueAtTime(3650*o,s),y.frequency.exponentialRampToValueAtTime(1280*o,s+.115),y.Q.setValueAtTime(1.35,s);const E=n.createWaveShaper();this.softClipCurve&&(E.curve=this.softClipCurve);const b=n.createGain();if(b.gain.setValueAtTime(.001,s),b.gain.linearRampToValueAtTime(.88,s+.003),b.gain.exponentialRampToValueAtTime(.14,s+.038),b.gain.exponentialRampToValueAtTime(.001,s+.125),x.connect(y),y.connect(E),E.connect(b),b.connect(h),this.startRandomNoise(x,s,.14),!r){const w=n.createGain();w.gain.setValueAtTime(.55,s),b.connect(w),w.connect(this.reverbSend),d.push(w)}this.scheduleDisconnect(x,[h,...d])}else{const u=this.createNoiseSource(n,this.whiteNoiseBuffer),f=n.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(4100*o,s),f.Q.setValueAtTime(1,s);const g=n.createGain();g.gain.setValueAtTime(.001,s),g.gain.linearRampToValueAtTime(.95,s+.001),g.gain.exponentialRampToValueAtTime(.001,s+.012),u.connect(f),f.connect(g),g.connect(h),this.startRandomNoise(u,s,.02);const v=n.createOscillator();v.type="triangle",v.frequency.setValueAtTime(180*o,s),v.frequency.exponentialRampToValueAtTime(65*o,s+.055);const m=n.createWaveShaper();this.softClipCurve&&(m.curve=this.softClipCurve);const p=n.createGain();p.gain.setValueAtTime(.001,s),p.gain.linearRampToValueAtTime(i?.78:.62,s+.002),p.gain.exponentialRampToValueAtTime(.001,s+.068),v.connect(m),m.connect(p),p.connect(h),v.start(s),v.stop(s+.08);const M=this.createNoiseSource(n,this.whiteNoiseBuffer),x=n.createBiquadFilter();x.type="bandpass",x.frequency.setValueAtTime(2950*o,s),x.frequency.exponentialRampToValueAtTime(1480*o,s+.075),x.Q.setValueAtTime(1.6,s);const y=n.createGain();y.gain.setValueAtTime(.001,s),y.gain.linearRampToValueAtTime(.76,s+.002),y.gain.exponentialRampToValueAtTime(.001,s+.082),M.connect(x),x.connect(y),y.connect(h),this.startRandomNoise(M,s,.095),this.scheduleDisconnect(M,[h,...d])}}playDryFire(){const e=this.readyContext();if(!e||!this.dryBus||!this.whiteNoiseBuffer)return;const t=e.currentTime,i=.97+Math.random()*.06,n=e.createOscillator();n.type="square",n.frequency.setValueAtTime(3400*i,t),n.frequency.exponentialRampToValueAtTime(1150*i,t+.012);const s=e.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(2900*i,t),s.Q.setValueAtTime(2.5,t);const o=e.createGain();o.gain.setValueAtTime(.24,t),o.gain.exponentialRampToValueAtTime(8e-4,t+.018),n.connect(s),s.connect(o),o.connect(this.dryBus),n.start(t),n.stop(t+.022);const r=this.createNoiseSource(e,this.whiteNoiseBuffer),l=e.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(3200,t);const c=e.createGain();c.gain.setValueAtTime(.18,t),c.gain.exponentialRampToValueAtTime(.001,t+.011),r.connect(l),l.connect(c),c.connect(this.dryBus),this.startRandomNoise(r,t,.016)}playReload(e){const t=this.readyContext();if(!t||!this.dryBus||!this.whiteNoiseBuffer)return;const i=t.currentTime;if(e==="magOut"){this.playMetallicClick(t,i,3650,.24,.016);const n=i+.028,s=this.createNoiseSource(t,this.whiteNoiseBuffer),o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1750,n),o.frequency.exponentialRampToValueAtTime(880,n+.095),o.Q.setValueAtTime(2.4,n);const r=t.createGain();r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.22,n+.018),r.gain.exponentialRampToValueAtTime(.001,n+.105),s.connect(o),o.connect(r),r.connect(this.dryBus),this.startRandomNoise(s,n,.115)}else if(e==="magIn"){const n=this.createNoiseSource(t,this.whiteNoiseBuffer),s=t.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1150,i),s.frequency.linearRampToValueAtTime(1650,i+.045),s.Q.setValueAtTime(2,i);const o=t.createGain();o.gain.setValueAtTime(.001,i),o.gain.linearRampToValueAtTime(.18,i+.015),o.gain.exponentialRampToValueAtTime(.001,i+.055),n.connect(s),s.connect(o),o.connect(this.dryBus),this.startRandomNoise(n,i,.065);const r=i+.032,l=t.createOscillator();l.type="triangle",l.frequency.setValueAtTime(195,r),l.frequency.exponentialRampToValueAtTime(72,r+.055);const c=t.createGain();c.gain.setValueAtTime(.38,r),c.gain.exponentialRampToValueAtTime(.001,r+.062),l.connect(c),c.connect(this.dryBus),l.start(r),l.stop(r+.07),this.playMetallicClick(t,r+.022,3200,.26,.018)}else{const n=this.createNoiseSource(t,this.whiteNoiseBuffer),s=t.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(2400,i),s.frequency.linearRampToValueAtTime(3400,i+.06),s.Q.setValueAtTime(3.2,i);const o=t.createGain();o.gain.setValueAtTime(.001,i),o.gain.linearRampToValueAtTime(.24,i+.012),o.gain.exponentialRampToValueAtTime(.001,i+.072),n.connect(s),s.connect(o),o.connect(this.dryBus),this.startRandomNoise(n,i,.08),this.playMetallicClick(t,i+.048,4450,.22,.022);const r=i+.12,l=t.createOscillator();l.type="triangle",l.frequency.setValueAtTime(310,r),l.frequency.exponentialRampToValueAtTime(105,r+.048);const c=t.createGain();c.gain.setValueAtTime(.34,r),c.gain.exponentialRampToValueAtTime(.001,r+.056),l.connect(c),c.connect(this.dryBus),l.start(r),l.stop(r+.065),this.playMetallicClick(t,r,3550,.34,.025),this.playMetallicClick(t,r+.009,5750,.16,.032)}}playShellClink(e=.36){const t=this.readyContext();if(!t||!this.dryBus)return;const i=t.currentTime+Math.max(0,e),n=.96+Math.random()*.08,s=.96+Math.random()*.08;this.scheduleBrassPing(t,i,4100*n,6300*s,.075,.052);const o=i+.068+Math.random()*.018;this.scheduleBrassPing(t,o,4180*n,6420*s,.042,.038);const r=o+.048+Math.random()*.015;this.scheduleBrassPing(t,r,4260*n,6500*s,.018,.024)}playImpact(e,t){const i=this.readyContext();if(!i||!this.dryBus||!this.reverbSend||!this.whiteNoiseBuffer)return;const n=i.currentTime,s=.92+Math.random()*.16,o=this.createPanner(i,t);o.connect(this.dryBus);const r=i.createGain();if(r.gain.setValueAtTime(e==="metal"?.45:.25,n),o.connect(r),r.connect(this.reverbSend),e==="metal"){const l=1180*s,c=2290*s,d=3980*s,h=i.createOscillator(),u=i.createOscillator(),f=i.createOscillator();h.type="triangle",u.type="sine",f.type="sine",h.frequency.setValueAtTime(l,n),u.frequency.setValueAtTime(c,n),f.frequency.setValueAtTime(d,n);const g=i.createGain();g.gain.setValueAtTime(.32,n),g.gain.exponentialRampToValueAtTime(.001,n+.22),h.connect(g),u.connect(g),f.connect(g),g.connect(o),h.start(n),u.start(n),f.start(n),h.stop(n+.24),u.stop(n+.24),f.stop(n+.24);const v=this.createNoiseSource(i,this.whiteNoiseBuffer),m=i.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(4200*s,n),m.Q.setValueAtTime(1.5,n);const p=i.createGain();if(p.gain.setValueAtTime(.55,n),p.gain.exponentialRampToValueAtTime(.001,n+.025),v.connect(m),m.connect(p),p.connect(o),this.startRandomNoise(v,n,.035),Math.random()<.35){const M=i.createOscillator();M.type="sine",M.frequency.setValueAtTime(3400*s,n+.008),M.frequency.exponentialRampToValueAtTime(1250*s,n+.14);const x=i.createGain();x.gain.setValueAtTime(.001,n+.008),x.gain.linearRampToValueAtTime(.14,n+.022),x.gain.exponentialRampToValueAtTime(8e-4,n+.15),M.connect(x),x.connect(o),M.start(n+.008),M.stop(n+.16)}this.scheduleDisconnect(h,[o,r])}else if(e==="wood"){const l=i.createOscillator();l.type="triangle",l.frequency.setValueAtTime(235*s,n),l.frequency.exponentialRampToValueAtTime(92*s,n+.055);const c=i.createGain();c.gain.setValueAtTime(.45,n),c.gain.exponentialRampToValueAtTime(.001,n+.068),l.connect(c),c.connect(o),l.start(n),l.stop(n+.075);const d=this.createNoiseSource(i,this.whiteNoiseBuffer),h=i.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(620*s,n),h.Q.setValueAtTime(3.6,n);const u=i.createGain();u.gain.setValueAtTime(.55,n),u.gain.exponentialRampToValueAtTime(.001,n+.075),d.connect(h),h.connect(u),u.connect(o),this.startRandomNoise(d,n,.085),this.scheduleDisconnect(d,[o,r])}else if(e==="flesh"){const l=i.createOscillator();l.type="sine",l.frequency.setValueAtTime(210*s,n),l.frequency.exponentialRampToValueAtTime(68*s,n+.045);const c=i.createGain();c.gain.setValueAtTime(.42,n),c.gain.exponentialRampToValueAtTime(.001,n+.052),l.connect(c),c.connect(o),l.start(n),l.stop(n+.06);const d=this.createNoiseSource(i,this.whiteNoiseBuffer),h=i.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(780*s,n);const u=i.createGain();u.gain.setValueAtTime(.36,n),u.gain.exponentialRampToValueAtTime(.001,n+.038),d.connect(h),h.connect(u),u.connect(o),this.startRandomNoise(d,n,.05),this.scheduleDisconnect(l,[o,r])}else{const l=this.createNoiseSource(i,this.whiteNoiseBuffer),c=i.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(2750*s,n),c.Q.setValueAtTime(1.1,n);const d=i.createGain();d.gain.setValueAtTime(.62,n),d.gain.exponentialRampToValueAtTime(.001,n+.028),l.connect(c),c.connect(d),d.connect(o),this.startRandomNoise(l,n,.038);const h=i.createOscillator();h.type="sine",h.frequency.setValueAtTime(165*s,n),h.frequency.exponentialRampToValueAtTime(56*s,n+.045);const u=i.createGain();if(u.gain.setValueAtTime(.34,n),u.gain.exponentialRampToValueAtTime(.001,n+.052),h.connect(u),u.connect(o),h.start(n),h.stop(n+.06),this.crackleNoiseBuffer){const f=this.createNoiseSource(i,this.crackleNoiseBuffer),g=i.createBiquadFilter();g.type="highpass",g.frequency.setValueAtTime(1600,n);const v=i.createGain();v.gain.setValueAtTime(.001,n+.01),v.gain.linearRampToValueAtTime(.28,n+.022),v.gain.exponentialRampToValueAtTime(.001,n+.12),f.connect(g),g.connect(v),v.connect(o),this.startRandomNoise(f,n+.008,.122),this.scheduleDisconnect(f,[o,r])}else this.scheduleDisconnect(h,[o,r])}}playHitmarker(e,t){const i=this.readyContext();if(!i||!this.dryBus||!this.whiteNoiseBuffer)return;const n=i.currentTime,s=this.createNoiseSource(i,this.whiteNoiseBuffer),o=i.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(e?2700:2150,n),o.Q.setValueAtTime(2.3,n);const r=i.createGain();r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.56,n+.0015),r.gain.exponentialRampToValueAtTime(.001,n+.024),s.connect(o),o.connect(r),r.connect(this.dryBus),this.startRandomNoise(s,n,.03);const l=i.createOscillator();l.type="triangle",l.frequency.setValueAtTime(e?1680:1280,n),l.frequency.exponentialRampToValueAtTime(e?780:620,n+.022);const c=i.createGain();if(c.gain.setValueAtTime(.32,n),c.gain.exponentialRampToValueAtTime(.001,n+.026),l.connect(c),c.connect(this.dryBus),l.start(n),l.stop(n+.032),e){const d=this.createNoiseSource(i,this.whiteNoiseBuffer),h=i.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(4800,n),h.Q.setValueAtTime(1.8,n);const u=i.createWaveShaper();this.hardClipCurve&&(u.curve=this.hardClipCurve);const f=i.createGain();f.gain.setValueAtTime(.38,n),f.gain.exponentialRampToValueAtTime(.001,n+.038),d.connect(h),h.connect(u),u.connect(f),f.connect(this.dryBus),this.startRandomNoise(d,n,.045);const g=i.createOscillator();g.type="sine",g.frequency.setValueAtTime(3150,n+.004),g.frequency.exponentialRampToValueAtTime(2480,n+.055);const v=i.createGain();v.gain.setValueAtTime(.24,n+.004),v.gain.exponentialRampToValueAtTime(8e-4,n+.062),g.connect(v),v.connect(this.dryBus),g.start(n+.004),g.stop(n+.068)}if(t){const d=i.createOscillator();d.type="sine",d.frequency.setValueAtTime(118,n+.012),d.frequency.exponentialRampToValueAtTime(46,n+.095);const h=i.createGain();h.gain.setValueAtTime(.001,n+.012),h.gain.linearRampToValueAtTime(.42,n+.018),h.gain.exponentialRampToValueAtTime(.001,n+.105),d.connect(h),h.connect(this.dryBus),d.start(n+.012),d.stop(n+.115),this.playMetallicClick(i,n+.032,e?3850:2550,.2,.02)}}playFootstep(e,t){const i=this.readyContext();if(!i||!this.dryBus||!this.whiteNoiseBuffer)return;const n=i.currentTime;this.stepParity=1-this.stepParity;const o=(this.stepParity===0?.96:1.04)*(.95+Math.random()*.1),r=t?.28:.16,l=i.createOscillator();l.type="sine";const c=e==="wood"?165:e==="metal"?135:96,d=e==="wood"?76:e==="metal"?62:44;l.frequency.setValueAtTime(c*o,n),l.frequency.exponentialRampToValueAtTime(d*o,n+.045);const h=i.createGain();h.gain.setValueAtTime(r*.85,n),h.gain.exponentialRampToValueAtTime(.001,n+.055),l.connect(h),h.connect(this.dryBus),l.start(n),l.stop(n+.062);const u=this.crackleNoiseBuffer??this.whiteNoiseBuffer,f=this.createNoiseSource(i,u),g=i.createBiquadFilter();if(g.type="bandpass",e==="metal"){g.frequency.setValueAtTime(2800*o,n),g.Q.setValueAtTime(2.6,n);const m=i.createOscillator();m.type="triangle",m.frequency.setValueAtTime(640*o,n);const p=i.createOscillator();p.type="sine",p.frequency.setValueAtTime(1420*o,n);const M=i.createOscillator();M.type="sine",M.frequency.setValueAtTime(2680*o,n);const x=i.createGain();x.gain.setValueAtTime(r*.36,n),x.gain.exponentialRampToValueAtTime(8e-4,n+.095);const y=i.createGain();if(y.gain.setValueAtTime(r*.22,n),y.gain.exponentialRampToValueAtTime(7e-4,n+.068),m.connect(x),p.connect(y),M.connect(y),x.connect(this.dryBus),y.connect(this.dryBus),this.reverbSend){const E=i.createGain();E.gain.setValueAtTime(.18,n),x.connect(E),y.connect(E),E.connect(this.reverbSend),this.scheduleDisconnect(m,[E])}m.start(n),p.start(n),M.start(n),m.stop(n+.105),p.stop(n+.075),M.stop(n+.075)}else if(e==="wood")g.frequency.setValueAtTime(520*o,n),g.Q.setValueAtTime(3.8,n);else if(g.frequency.setValueAtTime((e==="asphalt"?2350:1900)*o,n),g.Q.setValueAtTime(1.4,n),e==="asphalt"){const m=t?.078:.056,p=this.createNoiseSource(i,this.whiteNoiseBuffer),M=i.createBiquadFilter();M.type="highpass",M.frequency.setValueAtTime(3200*o,n),M.frequency.exponentialRampToValueAtTime(5100*o,n+m);const x=i.createBiquadFilter();x.type="bandpass",x.frequency.setValueAtTime(4400*o,n),x.Q.setValueAtTime(.95,n);const y=i.createGain();y.gain.setValueAtTime(8e-4,n+.004),y.gain.linearRampToValueAtTime(r*.48,n+.012),y.gain.exponentialRampToValueAtTime(8e-4,n+m),p.connect(M),M.connect(x),x.connect(y),y.connect(this.dryBus),this.startRandomNoise(p,n+.004,m+.01)}const v=i.createGain();v.gain.setValueAtTime(.001,n),v.gain.linearRampToValueAtTime(r*.65,n+.006),v.gain.exponentialRampToValueAtTime(.001,n+.055),f.connect(g),g.connect(v),v.connect(this.dryBus),this.startRandomNoise(f,n,.065)}playSlide(){const e=this.readyContext();if(!e||!this.dryBus||!this.pinkNoiseBuffer)return;const t=e.currentTime,i=.55,n=e.createOscillator();n.type="sine",n.frequency.setValueAtTime(118,t),n.frequency.exponentialRampToValueAtTime(48,t+.075);const s=e.createGain();s.gain.setValueAtTime(.28,t),s.gain.exponentialRampToValueAtTime(.001,t+.085),n.connect(s),s.connect(this.dryBus),n.start(t),n.stop(t+.095);const o=this.createNoiseSource(e,this.pinkNoiseBuffer),r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1950,t),r.frequency.exponentialRampToValueAtTime(620,t+i),r.Q.setValueAtTime(1.5,t);const l=e.createGain();if(l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.36,t+.05),l.gain.setValueAtTime(.32,t+.16),l.gain.exponentialRampToValueAtTime(.001,t+i),o.connect(r),r.connect(l),l.connect(this.dryBus),this.startRandomNoise(o,t,i+.02),this.crackleNoiseBuffer){const c=this.createNoiseSource(e,this.crackleNoiseBuffer),d=e.createBiquadFilter();d.type="highpass",d.frequency.setValueAtTime(2600,t);const h=e.createGain();h.gain.setValueAtTime(.001,t),h.gain.linearRampToValueAtTime(.16,t+.04),h.gain.exponentialRampToValueAtTime(.001,t+i*.85),c.connect(d),d.connect(h),h.connect(this.dryBus),this.startRandomNoise(c,t,i)}}playPlayerHit(){const e=this.readyContext();if(!e||!this.dryBus||!this.whiteNoiseBuffer)return;const t=e.currentTime,i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(120,t),i.frequency.exponentialRampToValueAtTime(34,t+.135);const n=e.createWaveShaper();this.softClipCurve&&(n.curve=this.softClipCurve);const s=e.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(240,t);const o=e.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.76,t+.004),o.gain.exponentialRampToValueAtTime(.001,t+.15),i.connect(n),n.connect(s),s.connect(o),o.connect(this.dryBus),i.start(t),i.stop(t+.165);const r=this.createNoiseSource(e,this.whiteNoiseBuffer),l=e.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(520,t),l.frequency.exponentialRampToValueAtTime(180,t+.07);const c=e.createGain();c.gain.setValueAtTime(.54,t),c.gain.exponentialRampToValueAtTime(.001,t+.08),r.connect(l),l.connect(c),c.connect(this.dryBus),this.startRandomNoise(r,t,.09)}playBulletWhiz(e){const t=this.readyContext();if(!t||!this.dryBus||!this.whiteNoiseBuffer)return;const i=t.currentTime,n=.92+Math.random()*.16,s=this.createPanner(t,e);s.connect(this.dryBus);const o=this.createNoiseSource(t,this.whiteNoiseBuffer),r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(5200*n,i),r.frequency.exponentialRampToValueAtTime(760*n,i+.135),r.Q.setValueAtTime(3.4,i);const l=t.createGain();l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(.58,i+.036),l.gain.exponentialRampToValueAtTime(.001,i+.145),o.connect(r),r.connect(l),l.connect(s),this.startRandomNoise(o,i,.16);const c=i+.032,d=t.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(2400*n,c),d.frequency.exponentialRampToValueAtTime(620*n,c+.025);const h=t.createGain();h.gain.setValueAtTime(.18,c),h.gain.exponentialRampToValueAtTime(.001,c+.028),d.connect(h),h.connect(s),d.start(c),d.stop(c+.035),this.scheduleDisconnect(o,[s])}playWaveStart(){const e=this.readyContext();if(!e||!this.dryBus||!this.reverbSend)return;const t=e.currentTime,i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1650,t),i.Q.setValueAtTime(2.6,t),i.connect(this.dryBus);const n=e.createOscillator();n.type="sine",n.frequency.setValueAtTime(1320,t);const s=e.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.12,t+.006),s.gain.exponentialRampToValueAtTime(.001,t+.06),n.connect(s),s.connect(i),n.start(t),n.stop(t+.068);const o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(1760,t+.075);const r=e.createGain();r.gain.setValueAtTime(.001,t+.075),r.gain.linearRampToValueAtTime(.14,t+.082),r.gain.exponentialRampToValueAtTime(.001,t+.165),o.connect(r),r.connect(i),o.start(t+.075),o.stop(t+.175);const l=e.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(280,t),l.frequency.exponentialRampToValueAtTime(110,t+1.25);const c=e.createGain();c.gain.setValueAtTime(.001,t+.04),c.gain.linearRampToValueAtTime(.22,t+.24),c.gain.exponentialRampToValueAtTime(.001,t+1.35);const d=e.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(55,t+.04);const h=e.createOscillator();h.type="triangle",h.frequency.setValueAtTime(82.4,t+.04),d.connect(l),h.connect(l),l.connect(c),c.connect(this.dryBus);const u=e.createGain();u.gain.setValueAtTime(.38,t),c.connect(u),u.connect(this.reverbSend),d.start(t+.04),h.start(t+.04),d.stop(t+1.4),h.stop(t+1.4),this.scheduleDisconnect(d,[i,l,c,u])}playADSFoley(e){const t=this.readyContext();if(!t||!this.dryBus||!this.pinkNoiseBuffer)return;const i=t.currentTime,n=.96+Math.random()*.08,s=e?.085:.068,o=this.createNoiseSource(t,this.pinkNoiseBuffer),r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime((e?1480:1020)*n,i),r.frequency.exponentialRampToValueAtTime((e?920:1380)*n,i+s),r.Q.setValueAtTime(1.7,i);const l=t.createGain();if(l.gain.setValueAtTime(6e-4,i),l.gain.linearRampToValueAtTime(e?.072:.056,i+s*.34),l.gain.exponentialRampToValueAtTime(6e-4,i+s),o.connect(r),r.connect(l),l.connect(this.dryBus),this.startRandomNoise(o,i,s+.01),e){this.playMetallicClick(t,i+.036,3380*n,.062,.013);const c=t.createOscillator();c.type="sine",c.frequency.setValueAtTime(165*n,i+.022),c.frequency.exponentialRampToValueAtTime(86*n,i+.054);const d=t.createGain();d.gain.setValueAtTime(.048,i+.022),d.gain.exponentialRampToValueAtTime(6e-4,i+.058),c.connect(d),d.connect(this.dryBus),c.start(i+.022),c.stop(i+.065)}else this.playMetallicClick(t,i+.014,2680*n,.044,.011)}playVault(){const e=this.readyContext();if(!e||!this.dryBus||!this.whiteNoiseBuffer||!this.pinkNoiseBuffer)return;const t=e.currentTime,i=.95+Math.random()*.1,n=e.createOscillator();n.type="triangle",n.frequency.setValueAtTime(158*i,t),n.frequency.exponentialRampToValueAtTime(56*i,t+.055);const s=e.createGain();s.gain.setValueAtTime(.36,t),s.gain.exponentialRampToValueAtTime(.001,t+.064),n.connect(s),s.connect(this.dryBus),n.start(t),n.stop(t+.072);const o=this.createNoiseSource(e,this.whiteNoiseBuffer),r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1380*i,t),r.Q.setValueAtTime(1.4,t);const l=e.createGain();l.gain.setValueAtTime(.28,t),l.gain.exponentialRampToValueAtTime(.001,t+.036),o.connect(r),r.connect(l),l.connect(this.dryBus),this.startRandomNoise(o,t,.044);const c=t+.048,d=.24,h=this.createNoiseSource(e,this.pinkNoiseBuffer),u=e.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(1920*i,c),u.frequency.exponentialRampToValueAtTime(1080*i,c+d),u.Q.setValueAtTime(1.5,c);const f=e.createGain();f.gain.setValueAtTime(.001,c),f.gain.linearRampToValueAtTime(.17,c+.055),f.gain.exponentialRampToValueAtTime(.001,c+d),h.connect(u),u.connect(f),f.connect(this.dryBus),this.startRandomNoise(h,c,d+.015),this.playMetallicClick(e,t+.145,4650*i,.058,.016);const g=t+.295,v=e.createOscillator();v.type="sine",v.frequency.setValueAtTime(112*i,g),v.frequency.exponentialRampToValueAtTime(42*i,g+.072);const m=e.createGain();m.gain.setValueAtTime(.42,g),m.gain.exponentialRampToValueAtTime(.001,g+.082),v.connect(m),m.connect(this.dryBus),v.start(g),v.stop(g+.09);const p=this.createNoiseSource(e,this.crackleNoiseBuffer??this.whiteNoiseBuffer),M=e.createBiquadFilter();M.type="bandpass",M.frequency.setValueAtTime(2200*i,g),M.Q.setValueAtTime(1.2,g);const x=e.createGain();x.gain.setValueAtTime(.001,g),x.gain.linearRampToValueAtTime(.24,g+.008),x.gain.exponentialRampToValueAtTime(.001,g+.062),p.connect(M),M.connect(x),x.connect(this.dryBus),this.startRandomNoise(p,g,.072)}playLowAmmoClick(){const e=this.readyContext();if(!e||!this.dryBus)return;const t=e.currentTime,i=.98+Math.random()*.04,n=e.createOscillator();n.type="triangle",n.frequency.setValueAtTime(2450*i,t),n.frequency.exponentialRampToValueAtTime(2380*i,t+.046);const s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(3900*i,t);const o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(6150*i,t);const r=e.createGain();r.gain.setValueAtTime(8e-4,t),r.gain.linearRampToValueAtTime(.088,t+.0018),r.gain.exponentialRampToValueAtTime(5e-4,t+.056);const l=e.createGain();l.gain.setValueAtTime(5e-4,t),l.gain.linearRampToValueAtTime(.028,t+.0012),l.gain.exponentialRampToValueAtTime(4e-4,t+.028),n.connect(r),s.connect(r),o.connect(l),r.connect(this.dryBus),l.connect(this.dryBus),n.start(t),s.start(t),o.start(t),n.stop(t+.064),s.stop(t+.064),o.stop(t+.036)}setLowHealthMuffle(e){const t=Math.max(0,Math.min(1,e));this.lowHealthMuffle=t;const i=this.ctx;if(!i||!this.muffleFilter)return;const n=i.currentTime,s=18e3*Math.pow(950/18e3,t),o=.7+t*.65;if(this.muffleFilter.frequency.setTargetAtTime(s,n,.08),this.muffleFilter.Q.setTargetAtTime(o,n,.08),t>.06&&!this.muted&&i.state==="running"&&this.masterGain){if(this.nextHeartbeatTime<n-1.5&&(this.nextHeartbeatTime=n),n>=this.nextHeartbeatTime){this.playHeartbeatDoubleThump(i,n,t);const r=.91-t*.06;this.nextHeartbeatTime=n+r}}else t<=.04&&(this.nextHeartbeatTime=0)}dispose(){this.thunderTimerId!==null&&(window.clearTimeout(this.thunderTimerId),this.thunderTimerId=null);for(const e of this.ambientSources)try{e.stop(),e.disconnect()}catch{}for(const e of this.ambientNodes)try{e.disconnect()}catch{}this.ambientSources=[],this.ambientNodes=[],this.ambientStarted=!1,this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.masterGain=null,this.muffleFilter=null,this.compressor=null,this.dryBus=null,this.reverbSend=null,this.convolver=null,this.reverbWetGain=null,this.reverbFilter=null,this.ambientGain=null,this.lowHealthMuffle=0,this.nextHeartbeatTime=0,this.initialized=!1}readyContext(){if(this.muted)return null;this.initialized||this.init();const e=this.ctx;return!e||e.state!=="running"?null:e}createPanner(e,t){const i=e.createPanner();try{i.panningModel="HRTF"}catch{i.panningModel="equalpower"}i.distanceModel="inverse",i.refDistance=4,i.maxDistance=65,i.rolloffFactor=1.35;const n=e.currentTime;return i.positionX?(i.positionX.setValueAtTime(t.x,n),i.positionY.setValueAtTime(t.y,n),i.positionZ.setValueAtTime(t.z,n)):"setPosition"in i&&i.setPosition(t.x,t.y,t.z),i}createNoiseSource(e,t){const i=e.createBufferSource();return i.buffer=t,i.loop=!0,i}startRandomNoise(e,t,i){const n=e.buffer?e.buffer.duration:1,s=Math.random()*Math.max(.01,n-.15);e.start(t,s),e.stop(t+i)}playMetallicClick(e,t,i,n,s){if(!this.dryBus)return;const o=e.createOscillator();o.type="triangle",o.frequency.setValueAtTime(i,t),o.frequency.exponentialRampToValueAtTime(i*.48,t+s);const r=e.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(n,t+.0012),r.gain.exponentialRampToValueAtTime(8e-4,t+s),o.connect(r),r.connect(this.dryBus),o.start(t),o.stop(t+s+.008)}scheduleBrassPing(e,t,i,n,s,o){if(!this.dryBus)return;const r=e.createOscillator(),l=e.createOscillator();r.type="sine",l.type="sine",r.frequency.setValueAtTime(i,t),l.frequency.setValueAtTime(n,t);const c=e.createGain();c.gain.setValueAtTime(5e-4,t),c.gain.linearRampToValueAtTime(s,t+.0012),c.gain.exponentialRampToValueAtTime(4e-4,t+o),r.connect(c),l.connect(c),c.connect(this.dryBus),r.start(t),l.start(t),r.stop(t+o+.01),l.stop(t+o+.01)}scheduleDisconnect(e,t){e.onended=()=>{for(const i of t)try{i.disconnect()}catch{}}}ensureAmbientStarted(){if(this.ambientStarted)return;const e=this.ctx;if(!e||!this.ambientGain||!this.pinkNoiseBuffer||!this.crackleNoiseBuffer)return;const t=e.currentTime,i=e.createBufferSource();i.buffer=this.pinkNoiseBuffer,i.loop=!0;const n=e.createBiquadFilter();n.type="highpass",n.frequency.setValueAtTime(880,t);const s=e.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(6200,t);const o=e.createGain();o.gain.setValueAtTime(.62,t),i.connect(n),n.connect(s),s.connect(o),o.connect(this.ambientGain),i.start(t);const r=e.createBufferSource();r.buffer=this.crackleNoiseBuffer,r.loop=!0;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(3400,t),l.Q.setValueAtTime(1.2,t);const c=e.createGain();c.gain.setValueAtTime(.28,t),r.connect(l),l.connect(c),c.connect(this.ambientGain),r.start(t);const d=e.createBufferSource();d.buffer=this.pinkNoiseBuffer,d.loop=!0;const h=e.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(260,t),h.Q.setValueAtTime(1.8,t);const u=e.createOscillator();u.type="sine",u.frequency.setValueAtTime(.085,t);const f=e.createGain();f.gain.setValueAtTime(75,t),u.connect(f),f.connect(h.frequency);const g=e.createGain();g.gain.setValueAtTime(.45,t),d.connect(h),h.connect(g),g.connect(this.ambientGain),d.start(t),u.start(t),this.ambientSources.push(i,r,d,u),this.ambientNodes.push(n,s,o,l,c,h,f,g),this.ambientStarted=!0,this.syncAmbientVolume(),this.scheduleNextThunder()}playHeartbeatDoubleThump(e,t,i){if(!this.masterGain)return;const n=e.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(135,t),n.connect(this.masterGain);const s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(68,t),s.frequency.exponentialRampToValueAtTime(34,t+.12);const o=e.createGain();o.gain.setValueAtTime(8e-4,t),o.gain.linearRampToValueAtTime(.26*i,t+.014),o.gain.exponentialRampToValueAtTime(8e-4,t+.14),s.connect(o),o.connect(n),s.start(t),s.stop(t+.155);const r=t+.21,l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(76,r),l.frequency.exponentialRampToValueAtTime(38,r+.095);const c=e.createGain();c.gain.setValueAtTime(8e-4,r),c.gain.linearRampToValueAtTime(.18*i,r+.012),c.gain.exponentialRampToValueAtTime(8e-4,r+.115),l.connect(c),c.connect(n),l.start(r),l.stop(r+.13),this.scheduleDisconnect(l,[n])}scheduleNextThunder(){if(typeof window>"u"||!this.initialized)return;this.thunderTimerId!==null&&window.clearTimeout(this.thunderTimerId);const e=(22+Math.random()*16)*1e3;this.thunderTimerId=window.setTimeout(()=>{this.thunderTimerId=null,this.triggerDistantThunder(),this.initialized&&this.scheduleNextThunder()},e)}triggerDistantThunder(){const e=this.readyContext();if(!e||!this.dryBus||!this.reverbSend||!this.pinkNoiseBuffer)return;const t=e.currentTime,i=3.8+Math.random()*1.1,n=this.createNoiseSource(e,this.pinkNoiseBuffer),s=e.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(92,t),s.frequency.exponentialRampToValueAtTime(38,t+i),s.Q.setValueAtTime(1.6,t);const o=e.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(32,t);const r=e.createGain();r.gain.setValueAtTime(8e-4,t),r.gain.linearRampToValueAtTime(.145,t+.55),r.gain.linearRampToValueAtTime(.075,t+1.2),r.gain.linearRampToValueAtTime(.125,t+1.85),r.gain.exponentialRampToValueAtTime(8e-4,t+i),n.connect(o),o.connect(s),s.connect(r),r.connect(this.dryBus);const l=e.createGain();if(l.gain.setValueAtTime(.36,t),r.connect(l),l.connect(this.reverbSend),this.startRandomNoise(n,t,i+.05),this.crackleNoiseBuffer){const c=this.createNoiseSource(e,this.crackleNoiseBuffer),d=e.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(360,t+.15),d.frequency.exponentialRampToValueAtTime(145,t+1.9),d.Q.setValueAtTime(1.1,t+.15);const h=e.createGain();h.gain.setValueAtTime(5e-4,t+.15),h.gain.linearRampToValueAtTime(.052,t+.45),h.gain.exponentialRampToValueAtTime(5e-4,t+1.95),c.connect(d),d.connect(h),h.connect(l),this.startRandomNoise(c,t+.15,1.9)}this.scheduleDisconnect(n,[l])}syncAmbientVolume(){const e=this.ctx;if(!e||!this.ambientGain)return;const t=e.currentTime,i=this.muted||e.state!=="running"?0:this.ambientVolume;this.ambientGain.gain.cancelScheduledValues(t),this.ambientGain.gain.setTargetAtTime(i,t,.12)}buildCourtyardImpulseResponse(e){const t=e.sampleRate,n=Math.floor(t*1.35),s=e.createBuffer(2,n,t),o=[[.015,.58,-.55],[.029,.46,.62],[.044,.42,-.35],[.065,.36,.48],[.091,.28,-.72],[.124,.22,.68],[.162,.16,-.4]];for(let r=0;r<2;r++){const l=s.getChannelData(r);let c=0;for(let d=0;d<n;d++){const h=d/t,u=Math.random()*2-1,f=Math.min(.88,.18+h*.65);c=c*f+u*(1-f);const g=Math.min(1,h/.018),v=Math.exp(-h*3.75);l[d]=c*v*g*.42}for(const[d,h,u]of o){const f=r===0?u<0?0:.0018:u>0?0:.0018,g=Math.floor((d+f)*t),v=r===0?.5*(1-u*.65):.5*(1+u*.65),m=Math.floor(.0055*t);for(let p=0;p<m&&g+p<n;p++){const M=Math.sin(p/m*Math.PI),x=Math.random()*2-1;l[g+p]+=x*M*h*v}}}return s}buildWhiteNoiseBuffer(e,t){const i=Math.floor(e.sampleRate*t),n=e.createBuffer(1,i,e.sampleRate),s=n.getChannelData(0);for(let o=0;o<i;o++)s[o]=Math.random()*2-1;return n}buildPinkNoiseBuffer(e,t){const i=Math.floor(e.sampleRate*t),n=e.createBuffer(2,i,e.sampleRate);for(let s=0;s<2;s++){const o=n.getChannelData(s);let r=0,l=0,c=0,d=0,h=0,u=0,f=0;for(let g=0;g<i;g++){const v=Math.random()*2-1;r=.99886*r+v*.0555179,l=.99332*l+v*.0750759,c=.969*c+v*.153852,d=.8665*d+v*.3104856,h=.55*h+v*.5329522,u=-.7616*u-v*.016898;const m=r+l+c+d+h+u+f+v*.5362;f=v*.115926,o[g]=m*.11}}return n}buildCrackleNoiseBuffer(e,t){const i=Math.floor(e.sampleRate*t),n=e.createBuffer(2,i,e.sampleRate);for(let s=0;s<2;s++){const o=n.getChannelData(s);for(let r=0;r<i;r++)Math.random()>.986?o[r]=(Math.random()*2-1)*(.45+Math.random()*.55):o[r]=(Math.random()*2-1)*.08}return n}buildSaturationCurve(e,t){const n=new Float32Array(new ArrayBuffer(2048));for(let s=0;s<512;s++){const o=s*2/511-1,r=t?Math.tanh((o+.08)*e)-Math.tanh(.08*e):Math.tanh(o*e);n[s]=r}return n}}const Rl=360,Pl=2.8,Ac=18,Dl=2*Math.PI*Ac,Zo=10,Hx=5,Wx=5.4,Kt=142,ci=Kt*.5,kl=3.1,Yd=58,Kd=2.6,Xx=10,qx=4,Yx=1.4,Kx={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"},zt="http://www.w3.org/2000/svg";function hn(a,e,t){return a<e?e:a>t?t:a}function Oa(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Va(a){const e=Math.max(0,Math.floor(a));return e<10?`0${e}`:String(e)}function Zx(a){const e=Math.max(0,Math.floor(a));return e<10?`00${e}`:e<100?`0${e}`:String(e)}class pr{container;styleEl;root;liveLayer;radarWrap;radarWorldGroup;radarPingsGroup;radarNorthEl;radarPings=[];compassTrack;compassHeadingEl;waveTextEl;waveHostilesEl;waveDotEl;crosshairGroup;crossTop;crossBottom;crossLeft;crossRight;crossDot;reloadGroup;reloadProgressCircle;hitmarkerSvg;hitmarkerOuterGroup;vaultPromptEl;steadyPillEl;scorePopupsContainer;scorePopups=[];damageArcWrap;damageVignetteEl;hpNumberEl;hpMaxEl;hpSegments=[];hpTrailBar;stanceBadgeEl;stanceDotEl;leanBadgeEl;scoreValEl;streakValEl;weaponNameEl;weaponCaliberEl;fireModeEl;ammoMagEl;ammoReserveEl;reloadPromptEl;slotM4El;slotM19El;fpsValEl;audioStatusEl;killFeedContainer;killFeedItems=[];seenKillIds=new Set;bannerEl;bannerTitleEl;bannerSubtitleEl;startOverlay;pauseOverlay;deadOverlay;pauseMetaEl;pauseAudioBtn;deadWaveEl;deadKillsEl;deadHeadshotsEl;deadScoreEl;actionCallbacks=new Set;cleanupHandlers=[];overlayState="start";qaHudOnly=!1;crosshairVisible=!0;muted=!1;smoothedGapPx=7;hpTrailRatio=1;hitmarkerHoldTimer=0;hitmarkerFadeTimer=0;hitmarkerFadeDuration=.16;hitmarkerSnapTimer=0;hitmarkerCritical=!1;damageArcAlpha=0;damageArcAngleDeg=0;lastSeenDamageTime=-1;bannerTimer=0;bannerVisible=!1;lastHeadingStr="";lastWave=-1;lastEnemies=-1;lastHpInt=-1;lastMaxHpInt=-1;lastHpState="";lastStance="";lastLeanDir=0;lastCanVault=!1;lastSteadyVisible=!1;lastScore=-1;lastStreak=-1;lastFps=-1;lastWeaponId="";lastWeaponName="";lastCaliber="";lastFireMode="";lastAmmoMag=-1;lastAmmoReserve=-1;lastAmmoState="";lastPromptState="none";lastReloading=!1;lastStats={wave:1,enemiesRemaining:0,enemiesTotalInWave:0,kills:0,headshots:0,score:0,streak:0,fps:60};constructor(e){this.container=e,this.styleEl=document.createElement("style"),this.styleEl.setAttribute("data-bk-hud","true"),this.styleEl.textContent=pr.buildStyles(),document.head.appendChild(this.styleEl),this.root=document.createElement("div"),this.root.className="bk-hud-root",this.damageVignetteEl=document.createElement("div"),this.damageVignetteEl.className="bk-hud-vignette",this.root.appendChild(this.damageVignetteEl),this.liveLayer=document.createElement("div"),this.liveLayer.className="bk-hud-live",this.root.appendChild(this.liveLayer);const t=this.buildRadarElement();this.radarWrap=t.wrap,this.radarWorldGroup=t.worldGroup,this.radarPingsGroup=t.pingsGroup,this.radarNorthEl=t.northEl,this.liveLayer.appendChild(this.radarWrap);const i=document.createElement("div");i.className="bk-top-center";const n=document.createElement("div");n.className="bk-compass-shell";const s=document.createElement("div");s.className="bk-compass-chevron",n.appendChild(s);const o=document.createElement("div");o.className="bk-compass-mask",this.compassTrack=document.createElement("div"),this.compassTrack.className="bk-compass-track",this.populateCompassTrack(this.compassTrack),o.appendChild(this.compassTrack),n.appendChild(o),this.compassHeadingEl=document.createElement("span"),this.compassHeadingEl.className="bk-compass-heading",this.compassHeadingEl.textContent="000",n.appendChild(this.compassHeadingEl);const r=document.createElement("div");r.className="bk-wave-pill bk-glass",this.waveDotEl=document.createElement("span"),this.waveDotEl.className="bk-wave-dot",r.appendChild(this.waveDotEl),this.waveTextEl=document.createElement("span"),this.waveTextEl.className="bk-wave-label",this.waveTextEl.textContent="WAVE 01",r.appendChild(this.waveTextEl);const l=document.createElement("span");l.className="bk-slash",l.textContent="//",r.appendChild(l),this.waveHostilesEl=document.createElement("span"),this.waveHostilesEl.className="bk-wave-hostiles",this.waveHostilesEl.textContent="HOSTILES: 00",r.appendChild(this.waveHostilesEl),i.appendChild(n),i.appendChild(r),this.liveLayer.appendChild(i);const c=document.createElement("div");c.className="bk-center-anchor",this.damageArcWrap=document.createElement("div"),this.damageArcWrap.className="bk-dmg-arc-wrap",this.damageArcWrap.appendChild(this.createDamageArcSvg()),c.appendChild(this.damageArcWrap),this.crosshairGroup=document.createElement("div"),this.crosshairGroup.className="bk-crosshair",this.crossTop=document.createElement("span"),this.crossTop.className="bk-ch-bar bk-ch-v",this.crossBottom=document.createElement("span"),this.crossBottom.className="bk-ch-bar bk-ch-v",this.crossLeft=document.createElement("span"),this.crossLeft.className="bk-ch-bar bk-ch-h",this.crossRight=document.createElement("span"),this.crossRight.className="bk-ch-bar bk-ch-h",this.crossDot=document.createElement("span"),this.crossDot.className="bk-ch-dot",this.crosshairGroup.append(this.crossTop,this.crossBottom,this.crossLeft,this.crossRight,this.crossDot),c.appendChild(this.crosshairGroup),this.reloadGroup=document.createElement("div"),this.reloadGroup.className="bk-reload-ring-wrap";const{svg:d,circle:h}=this.createReloadRingSvg();this.reloadProgressCircle=h;const u=document.createElement("span");u.className="bk-reload-ring-label",u.textContent="RELOADING",this.reloadGroup.append(d,u),c.appendChild(this.reloadGroup);const{svg:f,outerGroup:g}=this.createHitmarkerSvg();this.hitmarkerSvg=f,this.hitmarkerOuterGroup=g,c.appendChild(this.hitmarkerSvg),this.vaultPromptEl=document.createElement("div"),this.vaultPromptEl.className="bk-vault-prompt bk-glass",this.vaultPromptEl.innerHTML="<kbd>SPACE</kbd><span>VAULT</span>",c.appendChild(this.vaultPromptEl),this.steadyPillEl=document.createElement("div"),this.steadyPillEl.className="bk-steady-pill bk-glass",this.steadyPillEl.innerHTML='<span class="bk-steady-dot"></span><span>STEADY</span>',c.appendChild(this.steadyPillEl),this.scorePopupsContainer=document.createElement("div"),this.scorePopupsContainer.className="bk-score-popups",c.appendChild(this.scorePopupsContainer),this.liveLayer.appendChild(c),this.bannerEl=document.createElement("div"),this.bannerEl.className="bk-banner",this.bannerEl.innerHTML=`
      <div class="bk-banner-rule"></div>
      <div class="bk-banner-body">
        <div class="bk-banner-title"></div>
        <div class="bk-banner-subtitle"></div>
      </div>
      <div class="bk-banner-rule"></div>
    `,this.bannerTitleEl=this.bannerEl.querySelector(".bk-banner-title"),this.bannerSubtitleEl=this.bannerEl.querySelector(".bk-banner-subtitle"),this.liveLayer.appendChild(this.bannerEl);const v=document.createElement("div");v.className="bk-top-right";const m=document.createElement("div");m.className="bk-perf-row",this.fpsValEl=document.createElement("span"),this.fpsValEl.className="bk-perf-fps",this.fpsValEl.textContent="60 FPS";const p=document.createElement("span");p.className="bk-perf-sep",p.textContent="|",this.audioStatusEl=document.createElement("span"),this.audioStatusEl.className="bk-perf-audio",this.audioStatusEl.textContent="AUDIO ON",m.append(this.fpsValEl,p,this.audioStatusEl),this.killFeedContainer=document.createElement("div"),this.killFeedContainer.className="bk-killfeed",v.append(m,this.killFeedContainer),this.liveLayer.appendChild(v);const M=document.createElement("div");M.className="bk-vitals bk-glass bk-brackets";const x=document.createElement("div");x.className="bk-vitals-top";const y=document.createElement("div");y.className="bk-stance-wrap",this.stanceDotEl=document.createElement("span"),this.stanceDotEl.className="bk-stance-dot",this.stanceBadgeEl=document.createElement("span"),this.stanceBadgeEl.className="bk-stance-badge",this.stanceBadgeEl.textContent="STAND",this.leanBadgeEl=document.createElement("span"),this.leanBadgeEl.className="bk-lean-badge",y.append(this.stanceDotEl,this.stanceBadgeEl,this.leanBadgeEl);const E=document.createElement("div");E.className="bk-hp-readout";const b=document.createElement("span");b.className="bk-micro-label",b.textContent="HP",this.hpNumberEl=document.createElement("span"),this.hpNumberEl.className="bk-hp-val",this.hpNumberEl.textContent="100",this.hpMaxEl=document.createElement("span"),this.hpMaxEl.className="bk-hp-max",this.hpMaxEl.textContent="/100",E.append(b,this.hpNumberEl,this.hpMaxEl),x.append(y,E);const w=document.createElement("div");w.className="bk-hp-bar-shell",this.hpTrailBar=document.createElement("div"),this.hpTrailBar.className="bk-hp-trail",w.appendChild(this.hpTrailBar);const P=document.createElement("div");P.className="bk-hp-segments";for(let B=0;B<Zo;B++){const j=document.createElement("div");j.className="bk-hp-seg";const re=document.createElement("div");re.className="bk-hp-seg-fill",j.appendChild(re),P.appendChild(j),this.hpSegments.push(re)}w.appendChild(P);const _=document.createElement("div");_.className="bk-vitals-meta";const S=document.createElement("div");S.className="bk-meta-pair",S.innerHTML='<span class="bk-micro-label">SCORE</span>',this.scoreValEl=document.createElement("span"),this.scoreValEl.className="bk-meta-val",this.scoreValEl.textContent="00000",S.appendChild(this.scoreValEl);const C=document.createElement("div");C.className="bk-meta-pair",C.innerHTML='<span class="bk-micro-label">STREAK</span>',this.streakValEl=document.createElement("span"),this.streakValEl.className="bk-meta-val bk-accent-cyan",this.streakValEl.textContent="00",C.appendChild(this.streakValEl),_.append(S,C),M.append(x,w,_),this.liveLayer.appendChild(M);const L=document.createElement("div");L.className="bk-weapon-wrap",this.reloadPromptEl=document.createElement("div"),this.reloadPromptEl.className="bk-reload-prompt bk-glass",this.reloadPromptEl.textContent="[R] RELOAD",L.appendChild(this.reloadPromptEl);const I=document.createElement("div");I.className="bk-weapon-card bk-glass bk-brackets";const U=document.createElement("div");U.className="bk-weapon-header",this.fireModeEl=document.createElement("span"),this.fireModeEl.className="bk-firemode-pill",this.fireModeEl.textContent="AUTO",this.weaponCaliberEl=document.createElement("span"),this.weaponCaliberEl.className="bk-weapon-caliber",this.weaponCaliberEl.textContent="5.56 NATO",this.weaponNameEl=document.createElement("span"),this.weaponNameEl.className="bk-weapon-name",this.weaponNameEl.textContent="M4A1 SOPMOD",U.append(this.fireModeEl,this.weaponCaliberEl,this.weaponNameEl);const N=document.createElement("div");N.className="bk-ammo-row",this.ammoMagEl=document.createElement("span"),this.ammoMagEl.className="bk-ammo-mag",this.ammoMagEl.textContent="30";const O=document.createElement("span");O.className="bk-ammo-div",O.textContent="/",this.ammoReserveEl=document.createElement("span"),this.ammoReserveEl.className="bk-ammo-reserve",this.ammoReserveEl.textContent="120",N.append(this.ammoMagEl,O,this.ammoReserveEl);const G=document.createElement("div");G.className="bk-weapon-slots",this.slotM4El=document.createElement("div"),this.slotM4El.className="bk-slot-tab is-active",this.slotM4El.innerHTML='<span class="bk-slot-key">1</span><span>M4A1</span>',this.slotM19El=document.createElement("div"),this.slotM19El.className="bk-slot-tab",this.slotM19El.innerHTML='<span class="bk-slot-key">2</span><span>M19</span>',G.append(this.slotM4El,this.slotM19El),I.append(U,N,G),L.appendChild(I),this.liveLayer.appendChild(L),this.startOverlay=this.buildStartOverlay(),this.pauseOverlay=this.buildPauseOverlay(),this.deadOverlay=this.buildDeadOverlay(),this.pauseMetaEl=this.pauseOverlay.querySelector(".bk-pause-meta"),this.pauseAudioBtn=this.pauseOverlay.querySelector('[data-action="mute"]'),this.deadWaveEl=this.deadOverlay.querySelector('[data-stat="wave"]'),this.deadKillsEl=this.deadOverlay.querySelector('[data-stat="kills"]'),this.deadHeadshotsEl=this.deadOverlay.querySelector('[data-stat="headshots"]'),this.deadScoreEl=this.deadOverlay.querySelector('[data-stat="score"]'),this.root.append(this.startOverlay,this.pauseOverlay,this.deadOverlay),this.container.appendChild(this.root),this.syncOverlayVisibility()}onAction(e){this.actionCallbacks.add(e)}setMuted(e){this.muted=e,this.audioStatusEl.textContent=e?"AUDIO MUTED":"AUDIO ON",this.audioStatusEl.classList.toggle("is-muted",e),this.pauseAudioBtn.textContent=e?"TOGGLE AUDIO  [MUTED]":"TOGGLE AUDIO  [ON]"}setOverlayState(e){this.overlayState=e,e==="dead"?this.syncDeadStats():e==="paused"&&(this.pauseMetaEl.textContent=`WAVE ${Va(this.lastStats.wave)}  //  SCORE ${this.lastStats.score}`),this.syncOverlayVisibility()}setQAVisibility(e){this.qaHudOnly=e,this.syncOverlayVisibility()}setCrosshairVisible(e){this.crosshairVisible=e,this.crosshairGroup.style.display=e?"":"none",this.radarWrap.style.display=e?"":"none",e||(this.crosshairGroup.style.opacity="0",this.vaultPromptEl.classList.remove("is-visible"),this.steadyPillEl.classList.remove("is-visible"),this.lastCanVault=!1,this.lastSteadyVisible=!1)}pushRadarPing(e){for(const s of this.radarPings){const o=s.x-e.x,r=s.z-e.z;if(o*o+r*r<1.44&&s.age<.85){s.x=e.x,s.z=e.z,s.age=0,s.lifetime=Kd;return}}const t=document.createElementNS(zt,"g");t.setAttribute("class","bk-radar-ping");const i=document.createElementNS(zt,"circle");i.setAttribute("cx","0"),i.setAttribute("cy","0"),i.setAttribute("r","3.5"),i.setAttribute("class","bk-radar-ping-ring");const n=document.createElementNS(zt,"circle");for(n.setAttribute("cx","0"),n.setAttribute("cy","0"),n.setAttribute("r","3.1"),n.setAttribute("class","bk-radar-ping-core"),t.append(i,n),this.radarPingsGroup.appendChild(t),this.radarPings.push({x:e.x,z:e.z,age:0,lifetime:Kd,group:t,pulseRing:i,coreDot:n});this.radarPings.length>Xx;)this.radarPings.shift()?.group.remove()}pushScorePopup(e,t,i=!1,n=0){const s=document.createElement("div");s.className=i?"bk-score-popup is-critical":"bk-score-popup";const o=e>=0?`+${Math.round(e)}`:String(Math.round(e));for(s.innerHTML=`<span class="bk-sp-pts">${Oa(o)}</span><span class="bk-sp-lbl">${Oa(t.toUpperCase())}</span>`,this.scorePopupsContainer.prepend(s),this.scorePopups.push({el:s,age:0,holdRemaining:Math.max(0,n),lifetime:Yx});this.scorePopups.length>qx;)this.scorePopups.shift()?.el.remove()}showHitmarker(e,t,i=0){this.hitmarkerCritical=e||t,this.hitmarkerHoldTimer=Math.max(0,i),this.hitmarkerFadeDuration=this.hitmarkerCritical?.2:.16,this.hitmarkerFadeTimer=this.hitmarkerFadeDuration,this.hitmarkerSnapTimer=.045,this.hitmarkerSvg.classList.toggle("is-critical",this.hitmarkerCritical),this.hitmarkerOuterGroup.style.display=this.hitmarkerCritical?"":"none",this.hitmarkerSvg.style.opacity="1";const n=i>0?1.06:1.22;this.hitmarkerSvg.style.transform=`translate(-50%, -50%) scale(${n})`}pushKillFeed(e){if(this.seenKillIds.has(e.id))return;if(this.seenKillIds.add(e.id),this.seenKillIds.size>64){const s=this.seenKillIds.values().next().value;s!==void 0&&this.seenKillIds.delete(s)}const t=document.createElement("div");t.className="bk-kf-item bk-glass";const i=e.killer.toUpperCase()==="YOU"?"bk-kf-killer is-you":"bk-kf-killer",n=e.headshot?`<span class="bk-kf-hs" title="Headshot">${pr.headshotIconSvg()}</span>`:"";for(t.innerHTML=`
      <span class="${i}">${Oa(e.killer)}</span>
      <span class="bk-kf-weapon">[${Oa(e.weapon)}]</span>
      ${n}
      <span class="bk-kf-victim">${Oa(e.victim)}</span>
    `,this.killFeedContainer.appendChild(t),this.killFeedItems.push({id:e.id,el:t,age:0,lifetime:Wx}),requestAnimationFrame(()=>{t.classList.add("is-shown")});this.killFeedItems.length>Hx;)this.killFeedItems.shift()?.el.remove()}showBanner(e,t,i=3.2){this.bannerTitleEl.textContent=e.toUpperCase(),t&&t.trim().length>0?(this.bannerSubtitleEl.textContent=t.toUpperCase(),this.bannerSubtitleEl.style.display=""):(this.bannerSubtitleEl.textContent="",this.bannerSubtitleEl.style.display="none"),this.bannerTimer=Math.max(.5,i),this.bannerVisible||(this.bannerVisible=!0,this.bannerEl.classList.add("is-visible"))}update(e,t,i,n){const s=Math.min(.1,Math.max(0,n));this.lastStats=i;const o=(-e.yaw*180/Math.PI%360+360)%360,r=Rl*.5-(o+180)*Pl;this.compassTrack.style.transform=`translate3d(${r.toFixed(2)}px, 0, 0)`;const l=Math.round(o)%360,c=Zx(l);if(c!==this.lastHeadingStr&&(this.lastHeadingStr=c,this.compassHeadingEl.textContent=c),this.crosshairVisible){const U=e.yaw*180/Math.PI,N=e.position.x,O=e.position.z;this.radarWorldGroup.setAttribute("transform",`translate(${ci} ${ci}) rotate(${U.toFixed(2)}) scale(${kl}) translate(${(-N).toFixed(2)} ${(-O).toFixed(2)})`);const G=60.5,B=ci+G*Math.sin(e.yaw),j=ci-G*Math.cos(e.yaw);this.radarNorthEl.style.transform=`translate3d(${B.toFixed(1)}px, ${j.toFixed(1)}px, 0) translate(-50%, -50%)`;const re=-Math.sin(e.yaw),oe=-Math.cos(e.yaw),we=Math.cos(e.yaw),Fe=-Math.sin(e.yaw);for(let Y=this.radarPings.length-1;Y>=0;Y--){const se=this.radarPings[Y];if(se.age+=s,se.age>=se.lifetime){se.group.remove(),this.radarPings.splice(Y,1);continue}const ce=se.x-N,me=se.z-O,be=ce*re+me*oe;let Ae=(ce*we+me*Fe)*kl,it=-be*kl;const ee=Math.hypot(Ae,it),ae=ee>Yd;if(ae&&ee>.001){const D=Yd/ee;Ae*=D,it*=D}const k=ci+Ae,Le=ci+it;se.group.setAttribute("transform",`translate(${k.toFixed(1)} ${Le.toFixed(1)})`);const xe=se.age/se.lifetime,Te=xe<.62?1:hn(1-(xe-.62)/.38,0,1);se.coreDot.style.opacity=Te.toFixed(3),se.coreDot.setAttribute("r",ae?"2.6":"3.2");const ye=se.age%.85/.85,$e=3.2+ye*9.5,Ce=(1-ye)*Te*.85;se.pulseRing.setAttribute("r",$e.toFixed(2)),se.pulseRing.style.opacity=Ce.toFixed(3)}}i.wave!==this.lastWave&&(this.lastWave=i.wave,this.waveTextEl.textContent=`WAVE ${Va(i.wave)}`),i.enemiesRemaining!==this.lastEnemies&&(this.lastEnemies=i.enemiesRemaining,this.waveHostilesEl.textContent=`HOSTILES: ${Va(i.enemiesRemaining)}`,this.waveDotEl.classList.toggle("is-clear",i.enemiesRemaining===0));const d=hn(5.5+t.spread*190+e.moveSpeedRatio*10.5,4.5,42),h=1-Math.exp(-s*20);this.smoothedGapPx+=(d-this.smoothedGapPx)*h;const u=this.smoothedGapPx;this.crossTop.style.transform=`translate3d(-50%, ${(-u-10).toFixed(2)}px, 0)`,this.crossBottom.style.transform=`translate3d(-50%, ${u.toFixed(2)}px, 0)`,this.crossLeft.style.transform=`translate3d(${(-u-10).toFixed(2)}px, -50%, 0)`,this.crossRight.style.transform=`translate3d(${u.toFixed(2)}px, -50%, 0)`;let f=.92;if(!this.crosshairVisible||t.adsFactor>.65||t.isReloading||t.isSwitching||!e.isAlive)f=0;else if(t.adsFactor>.12){const U=(t.adsFactor-.12)/.53;f=.92*(1-hn(U,0,1))}if(this.crosshairGroup.style.opacity=f.toFixed(3),this.crossDot.style.opacity=(f*(1-hn(t.adsFactor*2.5,0,1))).toFixed(3),t.isReloading!==this.lastReloading&&(this.lastReloading=t.isReloading,this.reloadGroup.classList.toggle("is-visible",t.isReloading)),t.isReloading){const U=hn(t.reloadProgress,0,1),N=Dl*(1-U);this.reloadProgressCircle.style.strokeDashoffset=N.toFixed(2)}if(this.hitmarkerHoldTimer>0||this.hitmarkerFadeTimer>0){this.hitmarkerSnapTimer>0&&(this.hitmarkerSnapTimer=Math.max(0,this.hitmarkerSnapTimer-s));const U=this.hitmarkerSnapTimer/.045,N=this.hitmarkerHoldTimer>0?.06:.22,O=1+U*N;let G=1;if(this.hitmarkerHoldTimer>0)this.hitmarkerHoldTimer=Math.max(0,this.hitmarkerHoldTimer-s);else{this.hitmarkerFadeTimer=Math.max(0,this.hitmarkerFadeTimer-s);const B=1-this.hitmarkerFadeTimer/this.hitmarkerFadeDuration;G=B<.35?1:hn(1-(B-.35)/.65,0,1)}this.hitmarkerSvg.style.opacity=G.toFixed(3),this.hitmarkerSvg.style.transform=`translate(-50%, -50%) scale(${O.toFixed(3)})`}else this.hitmarkerSvg.style.opacity!=="0"&&(this.hitmarkerSvg.style.opacity="0");e.lastDamageSourcePos!==null&&e.lastDamageTime!==this.lastSeenDamageTime&&(this.lastSeenDamageTime=e.lastDamageTime,this.damageArcAlpha=1),this.damageArcAlpha>0&&(this.damageArcAlpha=Math.max(0,this.damageArcAlpha-s*.92));const g=e.lastDamageSourcePos!==null?Math.max(this.damageArcAlpha,hn(e.damageFlash*1.15,0,1)):0;if(g>.01&&e.lastDamageSourcePos){const U=e.lastDamageSourcePos.x-e.position.x,N=e.lastDamageSourcePos.z-e.position.z,O=-Math.sin(e.yaw),G=-Math.cos(e.yaw),B=Math.cos(e.yaw),j=-Math.sin(e.yaw),re=U*O+N*G,oe=U*B+N*j;this.damageArcAngleDeg=Math.atan2(oe,re)*180/Math.PI,this.damageArcWrap.style.opacity=g.toFixed(3),this.damageArcWrap.style.transform=`translate(-50%, -50%) rotate(${this.damageArcAngleDeg.toFixed(1)}deg)`}else this.damageArcWrap.style.opacity!=="0"&&(this.damageArcWrap.style.opacity="0");const v=e.maxHealth>0?hn(e.health/e.maxHealth,0,1):0,m=v<.3&&e.isAlive?(.3-v)*1.1:0,p=hn(e.damageFlash*.72+m,0,.78);this.damageVignetteEl.style.opacity=p.toFixed(3);const M=Math.max(0,Math.ceil(e.health)),x=Math.max(1,Math.round(e.maxHealth));M!==this.lastHpInt&&(this.lastHpInt=M,this.hpNumberEl.textContent=String(M)),x!==this.lastMaxHpInt&&(this.lastMaxHpInt=x,this.hpMaxEl.textContent=`/${x}`);const y=M<30?"crit":M<50?"warn":"ok";y!==this.lastHpState&&(this.lastHpState=y,this.hpNumberEl.classList.toggle("is-warn",y==="warn"),this.hpNumberEl.classList.toggle("is-crit",y==="crit")),this.hpTrailRatio>v?this.hpTrailRatio=Math.max(v,this.hpTrailRatio-s*.45):this.hpTrailRatio=v,this.hpTrailBar.style.transform=`scaleX(${this.hpTrailRatio.toFixed(4)})`;const E=v*Zo;for(let U=0;U<Zo;U++){const N=hn(E-U,0,1),O=this.hpSegments[U];O.style.transform=`scaleX(${N.toFixed(3)})`,O.classList.toggle("is-warn",y==="warn"),O.classList.toggle("is-crit",y==="crit")}if(e.stance!==this.lastStance){this.lastStance=e.stance;const U=e.stance==="sliding"?"SLIDE":e.stance==="crouching"?"CROUCH":"STAND";this.stanceBadgeEl.textContent=U,this.stanceBadgeEl.classList.toggle("is-slide",e.stance==="sliding"),this.stanceDotEl.classList.toggle("is-slide",e.stance==="sliding"),this.stanceDotEl.classList.toggle("is-crouch",e.stance==="crouching")}const b=e.leanAmount??0,w=b<-.25?-1:b>.25?1:0;w!==this.lastLeanDir&&(this.lastLeanDir=w,w===0?this.leanBadgeEl.classList.remove("is-visible"):(this.leanBadgeEl.textContent=w<0?"LEAN L":"LEAN R",this.leanBadgeEl.classList.add("is-visible")));const P=this.crosshairVisible&&e.isAlive&&!!e.canVault&&!e.isVaulting;P!==this.lastCanVault&&(this.lastCanVault=P,this.vaultPromptEl.classList.toggle("is-visible",P));const _=this.crosshairVisible&&e.isAlive&&t.adsFactor>.75&&!!e.isHoldingBreath;_!==this.lastSteadyVisible&&(this.lastSteadyVisible=_,this.steadyPillEl.classList.toggle("is-visible",_)),i.score!==this.lastScore&&(this.lastScore=i.score,this.scoreValEl.textContent=String(Math.max(0,Math.floor(i.score))).padStart(5,"0")),i.streak!==this.lastStreak&&(this.lastStreak=i.streak,this.streakValEl.textContent=Va(i.streak)),t.id!==this.lastWeaponId&&(this.lastWeaponId=t.id,this.slotM4El.classList.toggle("is-active",t.id==="m4a1"),this.slotM19El.classList.toggle("is-active",t.id==="m19")),t.name!==this.lastWeaponName&&(this.lastWeaponName=t.name,this.weaponNameEl.textContent=t.name.toUpperCase()),t.caliber!==this.lastCaliber&&(this.lastCaliber=t.caliber,this.weaponCaliberEl.textContent=t.caliber.toUpperCase()),t.fireMode!==this.lastFireMode&&(this.lastFireMode=t.fireMode,this.fireModeEl.textContent=t.fireMode,this.fireModeEl.classList.toggle("is-auto",t.fireMode==="AUTO")),t.ammoInMag!==this.lastAmmoMag&&(this.lastAmmoMag=t.ammoInMag,this.ammoMagEl.textContent=String(t.ammoInMag)),t.ammoReserve!==this.lastAmmoReserve&&(this.lastAmmoReserve=t.ammoReserve,this.ammoReserveEl.textContent=String(t.ammoReserve));const S=Math.max(1,Math.floor(t.magSize*.25)),C=t.ammoInMag<=0?"empty":t.ammoInMag<=S?"low":"ok";C!==this.lastAmmoState&&(this.lastAmmoState=C,this.ammoMagEl.classList.toggle("is-low",C==="low"),this.ammoMagEl.classList.toggle("is-empty",C==="empty"));const L=t.isReloading||t.isSwitching?"none":t.ammoInMag===0&&t.ammoReserve===0?"empty":C!=="ok"&&t.ammoReserve>0?"reload":"none";L!==this.lastPromptState&&(this.lastPromptState=L,L==="none"?this.reloadPromptEl.classList.remove("is-visible","is-empty"):L==="empty"?(this.reloadPromptEl.textContent="NO AMMO",this.reloadPromptEl.classList.add("is-visible","is-empty")):(this.reloadPromptEl.textContent="[R] RELOAD",this.reloadPromptEl.classList.add("is-visible"),this.reloadPromptEl.classList.remove("is-empty")));const I=Math.max(0,Math.round(i.fps));I!==this.lastFps&&(this.lastFps=I,this.fpsValEl.textContent=`${I} FPS`);for(let U=this.killFeedItems.length-1;U>=0;U--){const N=this.killFeedItems[U];if(N.age+=s,N.age>=N.lifetime)N.el.remove(),this.killFeedItems.splice(U,1);else if(N.age>N.lifetime-.7){const O=hn((N.lifetime-N.age)/.7,0,1);N.el.style.opacity=O.toFixed(3)}}this.bannerVisible&&(this.bannerTimer-=s,this.bannerTimer<=0&&(this.bannerVisible=!1,this.bannerEl.classList.remove("is-visible")));for(let U=this.scorePopups.length-1;U>=0;U--){const N=this.scorePopups[U];if(N.holdRemaining>0){N.holdRemaining=Math.max(0,N.holdRemaining-s),N.el.style.opacity="1",N.el.style.transform="translate3d(0, 0, 0) scale(1)";continue}if(N.age+=s,N.age>=N.lifetime){N.el.remove(),this.scorePopups.splice(U,1);continue}const O=N.age/N.lifetime;let G=1,B=0,j=0,re=1;if(N.age<.09){const oe=N.age/.09;G=1.16-oe*.16,B=-6*(1-oe)}else if(O>.68){const oe=hn((O-.68)/.32,0,1);j=-14*oe,re=1-oe}N.el.style.opacity=re.toFixed(3),N.el.style.transform=`translate3d(${B.toFixed(1)}px, ${j.toFixed(1)}px, 0) scale(${G.toFixed(3)})`}}dispose(){for(const e of this.cleanupHandlers)e();this.cleanupHandlers.length=0,this.actionCallbacks.clear(),this.killFeedItems.length=0,this.seenKillIds.clear(),this.radarPings.length=0,this.scorePopups.length=0,this.root.remove(),this.styleEl.remove()}emitAction(e){e==="mute"&&this.setMuted(!this.muted);for(const t of this.actionCallbacks)t(e)}bindButton(e,t){if(!e)return;const i=n=>{n.stopPropagation(),this.emitAction(t)};e.addEventListener("click",i),this.cleanupHandlers.push(()=>e.removeEventListener("click",i))}syncOverlayVisibility(){const e=!this.qaHudOnly&&this.overlayState==="start",t=!this.qaHudOnly&&this.overlayState==="paused",i=!this.qaHudOnly&&this.overlayState==="dead",n=this.qaHudOnly||this.overlayState!=="start";this.startOverlay.classList.toggle("is-open",e),this.pauseOverlay.classList.toggle("is-open",t),this.deadOverlay.classList.toggle("is-open",i),this.liveLayer.classList.toggle("is-hidden",!n)}syncDeadStats(){this.deadWaveEl.textContent=Va(this.lastStats.wave),this.deadKillsEl.textContent=String(this.lastStats.kills),this.deadHeadshotsEl.textContent=String(this.lastStats.headshots),this.deadScoreEl.textContent=String(this.lastStats.score)}populateCompassTrack(e){const t=720*Pl;e.style.width=`${t}px`;for(let i=-180;i<=540;i+=5){const n=(i%360+360)%360,s=(i+180)*Pl,o=Kx[n],r=n%15===0,l=document.createElement("div");l.className="bk-compass-mark",l.style.left=`${s}px`;const c=document.createElement("span");if(c.className=o?"bk-compass-tick is-cardinal":r?"bk-compass-tick is-major":"bk-compass-tick is-minor",l.appendChild(c),o){const d=document.createElement("span");d.className=n===0?"bk-compass-label is-north":n%90===0?"bk-compass-label is-cardinal":"bk-compass-label is-inter",d.textContent=o,l.appendChild(d)}else if(r){const d=document.createElement("span");d.className="bk-compass-deg",d.textContent=String(n),l.appendChild(d)}e.appendChild(l)}}createReloadRingSvg(){const e=document.createElementNS(zt,"svg");e.setAttribute("viewBox","0 0 44 44"),e.setAttribute("class","bk-reload-svg");const t=document.createElementNS(zt,"circle");t.setAttribute("cx","22"),t.setAttribute("cy","22"),t.setAttribute("r",String(Ac)),t.setAttribute("class","bk-reload-bg");const i=document.createElementNS(zt,"circle");return i.setAttribute("cx","22"),i.setAttribute("cy","22"),i.setAttribute("r",String(Ac)),i.setAttribute("class","bk-reload-fg"),i.style.strokeDasharray=`${Dl.toFixed(2)}`,i.style.strokeDashoffset=`${Dl.toFixed(2)}`,e.append(t,i),{svg:e,circle:i}}createHitmarkerSvg(){const e=document.createElementNS(zt,"svg");e.setAttribute("viewBox","0 0 44 44"),e.setAttribute("class","bk-hitmarker-svg"),e.style.opacity="0";const t=document.createElementNS(zt,"g");t.setAttribute("class","bk-hm-inner");const i=[[12,12,17.5,17.5],[32,12,26.5,17.5],[12,32,17.5,26.5],[32,32,26.5,26.5]];for(const[o,r,l,c]of i){const d=document.createElementNS(zt,"line");d.setAttribute("x1",String(o)),d.setAttribute("y1",String(r)),d.setAttribute("x2",String(l)),d.setAttribute("y2",String(c)),t.appendChild(d)}const n=document.createElementNS(zt,"g");n.setAttribute("class","bk-hm-outer"),n.style.display="none";const s=[[7.5,7.5,11.5,11.5],[36.5,7.5,32.5,11.5],[7.5,36.5,11.5,32.5],[36.5,36.5,32.5,32.5]];for(const[o,r,l,c]of s){const d=document.createElementNS(zt,"line");d.setAttribute("x1",String(o)),d.setAttribute("y1",String(r)),d.setAttribute("x2",String(l)),d.setAttribute("y2",String(c)),n.appendChild(d)}return e.append(t,n),{svg:e,outerGroup:n}}createDamageArcSvg(){const e=document.createElementNS(zt,"svg");e.setAttribute("viewBox","0 0 220 220"),e.setAttribute("class","bk-dmg-arc-svg");const t=document.createElementNS(zt,"defs"),i=document.createElementNS(zt,"linearGradient");i.setAttribute("id","bk-dmg-arc-grad"),i.setAttribute("x1","0%"),i.setAttribute("y1","0%"),i.setAttribute("x2","100%"),i.setAttribute("y2","0%");const n=[["0%","#ff3b47","0"],["30%","#ff3b47","0.85"],["50%","#ff5a64","1"],["70%","#ff3b47","0.85"],["100%","#ff3b47","0"]];for(const[r,l,c]of n){const d=document.createElementNS(zt,"stop");d.setAttribute("offset",r),d.setAttribute("stop-color",l),d.setAttribute("stop-opacity",c),i.appendChild(d)}t.appendChild(i),e.appendChild(t);const s=document.createElementNS(zt,"path");s.setAttribute("d","M 64 29 A 96 96 0 0 1 156 29 L 151 37 A 88 88 0 0 0 69 37 Z"),s.setAttribute("fill","url(#bk-dmg-arc-grad)"),e.appendChild(s);const o=document.createElementNS(zt,"path");return o.setAttribute("d","M 105 18 L 110 11 L 115 18 Z"),o.setAttribute("fill","#ff3b47"),e.appendChild(o),e}buildRadarElement(){const e=document.createElement("div");e.className="bk-radar-wrap";const t=document.createElement("div");t.className="bk-radar-panel";const i=document.createElementNS(zt,"svg");i.setAttribute("viewBox",`0 0 ${Kt} ${Kt}`),i.setAttribute("class","bk-radar-svg");const n=document.createElementNS(zt,"defs"),s=document.createElementNS(zt,"clipPath");s.setAttribute("id","bk-radar-clip");const o=document.createElementNS(zt,"polygon");o.setAttribute("points",`1,1 ${Kt-1},1 ${Kt-1},${Kt-13} ${Kt-13},${Kt-1} 1,${Kt-1}`),s.appendChild(o),n.appendChild(s);const r=document.createElementNS(zt,"radialGradient");r.setAttribute("id","bk-radar-fov-grad"),r.setAttribute("cx","50%"),r.setAttribute("cy","100%"),r.setAttribute("r","100%");const l=[["0%","#58c4ff","0.32"],["58%","#58c4ff","0.1"],["100%","#58c4ff","0"]];for(const[x,y,E]of l){const b=document.createElementNS(zt,"stop");b.setAttribute("offset",x),b.setAttribute("stop-color",y),b.setAttribute("stop-opacity",E),r.appendChild(b)}n.appendChild(r),i.appendChild(n);const c=document.createElementNS(zt,"g");c.setAttribute("clip-path","url(#bk-radar-clip)"),c.setAttribute("class","bk-radar-grid");for(let x=23;x<Kt;x+=24){const y=document.createElementNS(zt,"line");y.setAttribute("x1","0"),y.setAttribute("y1",String(x)),y.setAttribute("x2",String(Kt)),y.setAttribute("y2",String(x));const E=document.createElementNS(zt,"line");E.setAttribute("x1",String(x)),E.setAttribute("y1","0"),E.setAttribute("x2",String(x)),E.setAttribute("y2",String(Kt)),c.append(y,E)}for(const x of[31,58]){const y=document.createElementNS(zt,"circle");y.setAttribute("cx",String(ci)),y.setAttribute("cy",String(ci)),y.setAttribute("r",String(x)),y.setAttribute("class","bk-radar-ring"),c.appendChild(y)}i.appendChild(c);const d=document.createElementNS(zt,"g");d.setAttribute("clip-path","url(#bk-radar-clip)");const h=document.createElementNS(zt,"g");h.setAttribute("class","bk-radar-world"),h.innerHTML=`
      <!-- Compound footprint & perimeter blast walls (44m x 44m) -->
      <rect x="-22" y="-22" width="44" height="44" fill="rgba(46, 76, 108, 0.16)" stroke="rgba(218, 234, 248, 0.54)" stroke-width="0.85" />

      <!-- West angled shipping container (-14.6, 1.4, 2.52x10.4, yaw -0.24rad -> +13.75deg SVG) -->
      <g transform="translate(-14.6 1.4) rotate(13.75)">
        <rect x="-1.26" y="-5.2" width="2.52" height="10.4" fill="rgba(128, 154, 178, 0.32)" stroke="rgba(218, 234, 248, 0.68)" stroke-width="0.34" />
      </g>

      <!-- East open walk-through breach tunnel container (13.2, 1.0, 2.62x11.0) -->
      <rect x="11.9" y="-4.5" width="2.62" height="11.0" fill="rgba(54, 96, 134, 0.2)" />
      <line x1="11.96" y1="-4.5" x2="11.96" y2="6.5" stroke="rgba(218, 234, 248, 0.72)" stroke-width="0.38" />
      <line x1="14.44" y1="-4.5" x2="14.44" y2="6.5" stroke="rgba(218, 234, 248, 0.72)" stroke-width="0.38" />

      <!-- West-Center Breach Room (x [-6.2,-2.8], z [-2.4,+2.8]) -->
      <rect x="-6.2" y="-2.4" width="3.4" height="5.2" fill="rgba(96, 128, 158, 0.14)" />
      <path d="M -6.2 -2.4 L -6.2 2.8 M -6.2 2.8 L -5.3 2.8 M -3.75 2.8 L -2.8 2.8 M -2.8 -2.4 L -2.8 -0.9 M -2.8 1.1 L -2.8 2.8 M -6.2 -2.4 L -5.35 -2.4 M -3.55 -2.4 L -2.8 -2.4"
            fill="none" stroke="rgba(224, 238, 250, 0.78)" stroke-width="0.36" stroke-linecap="square" />
      <line x1="-2.8" y1="-0.9" x2="-2.8" y2="1.1" stroke="rgba(88, 196, 255, 0.5)" stroke-width="0.22" stroke-dasharray="0.45 0.3" />

      <!-- East-Center Killhouse Room (x [3.2,8.4], z [-3.2,+2.6]) -->
      <rect x="3.2" y="-3.2" width="5.2" height="5.8" fill="rgba(96, 128, 158, 0.14)" />
      <path d="M 3.2 -3.2 L 3.2 -1.2 M 3.2 0.9 L 3.2 2.6 M 3.2 -3.2 L 4.8 -3.2 M 6.6 -3.2 L 8.4 -3.2 M 8.4 -3.2 L 8.4 -1.4 M 8.4 0.5 L 8.4 2.6 M 3.2 2.6 L 5.4 2.6"
            fill="none" stroke="rgba(224, 238, 250, 0.78)" stroke-width="0.36" stroke-linecap="square" />
      <line x1="3.2" y1="-1.2" x2="3.2" y2="0.9" stroke="rgba(88, 196, 255, 0.5)" stroke-width="0.22" stroke-dasharray="0.45 0.3" />

      <!-- Northern Backline Partitions -->
      <path d="M -9.8 -14.4 L -4.0 -14.4 M 4.0 -14.8 L 9.6 -14.8 L 9.6 -11.6 M -2.2 -16.8 L 2.2 -16.8"
            fill="none" stroke="rgba(218, 234, 248, 0.72)" stroke-width="0.38" stroke-linecap="square" />

      <!-- Tactical Concrete Jersey Barriers -->
      <g fill="rgba(196, 214, 232, 0.45)">
        <rect x="-4.8" y="8.88" width="2.6" height="0.64" transform="rotate(-9.2 -3.5 9.2)" />
        <rect x="3.1" y="10.08" width="2.6" height="0.64" transform="rotate(12.6 4.4 10.4)" />
        <rect x="0.7" y="5.08" width="2.6" height="0.64" transform="rotate(8.0 2.0 5.4)" />
        <rect x="-10.1" y="6.48" width="2.6" height="0.64" transform="rotate(-19.5 -8.8 6.8)" />
        <rect x="-5.7" y="-11.12" width="2.6" height="0.64" transform="rotate(9.2 -4.4 -10.8)" />
        <rect x="3.5" y="-10.72" width="2.6" height="0.64" transform="rotate(-11.5 4.8 -10.4)" />
        <rect x="-17.7" y="-5.52" width="2.6" height="0.64" transform="rotate(-24.0 -16.4 -5.2)" />
        <rect x="15.3" y="-10.12" width="2.6" height="0.64" transform="rotate(19.5 16.6 -9.8)" />
      </g>

      <!-- Elevated Steel Tactical Catwalk Bridge (z = -7.2, span 25m) & North Stairs -->
      <rect x="-12.5" y="-8.5" width="25.0" height="2.6" fill="rgba(88, 196, 255, 0.18)" stroke="rgba(88, 196, 255, 0.56)" stroke-width="0.28" />
      <rect x="-12.55" y="-13.0" width="1.5" height="4.5" fill="rgba(88, 196, 255, 0.14)" stroke="rgba(88, 196, 255, 0.45)" stroke-width="0.22" stroke-dasharray="0.5 0.4" />
      <rect x="11.05" y="-13.0" width="1.5" height="4.5" fill="rgba(88, 196, 255, 0.14)" stroke="rgba(88, 196, 255, 0.45)" stroke-width="0.22" stroke-dasharray="0.5 0.4" />
    `,d.appendChild(h),i.appendChild(d);const u=document.createElementNS(zt,"path");u.setAttribute("d",`M ${ci} ${ci} L ${ci-31} ${ci-42} A 52 52 0 0 1 ${ci+31} ${ci-42} Z`),u.setAttribute("fill","url(#bk-radar-fov-grad)"),u.setAttribute("clip-path","url(#bk-radar-clip)"),i.appendChild(u);const f=document.createElementNS(zt,"g");f.setAttribute("class","bk-radar-pings"),i.appendChild(f);const g=document.createElementNS(zt,"polygon");g.setAttribute("points",`${ci},${ci-6.5} ${ci+4.8},${ci+5} ${ci},${ci+2.3} ${ci-4.8},${ci+5}`),g.setAttribute("class","bk-radar-player"),i.appendChild(g);const v=document.createElementNS(zt,"polygon");v.setAttribute("points",`0.5,0.5 ${Kt-.5},0.5 ${Kt-.5},${Kt-12.5} ${Kt-12.5},${Kt-.5} 0.5,${Kt-.5}`),v.setAttribute("class","bk-radar-border"),i.appendChild(v);const m=document.createElementNS(zt,"path");m.setAttribute("d",`M 0.5 9 L 0.5 0.5 L 9 0.5 M ${Kt-.5} ${Kt-18} L ${Kt-.5} ${Kt-12.5} L ${Kt-12.5} ${Kt-.5} L ${Kt-18} ${Kt-.5}`),m.setAttribute("class","bk-radar-corner-accent"),i.appendChild(m),t.appendChild(i);const p=document.createElement("span");p.className="bk-radar-north",p.textContent="N",t.appendChild(p);const M=document.createElement("div");return M.className="bk-radar-footer",M.innerHTML='<span>SEC-04</span><span class="bk-radar-foot-sep">//</span><span>KILLHOUSE</span>',e.append(t,M),{wrap:e,worldGroup:h,pingsGroup:f,northEl:p}}buildStartOverlay(){const e=document.createElement("div");return e.className="bk-overlay bk-overlay-start",e.innerHTML=`
      <div class="bk-briefing-panel bk-glass bk-brackets">
        <div class="bk-briefing-eyebrow">
          <span class="bk-live-dot"></span>
          <span>NIGHT OPS // CQB KILLHOUSE // SECTOR 04</span>
        </div>
        <h1 class="bk-briefing-title">BLACKOUT <span class="bk-slash">//</span> KILLHOUSE</h1>
        <div class="bk-briefing-subtitle">TACTICAL CQB VERTICAL SLICE</div>
        <div class="bk-hairline"></div>
        <div class="bk-controls-grid">
          <div class="bk-control-row"><kbd>WASD</kbd><span>MOVE</span></div>
          <div class="bk-control-row"><kbd>LMB</kbd><span>FIRE</span></div>
          <div class="bk-control-row"><kbd>SHIFT</kbd><span>SPRINT</span></div>
          <div class="bk-control-row"><kbd>RMB</kbd><span>ADS OPTIC</span></div>
          <div class="bk-control-row"><kbd>Q / E</kbd><span>LEAN PEEK</span></div>
          <div class="bk-control-row"><kbd>SHIFT (ADS)</kbd><span>STEADY BREATH</span></div>
          <div class="bk-control-row"><kbd>SPACE</kbd><span>JUMP / VAULT</span></div>
          <div class="bk-control-row"><kbd>C</kbd><span>CROUCH / SLIDE</span></div>
          <div class="bk-control-row"><kbd>R</kbd><span>RELOAD</span></div>
          <div class="bk-control-row"><kbd>1 / 2</kbd><span>WEAPONS</span></div>
          <div class="bk-control-row"><kbd>B</kbd><span>FIRE MODE</span></div>
          <div class="bk-control-row"><kbd>M / ESC</kbd><span>MUTE / PAUSE</span></div>
        </div>
        <div class="bk-briefing-actions">
          <button type="button" class="bk-btn bk-btn-primary" data-action="deploy">
            DEPLOY TO KILLHOUSE
          </button>
          <span class="bk-briefing-hint">POINTER LOCK ENGAGES ON DEPLOY</span>
        </div>
      </div>
    `,this.bindButton(e.querySelector('[data-action="deploy"]'),"deploy"),e}buildPauseOverlay(){const e=document.createElement("div");return e.className="bk-overlay bk-overlay-modal",e.innerHTML=`
      <div class="bk-modal-card bk-glass bk-brackets">
        <div class="bk-modal-eyebrow">COMMS STANDBY</div>
        <h2 class="bk-modal-title">OPERATION PAUSED</h2>
        <div class="bk-pause-meta">WAVE 01 // SCORE 0</div>
        <div class="bk-hairline"></div>
        <div class="bk-modal-actions">
          <button type="button" class="bk-btn bk-btn-primary" data-action="resume">RESUME</button>
          <button type="button" class="bk-btn" data-action="restart">RESTART</button>
          <button type="button" class="bk-btn" data-action="mute">TOGGLE AUDIO  [ON]</button>
        </div>
      </div>
    `,this.bindButton(e.querySelector('[data-action="resume"]'),"resume"),this.bindButton(e.querySelector('[data-action="restart"]'),"restart"),this.bindButton(e.querySelector('[data-action="mute"]'),"mute"),e}buildDeadOverlay(){const e=document.createElement("div");return e.className="bk-overlay bk-overlay-dead",e.innerHTML=`
      <div class="bk-dead-card bk-glass bk-brackets">
        <div class="bk-dead-eyebrow">SIGNAL LOST // EXTRACTION FAILED</div>
        <h2 class="bk-dead-title">KIA <span class="bk-slash-red">//</span> OPERATOR DOWN</h2>
        <div class="bk-hairline"></div>
        <div class="bk-aar-grid">
          <div class="bk-aar-cell">
            <span class="bk-micro-label">WAVE</span>
            <span class="bk-aar-val" data-stat="wave">01</span>
          </div>
          <div class="bk-aar-cell">
            <span class="bk-micro-label">KILLS</span>
            <span class="bk-aar-val" data-stat="kills">0</span>
          </div>
          <div class="bk-aar-cell">
            <span class="bk-micro-label">HEADSHOTS</span>
            <span class="bk-aar-val" data-stat="headshots">0</span>
          </div>
          <div class="bk-aar-cell">
            <span class="bk-micro-label">SCORE</span>
            <span class="bk-aar-val bk-accent-cyan" data-stat="score">0</span>
          </div>
        </div>
        <div class="bk-modal-actions">
          <button type="button" class="bk-btn bk-btn-danger" data-action="restart">REDEPLOY</button>
        </div>
      </div>
    `,this.bindButton(e.querySelector('[data-action="restart"]'),"restart"),e}static headshotIconSvg(){return`<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <circle cx="8" cy="8" r="4.5"></circle>
      <line x1="8" y1="1.5" x2="8" y2="4.2"></line>
      <line x1="8" y1="11.8" x2="8" y2="14.5"></line>
      <line x1="1.5" y1="8" x2="4.2" y2="8"></line>
      <line x1="11.8" y1="8" x2="14.5" y2="8"></line>
      <circle cx="8" cy="8" r="1.1" fill="currentColor" stroke="none"></circle>
    </svg>`}static buildStyles(){return`
      .bk-hud-root {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 20;
        overflow: hidden;
        color: #eef4fa;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        font-variant-numeric: tabular-nums;
        -webkit-font-smoothing: antialiased;
      }

      .bk-hud-live {
        position: absolute;
        inset: 0;
        pointer-events: none;
        transition: opacity 200ms ease;
      }
      .bk-hud-live.is-hidden {
        opacity: 0;
      }

      .bk-glass {
        background: rgba(10, 14, 20, 0.56);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        border: 1px solid rgba(255, 255, 255, 0.12);
      }

      .bk-brackets {
        position: relative;
      }
      .bk-brackets::before,
      .bk-brackets::after {
        content: '';
        position: absolute;
        width: 7px;
        height: 7px;
        pointer-events: none;
      }
      .bk-brackets::before {
        top: -1px;
        left: -1px;
        border-top: 1.5px solid rgba(238, 244, 250, 0.52);
        border-left: 1.5px solid rgba(238, 244, 250, 0.52);
      }
      .bk-brackets::after {
        bottom: -1px;
        right: -1px;
        border-bottom: 1.5px solid rgba(88, 196, 255, 0.55);
        border-right: 1.5px solid rgba(88, 196, 255, 0.55);
      }

      .bk-slash {
        color: #58c4ff;
        opacity: 0.78;
        margin: 0 4px;
      }
      .bk-slash-red {
        color: #ff3b47;
        margin: 0 5px;
      }
      .bk-accent-cyan {
        color: #58c4ff;
      }
      .bk-micro-label {
        font-size: 9px;
        font-weight: 600;
        color: #8ea3b8;
        letter-spacing: 0.16em;
      }
      .bk-hairline {
        height: 1px;
        width: 100%;
        background: linear-gradient(90deg, rgba(255,255,255,0.2), rgba(255,255,255,0.06));
        margin: 16px 0;
      }

      /* Peripheral hit / low-HP radial vignette */
      .bk-hud-vignette {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(
          ellipse at center,
          rgba(255, 32, 48, 0) 54%,
          rgba(215, 22, 36, 0.42) 86%,
          rgba(160, 12, 22, 0.72) 100%
        );
        transition: opacity 60ms linear;
      }

      /* --- TOP-CENTER COMPASS & WAVE PILL --- */
      .bk-top-center {
        position: absolute;
        top: 14px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }

      .bk-compass-shell {
        position: relative;
        width: ${Rl+72}px;
        padding: 3px 36px 5px;
        display: flex;
        flex-direction: column;
        align-items: center;
        background: radial-gradient(
          ellipse at 50% 0%,
          rgba(5, 9, 15, 0.58) 0%,
          rgba(5, 9, 15, 0.22) 48%,
          transparent 74%
        );
      }

      .bk-compass-chevron {
        width: 0;
        height: 0;
        border-left: 4px solid transparent;
        border-right: 4px solid transparent;
        border-top: 5px solid #58c4ff;
        margin-bottom: 2px;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.9));
      }

      .bk-compass-mask {
        position: relative;
        width: ${Rl}px;
        height: 24px;
        overflow: hidden;
        mask-image: linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%);
        -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%);
        border-top: 1px solid rgba(255, 255, 255, 0.14);
      }

      .bk-compass-track {
        position: relative;
        height: 100%;
        will-change: transform;
      }

      .bk-compass-mark {
        position: absolute;
        top: 0;
        transform: translateX(-50%);
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .bk-compass-tick {
        display: block;
        width: 1px;
        background: rgba(238, 244, 250, 0.35);
      }
      .bk-compass-tick.is-minor {
        height: 3px;
        opacity: 0.4;
      }
      .bk-compass-tick.is-major {
        height: 5px;
        background: rgba(238, 244, 250, 0.65);
      }
      .bk-compass-tick.is-cardinal {
        height: 6px;
        width: 1.5px;
        background: #eef4fa;
      }

      .bk-compass-label {
        margin-top: 2px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.88);
      }
      .bk-compass-label.is-north {
        color: #58c4ff;
      }
      .bk-compass-label.is-cardinal {
        color: #eef4fa;
      }
      .bk-compass-label.is-inter {
        font-size: 9.5px;
        font-weight: 600;
        color: rgba(220, 234, 248, 0.94);
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.94), 0 0 2px rgba(0, 0, 0, 0.85);
      }
      .bk-compass-deg {
        margin-top: 3px;
        font-size: 8.5px;
        font-weight: 600;
        color: rgba(220, 234, 248, 0.88);
        letter-spacing: 0.04em;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.95), 0 0 2px rgba(0, 0, 0, 0.82);
      }

      .bk-compass-heading {
        margin-top: -2px;
        padding: 1px 7px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.1em;
        color: #eef4fa;
        background: rgba(10, 14, 20, 0.68);
        border: 1px solid rgba(255, 255, 255, 0.14);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
      }

      .bk-wave-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 3px 11px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.15em;
        color: #d6e2ee;
      }
      .bk-wave-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #ff3b47;
        box-shadow: 0 0 6px rgba(255, 59, 71, 0.85);
      }
      .bk-wave-dot.is-clear {
        background: #58c4ff;
        box-shadow: 0 0 6px rgba(88, 196, 255, 0.85);
      }
      .bk-wave-hostiles {
        color: #eef4fa;
      }

      /* --- CENTER RETICLE & COMBAT FEEDBACK --- */
      .bk-center-anchor {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        pointer-events: none;
      }

      .bk-crosshair {
        position: absolute;
        top: 0;
        left: 0;
        will-change: opacity;
      }
      .bk-ch-bar {
        position: absolute;
        top: 0;
        left: 0;
        background: rgba(246, 250, 255, 0.98);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.86), 0 1px 2px rgba(0, 0, 0, 0.72);
        will-change: transform;
      }
      .bk-ch-v {
        width: 2px;
        height: 10px;
      }
      .bk-ch-h {
        width: 10px;
        height: 2px;
      }
      .bk-ch-dot {
        position: absolute;
        top: 0;
        left: 0;
        width: 2px;
        height: 2px;
        transform: translate(-50%, -50%);
        background: rgba(246, 250, 255, 0.96);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.86);
      }

      /* Reload progress ring */
      .bk-reload-ring-wrap {
        position: absolute;
        top: 0;
        left: 0;
        transform: translate(-50%, -50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        opacity: 0;
        transition: opacity 110ms ease;
      }
      .bk-reload-ring-wrap.is-visible {
        opacity: 1;
      }
      .bk-reload-svg {
        width: 44px;
        height: 44px;
        transform: rotate(-90deg);
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.75));
      }
      .bk-reload-bg {
        fill: none;
        stroke: rgba(10, 14, 20, 0.55);
        stroke-width: 2.2;
      }
      .bk-reload-fg {
        fill: none;
        stroke: #eef4fa;
        stroke-width: 1.85;
        stroke-linecap: butt;
      }
      .bk-reload-ring-label {
        position: absolute;
        top: 50px;
        font-size: 8.5px;
        font-weight: 600;
        letter-spacing: 0.2em;
        color: #d4e3f0;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
        white-space: nowrap;
      }

      /* Hitmarker X */
      .bk-hitmarker-svg {
        position: absolute;
        top: 0;
        left: 0;
        width: 44px;
        height: 44px;
        transform: translate(-50%, -50%);
        will-change: transform, opacity;
        filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.85));
      }
      .bk-hm-inner line {
        stroke: #eef4fa;
        stroke-width: 1.85;
        stroke-linecap: square;
      }
      .bk-hm-outer line {
        stroke: #ff3b47;
        stroke-width: 1.85;
        stroke-linecap: square;
      }
      .bk-hitmarker-svg.is-critical .bk-hm-inner line {
        stroke: #ff3b47;
      }

      /* Directional damage arc */
      .bk-dmg-arc-wrap {
        position: absolute;
        top: 0;
        left: 0;
        width: 220px;
        height: 220px;
        transform: translate(-50%, -50%);
        opacity: 0;
        will-change: transform, opacity;
      }
      .bk-dmg-arc-svg {
        width: 100%;
        height: 100%;
        filter: drop-shadow(0 0 6px rgba(255, 59, 71, 0.55));
      }

      /* --- UPPER-THIRD WAVE / EVENT BANNER --- */
      .bk-banner {
        position: absolute;
        top: 102px;
        left: 50%;
        transform: translate(-50%, -10px);
        display: flex;
        align-items: center;
        gap: 14px;
        opacity: 0;
        transition: opacity 240ms ease, transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1);
        pointer-events: none;
      }
      .bk-banner.is-visible {
        opacity: 1;
        transform: translate(-50%, 0);
      }
      .bk-banner-rule {
        width: 46px;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(88, 196, 255, 0.72), transparent);
      }
      .bk-banner-body {
        text-align: center;
        padding: 6px 18px;
        background: linear-gradient(
          90deg,
          rgba(10, 14, 20, 0) 0%,
          rgba(10, 14, 20, 0.64) 22%,
          rgba(10, 14, 20, 0.64) 78%,
          rgba(10, 14, 20, 0) 100%
        );
      }
      .bk-banner-title {
        font-size: 16px;
        font-weight: 700;
        letter-spacing: 0.24em;
        color: #eef4fa;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.9);
      }
      .bk-banner-subtitle {
        margin-top: 3px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.2em;
        color: #58c4ff;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
      }

      /* --- TOP-RIGHT PERF & KILL FEED --- */
      .bk-top-right {
        position: absolute;
        top: 16px;
        right: 24px;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 10px;
      }
      .bk-perf-row {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 10px;
        font-weight: 500;
        letter-spacing: 0.1em;
        color: rgba(188, 206, 224, 0.72);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.85);
      }
      .bk-perf-sep {
        opacity: 0.35;
      }
      .bk-perf-audio.is-muted {
        color: #f5a623;
      }

      .bk-killfeed {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 4px;
      }
      .bk-kf-item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 9px;
        font-size: 10.5px;
        font-weight: 600;
        letter-spacing: 0.1em;
        border-right: 2px solid rgba(88, 196, 255, 0.65);
        transform: translateX(16px);
        opacity: 0;
        transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 180ms ease;
      }
      .bk-kf-item.is-shown {
        transform: translateX(0);
        opacity: 1;
      }
      .bk-kf-killer {
        color: #eef4fa;
      }
      .bk-kf-killer.is-you {
        color: #58c4ff;
      }
      .bk-kf-weapon {
        font-size: 9.5px;
        font-weight: 500;
        color: #8ea3b8;
      }
      .bk-kf-hs {
        display: inline-flex;
        align-items: center;
        color: #ff3b47;
      }
      .bk-kf-victim {
        color: #f2cfd2;
      }

      /* --- BOTTOM-LEFT OPERATOR VITALS --- */
      .bk-vitals {
        position: absolute;
        bottom: 24px;
        left: 28px;
        width: 226px;
        padding: 10px 13px 9px;
        border-left: 2px solid rgba(238, 244, 250, 0.55);
      }
      .bk-vitals-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        margin-bottom: 6px;
      }
      .bk-stance-wrap {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .bk-stance-dot {
        width: 5px;
        height: 5px;
        background: #8ea3b8;
      }
      .bk-stance-dot.is-crouch {
        background: #eef4fa;
      }
      .bk-stance-dot.is-slide {
        background: #58c4ff;
        box-shadow: 0 0 6px rgba(88, 196, 255, 0.9);
      }
      .bk-stance-badge {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.16em;
        color: #c2d2e2;
      }
      .bk-stance-badge.is-slide {
        color: #58c4ff;
      }

      .bk-hp-readout {
        display: inline-flex;
        align-items: baseline;
        gap: 4px;
      }
      .bk-hp-val {
        font-size: 20px;
        font-weight: 700;
        line-height: 1;
        color: #eef4fa;
        letter-spacing: 0.04em;
      }
      .bk-hp-val.is-warn {
        color: #f5a623;
      }
      .bk-hp-val.is-crit {
        color: #ff3b47;
        animation: bk-pulse-crit 0.72s ease-in-out infinite;
      }
      .bk-hp-max {
        font-size: 10px;
        font-weight: 500;
        color: #8ea3b8;
        letter-spacing: 0.06em;
      }

      .bk-hp-bar-shell {
        position: relative;
        height: 6px;
        margin-bottom: 8px;
      }
      .bk-hp-trail {
        position: absolute;
        inset: 0;
        background: rgba(245, 166, 35, 0.36);
        transform-origin: left center;
        transform: scaleX(1);
        pointer-events: none;
      }
      .bk-hp-segments {
        position: relative;
        display: grid;
        grid-template-columns: repeat(${Zo}, 1fr);
        gap: 2.5px;
        height: 100%;
      }
      .bk-hp-seg {
        background: rgba(255, 255, 255, 0.11);
        overflow: hidden;
      }
      .bk-hp-seg-fill {
        width: 100%;
        height: 100%;
        background: #eef4fa;
        transform-origin: left center;
        transform: scaleX(1);
        transition: background-color 140ms ease;
      }
      .bk-hp-seg-fill.is-warn {
        background: #f5a623;
      }
      .bk-hp-seg-fill.is-crit {
        background: #ff3b47;
        animation: bk-pulse-crit 0.72s ease-in-out infinite;
      }

      .bk-vitals-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 5px;
        border-top: 1px solid rgba(255, 255, 255, 0.09);
      }
      .bk-meta-pair {
        display: inline-flex;
        align-items: baseline;
        gap: 6px;
      }
      .bk-meta-val {
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.08em;
        color: #eef4fa;
      }

      /* --- BOTTOM-RIGHT WEAPON & AMMO CARD --- */
      .bk-weapon-wrap {
        position: absolute;
        bottom: 24px;
        right: 28px;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 6px;
      }

      .bk-reload-prompt {
        padding: 3px 9px;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.16em;
        color: #f5a623;
        border-color: rgba(245, 166, 35, 0.42);
        opacity: 0;
        transform: translateY(4px);
        transition: opacity 150ms ease, transform 150ms ease;
      }
      .bk-reload-prompt.is-visible {
        opacity: 1;
        transform: translateY(0);
      }
      .bk-reload-prompt.is-empty {
        color: #ff3b47;
        border-color: rgba(255, 59, 71, 0.5);
      }

      .bk-weapon-card {
        min-width: 248px;
        padding: 10px 14px 9px;
        text-align: right;
        border-right: 2px solid rgba(88, 196, 255, 0.65);
      }

      .bk-weapon-header {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        margin-bottom: 4px;
      }
      .bk-firemode-pill {
        padding: 1px 6px;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: #8ea3b8;
        border: 1px solid rgba(255, 255, 255, 0.18);
      }
      .bk-firemode-pill.is-auto {
        color: #58c4ff;
        border-color: rgba(88, 196, 255, 0.45);
        background: rgba(88, 196, 255, 0.08);
      }
      .bk-weapon-caliber {
        font-size: 9.5px;
        font-weight: 600;
        color: #8ea3b8;
        letter-spacing: 0.12em;
      }
      .bk-weapon-name {
        font-size: 11px;
        font-weight: 700;
        color: #eef4fa;
        letter-spacing: 0.14em;
      }

      .bk-ammo-row {
        display: flex;
        align-items: baseline;
        justify-content: flex-end;
        gap: 7px;
        margin: 2px 0 8px;
      }
      .bk-ammo-mag {
        font-size: 34px;
        font-weight: 700;
        line-height: 0.95;
        letter-spacing: 0.02em;
        color: #eef4fa;
        text-shadow: 0 2px 6px rgba(0, 0, 0, 0.7);
      }
      .bk-ammo-mag.is-low {
        color: #f5a623;
        animation: bk-pulse-warn 0.95s ease-in-out infinite;
      }
      .bk-ammo-mag.is-empty {
        color: #ff3b47;
        animation: bk-pulse-crit 0.65s ease-in-out infinite;
      }
      .bk-ammo-div {
        font-size: 18px;
        font-weight: 300;
        color: rgba(142, 163, 184, 0.45);
      }
      .bk-ammo-reserve {
        font-size: 16px;
        font-weight: 600;
        color: #8ea3b8;
        letter-spacing: 0.05em;
      }

      .bk-weapon-slots {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        padding-top: 6px;
        border-top: 1px solid rgba(255, 255, 255, 0.09);
      }
      .bk-slot-tab {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.12em;
        color: rgba(142, 163, 184, 0.56);
        padding-bottom: 2px;
        border-bottom: 1.5px solid transparent;
        transition: color 140ms ease, border-color 140ms ease;
      }
      .bk-slot-tab.is-active {
        color: #eef4fa;
        border-bottom-color: #58c4ff;
      }
      .bk-slot-key {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 14px;
        height: 14px;
        font-size: 9px;
        font-weight: 700;
        border: 1px solid rgba(255, 255, 255, 0.22);
        color: #8ea3b8;
      }
      .bk-slot-tab.is-active .bk-slot-key {
        border-color: rgba(88, 196, 255, 0.7);
        color: #58c4ff;
      }

      /* --- CINEMATIC OVERLAYS --- */
      .bk-overlay {
        position: absolute;
        inset: 0;
        display: none;
        align-items: center;
        justify-content: center;
        pointer-events: auto;
        z-index: 30;
      }
      .bk-overlay.is-open {
        display: flex;
      }

      .bk-overlay-start {
        background:
          radial-gradient(ellipse at 50% 45%, rgba(12, 18, 28, 0.34) 0%, rgba(5, 8, 13, 0.82) 100%);
        backdrop-filter: blur(3px);
        -webkit-backdrop-filter: blur(3px);
      }

      .bk-briefing-panel {
        width: min(604px, 92vw);
        padding: 30px 34px 26px;
        background: rgba(9, 13, 19, 0.76);
        border: 1px solid rgba(255, 255, 255, 0.15);
      }
      .bk-briefing-eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.2em;
        color: #8ea3b8;
        margin-bottom: 10px;
      }
      .bk-live-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #58c4ff;
        box-shadow: 0 0 8px rgba(88, 196, 255, 0.9);
      }
      .bk-briefing-title {
        font-size: clamp(26px, 4vw, 36px);
        font-weight: 800;
        letter-spacing: 0.16em;
        line-height: 1.08;
        color: #eef4fa;
        text-shadow: 0 2px 14px rgba(0, 0, 0, 0.75);
      }
      .bk-briefing-subtitle {
        margin-top: 6px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.24em;
        color: #58c4ff;
      }

      .bk-controls-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 9px 24px;
        margin-bottom: 22px;
      }
      .bk-control-row {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.13em;
        color: #c7d6e5;
        white-space: nowrap;
      }
      .bk-control-row kbd {
        min-width: 86px;
        flex-shrink: 0;
        white-space: nowrap;
        padding: 3px 7px;
        text-align: center;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: #eef4fa;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.2);
      }

      .bk-briefing-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
      }
      .bk-briefing-hint {
        font-size: 9.5px;
        font-weight: 500;
        letter-spacing: 0.16em;
        color: #8ea3b8;
      }

      /* Pause modal */
      .bk-overlay-modal {
        background: rgba(5, 8, 13, 0.56);
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
      }
      .bk-modal-card {
        width: min(360px, 88vw);
        padding: 26px 28px;
        background: rgba(10, 14, 20, 0.78);
      }
      .bk-modal-eyebrow {
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.2em;
        color: #58c4ff;
        margin-bottom: 5px;
      }
      .bk-modal-title {
        font-size: 20px;
        font-weight: 700;
        letter-spacing: 0.18em;
        color: #eef4fa;
      }
      .bk-pause-meta {
        margin-top: 6px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 10.5px;
        color: #8ea3b8;
        letter-spacing: 0.12em;
      }
      .bk-modal-actions {
        display: flex;
        flex-direction: column;
        gap: 9px;
      }

      /* KIA overlay */
      .bk-overlay-dead {
        background:
          radial-gradient(ellipse at center, rgba(40, 8, 12, 0.42) 0%, rgba(7, 5, 8, 0.88) 100%);
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
      }
      .bk-dead-card {
        width: min(460px, 90vw);
        padding: 28px 32px;
        background: rgba(12, 11, 15, 0.82);
        border: 1px solid rgba(255, 59, 71, 0.32);
      }
      .bk-dead-eyebrow {
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.2em;
        color: #ff3b47;
        margin-bottom: 6px;
      }
      .bk-dead-title {
        font-size: clamp(22px, 3.6vw, 28px);
        font-weight: 800;
        letter-spacing: 0.16em;
        color: #eef4fa;
      }
      .bk-aar-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
        margin-bottom: 22px;
      }
      .bk-aar-cell {
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding: 10px 8px;
        background: rgba(255, 255, 255, 0.035);
        border: 1px solid rgba(255, 255, 255, 0.08);
        text-align: center;
      }
      .bk-aar-val {
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 18px;
        font-weight: 700;
        color: #eef4fa;
        letter-spacing: 0.04em;
      }

      /* Tactical buttons */
      .bk-btn {
        cursor: pointer;
        pointer-events: auto;
        appearance: none;
        padding: 11px 22px;
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: #eef4fa;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.2);
        transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, transform 90ms ease;
      }
      .bk-btn:hover {
        background: rgba(255, 255, 255, 0.13);
        border-color: rgba(238, 244, 250, 0.55);
      }
      .bk-btn:active {
        transform: translateY(1px);
      }
      .bk-btn-primary {
        background: rgba(88, 196, 255, 0.16);
        border-color: rgba(88, 196, 255, 0.72);
        color: #eef4fa;
      }
      .bk-btn-primary:hover {
        background: rgba(88, 196, 255, 0.28);
        border-color: #58c4ff;
      }
      .bk-btn-danger {
        background: rgba(255, 59, 71, 0.18);
        border-color: rgba(255, 59, 71, 0.72);
        color: #eef4fa;
      }
      .bk-btn-danger:hover {
        background: rgba(255, 59, 71, 0.32);
        border-color: #ff3b47;
      }

      /* --- TOP-LEFT FROSTED BLUEPRINT TACTICAL RADAR --- */
      .bk-radar-wrap {
        position: absolute;
        top: 16px;
        left: 24px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
      }
      .bk-radar-panel {
        position: relative;
        width: ${Kt}px;
        height: ${Kt}px;
        background: rgba(8, 12, 18, 0.56);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        clip-path: polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%);
        overflow: hidden;
      }
      .bk-radar-svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      .bk-radar-grid line {
        stroke: rgba(142, 163, 184, 0.11);
        stroke-width: 0.75;
      }
      .bk-radar-ring {
        fill: none;
        stroke: rgba(142, 163, 184, 0.16);
        stroke-width: 0.75;
        stroke-dasharray: 2.5 3.5;
      }
      .bk-radar-player {
        fill: #58c4ff;
        stroke: rgba(6, 10, 16, 0.92);
        stroke-width: 1.25;
        stroke-linejoin: miter;
        filter: drop-shadow(0 0 3px rgba(88, 196, 255, 0.75));
      }
      .bk-radar-ping-core {
        fill: #ff3b47;
        stroke: rgba(10, 8, 12, 0.85);
        stroke-width: 0.9;
        filter: drop-shadow(0 0 4px rgba(255, 59, 71, 0.95));
      }
      .bk-radar-ping-ring {
        fill: none;
        stroke: #ff4c58;
        stroke-width: 1.25;
      }
      .bk-radar-border {
        fill: none;
        stroke: rgba(255, 255, 255, 0.16);
        stroke-width: 1;
      }
      .bk-radar-corner-accent {
        fill: none;
        stroke: rgba(88, 196, 255, 0.72);
        stroke-width: 1.5;
      }
      .bk-radar-north {
        position: absolute;
        top: 0;
        left: 0;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 9px;
        font-weight: 800;
        line-height: 1;
        letter-spacing: 0.04em;
        color: #58c4ff;
        padding: 1px 3px;
        background: rgba(6, 10, 16, 0.82);
        border: 1px solid rgba(88, 196, 255, 0.42);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.95);
        will-change: transform;
      }
      .bk-radar-footer {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 8.5px;
        font-weight: 600;
        letter-spacing: 0.16em;
        color: rgba(188, 206, 224, 0.72);
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.92);
        padding-left: 2px;
      }
      .bk-radar-foot-sep {
        color: #58c4ff;
        opacity: 0.7;
      }

      /* --- CONTEXTUAL TACTICAL PROMPTS & KINETIC SCORE POPUPS --- */
      .bk-vault-prompt,
      .bk-steady-pill {
        position: absolute;
        left: 0;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transition: opacity 130ms ease, transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .bk-vault-prompt {
        top: 64px;
        padding: 3px 9px 3px 7px;
        border-left: 2px solid #58c4ff;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.18em;
        color: #eef4fa;
        transform: translate(-50%, 4px);
      }
      .bk-vault-prompt.is-visible {
        opacity: 1;
        transform: translate(-50%, 0);
      }
      .bk-vault-prompt kbd {
        padding: 1px 5px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #58c4ff;
        background: rgba(88, 196, 255, 0.12);
        border: 1px solid rgba(88, 196, 255, 0.45);
      }

      .bk-steady-pill {
        top: 84px;
        padding: 2px 8px;
        border-color: rgba(88, 196, 255, 0.48);
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.22em;
        color: #58c4ff;
        transform: translate(-50%, 3px);
      }
      .bk-steady-pill.is-visible {
        opacity: 1;
        transform: translate(-50%, 0);
      }
      .bk-steady-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: #58c4ff;
        box-shadow: 0 0 6px rgba(88, 196, 255, 0.95);
      }

      .bk-score-popups {
        position: absolute;
        left: 76px;
        top: -22px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
        pointer-events: none;
      }
      .bk-score-popup {
        display: inline-flex;
        align-items: baseline;
        gap: 7px;
        padding: 2px 8px 2px 7px;
        border-left: 2px solid rgba(238, 244, 250, 0.72);
        background: linear-gradient(90deg, rgba(8, 12, 18, 0.64) 0%, rgba(8, 12, 18, 0) 100%);
        white-space: nowrap;
        will-change: transform, opacity;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
      }
      .bk-score-popup .bk-sp-pts {
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 13.5px;
        font-weight: 800;
        letter-spacing: 0.05em;
        color: #eef4fa;
      }
      .bk-score-popup .bk-sp-lbl {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.16em;
        color: #c6d6e6;
      }
      .bk-score-popup.is-critical {
        border-left-color: #ff3b47;
        background: linear-gradient(90deg, rgba(28, 10, 14, 0.72) 0%, rgba(10, 12, 18, 0) 100%);
      }
      .bk-score-popup.is-critical .bk-sp-pts {
        color: #ffc845;
        text-shadow: 0 0 8px rgba(255, 200, 69, 0.55), 0 1px 4px rgba(0, 0, 0, 0.95);
      }
      .bk-score-popup.is-critical .bk-sp-lbl {
        color: #ff5b66;
      }

      /* Contextual lean micro-badge beside stance */
      .bk-lean-badge {
        display: none;
        padding: 1px 5px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #58c4ff;
        background: rgba(88, 196, 255, 0.12);
        border: 1px solid rgba(88, 196, 255, 0.42);
      }
      .bk-lean-badge.is-visible {
        display: inline-block;
      }

      @keyframes bk-pulse-warn {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.62; }
      }
      @keyframes bk-pulse-crit {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.42; }
      }
    `}}const Zd=33.5,$x=22,Qx=[[0,-22,44.8,.9,0,"rgba(175,198,220,0.42)"],[0,22,44.8,.9,0,"rgba(175,198,220,0.42)"],[-22,0,.9,44.8,0,"rgba(175,198,220,0.42)"],[22,0,.9,44.8,0,"rgba(175,198,220,0.42)"],[-13.4,-2.5,2.6,11.4,.24,"rgba(128,156,120,0.52)"],[13.8,-1.6,2.7,11.8,0,"rgba(92,136,178,0.52)"],[0,-7.2,22,2.4,0,"rgba(218,175,78,0.28)"],[-4.5,.2,3.6,5.4,0,"rgba(164,184,206,0.34)"],[5.8,-.3,5.4,6,0,"rgba(164,184,206,0.34)"],[-3.5,9.2,2.6,.7,.16,"rgba(232,190,72,0.55)"],[4.4,10.4,2.6,.7,-.22,"rgba(232,190,72,0.55)"],[2,5.4,2.6,.7,-.14,"rgba(232,190,72,0.55)"],[-8.8,6.8,2.6,.7,.34,"rgba(232,190,72,0.55)"],[-4.4,-10.8,2.6,.7,-.16,"rgba(232,190,72,0.55)"],[4.8,-10.4,2.6,.7,.2,"rgba(232,190,72,0.55)"]];class jx{container;webglCanvas;compCanvas;ctx;raycaster=new Zc;tmpDir=new T;tmpTarget=new T;recorder=null;chunks=[];active=!1;finished=!1;elapsed=0;recordedFrames=0;startPerfMs=0;hitmarkerTimer=0;hitmarkerHeadshot=!1;hitmarkerKilled=!1;killFeed=[];radarPings=[];scorePopups=[];bannerTitle="";bannerSub="";bannerTimer=0;currentChapterLabel="01 // RAIN-SLICKED KILLHOUSE & PBR";slidePressed=!1;slideReleased=!1;vaultPressed=!1;semiToggled=!1;semiShotCount=0;semiTapTimer=0;reloadTriggered=!1;swappedToM19=!1;m19ShotTimer=0;swappedBackToM4=!1;autoRestored=!1;report={status:"running",durationSec:0,recordedFrames:0,fileSizeBytes:0,mimeType:"",downloadTriggered:!1,tests:{sprinted:!1,crouchSlid:!1,vaultedCover:!1,leanedLeft:!1,leanedRight:!1,adsAimed:!1,steadyBreathUsed:!1,fireModeToggled:!1,reloadedWeapon:!1,swappedToM19:!1,swappedBackToM4A1:!1,m4a1ShotsFired:0,m19ShotsFired:0,enemyHits:0,kills:0,headshots:0,damageTaken:!1,radarPingsObserved:0},allCoreFeaturesVerified:!1};constructor(e,t){this.container=e,this.webglCanvas=t,this.compCanvas=document.createElement("canvas"),this.compCanvas.width=1280,this.compCanvas.height=720;const i=this.compCanvas.getContext("2d");if(!i)throw new Error("Failed to create 2D compositing canvas for ShowcaseRecorder");this.ctx=i}isActive(){return this.active}isFinished(){return this.finished}start(e){if(!this.active){this.active=!0,this.finished=!1,this.elapsed=0,this.recordedFrames=0,this.chunks=[],this.startPerfMs=performance.now(),this.report.status="running",this.publishReport();try{const i=[...this.compCanvas.captureStream(30).getVideoTracks()],n=e.getAudioStream();if(n)for(const l of n.getAudioTracks())i.push(l);const s=new MediaStream(i),o=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm;codecs=vp9","video/webm"];let r="";for(const l of o)if(typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported(l)){r=l;break}this.report.mimeType=r||"video/webm",this.recorder=new MediaRecorder(s,r?{mimeType:r,videoBitsPerSecond:75e5,audioBitsPerSecond:128e3}:{videoBitsPerSecond:75e5}),this.recorder.ondataavailable=l=>{l.data&&l.data.size>0&&this.chunks.push(l.data)},this.recorder.onstop=()=>{const l=new Blob(this.chunks,{type:this.report.mimeType});this.report.fileSizeBytes=l.size,this.report.durationSec=Number(this.elapsed.toFixed(2)),this.report.recordedFrames=this.recordedFrames;const c=this.report.tests;this.report.allCoreFeaturesVerified=c.sprinted&&c.crouchSlid&&c.vaultedCover&&c.leanedLeft&&c.leanedRight&&c.adsAimed&&c.steadyBreathUsed&&c.fireModeToggled&&c.reloadedWeapon&&c.swappedToM19&&c.swappedBackToM4A1&&c.m4a1ShotsFired>0&&c.m19ShotsFired>0&&c.enemyHits>0;const d=URL.createObjectURL(l),h=document.createElement("a");h.href=d,h.download="blackout-killhouse-gameplay.webm",h.style.display="none",document.body.appendChild(h),h.click(),document.body.removeChild(h),setTimeout(()=>URL.revokeObjectURL(d),15e3),this.report.downloadTriggered=!0,this.report.status="completed",this.finished=!0,this.publishReport()},this.recorder.start(250)}catch(t){this.report.status="error",this.report.errorMessage=t instanceof Error?t.message:String(t),this.publishReport()}}}recordShot(e){this.active&&(e==="m4a1"?this.report.tests.m4a1ShotsFired+=1:this.report.tests.m19ShotsFired+=1)}recordHit(e,t){this.active&&(this.report.tests.enemyHits+=1,t&&(this.report.tests.kills+=1),t&&e&&(this.report.tests.headshots+=1),this.hitmarkerTimer=t?.24:.16,this.hitmarkerHeadshot=e,this.hitmarkerKilled=t)}recordKillFeed(e){this.active&&(this.killFeed.unshift(e),this.killFeed.length>4&&this.killFeed.pop())}recordScorePopup(e,t,i){this.active&&(this.scorePopups.push({points:e,label:t,critical:i,createdAt:performance.now()}),this.scorePopups.length>3&&this.scorePopups.shift())}recordRadarPing(e){this.active&&(this.report.tests.radarPingsObserved+=1,this.radarPings.push(e),this.radarPings.length>18&&this.radarPings.shift())}recordBanner(e,t,i=2.8){this.bannerTitle=e,this.bannerSub=t,this.bannerTimer=i}stepDirector(e,t,i,n,s,o){if(!this.active)return{lookDeltaX:0,lookDeltaY:0};this.elapsed+=e;const r=this.elapsed,l=t.getSnapshot(),c=i.getHUDState();l.isSprinting&&(this.report.tests.sprinted=!0),l.stance==="sliding"&&(this.report.tests.crouchSlid=!0),l.isVaulting&&(this.report.tests.vaultedCover=!0),(l.leanAmount??0)<-.35&&(this.report.tests.leanedLeft=!0),(l.leanAmount??0)>.35&&(this.report.tests.leanedRight=!0),c.adsFactor>.75&&(this.report.tests.adsAimed=!0),l.isHoldingBreath&&(this.report.tests.steadyBreathUsed=!0),c.isReloading&&(this.report.tests.reloadedWeapon=!0),l.health<l.maxHealth&&(this.report.tests.damageTaken=!0),t.clampMinHealth(32);const d=(v,m,p,M,x)=>{t.setVirtualKey("KeyW",v),t.setVirtualKey("KeyS",m),t.setVirtualKey("KeyA",p),t.setVirtualKey("KeyD",M),t.setVirtualKey("ShiftLeft",x)},h=(v,m)=>{t.setVirtualKey("KeyQ",v),t.setVirtualKey("KeyE",m)};let u={lookDeltaX:0,lookDeltaY:0};const f=v=>{const m=n.getActiveTargets();let p=null,M=null;for(const x of m){const y=v?x.headPos:x.chestPos,E=l.eyePosition.distanceTo(y);(!M||E<M.dist)&&(M={aim:y,dist:E,id:x.id}),this.tmpDir.subVectors(y,l.eyePosition).normalize(),this.raycaster.set(l.eyePosition,this.tmpDir),this.raycaster.near=.25,this.raycaster.far=Math.max(.5,E-.35),this.raycaster.intersectObjects(s,!1).length===0&&(!p||E<p.dist)&&(p={aim:y,dist:E,id:x.id})}return{visible:p,fallback:M}},g=(v,m)=>{const p=new T(0,0,-1).applyEuler(new Ii(l.pitch,l.yaw,0,"YXZ"));return this.tmpDir.subVectors(v,l.eyePosition).normalize(),p.dot(this.tmpDir)>Math.cos(m)};if(r<2.6){this.currentChapterLabel="01 // PROCEDURAL PBR KILLHOUSE & VOLUMETRIC LIGHTING",d(!1,!1,!1,!1,!1),h(!1,!1),o.setADS(!1),o.setTriggerDown(!1);const v=Math.sin((r-1.1)/1.5*Math.PI*.65)*6.5;this.tmpTarget.set(v,2,-4),u=t.steerLookToward(this.tmpTarget,1.4,e)}else if(r<6){this.currentChapterLabel="02 // TACTICAL SPRINT & CROUCH-SLIDE",h(!1,!1),o.setADS(!1),o.setTriggerDown(!1);const v=this.tmpTarget.set(2.05,1.32,5.8);u=t.steerLookToward(v,3.5,e);const m=Math.hypot(l.position.x-2.05,l.position.z-5.4);r<4.35&&m>1.8?(d(!0,!1,!1,!1,!0),r>3.75&&!this.slidePressed&&(this.slidePressed=!0,t.setVirtualKey("KeyC",!0))):(this.slidePressed&&!this.slideReleased&&(this.slideReleased=!0,t.setVirtualKey("KeyC",!1)),r>5.05&&l.stance==="crouching"&&(t.setVirtualKey("KeyC",!0),t.setVirtualKey("KeyC",!1)),d(m>1.15,!1,!1,!1,!1))}else if(r<9.2)if(this.currentChapterLabel="03 // COVER VAULT / MANTLE [SPACE]",h(!1,!1),o.setADS(!1),o.setTriggerDown(!1),l.stance==="crouching"&&(t.setVirtualKey("KeyC",!0),t.setVirtualKey("KeyC",!1)),this.vaultPressed){t.setVirtualKey("Space",!1);const v=this.tmpTarget.set(.2,1.45,-4);u=t.steerLookToward(v,2.8,e),d(l.position.z>3.5,!1,l.position.x>.6,!1,!1)}else{const v=this.tmpTarget.set(1.9,1.25,.5);u=t.steerLookToward(v,4.5,e),d(!0,!1,!1,!1,!1),(l.canVault||r>7.45)&&(this.vaultPressed=!0,t.setVirtualKey("Space",!0))}else if(r<13.5){this.currentChapterLabel="04 // WALL-SAFE Q/E TACTICAL LEAN & HIPFIRE",o.setADS(!1),d(!1,!1,!1,!1,!1);const{visible:v,fallback:m}=f(!1),p=v??m;p&&(u=t.steerLookToward(p.aim,4.2,e)),r<11.4?(h(!1,!0),o.setTriggerDown(!!(v&&g(v.aim,.14)&&r>9.75&&r<10.9))):(h(!0,!1),o.setTriggerDown(!!(v&&g(v.aim,.14)&&r>12&&r<12.9)))}else if(r<19.8){this.currentChapterLabel="05 // EOTECH EXPS3 ADS • STEADY BREATH • HEADSHOTS",h(!1,!1),o.setADS(!0);const{visible:v,fallback:m}=f(!0);if(v){d(!1,!1,!1,!1,!0),u=t.steerLookToward(v.aim,5.2,e);const p=g(v.aim,.08);o.setTriggerDown(p&&c.adsFactor>.72)}else{o.setTriggerDown(!1);const p=l.position.x>.2,M=l.position.x<-.4,x=l.position.z>2;d(x,!1,p,M,!1),m&&(u=t.steerLookToward(m.aim,3.8,e))}}else if(r<23.8){this.currentChapterLabel="06 // SEMI FIRE MODE [B] & 3-STAGE RELOAD [R]",h(!1,!1),d(!1,!1,!1,!1,!1),this.semiToggled||(this.semiToggled=!0,o.toggleFireMode(),this.report.tests.fireModeToggled=!0);const{visible:v,fallback:m}=f(!1);(v??m)&&(u=t.steerLookToward((v??m).aim,3.6,e)),r<21.35?(o.setADS(!1),this.semiTapTimer-=e,this.semiTapTimer<=0&&this.semiShotCount<4?(this.semiTapTimer=.28,this.semiShotCount+=1,o.setTriggerDown(!0)):o.setTriggerDown(!1)):(o.setTriggerDown(!1),o.setADS(!1),this.reloadTriggered||(this.reloadTriggered=!0,o.triggerReload()))}else if(r<29.2){this.currentChapterLabel="07 // M19 TACTICAL SIDEARM & TRITIUM 3-DOT ADS",h(!1,!1),this.swappedToM19||(this.swappedToM19=!0,o.setTriggerDown(!1),o.setADS(!1),o.switchWeapon("m19"),this.report.tests.swappedToM19=!0);const{visible:v,fallback:m}=f(!0),p=v??m;p&&(u=t.steerLookToward(p.aim,4.6,e)),r<25.1?(d(!1,!1,!1,!1,!1),o.setADS(!1),o.setTriggerDown(!1)):(o.setADS(!0),v?(d(!1,!1,!1,!1,!1),this.m19ShotTimer-=e,this.m19ShotTimer<=0&&g(v.aim,.11)?(this.m19ShotTimer=.24,o.setTriggerDown(!0)):o.setTriggerDown(!1)):(d(l.position.z>.5,!1,l.position.x>.2,l.position.x<-.4,!1),o.setTriggerDown(!1)))}else if(r<Zd){this.currentChapterLabel="08 // M4A1 FULL-AUTO CQB SWEEP & SPATIAL AUDIO",h(!1,!1),this.swappedBackToM4||(this.swappedBackToM4=!0,o.setTriggerDown(!1),o.setADS(!1),o.switchWeapon("m4a1"),this.report.tests.swappedBackToM4A1=!0),!this.autoRestored&&r>29.9&&c.id==="m4a1"&&c.fireMode!=="AUTO"&&(this.autoRestored=!0,o.toggleFireMode());const{visible:v,fallback:m}=f(!1);v&&r<32.3?(o.setADS(r>30.4&&r<31.8),d(!1,!1,!1,!1,!1),u=t.steerLookToward(v.aim,4.8,e),o.setTriggerDown(g(v.aim,.13)&&r>29.85)):m&&r<32.3?(o.setADS(!1),o.setTriggerDown(!1),u=t.steerLookToward(m.aim,3.6,e),d(!0,!1,!1,!1,!1)):(o.setADS(!1),o.setTriggerDown(!1),d(!1,!1,!1,!1,!1),this.tmpTarget.set(0,1.85,-8),u=t.steerLookToward(this.tmpTarget,2.2,e))}else o.setTriggerDown(!1),o.setADS(!1),d(!1,!1,!1,!1,!1),h(!1,!1),t.setVirtualKey("Space",!1),t.setVirtualKey("KeyC",!1),this.stop();return this.hitmarkerTimer>0&&(this.hitmarkerTimer=Math.max(0,this.hitmarkerTimer-e)),this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-e)),u}captureFrame(e,t,i){if(!this.active)return;const n=this.ctx,s=this.compCanvas.width,o=this.compCanvas.height;n.drawImage(this.webglCanvas,0,0,s,o),this.drawTacticalRadar(n,e),this.drawCompassAndWave(n,s,e,i),this.drawCenterCombatReticle(n,s,o,e,t),this.drawVitalsCard(n,o,e,i),this.drawWeaponCard(n,s,o,t),this.drawKillFeedAndPerf(n,s,i),this.drawBanner(n,s),this.drawShowcaseChapterBar(n,s,o),this.recordedFrames+=1}drawTacticalRadar(e,t){const l=59.84/$x;e.save(),e.beginPath(),e.moveTo(18,18),e.lineTo(154,18),e.lineTo(154,140),e.lineTo(140,154),e.lineTo(18,154),e.closePath(),e.fillStyle="rgba(8, 12, 18, 0.64)",e.fill(),e.strokeStyle="rgba(180, 210, 238, 0.22)",e.lineWidth=1,e.stroke(),e.clip(),e.strokeStyle="rgba(130, 170, 210, 0.08)";for(let f=1;f<4;f++)e.beginPath(),e.moveTo(18+136*f/4,18),e.lineTo(18+136*f/4,154),e.moveTo(18,18+136*f/4),e.lineTo(154,18+136*f/4),e.stroke();e.save(),e.translate(86,86),e.rotate(t.yaw);for(const[f,g,v,m,p,M]of Qx){const x=(f-t.position.x)*l,y=(g-t.position.z)*l;e.save(),e.translate(x,y),e.rotate(-p),e.fillStyle=M,e.fillRect(-v*l*.5,-m*l*.5,v*l,m*l),e.restore()}const c=performance.now();for(let f=this.radarPings.length-1;f>=0;f--){const g=this.radarPings[f],v=(c-g.timestamp)/1e3;if(v>2.6){this.radarPings.splice(f,1);continue}const m=Math.max(0,1-v/2.6),p=(g.x-t.position.x)*l,M=(g.z-t.position.z)*l;e.fillStyle=`rgba(255, 59, 71, ${m.toFixed(2)})`,e.beginPath(),e.arc(p,M,3.6,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(255, 59, 71, ${(m*.65).toFixed(2)})`,e.lineWidth=1.2,e.beginPath(),e.arc(p,M,4+v%.8*11,0,Math.PI*2),e.stroke()}e.restore();const d=e.createRadialGradient(86,86,2,86,86,48);d.addColorStop(0,"rgba(88, 196, 255, 0.30)"),d.addColorStop(1,"rgba(88, 196, 255, 0.0)"),e.fillStyle=d,e.beginPath(),e.moveTo(86,86),e.arc(86,86,48,-Math.PI*.5-.55,-Math.PI*.5+.55),e.closePath(),e.fill(),e.fillStyle="#6fd3ff",e.beginPath(),e.moveTo(86,80),e.lineTo(86+4.5,86+4.5),e.lineTo(86,88),e.lineTo(86-4.5,86+4.5),e.closePath(),e.fill();const h=86+Math.sin(t.yaw)*56,u=86-Math.cos(t.yaw)*56;e.fillStyle="rgba(10, 15, 22, 0.85)",e.fillRect(h-7,u-7,14,14),e.fillStyle="#eef4fa",e.font="bold 9px monospace",e.textAlign="center",e.textBaseline="middle",e.fillText("N",h,u+.5),e.restore(),e.fillStyle="rgba(176, 198, 220, 0.72)",e.font="600 9px monospace",e.textAlign="left",e.fillText("SEC-04 // KILLHOUSE",20,166)}drawCompassAndWave(e,t,i,n){const s=t*.5,o=e.createRadialGradient(s,0,10,s,10,260);o.addColorStop(0,"rgba(5, 9, 15, 0.62)"),o.addColorStop(1,"rgba(5, 9, 15, 0.0)"),e.fillStyle=o,e.fillRect(s-260,0,520,68);const r=(-i.yaw*180/Math.PI%360+360)%360,l=2.6;e.save(),e.beginPath(),e.rect(s-170,10,340,26),e.clip();const c={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};e.textAlign="center",e.textBaseline="middle";for(let h=-180;h<=540;h+=15){let u=h-r;for(;u>180;)u-=360;for(;u<-180;)u+=360;if(Math.abs(u)>70)continue;const f=s+u*l,g=(h%360+360)%360,v=Math.max(0,1-Math.abs(u)/68),m=c[g];e.fillStyle=m?`rgba(240, 246, 255, ${(.95*v).toFixed(2)})`:`rgba(195, 214, 234, ${(.78*v).toFixed(2)})`,e.font=m?"bold 11px monospace":"10px monospace",e.fillText(m??String(g).padStart(3,"0"),f,26)}e.restore(),e.fillStyle="#58c4ff",e.beginPath(),e.moveTo(s,17),e.lineTo(s-4,11),e.lineTo(s+4,11),e.closePath(),e.fill(),e.fillStyle="rgba(10, 14, 20, 0.72)",e.fillRect(s-19,36,38,16),e.strokeStyle="rgba(255,255,255,0.16)",e.strokeRect(s-19,36,38,16),e.fillStyle="#eef4fa",e.font="bold 10px monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(String(Math.round(r)%360).padStart(3,"0"),s,44.5);const d=194;e.fillStyle="rgba(10, 14, 20, 0.68)",e.fillRect(s-d*.5,58,d,20),e.strokeStyle="rgba(255,255,255,0.14)",e.strokeRect(s-d*.5,58,d,20),e.fillStyle="#ff3b47",e.beginPath(),e.arc(s-d*.5+12,68,3,0,Math.PI*2),e.fill(),e.fillStyle="#e8f0f8",e.font="bold 10px monospace",e.fillText(`WAVE ${String(n.wave).padStart(2,"0")}  //  HOSTILES: ${String(n.enemiesRemaining).padStart(2,"0")}`,s+6,68.5)}drawCenterCombatReticle(e,t,i,n,s){const o=t*.5,r=i*.5,l=Math.max(0,1-Math.max(0,(s.adsFactor-.15)/.5));if(l>.02){const h=Math.min(42,Math.max(5.5,5.5+s.spread*190+n.moveSpeedRatio*10)),u=10;e.save(),e.globalAlpha=l;const f=(g,v,m,p)=>{e.fillStyle="rgba(0,0,0,0.82)",e.fillRect(g-1,v-1,m+2,p+2),e.fillStyle="#f4f8ff",e.fillRect(g,v,m,p)};f(o-1,r-h-u,2,u),f(o-1,r+h,2,u),f(o-h-u,r-1,u,2),f(o+h,r-1,u,2),f(o-1,r-1,2,2),e.restore()}if(s.isReloading&&(e.save(),e.strokeStyle="rgba(255,255,255,0.20)",e.lineWidth=2.2,e.beginPath(),e.arc(o,r,20,0,Math.PI*2),e.stroke(),e.strokeStyle="#58c4ff",e.beginPath(),e.arc(o,r,20,-Math.PI*.5,-Math.PI*.5+s.reloadProgress*Math.PI*2),e.stroke(),e.fillStyle="#dce8f5",e.font="bold 9px monospace",e.textAlign="center",e.fillText("RELOADING",o,r+33),e.restore()),this.hitmarkerTimer>0){const h=Math.min(1,this.hitmarkerTimer/.14),u=this.hitmarkerHeadshot||this.hitmarkerKilled;e.save(),e.strokeStyle=u?`rgba(255, 56, 68, ${h.toFixed(2)})`:`rgba(248, 252, 255, ${h.toFixed(2)})`,e.lineWidth=u?2.4:1.9;for(const[f,g]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.beginPath(),e.moveTo(o+f*5,r+g*5),e.lineTo(o+f*(u?14:11),r+g*(u?14:11)),e.stroke();e.restore()}const c=performance.now();let d=0;for(let h=this.scorePopups.length-1;h>=0;h--){const u=this.scorePopups[h],f=(c-u.createdAt)/1e3;if(f>1.45){this.scorePopups.splice(h,1);continue}const g=f<.15?f/.15:Math.max(0,1-(f-.85)/.6),v=r-12-f*18-d*20;e.save(),e.globalAlpha=g,e.font="bold 12px monospace",e.textAlign="left",e.fillStyle=u.critical?"#f5b841":"#eef4fa",e.fillText(`+${u.points}`,o+44,v),e.fillStyle=u.critical?"#ff4a56":"#a8bdd2",e.font="bold 10px monospace",e.fillText(u.label,o+84,v),e.restore(),d+=1}if(n.canVault&&!n.isVaulting?this.drawPill(e,o,r+54,"[SPACE]  VAULT COVER","#58c4ff"):s.adsFactor>.72&&n.isHoldingBreath&&this.drawPill(e,o,r+94,"STEADY BREATH","#58c4ff"),n.lastDamageSourcePos&&n.damageFlash>.05){const h=n.lastDamageSourcePos.x-n.position.x,u=n.lastDamageSourcePos.z-n.position.z,g=Math.atan2(h,-u)+n.yaw;e.save(),e.translate(o,r),e.rotate(g),e.strokeStyle=`rgba(255, 48, 60, ${Math.min(.92,n.damageFlash*1.1).toFixed(2)})`,e.lineWidth=5,e.beginPath(),e.arc(0,0,88,-Math.PI*.5-.34,-Math.PI*.5+.34),e.stroke(),e.restore()}}drawPill(e,t,i,n,s){e.save(),e.font="bold 10px monospace";const o=e.measureText(n).width+20;e.fillStyle="rgba(10, 15, 22, 0.72)",e.fillRect(t-o*.5,i-10,o,20),e.strokeStyle=s,e.lineWidth=1,e.strokeRect(t-o*.5,i-10,o,20),e.fillStyle="#eef4fa",e.textAlign="center",e.textBaseline="middle",e.fillText(n,t,i+.5),e.restore()}drawVitalsCard(e,t,i,n){const o=t-92,r=224,l=70;e.fillStyle="rgba(10, 14, 20, 0.64)",e.fillRect(22,o,r,l),e.strokeStyle="rgba(255,255,255,0.14)",e.strokeRect(22,o,r,l),e.strokeStyle="#58c4ff",e.lineWidth=1.5,e.beginPath(),e.moveTo(22,o+10),e.lineTo(22,o),e.lineTo(32,o),e.moveTo(22+r-10,o+l),e.lineTo(22+r,o+l),e.lineTo(22+r,o+l-10),e.stroke();const c=i.isVaulting?"VAULT":i.stance==="sliding"?"SLIDE":i.stance==="crouching"?"CROUCH":i.isSprinting?"SPRINT":"STAND",d=i.leanAmount??0,h=d<-.25?"  |  LEAN L":d>.25?"  |  LEAN R":"";e.fillStyle="#a9bed4",e.font="bold 10px monospace",e.textAlign="left",e.fillText(`▪ ${c}${h}`,34,o+20);const u=Math.ceil(i.health);e.textAlign="right",e.fillStyle=u<=35?"#ff3b47":u<=60?"#f5a623":"#f2f7fc",e.font="bold 18px monospace",e.fillText(`${u}`,22+r-42,o+22),e.fillStyle="#7e93a8",e.font="10px monospace",e.fillText(`/${i.maxHealth}`,22+r-12,o+22);const f=10,g=34,v=o+32,m=(r-24-(f-1)*3)/f,p=Math.ceil(i.health/i.maxHealth*f);for(let M=0;M<f;M++)e.fillStyle=M<p?u<=35?"#ff3b47":u<=60?"#f5a623":"#eef5fc":"rgba(255,255,255,0.12)",e.fillRect(g+M*(m+3),v,m,6);e.textAlign="left",e.fillStyle="#8fa4b9",e.font="bold 10px monospace",e.fillText(`SCORE ${String(n.score).padStart(5,"0")}`,34,o+57),e.textAlign="right",e.fillText(`STREAK ${String(n.streak).padStart(2,"0")}`,22+r-12,o+57)}drawWeaponCard(e,t,i,n){const r=t-266-22,l=i-84-22;e.fillStyle="rgba(10, 14, 20, 0.66)",e.fillRect(r,l,266,84),e.strokeStyle="rgba(255,255,255,0.14)",e.strokeRect(r,l,266,84),e.strokeStyle="#58c4ff",e.strokeRect(r+12,l+10,40,15),e.fillStyle="#7cd2ff",e.font="bold 9px monospace",e.textAlign="center",e.fillText(n.fireMode,r+32,l+20),e.textAlign="right",e.fillStyle="#8fa4b9",e.font="9px monospace",e.fillText(n.caliber,r+266-110,l+20),e.fillStyle="#eef5fc",e.font="bold 11px monospace",e.fillText(n.name,r+266-12,l+20);const c=n.ammoInMag<=Math.ceil(n.magSize*.25);e.fillStyle=n.ammoInMag===0?"#ff3b47":c?"#f5a623":"#ffffff",e.font="bold 30px monospace",e.fillText(String(n.ammoInMag).padStart(2,"0"),r+266-68,l+55),e.fillStyle="#8fa4b9",e.font="14px monospace",e.fillText(`/ ${n.ammoReserve}`,r+266-12,l+53);const d=(h,u,f)=>{e.fillStyle=f?"rgba(88,196,255,0.18)":"rgba(255,255,255,0.04)",e.fillRect(h,l+63,56,15),e.strokeStyle=f?"#58c4ff":"rgba(255,255,255,0.14)",e.strokeRect(h,l+63,56,15),e.fillStyle=f?"#eef5fc":"#7b8fa3",e.font="bold 9px monospace",e.textAlign="center",e.fillText(u,h+28,l+73.5)};d(r+266-130,"1 M4A1",n.id==="m4a1"),d(r+266-68,"2 M19",n.id==="m19")}drawKillFeedAndPerf(e,t,i){const n=String(Math.floor(this.elapsed/60)).padStart(2,"0"),s=String(Math.floor(this.elapsed%60)).padStart(2,"0");e.textAlign="right",e.font="bold 10px monospace",e.fillStyle="#ff4350",e.fillText(`● REC ${n}:${s}`,t-130,24),e.fillStyle="rgba(200, 218, 236, 0.78)",e.fillText(`${i.fps} FPS | AUDIO ON`,t-20,24);const o=performance.now();let r=0;for(let l=0;l<this.killFeed.length;l++){const c=this.killFeed[l],d=(o-c.timestamp)/1e3;if(d>5)continue;const h=Math.max(0,1-Math.max(0,d-4)),u=38+r*24,f=`${c.killer}  [${c.weapon}]  ${c.headshot?"⌖ ":""}${c.victim}`;e.save(),e.globalAlpha=h,e.font="bold 10px monospace";const g=e.measureText(f).width+20;e.fillStyle="rgba(10, 14, 20, 0.68)",e.fillRect(t-20-g,u,g,20),e.fillStyle=c.headshot?"#ff4856":"#58c4ff",e.fillRect(t-22,u,2,20),e.fillStyle="#eaf2fa",e.textAlign="right",e.fillText(f,t-28,u+13.5),e.restore(),r+=1}}drawBanner(e,t){if(this.bannerTimer<=0||!this.bannerTitle)return;const i=Math.min(1,this.bannerTimer*1.4),n=t*.5;e.save(),e.globalAlpha=i,e.fillStyle="rgba(10, 15, 22, 0.62)",e.fillRect(n-140,96,280,44),e.fillStyle="#eef5fc",e.font="bold 16px monospace",e.textAlign="center",e.fillText(this.bannerTitle,n,115),e.fillStyle="#7bc8ff",e.font="bold 10px monospace",e.fillText(this.bannerSub,n,131),e.restore()}drawShowcaseChapterBar(e,t,i){const n=t*.5,s=i-30,o=`LIVE TEST  //  ${this.currentChapterLabel}`;e.save(),e.font="bold 11px monospace";const r=Math.max(360,e.measureText(o).width+36);e.fillStyle="rgba(8, 12, 18, 0.72)",e.fillRect(n-r*.5,s-14,r,24),e.strokeStyle="rgba(88, 196, 255, 0.42)",e.lineWidth=1,e.strokeRect(n-r*.5,s-14,r,24);const l=Math.min(1,this.elapsed/Zd);e.fillStyle="#58c4ff",e.fillRect(n-r*.5,s+8,r*l,2),e.fillStyle="#eef6ff",e.textAlign="center",e.textBaseline="middle",e.fillText(o,n,s-2),e.restore()}stop(){this.active&&(this.active=!1,this.recorder&&this.recorder.state!=="inactive"?this.recorder.stop():(this.report.status="completed",this.finished=!0,this.publishReport()))}publishReport(){this.container.dataset.showcaseReport=JSON.stringify(this.report)}}const tn=74;class Jx{container;renderer;scene;camera;map;post;player;weapons;vfx;enemies;audio;hud;showcase=null;showcaseStartBtn=null;raycaster=new Zc;tmpVecA=new T;tmpVecB=new T;tmpVecC=new T;tmpNormalMatrix=new yt;postState={damageVignette:0,chromaticPulse:0,adsFocus:0,muzzleExposure:0};stats={wave:1,enemiesRemaining:0,enemiesTotalInWave:0,kills:0,headshots:0,score:0,streak:0,fps:60};started=!1;isDead=!1;waveCooldown=-1;killFeedCounter=1;currentFov=tn;qaShot="live";qaMuzzleRefreshTimer=0;rafId=0;lastTime=performance.now();elapsed=0;fpsSamples=0;fpsAccum=0;constructor(e){this.container=e,this.renderer=new u2({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Lt,e.appendChild(this.renderer.domElement),this.scene=new Eu,this.camera=new Zi(tn,window.innerWidth/window.innerHeight,.03,650),this.scene.add(this.camera),this.map=E2(this.scene,this.renderer),this.post=new U2(this.renderer,this.scene,this.camera),this.audio=new Gx,this.player=new _x(this.camera,this.renderer.domElement),this.weapons=new Ex(this.camera),this.vfx=new Fx(this.scene),this.enemies=new Vx(this.scene,this.map),this.hud=new pr(e),this.player.spawn(this.map.playerSpawn.position,this.map.playerSpawn.yaw),this.enemies.startWave(1),this.hud.setOverlayState("start"),this.bindEvents(),this.setupQAHooks();const t=new URLSearchParams(window.location.search),i=t.get("qa");t.get("showcase")==="1"?this.setupShowcaseTrigger():i&&i!=="live"&&this.applyQAShot(i),this.lastTime=performance.now(),this.loop(this.lastTime)}bindEvents(){window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp),window.addEventListener("wheel",this.onWheel,{passive:!0}),window.addEventListener("contextmenu",this.onContextMenu),this.player.onLockChange(e=>{this.qaShot==="live"&&(e?(this.started||(this.started=!0,this.audio.init(),this.audio.resume(),this.audio.playWaveStart(),this.hud.showBanner("WAVE 01","ELIMINATE ALL HOSTILES",3)),this.isDead||this.hud.setOverlayState("playing")):(this.weapons.setTriggerDown(!1),this.weapons.setADS(!1),this.started&&!this.isDead&&this.hud.setOverlayState("paused")))}),this.hud.onAction(e=>{if(this.audio.init(),this.audio.resume(),e==="deploy")this.qaShot!=="live"&&this.applyQAShot("live"),this.started=!0,this.isDead=!1,this.hud.setOverlayState("playing"),this.audio.playWaveStart(),this.hud.showBanner("WAVE 01","ELIMINATE ALL HOSTILES",3),this.player.lock();else if(e==="resume")this.hud.setOverlayState("playing"),this.player.lock();else if(e==="restart")this.restartMatch(),this.player.lock();else if(e==="mute"){const t=!this.audio.isMuted();this.audio.setMuted(t),this.hud.setMuted(t)}})}setupShowcaseTrigger(){this.hud.setOverlayState("start");const e=document.createElement("button");e.id="start-showcase-btn",e.textContent="START LIVE SELF-TEST & RECORD VIDEO",Object.assign(e.style,{position:"fixed",bottom:"28px",left:"50%",transform:"translateX(-50%)",zIndex:"99999",padding:"14px 28px",background:"rgba(18, 124, 198, 0.94)",color:"#ffffff",border:"1px solid #7cd2ff",fontFamily:"monospace",fontSize:"13px",fontWeight:"700",letterSpacing:"0.14em",cursor:"pointer"}),e.addEventListener("click",()=>{e.remove(),this.showcaseStartBtn=null,this.startLiveShowcaseRecording()}),document.body.appendChild(e),this.showcaseStartBtn=e}startLiveShowcaseRecording(){this.audio.init(),this.audio.resume(),this.restartMatch(),this.player.setSimulatedLock(!0),this.hud.setQAVisibility(!0),this.hud.setOverlayState("playing"),this.showcase=new jx(this.container,this.renderer.domElement),this.showcase.recordBanner("WAVE 01","ELIMINATE ALL HOSTILES",2.8),this.showcase.start(this.audio)}restartMatch(){this.qaShot="live",this.player.clearOverridePose(),this.setViewmodelVisible(!0),this.hud.setQAVisibility(!1),this.isDead=!1,this.started=!0,this.waveCooldown=-1,this.stats.wave=1,this.stats.kills=0,this.stats.headshots=0,this.stats.score=0,this.stats.streak=0,this.player.spawn(this.map.playerSpawn.position,this.map.playerSpawn.yaw),this.weapons.resetAmmo(),this.weapons.switchWeapon("m4a1"),this.enemies.reset(),this.enemies.startWave(1),this.hud.setOverlayState("playing"),this.audio.playWaveStart(),this.hud.showBanner("WAVE 01","ELIMINATE ALL HOSTILES",3)}setViewmodelVisible(e){const t=this.camera.getObjectByName("WeaponViewmodelRoot");t&&(t.visible=e)}setupQAHooks(){window.__QA_METRICS__={fps:60,drawCalls:0,triangles:0,enemiesAlive:0,shot:this.qaShot,ready:!0},window.__SET_QA_SHOT__=e=>{this.applyQAShot(e)}}applyQAShot(e){if(this.qaShot=e,this.qaMuzzleRefreshTimer=0,e==="live"){this.player.clearOverridePose(),this.setViewmodelVisible(!0),this.hud.setCrosshairVisible(!0),this.hud.setQAVisibility(!1),this.hud.setOverlayState(this.started?"playing":"start");return}if(e==="title"){this.setViewmodelVisible(!0),this.hud.setCrosshairVisible(!0),this.hud.setQAVisibility(!1),this.hud.setOverlayState("start"),this.player.setOverridePose(new T(0,1.65,16.5),new T(0,1.75,-6)),this.weapons.setQAMode({ads:0,weapon:"m4a1",firingPose:!1}),this.spawnStandardQAEnemies(!1),this.currentFov=tn,this.camera.fov=tn,this.camera.updateProjectionMatrix();return}if(this.hud.setOverlayState("playing"),this.hud.setCrosshairVisible(!0),e==="hipfire")this.hud.setQAVisibility(!0),this.setViewmodelVisible(!0),this.player.setOverridePose(new T(-2.6,1.62,13.8),new T(.4,1.5,-4.5)),this.weapons.setQAMode({ads:0,weapon:"m4a1",firingPose:!1}),this.spawnStandardQAEnemies(!1),this.currentFov=tn,this.camera.fov=tn,this.camera.updateProjectionMatrix();else if(e==="ads"){this.hud.setQAVisibility(!0),this.setViewmodelVisible(!0);const t=new T(-1.5,1.62,8.8),i=new T(.4,1.48,1.6);this.player.setOverridePose(t,i),this.weapons.setQAMode({ads:1,weapon:"m4a1",firingPose:!1}),this.enemies.spawnQAShowcase([{pos:new T(.4,0,1.6),lookAt:t,crouching:!1,firing:!1},{pos:new T(-4.2,0,-2.2),lookAt:t,crouching:!0,firing:!1},{pos:new T(5.6,0,-4),lookAt:t,crouching:!1,firing:!1}]);const n=this.weapons.getTargetFOV(tn);this.currentFov=n,this.camera.fov=n,this.camera.updateProjectionMatrix()}else if(e==="combat"){this.hud.setQAVisibility(!0),this.setViewmodelVisible(!0);const t=new T(-.7,1.62,10.4),i=new T(1.1,1.46,1.4);this.player.setOverridePose(t,i),this.weapons.setQAMode({ads:0,weapon:"m4a1",firingPose:!0}),this.enemies.spawnQAShowcase([{pos:new T(1.1,0,1.4),lookAt:t,crouching:!1,firing:!0},{pos:new T(-2.1,0,-.4),lookAt:t,crouching:!0,firing:!0},{pos:new T(5.8,0,-3.6),lookAt:t,crouching:!1,firing:!1}]),this.currentFov=tn,this.camera.fov=tn,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0);const n=this.weapons.getMuzzleWorldPosition(this.tmpVecA),s=this.tmpVecB.subVectors(i,n).normalize();this.vfx.spawnMuzzlePreview(n,s),this.stats.kills=2,this.stats.headshots=1,this.stats.score=250,this.stats.streak=2,this.hud.showHitmarker(!0,!0,10),this.hud.pushScorePopup(150,"HEADSHOT",!0,10);const o=performance.now();this.hud.pushRadarPing({x:1.1,z:1.4,timestamp:o}),this.hud.pushRadarPing({x:-2.1,z:-.4,timestamp:o}),this.hud.pushKillFeed({id:this.killFeedCounter++,killer:"YOU",victim:"SHADOW-02",weapon:"M4A1 SOPMOD",headshot:!0,timestamp:o}),this.postState.muzzleExposure=.18,this.postState.chromaticPulse=.16}else if(e==="m19"){this.hud.setQAVisibility(!0),this.setViewmodelVisible(!0);const t=this.map.qaAnchors.alley;this.player.setOverridePose(t.position,t.lookAt),this.weapons.setQAMode({ads:0,weapon:"m19",firingPose:!1}),this.enemies.spawnQAShowcase([{pos:new T(-7.4,0,-1.2),lookAt:t.position,crouching:!1,firing:!1}]),this.currentFov=tn,this.camera.fov=tn,this.camera.updateProjectionMatrix()}else if(e==="m19_ads"){this.hud.setQAVisibility(!0),this.setViewmodelVisible(!0);const t=new T(-1.5,1.62,8.8),i=new T(.4,1.48,1.6);this.player.setOverridePose(t,i),this.weapons.setQAMode({ads:1,weapon:"m19",firingPose:!1}),this.enemies.spawnQAShowcase([{pos:new T(.4,0,1.6),lookAt:t,crouching:!1,firing:!1},{pos:new T(5.6,0,-4),lookAt:t,crouching:!1,firing:!1}]);const n=this.weapons.getTargetFOV(tn);this.currentFov=n,this.camera.fov=n,this.camera.updateProjectionMatrix()}else if(e==="enemy_closeup"){this.hud.setQAVisibility(!1),this.hud.setOverlayState("playing"),this.hud.setCrosshairVisible(!1),this.setViewmodelVisible(!1);const t=new T(-1.4,1.48,5.2),i=new T(.45,1.12,1.15);this.player.setOverridePose(t,i),this.enemies.spawnQAShowcase([{pos:new T(-.35,0,1.15),lookAt:new T(2.1,1.38,4.6),crouching:!1,firing:!1},{pos:new T(1.55,0,1.45),lookAt:new T(-2.4,1.12,4.8),crouching:!0,firing:!1}]),this.currentFov=58,this.camera.fov=58,this.camera.updateProjectionMatrix()}else if(e==="vista"){this.hud.setQAVisibility(!1),this.hud.setOverlayState("playing"),this.hud.setCrosshairVisible(!1),this.setViewmodelVisible(!1);const t=this.map.qaAnchors.overview;this.player.setOverridePose(t.position,t.lookAt),this.spawnStandardQAEnemies(!1),this.currentFov=64,this.camera.fov=64,this.camera.updateProjectionMatrix()}else if(e==="alley"){this.hud.setQAVisibility(!1),this.hud.setOverlayState("playing"),this.hud.setCrosshairVisible(!1),this.setViewmodelVisible(!1);const t=this.map.qaAnchors.alley;this.player.setOverridePose(t.position,t.lookAt),this.spawnStandardQAEnemies(!1),this.currentFov=68,this.camera.fov=68,this.camera.updateProjectionMatrix()}}spawnStandardQAEnemies(e){const t=new T(0,1.6,14);this.enemies.spawnQAShowcase([{pos:new T(1.4,0,2.2),lookAt:t,crouching:!1,firing:e},{pos:new T(-4.2,0,-1.8),lookAt:t,crouching:!0,firing:!1},{pos:new T(6.4,0,-4.4),lookAt:t,crouching:!1,firing:!1},{pos:new T(-8.4,0,-6.5),lookAt:t,crouching:!1,firing:!1}])}onResize=()=>{const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.post.resize(e,t)};onContextMenu=e=>{e.preventDefault()};onMouseDown=e=>{!this.player.isLocked()||this.qaShot!=="live"||(this.audio.resume(),e.button===0?this.weapons.setTriggerDown(!0):e.button===2&&this.weapons.setADS(!0))};onMouseUp=e=>{e.button===0?this.weapons.setTriggerDown(!1):e.button===2&&this.weapons.setADS(!1)};onWheel=e=>{if(!this.player.isLocked()||this.qaShot!=="live")return;const i=this.weapons.getHUDState().id==="m4a1"?"m19":"m4a1";Math.abs(e.deltaY)>4&&this.weapons.switchWeapon(i)};onKeyDown=e=>{if(!e.repeat){if(e.code==="KeyM"){const t=!this.audio.isMuted();this.audio.setMuted(t),this.hud.setMuted(t);return}if(!(!this.player.isLocked()||this.qaShot!=="live"))switch(e.code){case"KeyR":this.weapons.triggerReload();break;case"Digit1":this.weapons.switchWeapon("m4a1");break;case"Digit2":this.weapons.switchWeapon("m19");break;case"KeyB":this.weapons.toggleFireMode();break}}};resolvePlayerShot(e){const t=this.weapons.consumeRecoilKick();this.player.applyRecoil(t.pitch,t.yaw),this.player.addTrauma(e.weaponId==="m4a1"?.14:.09),this.postState.muzzleExposure=Math.min(1,this.postState.muzzleExposure+.55),this.postState.chromaticPulse=Math.min(1,this.postState.chromaticPulse+.22),this.raycaster.set(e.origin,e.direction),this.raycaster.near=.05,this.raycaster.far=e.range;const i=this.raycaster.intersectObjects(this.map.shootableMeshes,!1),n=this.enemies.getHitboxMeshes(),s=n.length>0?this.raycaster.intersectObjects(n,!1):[],o=i.length>0?i[0]:null,r=s.length>0?s[0]:null;let l=null;if(r&&(!o||r.distance<=o.distance)){const c=r.object.userData,d=c.enemyId,h=c.hitZone??"torso",u=this.tmpVecC.copy(e.direction).multiplyScalar(-1).normalize();if(d){const f=this.enemies.applyHit(d,h,e.damage,e.direction),g=h==="head";if(this.audio.playHitmarker(g,f.killed),this.audio.playImpact("flesh",r.point),this.hud.showHitmarker(g,f.killed),this.showcase?.recordHit(g,f.killed),f.killed){this.stats.kills+=1,this.stats.streak+=1,g&&(this.stats.headshots+=1);const v=g?150:100;this.stats.score+=v,this.hud.pushScorePopup(v,g?"HEADSHOT":"ELIMINATION",g),this.showcase?.recordScorePopup(v,g?"HEADSHOT":"ELIMINATION",g);const m={id:this.killFeedCounter++,killer:"YOU",victim:f.enemyName,weapon:this.weapons.getHUDState().name,headshot:g,timestamp:performance.now()};this.hud.pushKillFeed(m),this.showcase?.recordKillFeed(m)}l={hit:!0,point:r.point.clone(),normal:u.clone(),distance:r.distance,surface:"flesh",enemyId:d,hitZone:h,damageDealt:f.damageDealt,killed:f.killed,enemyName:f.enemyName}}}else if(o){const c=o.object,d=c.userData.surface||"concrete",h=this.tmpVecC.set(0,1,0);o.face&&(this.tmpNormalMatrix.getNormalMatrix(c.matrixWorld),h.copy(o.face.normal).applyMatrix3(this.tmpNormalMatrix).normalize()),this.audio.playImpact(d,o.point),l={hit:!0,point:o.point.clone(),normal:h.clone(),distance:o.distance,surface:d}}this.vfx.spawnPlayerShot(e,l,this.audio)}loop=e=>{this.rafId=requestAnimationFrame(this.loop);const t=(e-this.lastTime)/1e3;this.lastTime=e;const i=Math.min(Math.max(t,.001),.05);this.elapsed+=i,this.fpsSamples+=1,this.fpsAccum+=t,this.fpsAccum>=.4&&(this.stats.fps=Math.round(this.fpsSamples/this.fpsAccum),this.fpsSamples=0,this.fpsAccum=0);const s=this.weapons.getHUDState().adsFactor>.35;let o={lookDeltaX:0,lookDeltaY:0};this.showcase&&this.showcase.isActive()&&(o=this.showcase.stepDirector(i,this.player,this.weapons,this.enemies,this.map.shootableMeshes,{setTriggerDown:g=>this.weapons.setTriggerDown(g),setADS:g=>this.weapons.setADS(g),triggerReload:()=>this.weapons.triggerReload(),switchWeapon:g=>this.weapons.switchWeapon(g),toggleFireMode:()=>this.weapons.toggleFireMode()}));const{lookDeltaX:r,lookDeltaY:l}=this.player.update(i,this.map.colliders,this.audio,s),c=this.player.getSnapshot();if(this.qaShot==="live"){const g=this.weapons.getTargetFOV(tn),v=c.isSprinting&&!s?4.5:0,m=g+v;Math.abs(this.currentFov-m)>.02&&(this.currentFov+=(m-this.currentFov)*Math.min(1,i*14),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}if(this.qaShot==="live"){this.weapons.addLookDelta(r+o.lookDeltaX,l+o.lookDeltaY);const g=this.weapons.update(i,c,this.audio);g&&(this.showcase?.recordShot(g.weaponId),this.resolvePlayerShot(g))}else if(this.qaShot==="combat"&&(this.qaMuzzleRefreshTimer-=i,this.qaMuzzleRefreshTimer<=0)){this.qaMuzzleRefreshTimer=.75,this.camera.updateMatrixWorld(!0);const g=this.weapons.getMuzzleWorldPosition(this.tmpVecA),m=this.tmpVecB.set(1.1,1.46,1.4).sub(g).normalize();this.vfx.spawnMuzzlePreview(g,m);const p=performance.now();this.hud.pushRadarPing({x:1.1,z:1.4,timestamp:p}),this.hud.pushRadarPing({x:-2.1,z:-.4,timestamp:p})}const d=this.enemies.update(i,this.elapsed,c,this.map.shootableMeshes);if(this.qaShot==="live"&&this.started&&c.isAlive){const g=performance.now();for(const p of d){this.audio.playGunshot("m4a1",p.muzzlePos,!1);const M={x:p.muzzlePos.x,z:p.muzzlePos.z,timestamp:g};if(this.hud.pushRadarPing(M),this.showcase?.recordRadarPing(M),p.hitPlayer)this.player.applyDamage(p.damage,p.muzzlePos,this.audio),this.postState.chromaticPulse=Math.min(1,this.postState.chromaticPulse+.55),this.vfx.spawnEnemyShot(p,p.targetPos);else{const x=this.tmpVecA.subVectors(p.targetPos,p.muzzlePos).normalize();this.raycaster.set(p.muzzlePos,x),this.raycaster.near=.2,this.raycaster.far=70;const y=this.raycaster.intersectObjects(this.map.shootableMeshes,!1);if(y.length>0){const E=y[0],b=E.object,w=b.userData.surface||"concrete",P=this.tmpVecB.set(0,1,0);E.face&&(this.tmpNormalMatrix.getNormalMatrix(b.matrixWorld),P.copy(E.face.normal).applyMatrix3(this.tmpNormalMatrix).normalize()),this.vfx.spawnEnemyShot(p,E.point,P,w),this.audio.playImpact(w,E.point)}else this.vfx.spawnEnemyShot(p,p.targetPos);p.targetPos.distanceTo(c.eyePosition)<3.4&&this.audio.playBulletWhiz(p.targetPos)}}!this.player.getSnapshot().isAlive&&!this.isDead&&(this.isDead=!0,this.weapons.setTriggerDown(!1),this.weapons.setADS(!1),this.player.unlock(),this.hud.setOverlayState("dead"));const m=this.enemies.getWaveState();m.waveCleared&&this.waveCooldown<0&&!this.isDead&&(this.waveCooldown=3.2,this.stats.score+=350,this.hud.pushScorePopup(350,"WAVE CLEARED",!0),this.hud.showBanner(`WAVE ${String(m.wave).padStart(2,"0")} CLEARED`,"RESUPPLYING — NEXT WAVE INBOUND",3)),this.waveCooldown>=0&&(this.waveCooldown-=i,this.waveCooldown<=0&&(this.waveCooldown=-1,this.stats.wave+=1,this.weapons.resetAmmo(),this.enemies.startWave(this.stats.wave),this.audio.playWaveStart(),this.hud.showBanner(`WAVE ${String(this.stats.wave).padStart(2,"0")}`,"HOSTILE REINFORCEMENTS DETECTED",2.8)))}this.map.update(i,this.elapsed,c.position),this.vfx.update(i);const h=this.weapons.getHUDState();this.qaShot==="combat"&&(h.ammoInMag=24);const u=this.enemies.getWaveState();this.stats.wave=u.wave,this.stats.enemiesRemaining=u.alive,this.stats.enemiesTotalInWave=u.totalInWave,this.hud.update(c,h,this.stats,i);const f=Math.max(0,(45-c.health)/45)*.55;this.postState.damageVignette=Math.max(c.damageFlash,f),this.postState.adsFocus=h.adsFactor,this.qaShot!=="combat"&&(this.postState.muzzleExposure=Math.max(0,this.postState.muzzleExposure-i*8.5),this.postState.chromaticPulse=Math.max(0,this.postState.chromaticPulse-i*3.8)),this.post.render(this.postState,this.elapsed),this.showcase&&this.showcase.isActive()&&this.showcase.captureFrame(c,h,this.stats),window.__QA_METRICS__&&(window.__QA_METRICS__.fps=this.stats.fps,window.__QA_METRICS__.drawCalls=this.renderer.info.render.calls,window.__QA_METRICS__.triangles=this.renderer.info.render.triangles,window.__QA_METRICS__.enemiesAlive=u.alive,window.__QA_METRICS__.shot=this.qaShot,this.container.dataset.qaMetrics=JSON.stringify(window.__QA_METRICS__))};dispose(){cancelAnimationFrame(this.rafId),this.showcase?.stop(),this.showcaseStartBtn?.remove(),window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("mousedown",this.onMouseDown),window.removeEventListener("mouseup",this.onMouseUp),window.removeEventListener("wheel",this.onWheel),window.removeEventListener("contextmenu",this.onContextMenu),this.weapons.dispose(),this.vfx.dispose(),this.enemies.dispose(),this.player.dispose(),this.map.dispose(),this.post.dispose(),this.audio.dispose(),this.hud.dispose(),this.renderer.dispose()}}const $d=document.getElementById("app");$d&&new Jx($d);

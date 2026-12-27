/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Tf=0,ch=1,Af=2;var ra=1,Ef=2,nr=3,Hi=0,tn=1,Be=2,ms=0,ir=1,Un=2,hh=3,uh=4,Cf=5;var gs=100,Rf=101,Pf=102,If=103,Lf=104,Df=200,Nf=201,Uf=202,Ff=203,fh=204,dh=205,Of=206,Bf=207,zf=208,kf=209,Gf=210,Vf=211,Hf=212,Wf=213,Xf=214,yo=0,Mo=1,So=2,qs=3,bo=4,wo=5,To=6,Ao=7,ph=0,qf=1,Yf=2,hi=0,mh=1,gh=2,vh=3,xh=4,_h=5,yh=6,Mh=7;var Sh=300,Ti=301,Wi=302,aa=303,oa=304,Eo=1e3,ii=1001,Co=1002,Ne=1003,ll=1004;var bh=1005;var fn=1006,Zf=1007;var Zn=1008;var En=1009,wh=1010,Th=1011,sr=1012,cl=1013,Jn=1014,Cn=1015,Rn=1016,hl=1017,ul=1018,vs=1020,Ah=35902,Eh=35899,Ch=1021,Rh=1022,$n=1023,ri=1026,ui=1027,fl=1028,dl=1029,Xi=1030,pl=1031;var ml=1033,la=33776,ca=33777,ha=33778,ua=33779,gl=35840,vl=35841,xl=35842,_l=35843,yl=36196,Ml=37492,Sl=37496,bl=37488,wl=37489,fa=37490,Tl=37491,Al=37808,El=37809,Cl=37810,Rl=37811,Pl=37812,Il=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,kl=36492,Gl=36494,Vl=36495,Hl=36283,Wl=36284,da=36285,Xl=36286;var Ir=2300,Ro=2301,xo=2302,jc=2303,Qc=2400,th=2401,eh=2402;var Jf=3200;var Ph=0,$f=1,Ai="",un="srgb",as="srgb-linear",Lr="linear",Se="srgb";var _o=7680;var Kf=519,jf=512,Qf=513,td=514,Ih=515,ed=516,nd=517,Lh=518,Dh=519,id=35044,ql=35048;var Nh="300 es",Ln=2e3,Dr=2001;function Np(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Up.Float16Array=Float16Array);function Fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=Nr("canvas");return i.style.display="block",i}var zu={},Ys=null;function Uh(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function rd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=rd(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=rd(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function si(...i){let t=i.join(" ");t in zu||(zu[t]=!0,zt(...i))}function ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var od={[yo]:yo,[So]:To,[bo]:bo,[qs]:wo,[Mo]:Mo,[To]:So,[Ao]:Ao,[wo]:qs},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,Er=Math.PI/180,Zs=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Fh(i,t){return(i%t+t)%t}function Op(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Bp(i,t,e){return i!==t?(e-i)/(t-i):0}function Cr(i,t,e){return(1-e)*i+e*t}function zp(i,t,e,n){return Cr(i,t,1-Math.exp(-e*n))}function kp(i,t=1){return t-Math.abs(Fh(i,t*2)-t)}function Gp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wp(i,t){return i+Math.random()*(t-i)}function Xp(i){return i*(.5-Math.random())}function qp(i){i!==void 0&&(ku=i);let t=ku+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yp(i){return i*Er}function Zp(i){return i*Zs}function Jp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $p(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function pa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*p,o*h,o*l);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ld(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function cd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bh={DEG2RAD:Er,RAD2DEG:Zs,generateUUID:xs,clamp:ne,euclideanModulo:Fh,mapLinear:Op,inverseLerp:Bp,lerp:Cr,damp:zp,pingpong:kp,smoothstep:Gp,smootherstep:Vp,randInt:Hp,randFloat:Wp,randFloatSpread:Xp,seededRandom:qp,degToRad:Yp,radToDeg:Zp,isPowerOfTwo:Jp,ceilPowerOfTwo:$p,floorPowerOfTwo:pa,setQuaternionFromProperEuler:Kp,normalize:cd,denormalize:ld},ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==p||h!==m){let d=c*f+l*p+h*m+u*x;d<0&&(f=-f,p=-p,m=-m,x=-x,d=-d);let g=1-o;if(d<.9995){let y=Math.acos(d),T=Math.sin(y);g=Math.sin(g*y)/T,o=Math.sin(o*y)/T,c=c*g+f*o,l=l*g+p*o,h=h*g+m*o,u=u*g+x*o}else{c=c*g+f*o,l=l*g+p*o,h=h*g+m*o,u=u*g+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*p-l*f,t[e+1]=c*m+h*f+l*u-o*p,t[e+2]=l*m+h*p+o*f-c*u,t[e+3]=h*m-o*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u+f*p*m;break;case"YZX":this._x=f*h*u+l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u-f*p*m;break;case"XZY":this._x=f*h*u-l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u+f*p*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ec=new N,Gu=new Qe,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],m=n[8],x=s[0],d=s[3],g=s[6],y=s[1],T=s[4],_=s[7],E=s[2],M=s[5],v=s[8];return r[0]=a*x+o*y+c*E,r[3]=a*d+o*T+c*M,r[6]=a*g+o*_+c*v,r[1]=l*x+h*y+u*E,r[4]=l*d+h*T+u*M,r[7]=l*g+h*_+u*v,r[2]=f*x+p*y+m*E,r[5]=f*d+p*T+m*M,r[8]=f*g+p*_+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,m=e*u+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cc.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cc.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cc=new Yt,Vu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var pe=jp();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,Po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Is===void 0&&(Is=Nr("canvas")),Is.width=t.width,Is.height=t.height;let s=Is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,Js=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rc(s[a].image)):r.push(Rc(s[a]))}else r=Rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var tm=0,Pc=new N,dn=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=fn,a=Zn,o=$n,c=En,l=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=xs(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Eo:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Eo:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Sh;dn.DEFAULT_ANISOTROPY=1;var Me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],m=c[9],x=c[2],d=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+d)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,_=(p+1)/2,E=(g+1)/2,M=(h+f)/4,v=(u+x)/4,S=(m+d)/4;return T>_&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=v/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((d-m)*(d-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(d-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Js(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,u,f,p,m,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,p,m,x,d)}set(t,e,n,s,r,a,o,c,l,h,u,f,p,m,x,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=m,g[11]=x,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),a=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+m*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=m+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,m=l*h,x=l*u;e[0]=f+x*o,e[4]=m*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,m=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,p=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=m*l-p,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=p*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,p=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ni.crossVectors(n,Mn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ni.crossVectors(n,Mn)),Ni.normalize(),za.crossVectors(Mn,Ni),s[0]=Ni.x,s[4]=za.x,s[8]=Mn.x,s[1]=Ni.y,s[5]=za.y,s[9]=Mn.y,s[2]=Ni.z,s[6]=za.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],m=n[2],x=n[6],d=n[10],g=n[14],y=n[3],T=n[7],_=n[11],E=n[15],M=s[0],v=s[4],S=s[8],P=s[12],C=s[1],L=s[5],F=s[9],A=s[13],I=s[2],D=s[6],B=s[10],V=s[14],W=s[3],H=s[7],Z=s[11],nt=s[15];return r[0]=a*M+o*C+c*I+l*W,r[4]=a*v+o*L+c*D+l*H,r[8]=a*S+o*F+c*B+l*Z,r[12]=a*P+o*A+c*V+l*nt,r[1]=h*M+u*C+f*I+p*W,r[5]=h*v+u*L+f*D+p*H,r[9]=h*S+u*F+f*B+p*Z,r[13]=h*P+u*A+f*V+p*nt,r[2]=m*M+x*C+d*I+g*W,r[6]=m*v+x*L+d*D+g*H,r[10]=m*S+x*F+d*B+g*Z,r[14]=m*P+x*A+d*V+g*nt,r[3]=y*M+T*C+_*I+E*W,r[7]=y*v+T*L+_*D+E*H,r[11]=y*S+T*F+_*B+E*Z,r[15]=y*P+T*A+_*V+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],x=t[7],d=t[11],g=t[15],y=c*p-l*f,T=o*p-l*u,_=o*f-c*u,E=a*p-l*h,M=a*f-c*h,v=a*u-o*h;return e*(x*y-d*T+g*_)-n*(m*y-d*E+g*M)+s*(m*T-x*E+g*v)-r*(m*_-x*M+d*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],x=t[13],d=t[14],g=t[15],y=e*o-n*a,T=e*c-s*a,_=e*l-r*a,E=n*c-s*o,M=n*l-r*o,v=s*l-r*c,S=h*x-u*m,P=h*d-f*m,C=h*g-p*m,L=u*d-f*x,F=u*g-p*x,A=f*g-p*d,I=y*A-T*F+_*L+E*C-M*P+v*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return t[0]=(o*A-c*F+l*L)*D,t[1]=(s*F-n*A-r*L)*D,t[2]=(x*v-d*M+g*E)*D,t[3]=(f*M-u*v-p*E)*D,t[4]=(c*C-a*A-l*P)*D,t[5]=(e*A-s*C+r*P)*D,t[6]=(d*_-m*v-g*T)*D,t[7]=(h*v-f*_+p*T)*D,t[8]=(a*F-o*C+l*S)*D,t[9]=(n*C-e*F-r*S)*D,t[10]=(m*M-x*_+g*y)*D,t[11]=(u*_-h*M-p*y)*D,t[12]=(o*P-a*L-c*S)*D,t[13]=(e*L-n*P+s*S)*D,t[14]=(x*T-m*E-d*y)*D,t[15]=(h*E-u*T+f*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,m=r*u,x=a*h,d=a*u,g=o*u,y=c*l,T=c*h,_=c*u,E=n.x,M=n.y,v=n.z;return s[0]=(1-(x+g))*E,s[1]=(p+_)*E,s[2]=(m-T)*E,s[3]=0,s[4]=(p-_)*M,s[5]=(1-(f+g))*M,s[6]=(d+y)*M,s[7]=0,s[8]=(m+T)*v,s[9]=(d-y)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),c=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let l=1/a,h=1/o,u=1/c;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Ln,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Ln)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Dr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Ln)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Dr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ls=new N,Vn=new le,em=new N(0,0,0),nm=new N(1,1,1),Ni=new N,za=new N,Mn=new N,Wu=new le,Xu=new Qe,Dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},im=0,qu=new N,Ds=new Qe,vi=new le,ka=new N,_r=new N,sm=new N,rm=new Qe,Yu=new N(1,0,0),Zu=new N(0,1,0),Ju=new N(0,0,1),$u={type:"added"},am={type:"removed"},Ns={type:"childadded",child:null},Ic={type:"childremoved",child:null},Lc=!0,Dc=!0,Nn=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Dn,n=new Qe,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Yt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Lc,this.matrixWorldAutoUpdate=Dc,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis(Ju,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis(Ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(_r,ka,this.up):vi.lookAt(ka,_r,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(vi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($u),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(am),Ic.child=t,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($u),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dc=t}};Nn.DEFAULT_UP=new N(0,1,0);var qn=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),g=this._getHandJoint(l,x);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&f>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(om)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ts={h:0,s:0,l:0};function Nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Fh(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Nc(a,r,t+1/3),this.g=Nc(a,r,t),this.b=Nc(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return pe.workingToColorSpace(rn.copy(this),t),Math.round(ne(rn.r*255,0,255))*65536+Math.round(ne(rn.g*255,0,255))*256+Math.round(ne(rn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=un){pe.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(ts),Hn.s===0&&(Hn.h=ts.h),ts.s===0&&(ts.h=Hn.h);let n=Cr(Hn.h,ts.h,e),s=Cr(Hn.s,ts.s,e),r=Cr(Hn.l,ts.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Wt;Wt.NAMES=hd;var os=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new N,xi=new N,Uc=new N,_i=new N,Us=new N,Fs=new N,Ku=new N,Fc=new N,Oc=new N,Bc=new N,zc=new Me,kc=new Me,Gc=new Me,Or=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),xi.subVectors(n,e),Uc.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(xi),c=Wn.dot(Uc),l=xi.dot(xi),h=xi.dot(Uc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(a,_i.y),c.addScaledVector(o,_i.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return zc.setScalar(0),kc.setScalar(0),Gc.setScalar(0),zc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,n),Gc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zc,r.x),a.addScaledVector(kc,r.y),a.addScaledVector(Gc,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),xi.subVectors(t,e),Wn.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Wn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,n),Fs.subVectors(r,n),Fc.subVectors(t,n);let c=Us.dot(Fc),l=Fs.dot(Fc);if(c<=0&&l<=0)return e.copy(n);Oc.subVectors(t,s);let h=Us.dot(Oc),u=Fs.dot(Oc);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Us,a);Bc.subVectors(t,r);let p=Us.dot(Bc),m=Fs.dot(Bc);if(m>=0&&p<=m)return e.copy(r);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Fs,o);let d=h*m-p*u;if(d<=0&&u-h>=0&&p-m>=0)return Ku.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Ku,o);let g=1/(d+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Us,a).addScaledVector(Fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(yr),Va.subVectors(this.max,yr),Os.subVectors(t.a,yr),Bs.subVectors(t.b,yr),zs.subVectors(t.c,yr),!Vc(lm,Os,Bs,zs,Va)))return!1;Ui.subVectors(Bs,Os),Fi.subVectors(zs,Bs),es.subVectors(Os,zs);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-es.z,es.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,es.z,0,-es.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-es.y,es.x,0];return Vc(e,Os,Bs,zs,Va)?(Ha.crossVectors(Ui,Fi),e=[Ha.x,Ha.y,Ha.z],Vc(e,Os,Bs,zs,Va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new N,new N,new N,new N,new N,new N,new N,new N],Xn=new N,Ga=new oi,Os=new N,Bs=new N,zs=new N,Ui=new N,Fi=new N,es=new N,yr=new N,Va=new N,Ha=new N,ns=new N,lm=[1,0,0,0,1,0,0,0,1];function Vc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=t.dot(ns),l=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var We=new N,Wa=new ct,cm=0,he=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=id,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cd(t,this.array)}};var Br=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},hm=new oi,Mr=new N,Hc=new N,li=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(Hc)),this.expandByPoint(Mr.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},um=0,In=new le,Wc=new Nn,ks=new N,Sn=new oi,Sr=new oi,ei=new N,Xa=new N,qa=new N,me=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Np(t)?zr:Br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,Sn.min),qa.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xa.addVectors(Sn.min,Sr.min),qa.addVectors(Sn.max,Sr.max),Sn.expandByPoint(Xa),Sn.expandByPoint(qa)):(Sn.expandByPoint(Sr.min),Sn.expandByPoint(Sr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ei.fromBufferAttribute(o,l),c&&(ks.fromBufferAttribute(t,l),ei.add(ks)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new N,c[P]=new N;let h=new N,u=new N,f=new N,p=new ct,m=new ct,x=new ct,d=new N,g=new N;function y(P,C,L){l[P]=l[C]=l[L]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,L),p.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),m.sub(p),x.sub(p);let F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(d.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(F),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(F),o[P].add(d),o[C].add(d),o[L].add(d),c[P].add(g),c[C].add(g),c[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,C=T.length;P<C;++P){let L=T[P],F=L.start,A=L.count;for(let I=F,D=Math.min(t.count,F+A);I<D;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new N,E=new N,M=new N,v=new N;function S(P){M.fromBufferAttribute(s,P),v.copy(M);let C=o[P];_.copy(C),_.sub(M.multiplyScalar(M.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),E.crossVectors(v,C);let F=E.dot(c[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,F)}for(let P=0,C=n.count;P<C;++P)l[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,m=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let g=0;g<h;g++)f[m++]=l[p++]}return new he(f,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xc=new N,fm=new N,dm=new Yt,bn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xc.subVectors(n,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dm.getNormalMatrix(t),s=this.coplanarPoint(Xc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pm=0,bi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=ir,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=dh,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mi=new N,qc=new N,Ya=new N,Za=new N,Ks=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qc.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=Za.dot(this.direction),c=-Za.dot(Ya),l=Za.lengthSq(),h=Math.abs(1-a*a),u,f,p,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qc).addScaledVector(Ya,f),p}intersectSphere(t,e){if(t.radius<0)return null;Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,m=e.x-a.x,x=e.y-a.y,d=e.z-a.z,g=n.x-a.x,y=n.y-a.y,T=n.z-a.z,_=Math.abs(c),E=Math.abs(l),M=Math.abs(h),v,S,P,C,L,F,A,I,D,B,V,W;if(_>=E&&_>=M?(P=c,F=u,D=m,W=g,c>=0?(v=l,S=h,C=f,L=p,A=x,I=d,B=y,V=T):(v=h,S=l,C=p,L=f,A=d,I=x,B=T,V=y)):E>=M?(P=l,F=f,D=x,W=y,l>=0?(v=h,S=c,C=p,L=u,A=d,I=m,B=T,V=g):(v=c,S=h,C=u,L=p,A=m,I=d,B=g,V=T)):(P=h,F=p,D=d,W=T,h>=0?(v=c,S=l,C=u,L=f,A=m,I=x,B=g,V=y):(v=l,S=c,C=f,L=u,A=x,I=m,B=y,V=g)),P===0)return null;let H=v/P,Z=S/P,nt=1/P,it=C-H*F,G=L-Z*F,O=A-H*D,$=I-Z*D,lt=B-H*W,vt=V-Z*W,ot=lt*$-vt*O,Rt=it*vt-G*lt,ie=O*G-$*it;if(s){if(ot<0||Rt<0||ie<0)return null}else if((ot<0||Rt<0||ie<0)&&(ot>0||Rt>0||ie>0))return null;let Nt=ot+Rt+ie;if(Nt===0)return null;let $t=nt*(ot*F+Rt*D+ie*W);return(Nt>0?$t<0:$t>0)?null:this.at($t/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Do=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ju=new le,is=new Ks,Ja=new li,Qu=new N,$a=new N,Ka=new N,ja=new N,tf=new N,ef=new N,nf=new N,Qa=new ct,to=new ct,eo=new ct,Yc=new Me,no=new Me,sf=new N,io=new N,we=class extends Nn{constructor(t=new me,e=new Do){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){no.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Yc.fromBufferAttribute(a[l],e),o?no.addScaledVector(Yc,u):no.addScaledVector(Yc.sub(n),u))}n.add(no)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Ja.containsPoint(is.origin)===!1&&(is.intersectSphere(Ja,Qu)===null||is.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(ju.copy(r).invert(),is.copy(t.ray).applyMatrix4(ju),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let d=f[m],g=a[d.materialIndex],y=Math.max(d.start,p.start),T=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let _=y,E=T;_<E;_+=3){let M=o.getX(_),v=o.getX(_+1),S=o.getX(_+2);s=so(this,g,t,n,l,h,u,M,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=m,g=x;d<g;d+=3){let y=o.getX(d),T=o.getX(d+1),_=o.getX(d+2);s=so(this,a,t,n,l,h,u,y,T,_),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let d=f[m],g=a[d.materialIndex],y=Math.max(d.start,p.start),T=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let _=y,E=T;_<E;_+=3){let M=_,v=_+1,S=_+2;s=so(this,g,t,n,l,h,u,M,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let d=m,g=x;d<g;d+=3){let y=d,T=d+1,_=d+2;s=so(this,a,t,n,l,h,u,y,T,_),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function mm(i,t,e,n,s,r,a,o){let c;if(t.side===tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Hi,o),c===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(io);return l<e.near||l>e.far?null:{distance:l,point:io.clone(),object:i}}function so(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,$a),i.getVertexAttribute("position",c,Ka),i.getVertexAttribute("position",l,ja);let h=mm(i,t,e,n,$a,Ka,ja,sf);if(h){let u=new N;Or.getBarycoord(sf,$a,Ka,ja,u),s&&(i.getVertexAttribute("uv",o,Qa),i.getVertexAttribute("uv",c,to),i.getVertexAttribute("uv",l,eo),h.uv=new ct().addScaledVector(Qa,u.x).addScaledVector(to,u.y).addScaledVector(eo,u.z)),r&&(i.getVertexAttribute("uv1",o,Qa),i.getVertexAttribute("uv1",c,to),i.getVertexAttribute("uv1",l,eo),h.uv1=new ct().addScaledVector(Qa,u.x).addScaledVector(to,u.y).addScaledVector(eo,u.z)),a&&(i.getVertexAttribute("normal",o,tf),i.getVertexAttribute("normal",c,ef),i.getVertexAttribute("normal",l,nf),h.normal=new N().addScaledVector(tf,u.x).addScaledVector(ef,u.y).addScaledVector(nf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new N,materialIndex:0};Or.getNormal($a,Ka,ja,f.normal),h.face=f,h.barycoord=u}return h}var kr=class extends dn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ne,h=Ne,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ls=class extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new le,rf=new le,ro=[],af=new oi,gm=new le,br=new we,wr=new li,Gr=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),af.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(af)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),wr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),rf.multiplyMatrices(n,Gs),br.matrixWorld=rf,br.raycast(t,ro);for(let a=0,o=ro.length;a<o;a++){let c=ro[a];c.instanceId=r,c.object=this,e.push(c)}ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,fl,Cn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ss=new li,vm=new ct(.5,.5),ao=new N,cs=class{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],m=r[8],x=r[9],d=r[10],g=r[11],y=r[12],T=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,p-h,g-m,E-y).normalize(),s[1].setComponents(l+a,p+h,g+m,E+y).normalize(),s[2].setComponents(l+o,p+u,g+x,E+T).normalize(),s[3].setComponents(l-o,p-u,g-x,E-T).normalize(),n)s[4].setComponents(c,f,d,_).normalize(),s[5].setComponents(l-c,p-f,g-d,E-_).normalize();else if(s[4].setComponents(l-c,p-f,g-d,E-_).normalize(),e===Ln)s[5].setComponents(l+c,p+f,g+d,E+_).normalize();else if(e===Dr)s[5].setComponents(c,f,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=vm.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},of=new le,No=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(of,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Uo=class extends bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fo=new N,Oo=new N,lf=new le,Tr=new Ks,oo=new li,Zc=new N,cf=new N,Bo=class extends Nn{constructor(t=new me,e=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fo.fromBufferAttribute(e,s-1),Oo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fo.distanceTo(Oo);t.setAttribute("lineDistance",new ue(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;lf.copy(s).invert(),Tr.copy(t.ray).applyMatrix4(lf);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=p,d=m-1;x<d;x+=l){let g=h.getX(x),y=h.getX(x+1),T=lo(this,t,Tr,c,g,y,x);T&&e.push(T)}if(this.isLineLoop){let x=h.getX(m-1),d=h.getX(p),g=lo(this,t,Tr,c,x,d,m-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=p,d=m-1;x<d;x+=l){let g=lo(this,t,Tr,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=lo(this,t,Tr,c,m-1,p,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Fo.fromBufferAttribute(o,s),Oo.fromBufferAttribute(o,r),e.distanceSqToSegment(Fo,Oo,Zc,cf)>n)return;Zc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Zc);if(!(l<t.near||l>t.far))return{distance:l,point:cf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hf=new N,uf=new N,Vr=class extends Bo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)hf.fromBufferAttribute(e,s),uf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hf.distanceTo(uf);t.setAttribute("lineDistance",new ue(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zo=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ff=new le,nh=new Ks,co=new li,ho=new N,js=class extends Nn{constructor(t=new me,e=new zo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,t.ray.intersectsSphere(co)===!1)return;ff.copy(s).invert(),nh.copy(t.ray).applyMatrix4(ff);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let m=f,x=p;m<x;m++){let d=l.getX(m);ho.fromBufferAttribute(u,d),df(ho,d,c,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=f,x=p;m<x;m++)ho.fromBufferAttribute(u,m),df(ho,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function df(i,t,e,n,s,r,a){let o=nh.distanceSqToPoint(i);if(o<e){let c=new N;nh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Hr=class extends dn{constructor(t=[],e=Ti,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wr=class extends dn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends dn{constructor(t,e,n=Jn,s,r,a,o=Ne,c=Ne,l,h=ri,u=1){if(h!==ri&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xr=class extends wi{constructor(t,e=Jn,n=Ti,s,r,a=Ne,o=Ne,c,l=ri){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$e=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function m(x,d,g,y,T,_,E,M,v,S,P){let C=_/v,L=E/S,F=_/2,A=E/2,I=M/2,D=v+1,B=S+1,V=0,W=0,H=new N;for(let Z=0;Z<B;Z++){let nt=Z*L-A;for(let it=0;it<D;it++){let G=it*C-F;H[x]=G*y,H[d]=nt*T,H[g]=I,l.push(H.x,H.y,H.z),H[x]=0,H[d]=0,H[g]=M>0?1:-1,h.push(H.x,H.y,H.z),u.push(it/v),u.push(1-Z/S),V+=1}}for(let Z=0;Z<S;Z++)for(let nt=0;nt<v;nt++){let it=f+nt+D*Z,G=f+nt+D*(Z+1),O=f+(nt+1)+D*(Z+1),$=f+(nt+1)+D*Z;c.push(it,G,$),c.push(G,O,$),W+=6}o.addGroup(p,W,P),p+=W,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Yr=class i extends me{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,m=n*2+r,x=s+1,d=new N,g=new N;for(let y=0;y<=m;y++){let T=0,_=0,E=0,M=0;if(y<=n){let P=y/n,C=P*Math.PI/2;_=-h-t*Math.cos(C),E=t*Math.sin(C),M=-t*Math.cos(C),T=P*u}else if(y<=n+r){let P=(y-n)/r;_=-h+P*e,E=t,M=0,T=u+P*f}else{let P=(y-n-r)/n,C=P*Math.PI/2;_=h+t*Math.sin(C),E=t*Math.cos(C),M=t*Math.sin(C),T=u+f+P*u}let v=Math.max(0,Math.min(1,T/p)),S=0;y===0?S=-.5/s:y===m&&(S=.5/s);for(let P=0;P<=s;P++){let C=P/s,L=C*Math.PI*2,F=Math.sin(L),A=Math.cos(L);g.x=-E*A,g.y=_,g.z=E*F,o.push(g.x,g.y,g.z),d.set(-E*A,M,E*F),d.normalize(),c.push(d.x,d.y,d.z),l.push(C+S,v)}if(y>0){let P=(y-1)*x;for(let C=0;C<s;C++){let L=P+C,F=P+C+1,A=y*x+C,I=y*x+C+1;a.push(L,F,A),a.push(F,I,A)}}}this.setIndex(a),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Zr=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new N,h=new ct;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oe=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,x=[],d=n/2,g=0;y(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(p,2));function y(){let _=new N,E=new N,M=0,v=(e-t)/n;for(let S=0;S<=r;S++){let P=[],C=S/r,L=C*(e-t)+t;for(let F=0;F<=s;F++){let A=F/s,I=A*c+o,D=Math.sin(I),B=Math.cos(I);E.x=L*D,E.y=-C*n+d,E.z=L*B,u.push(E.x,E.y,E.z),_.set(D,v,B).normalize(),f.push(_.x,_.y,_.z),p.push(A,1-C),P.push(m++)}x.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let C=x[P][S],L=x[P+1][S],F=x[P+1][S+1],A=x[P][S+1];(t>0||P!==0)&&(h.push(C,L,A),M+=3),(e>0||P!==r-1)&&(h.push(L,F,A),M+=3)}l.addGroup(g,M,0),g+=M}function T(_){let E=m,M=new ct,v=new N,S=0,P=_===!0?t:e,C=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,d*C,0),f.push(0,C,0),p.push(.5,.5),m++;let L=m;for(let F=0;F<=s;F++){let I=F/s*c+o,D=Math.cos(I),B=Math.sin(I);v.x=P*B,v.y=d*C,v.z=P*D,u.push(v.x,v.y,v.z),f.push(0,C,0),M.x=D*.5+.5,M.y=B*.5*C+.5,p.push(M.x,M.y),m++}for(let F=0;F<s;F++){let A=E+F,I=L+F;_===!0?h.push(I,I+1,A):h.push(I+1,I,A),S+=3}l.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hs=class i extends Oe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ko=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new N,_=new N,E=new N;for(let M=0;M<e.length;M+=3)p(e[M+0],T),p(e[M+1],_),p(e[M+2],E),c(T,_,E,y)}function c(y,T,_,E){let M=E+1,v=[];for(let S=0;S<=M;S++){v[S]=[];let P=y.clone().lerp(_,S/M),C=T.clone().lerp(_,S/M),L=M-S;for(let F=0;F<=L;F++)F===0&&S===M?v[S][F]=P:v[S][F]=P.clone().lerp(C,F/L)}for(let S=0;S<M;S++)for(let P=0;P<2*(M-S)-1;P++){let C=Math.floor(P/2);P%2===0?(f(v[S][C+1]),f(v[S+1][C]),f(v[S][C])):(f(v[S][C+1]),f(v[S+1][C+1]),f(v[S+1][C]))}}function l(y){let T=new N;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(y),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function h(){let y=new N;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let _=d(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(_,1-E)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let T=a[y+0],_=a[y+2],E=a[y+4],M=Math.max(T,_,E),v=Math.min(T,_,E);M>.9&&v<.1&&(T<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,T){let _=y*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function m(){let y=new N,T=new N,_=new N,E=new N,M=new ct,v=new ct,S=new ct;for(let P=0,C=0;P<r.length;P+=9,C+=6){y.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),M.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),E.copy(y).add(T).add(_).divideScalar(3);let L=d(E);x(M,C+0,y,L),x(v,C+2,T,L),x(S,C+4,_,L)}}function x(y,T,_,E){E<0&&y.x===1&&(a[T]=y.x-1),_.x===0&&_.z===0&&(a[T]=E/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ct:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new le;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ne(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ne(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Go=class extends Qs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var pf=new N,mf=new N,Jc=new zh,$c=new zh,Kc=new zh,Vo=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(mf.subVectors(s[0],s[1]).add(s[0]),l=mf);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),d<1e-4&&(d=x),Jc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,d),$c.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,d),Kc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,d)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),$c.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Kc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Jc.calc(c),$c.calc(c),Kc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function xm(i,t){let e=1-i;return e*e*t}function _m(i,t){return 2*(1-i)*i*t}function ym(i,t){return i*i*t}function Rr(i,t,e,n){return xm(i,t)+_m(i,e)+ym(i,n)}function Mm(i,t){let e=1-i;return e*e*e*t}function Sm(i,t){let e=1-i;return 3*e*e*i*t}function bm(i,t){return 3*(1-i)*i*i*t}function wm(i,t){return i*i*i*t}function Pr(i,t,e,n,s){return Mm(i,t)+Sm(i,e)+bm(i,n)+wm(i,s)}var Jr=class extends wn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,s.x,r.x,a.x,o.x),Pr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends wn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,s.x,r.x,a.x,o.x),Pr(t,s.y,r.y,a.y,o.y),Pr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends wn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends wn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends wn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(t,s.x,r.x,a.x),Rr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends wn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(t,s.x,r.x,a.x),Rr(t,s.y,r.y,a.y),Rr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(gf(o,c.x,l.x,h.x,u.x),gf(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},ih=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:Vo,CubicBezierCurve:Jr,CubicBezierCurve3:Ho,EllipseCurve:Qs,LineCurve:$r,LineCurve3:Wo,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:Xo,SplineCurve:jr}),qo=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ih[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},us=class extends qo{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $r(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Kr(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Jr(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Qs(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bi=class extends us{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new us().fromJSON(s))}return this}};function Tm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ud(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Pm(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let f=e;f<s;f+=e){let p=i[f],m=i[f+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Qr(r,a,e,o,c,l,0),a}function ud(i,t,e,n,s){let r;if(s===Gm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=vf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=vf(a/n|0,i[a],i[a+1],r);return r&&tr(r,r.next)&&(ea(r),r=r.next),r}function fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tr(e,e.next)||De(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Um(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Em(i,n,s,r):Am(i)){t.push(c.i,i.i,l.i),ea(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Cm(fs(i),t),Qr(i,t,e,n,s,r,2)):a===2&&Rm(i,t,e,n,s,r):Qr(fs(i),t,e,n,s,r,1);break}}}function Am(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),p=Math.max(o,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=p&&Ar(s,o,r,c,a,l,m.x,m.y)&&De(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Em(i,t,e,n){let s=i.prev,r=i,a=i.next;if(De(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,p=Math.min(o,c,l),m=Math.min(h,u,f),x=Math.max(o,c,l),d=Math.max(h,u,f),g=sh(p,m,t,e,n),y=sh(x,d,t,e,n),T=i.prevZ,_=i.nextZ;for(;T&&T.z>=g&&_&&_.z<=y;){if(T.x>=p&&T.x<=x&&T.y>=m&&T.y<=d&&T!==s&&T!==a&&Ar(o,h,c,u,l,f,T.x,T.y)&&De(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=p&&_.x<=x&&_.y>=m&&_.y<=d&&_!==s&&_!==a&&Ar(o,h,c,u,l,f,_.x,_.y)&&De(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=g;){if(T.x>=p&&T.x<=x&&T.y>=m&&T.y<=d&&T!==s&&T!==a&&Ar(o,h,c,u,l,f,T.x,T.y)&&De(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=d&&_!==s&&_!==a&&Ar(o,h,c,u,l,f,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Cm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!tr(n,s)&&dd(n,e,e.next,s)&&ta(n,s)&&ta(s,n)&&(t.push(n.i,e.i,s.i),ea(e),ea(e.next),e=i=s),e=e.next}while(e!==i);return fs(e)}function Rm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bm(a,o)){let c=pd(a,o);a=fs(a,a.next),c=fs(c,c.next),Qr(a,t,e,n,s,r,0),Qr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=ud(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Om(l))}s.sort(Im);for(let r=0;r<s.length;r++)e=Lm(s[r],e);return e}function Im(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Lm(i,t){let e=Dm(i,t);if(!e)return t;let n=pd(e,i);return fs(n,n.next),fs(e,e.next)}function Dm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(tr(i,e))return e;do{if(tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&fd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ta(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Nm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Nm(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function Um(i,t,e,n){let s=i;do s.z===0&&(s.z=sh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fm(s)}function Fm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function sh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Om(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ar(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&fd(i,t,e,n,s,r,a,o)}function Bm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zm(i,t)&&(ta(i,t)&&ta(t,i)&&km(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||tr(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tr(i,t){return i.x===t.x&&i.y===t.y}function dd(i,t,e,n){let s=fo(De(i,t,e)),r=fo(De(i,t,n)),a=fo(De(e,n,i)),o=fo(De(e,n,t));return!!(s!==r&&a!==o||s===0&&uo(i,e,t)||r===0&&uo(i,n,t)||a===0&&uo(e,i,n)||o===0&&uo(e,t,n))}function uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fo(i){return i>0?1:i<0?-1:0}function zm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&dd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ta(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function km(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pd(i,t){let e=rh(i.i,i.x,i.y),n=rh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vf(i,t,e,n){let s=rh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ah=class{static triangulate(t,e,n=2){return Tm(t,e,n)}},rs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xf(t),_f(n,t);let a=t.length;e.forEach(xf);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,_f(n,e[c]);let o=ah.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function xf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _f(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ds=class i extends me{constructor(t=new Bi([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Vm,T,_=!1,E,M,v,S;if(g){T=g.getSpacedPoints(h),_=!0,f=!1;let et=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,et),M=new N,v=new N,S=new N}f||(d=0,p=0,m=0,x=0);let P=o.extractPoints(l),C=P.shape,L=P.holes;!rs.isClockWise(C)&&(C=C.reverse());for(let et=0,mt=L.length;et<mt;et++){let ft=L[et];rs.isClockWise(ft)&&(L[et]=ft.reverse())}function A(et){let ft=10000000000000001e-36,Pt=et[0];for(let Mt=1;Mt<=et.length;Mt++){let Jt=Mt%et.length,Ot=et[Jt],re=Ot.x-Pt.x,fe=Ot.y-Pt.y,xe=re*re+fe*fe,k=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Pt.x),Math.abs(Pt.y)),Ve=ft*k*k;if(xe<=Ve){et.splice(Jt,1),Mt--;continue}Pt=Ot}}A(C),L.forEach(A);let I=L.length,D=C;for(let et=0;et<I;et++){let mt=L[et];C=C.concat(mt)}function B(et,mt,ft){return mt||Gt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(mt,ft)}let V=C.length;function W(et,mt,ft){let Pt,Mt,Jt,Ot=et.x-mt.x,re=et.y-mt.y,fe=ft.x-et.x,xe=ft.y-et.y,k=Ot*Ot+re*re,Ve=Ot*xe-re*fe;if(Math.abs(Ve)>Number.EPSILON){let ae=Math.sqrt(k),Ce=Math.sqrt(fe*fe+xe*xe),dt=mt.x-re/ae,Ue=mt.y+Ot/ae,kt=ft.x-xe/Ce,qt=ft.y+fe/Ce,R=((kt-dt)*xe-(qt-Ue)*fe)/(Ot*xe-re*fe);Pt=dt+Ot*R-et.x,Mt=Ue+re*R-et.y;let b=Pt*Pt+Mt*Mt;if(b<=2)return new ct(Pt,Mt);Jt=Math.sqrt(b/2)}else{let ae=!1;Ot>Number.EPSILON?fe>Number.EPSILON&&(ae=!0):Ot<-Number.EPSILON?fe<-Number.EPSILON&&(ae=!0):Math.sign(re)===Math.sign(xe)&&(ae=!0),ae?(Pt=-re,Mt=Ot,Jt=Math.sqrt(k)):(Pt=Ot,Mt=re,Jt=Math.sqrt(k/2))}return new ct(Pt/Jt,Mt/Jt)}let H=[];for(let et=0,mt=D.length,ft=mt-1,Pt=et+1;et<mt;et++,ft++,Pt++)ft===mt&&(ft=0),Pt===mt&&(Pt=0),H[et]=W(D[et],D[ft],D[Pt]);let Z=[],nt,it=H.concat();for(let et=0,mt=I;et<mt;et++){let ft=L[et];nt=[];for(let Pt=0,Mt=ft.length,Jt=Mt-1,Ot=Pt+1;Pt<Mt;Pt++,Jt++,Ot++)Jt===Mt&&(Jt=0),Ot===Mt&&(Ot=0),nt[Pt]=W(ft[Pt],ft[Jt],ft[Ot]);Z.push(nt),it=it.concat(nt)}let G;if(d===0)G=rs.triangulateShape(D,L);else{let et=[],mt=[];for(let ft=0;ft<d;ft++){let Pt=ft/d,Mt=p*Math.cos(Pt*Math.PI/2),Jt=m*Math.sin(Pt*Math.PI/2)+x;for(let Ot=0,re=D.length;Ot<re;Ot++){let fe=B(D[Ot],H[Ot],Jt);Rt(fe.x,fe.y,-Mt),Pt===0&&et.push(fe)}for(let Ot=0,re=I;Ot<re;Ot++){let fe=L[Ot];nt=Z[Ot];let xe=[];for(let k=0,Ve=fe.length;k<Ve;k++){let ae=B(fe[k],nt[k],Jt);Rt(ae.x,ae.y,-Mt),Pt===0&&xe.push(ae)}Pt===0&&mt.push(xe)}}G=rs.triangulateShape(et,mt)}let O=G.length,$=m+x;for(let et=0;et<V;et++){let mt=f?B(C[et],it[et],$):C[et];_?(v.copy(E.normals[0]).multiplyScalar(mt.x),M.copy(E.binormals[0]).multiplyScalar(mt.y),S.copy(T[0]).add(v).add(M),Rt(S.x,S.y,S.z)):Rt(mt.x,mt.y,0)}for(let et=1;et<=h;et++)for(let mt=0;mt<V;mt++){let ft=f?B(C[mt],it[mt],$):C[mt];_?(v.copy(E.normals[et]).multiplyScalar(ft.x),M.copy(E.binormals[et]).multiplyScalar(ft.y),S.copy(T[et]).add(v).add(M),Rt(S.x,S.y,S.z)):Rt(ft.x,ft.y,u/h*et)}for(let et=d-1;et>=0;et--){let mt=et/d,ft=p*Math.cos(mt*Math.PI/2),Pt=m*Math.sin(mt*Math.PI/2)+x;for(let Mt=0,Jt=D.length;Mt<Jt;Mt++){let Ot=B(D[Mt],H[Mt],Pt);Rt(Ot.x,Ot.y,u+ft)}for(let Mt=0,Jt=L.length;Mt<Jt;Mt++){let Ot=L[Mt];nt=Z[Mt];for(let re=0,fe=Ot.length;re<fe;re++){let xe=B(Ot[re],nt[re],Pt);_?Rt(xe.x,xe.y+T[h-1].y,T[h-1].x+ft):Rt(xe.x,xe.y,u+ft)}}}lt(),vt();function lt(){let et=s.length/3;if(f){let mt=0,ft=V*mt;for(let Pt=0;Pt<O;Pt++){let Mt=G[Pt];ie(Mt[2]+ft,Mt[1]+ft,Mt[0]+ft)}mt=h+d*2,ft=V*mt;for(let Pt=0;Pt<O;Pt++){let Mt=G[Pt];ie(Mt[0]+ft,Mt[1]+ft,Mt[2]+ft)}}else{for(let mt=0;mt<O;mt++){let ft=G[mt];ie(ft[2],ft[1],ft[0])}for(let mt=0;mt<O;mt++){let ft=G[mt];ie(ft[0]+V*h,ft[1]+V*h,ft[2]+V*h)}}n.addGroup(et,s.length/3-et,0)}function vt(){let et=s.length/3,mt=0;ot(D,mt),mt+=D.length;for(let ft=0,Pt=L.length;ft<Pt;ft++){let Mt=L[ft];ot(Mt,mt),mt+=Mt.length}n.addGroup(et,s.length/3-et,1)}function ot(et,mt){let ft=et.length;for(;--ft>=0;){let Pt=ft,Mt=ft-1;Mt<0&&(Mt=et.length-1);for(let Jt=0,Ot=h+d*2;Jt<Ot;Jt++){let re=V*Jt,fe=V*(Jt+1),xe=mt+Pt+re,k=mt+Mt+re,Ve=mt+Mt+fe,ae=mt+Pt+fe;Nt(xe,k,Ve,ae)}}}function Rt(et,mt,ft){c.push(et),c.push(mt),c.push(ft)}function ie(et,mt,ft){$t(et),$t(mt),$t(ft);let Pt=s.length/3,Mt=y.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);se(Mt[0]),se(Mt[1]),se(Mt[2])}function Nt(et,mt,ft,Pt){$t(et),$t(mt),$t(Pt),$t(mt),$t(ft),$t(Pt);let Mt=s.length/3,Jt=y.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);se(Jt[0]),se(Jt[1]),se(Jt[3]),se(Jt[1]),se(Jt[2]),se(Jt[3])}function $t(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function se(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ih[s.type]().fromJSON(s)),new i(n,t.options)}},Vm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,c),new ct(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],m=t[s*3+2],x=t[r*3],d=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ct(a,1-c),new ct(l,1-u),new ct(f,1-m),new ct(x,1-g)]:[new ct(o,1-c),new ct(h,1-u),new ct(p,1-m),new ct(d,1-g)]}};function Hm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var na=class i extends ko{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zi=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,p=[],m=[],x=[],d=[];for(let g=0;g<h;g++){let y=g*f-a;for(let T=0;T<l;T++){let _=T*u-r;m.push(_,-y,0),x.push(0,0,1),d.push(T/o),d.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let T=y+l*g,_=y+l*(g+1),E=y+1+l*(g+1),M=y+1+l*g;p.push(T,_,M),p.push(_,E,M)}this.setIndex(p),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ia=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,f=(e-t)/s,p=new N,m=new ct;for(let x=0;x<=s;x++){for(let d=0;d<=n;d++){let g=r+d/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let d=x*(n+1);for(let g=0;g<n;g++){let y=g+d,T=y,_=y+n+1,E=y+n+2,M=y+1;o.push(T,_,M),o.push(_,E,M)}}this.setIndex(o),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ci=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new N,f=new N,p=[],m=[],x=[],d=[];for(let g=0;g<=n;g++){let y=[],T=g/n,_=a+T*o,E=t*Math.cos(_),M=Math.sqrt(t*t-E*E),v=0;g===0&&a===0?v=.5/e:g===n&&c===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let P=S/e,C=s+P*r;u.x=-M*Math.cos(C),u.y=E,u.z=M*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),d.push(P+v,1-T),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let T=h[g][y+1],_=h[g][y],E=h[g+1][y],M=h[g+1][y+1];(g!==0||a>0)&&p.push(T,_,M),(g!==n-1||c<Math.PI)&&p.push(_,E,M)}this.setIndex(p),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yn=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new N,p=new N,m=new N;for(let x=0;x<=n;x++){let d=a+x/n*o;for(let g=0;g<=s;g++){let y=g/s*r;p.x=(t+e*Math.cos(d))*Math.cos(y),p.y=(t+e*Math.cos(d))*Math.sin(y),p.z=e*Math.sin(d),l.push(p.x,p.y,p.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),m.subVectors(p,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let d=1;d<=s;d++){let g=(s+1)*x+d-1,y=(s+1)*(x-1)+d-1,T=(s+1)*(x-1)+d,_=(s+1)*x+d;c.push(g,y,_),c.push(y,T,_)}this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yf(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function yf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var md={clone:_s,merge:an},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yo=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zo=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jo=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case th:r=t,o=2*e-n;break;case eh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case th:a=t,c=2*n-e;break;case eh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),x=m*m,d=x*m,g=-f*d+2*f*x-f*m,y=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*m+1,T=(-1-p)*d+(1.5+p)*x+.5*m,_=p*d-p*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+y*a[l+E]+T*a[c+E]+_*a[u+E];return r}},Ko=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},jo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qo=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let d=0;d!==o;++d)r[d]=a[l+d]*x+a[c+d]*m;return r}let f=o*2,p=t-1;for(let m=0;m!==o;++m){let x=a[l+m],d=a[c+m],g=p*f+m*2,y=u[g],T=u[g+1],_=t*f+m*2,E=h[_],M=h[_+1],v=Zm(n,e,y,E,s);r[m]=gd(v,x,T,M,d)}return r}};function gd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ym(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Zm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=gd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Ym(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),po(t.settings)&&(n.settings={inTangents:Vs(t.settings.inTangents,Array),outTangents:Vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case Ro:e=this.InterpolantFactoryMethodLinear;break;case xo:e=this.InterpolantFactoryMethodSmooth;break;case jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;po(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;po(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Gt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Fp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[p+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ro;var Gi=class extends An{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ir;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="color";var el=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="number";var nl=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Qe.slerpFlat(r,0,a,l-o,a,l,c);return r}},sa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends An{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ir;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new sl,rl=class{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=new N,go=new Qe,ni=new N,ps=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mo,go,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(mo,go,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Oi=new N,bf=new ct,wf=new ct,je=class extends ps{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,bf,wf),e.subVectors(wf,bf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var al=class extends ps{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Hs=-90,Ws=1,er=class extends Nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Hs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new je(Hs,Ws,t,e);r.layers=this.layers,this.add(r);let a=new je(Hs,Ws,t,e);a.layers=this.layers,this.add(a);let o=new je(Hs,Ws,t,e);o.layers=this.layers,this.add(o);let c=new je(Hs,Ws,t,e);c.layers=this.layers,this.add(c);let l=new je(Hs,Ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ol=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gh="\\[\\]\\.:\\/",Jm=new RegExp("["+Gh+"]","g"),Vh="[^"+Gh+"]",$m="[^"+Gh.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",Vh),jm=/(WCOD+)?/.source.replace("WCOD",$m),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),e0=new RegExp("^"+Km+jm+Qm+t0+"$"),n0=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],oh=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(t){let e=e0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);n0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(n)||vo.includes(e.objectIndex)||vo.includes(s)||vo.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=oh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qy=new Float32Array(1);var lh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Hh(i,t,e,n){let s=i0(n);switch(e){case Ch:return i*t;case fl:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case ml:return i*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:case _l:return Math.max(i,16)*Math.max(t,8)/4;case gl:case xl:return Math.max(i,8)*Math.max(t,8)/2;case yl:case Ml:case bl:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:case fa:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kl:case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i0(i){switch(i){case En:case wh:return{byteLength:1,components:1};case sr:case Th:case Rn:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Jn:case cl:case Cn:return{byteLength:4,components:1};case Ah:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function r0(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let x=f[p],d=f[m];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++p,f[p]=d)}f.length=p+1;for(let m=0,x=f.length;m<x;m++){let d=f[m];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,K0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,ig=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,sg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Wg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,av=`uniform sampler2D t2D;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,fv=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dv=`#define DISTANCE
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
}`,pv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`uniform float scale;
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
}`,xv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,bv=`#define MATCAP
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
}`,wv=`#define MATCAP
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ev=`#define PHONG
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
}`,Cv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Rv=`#define STANDARD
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
}`,Pv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Iv=`#define TOON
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
}`,Lv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Dv=`uniform float size;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Fv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Ov=`uniform float rotation;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:a0,alphahash_pars_fragment:o0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:v0,bsdfs:x0,iridescence_fragment:_0,bumpmap_pars_fragment:y0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:w0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:E0,color_vertex:C0,common:R0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:N0,colorspace_fragment:U0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:K0,envmap_vertex:G0,fog_vertex:V0,fog_pars_vertex:H0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:J0,lights_pars_begin:$0,lights_toon_fragment:j0,lights_toon_pars_fragment:Q0,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:ag,lightprobes_pars_fragment:og,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:fg,map_pars_fragment:dg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:vg,morphinstance_vertex:xg,morphcolor_vertex:_g,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:Sg,normal_fragment_begin:bg,normal_fragment_maps:wg,normal_pars_fragment:Tg,normal_pars_vertex:Ag,normal_vertex:Eg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Rg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Ng,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Hg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:Jg,specularmap_pars_fragment:$g,tonemapping_fragment:Kg,tonemapping_pars_fragment:jg,transmission_fragment:Qg,transmission_pars_fragment:tv,uv_pars_fragment:ev,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:sv,background_vert:rv,background_frag:av,backgroundCube_vert:ov,backgroundCube_frag:lv,cube_vert:cv,cube_frag:hv,depth_vert:uv,depth_frag:fv,distance_vert:dv,distance_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:vv,linedashed_frag:xv,meshbasic_vert:_v,meshbasic_frag:yv,meshlambert_vert:Mv,meshlambert_frag:Sv,meshmatcap_vert:bv,meshmatcap_frag:wv,meshnormal_vert:Tv,meshnormal_frag:Av,meshphong_vert:Ev,meshphong_frag:Cv,meshphysical_vert:Rv,meshphysical_frag:Pv,meshtoon_vert:Iv,meshtoon_frag:Lv,points_vert:Dv,points_frag:Nv,shadow_vert:Uv,shadow_frag:Fv,sprite_vert:Ov,sprite_frag:Bv},va=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ms});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=fn),new er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new er(1,10,null),this._boxMesh=new we(new $e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $l(i,t,e){return new va(i,{minFilter:Zn,generateMipmaps:t,type:Rn,colorSpace:as,depthBuffer:e})}function ar(i,t,e){return new Tn({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:tn,blending:ms,depthTest:!1,depthWrite:!1})}function xd(i){return ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _d(i){return ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zv=256,yd=256,kv=512,qh=class{constructor(t){this._cubeMapGenerator=new Jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pa(6/r),16),zv),o=Math.min(2*a,yd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$l(a,!1,!1),n.texture.minFilter=fn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gv());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pa(s),yd),kv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gv(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var At={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},di={basic:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:an([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:an([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:an([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:an([At.points,At.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:an([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:an([At.common,At.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:an([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:an([At.sprite,At.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:an([At.common,At.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:an([At.lights,At.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};di.physical={uniforms:an([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Yl={r:0,b:0,g:0},Vv=new le,kd=new Yt;kd.set(-1,0,0,0,1,0,0,0,1);function Hv(i,t,e,n,s,r){let a=new Wt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,p=new WeakMap,m=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Ti||v===Wi||v===aa||v===oa)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(E):M=t.get(M)}return M}function d(E){let M=E.background,v=p.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(E,v));let S=E.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==S){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new qh(i)),v.renderTarget=m.fromTexture(M,S,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(E){let M=!1,v=x(E);v===null?T(a,o):v&&v.isColor&&(T(v,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,M){let v=x(M);v&&v.isCubeTexture?(l===void 0&&(l=new we(new $e(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:_s(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kd),l.material.toneMapped=pe.getTransfer(v.colorSpace)!==Se,(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new we(new zi(2,2),new Tn({name:"BackgroundMaterial",uniforms:_s(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=pe.getTransfer(v.colorSpace)!==Se,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function T(E,M){E.getRGB(Yl,kh(i)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,M,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:g,addToRenderList:y,dispose:_}}function Wv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,F,A,I,D){let B=!1,V=u(L,I,A,F);r!==V&&(r=V,l(r.object)),B=p(L,I,A,D),B&&m(L,I,A,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(L,F,A,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,F,A,I){let D=I.wireframe===!0,B=n[F.id];B===void 0&&(B={},n[F.id]=B);let V=L.isInstancedMesh===!0?L.id:0,W=B[V];W===void 0&&(W={},B[V]=W);let H=W[A.id];H===void 0&&(H={},W[A.id]=H);let Z=H[D];return Z===void 0&&(Z=f(c()),H[D]=Z),Z}function f(L){let F=[],A=[],I=[];for(let D=0;D<e;D++)F[D]=0,A[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:A,attributeDivisors:I,object:L,attributes:{},index:null}}function p(L,F,A,I){let D=r.attributes,B=F.attributes,V=0,W=A.getAttributes();for(let H in W)if(W[H].location>=0){let nt=D[H],it=B[H];if(it===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),nt===void 0||nt.attribute!==it||it&&nt.data!==it.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function m(L,F,A,I){let D={},B=F.attributes,V=0,W=A.getAttributes();for(let H in W)if(W[H].location>=0){let nt=B[H];nt===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor));let it={};it.attribute=nt,nt&&nt.data&&(it.data=nt.data),D[H]=it,V++}r.attributes=D,r.attributesNum=V,r.index=I}function x(){let L=r.newAttributes;for(let F=0,A=L.length;F<A;F++)L[F]=0}function d(L){g(L,0)}function g(L,F){let A=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;A[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),D[L]!==F&&(i.vertexAttribDivisor(L,F),D[L]=F)}function y(){let L=r.newAttributes,F=r.enabledAttributes;for(let A=0,I=F.length;A<I;A++)F[A]!==L[A]&&(i.disableVertexAttribArray(A),F[A]=0)}function T(L,F,A,I,D,B,V){V===!0?i.vertexAttribIPointer(L,F,A,D,B):i.vertexAttribPointer(L,F,A,I,D,B)}function _(L,F,A,I){x();let D=I.attributes,B=A.getAttributes(),V=F.defaultAttributeValues;for(let W in B){let H=B[W];if(H.location>=0){let Z=D[W];if(Z===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let nt=Z.normalized,it=Z.itemSize,G=t.get(Z);if(G===void 0)continue;let O=G.buffer,$=G.type,lt=G.bytesPerElement,vt=$===i.INT||$===i.UNSIGNED_INT||Z.gpuType===cl;if(Z.isInterleavedBufferAttribute){let ot=Z.data,Rt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,ie=Z.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Nt=0;Nt<H.locationSize;Nt++)g(H.location+Nt,ot.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Nt=0;Nt<H.locationSize;Nt++)d(H.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Nt=0;Nt<H.locationSize;Nt++)T(H.location+Nt,it/H.locationSize,$,nt,Rt*lt,(ie+it/H.locationSize*Nt)*lt,vt)}else{if(Z.isInstancedBufferAttribute){for(let ot=0;ot<H.locationSize;ot++)g(H.location+ot,Z.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ot=0;ot<H.locationSize;ot++)d(H.location+ot);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ot=0;ot<H.locationSize;ot++)T(H.location+ot,it/H.locationSize,$,nt,it*lt,it/H.locationSize*ot*lt,vt)}}else if(V!==void 0){let nt=V[W];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(H.location,nt);break;case 3:i.vertexAttrib3fv(H.location,nt);break;case 4:i.vertexAttrib4fv(H.location,nt);break;default:i.vertexAttrib1fv(H.location,nt)}}}}y()}function E(){P();for(let L in n){let F=n[L];for(let A in F){let I=F[A];for(let D in I){let B=I[D];for(let V in B)h(B[V].object),delete B[V];delete I[D]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let A in F){let I=F[A];for(let D in I){let B=I[D];for(let V in B)h(B[V].object),delete B[V];delete I[D]}}delete n[L.id]}function v(L){for(let F in n){let A=n[F];for(let I in A){let D=A[I];if(D[L.id]===void 0)continue;let B=D[L.id];for(let V in B)h(B[V].object),delete B[V];delete D[L.id]}}}function S(L){for(let F in n){let A=n[F],I=L.isInstancedMesh===!0?L.id:0,D=A[I];if(D!==void 0){for(let B in D){let V=D[B];for(let W in V)h(V[W].object),delete V[W];delete D[B]}delete A[I],Object.keys(A).length===0&&delete n[F]}}}function P(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:d,disableUnusedAttributes:y}}function Xv(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==$n&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==En&&v!==Cn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:_,maxSamples:E,samples:M}}function Yv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new bn,o=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!d)r?h(null):l();else{let y=r?0:n,T=y*4,_=g.clippingState||null;c.value=_,_=h(m,f,T,p);for(let E=0;E!==T;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,m){let x=u!==null?u.length:0,d=null;if(x!==0){if(d=c.value,m!==!0||d===null){let g=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<g)&&(d=new Float32Array(g));for(let T=0,_=p;T!==x;++T,_+=4)a.copy(u[T]).applyMatrix4(y,o),a.normal.toArray(d,_),d[_+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var Md=256,Zv=3,Jv=20,Gd=256,Vd=16,$v=3,Kv=new N,jv=new Wt,Kl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Kv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(jv));let d=new er(n,s,h);return d.position.copy(o),d.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Md,pa(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===Wi?this._setSize(t.image.length===0?Md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$l(t,!1,!1),n=Math.log2(t)-Zv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qv(),this._integrationMaterial=tx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$v)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Gd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ex());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Qv(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tx(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ex(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function nx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===aa||p===oa)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new va(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===aa||p===oa,x=p===Ti||p===Wi;if(m||x){let d=e.get(f),g=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Kl(i)),d=m?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let y=f.image;return m&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new Kl(i)),d=m?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,p){return p===aa?f.mapping=Ti:p===oa&&(f.mapping=Wi),f}function c(f){let p=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&p++;return p===m}function l(f){let p=f.target;p.removeEventListener("dispose",l);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ix(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function sx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let d in x)t.update(x[d],i.ARRAY_BUFFER)}function u(m){let x=m.index,d=m.attributes.position,g=0;if(d===void 0)return;let y=x!==null?x.count:d.count-1,T=d.count>=65535?zr:Br,_=new T(Math.ceil(y/3)*6,1),E=_.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,P=0;S<y;S+=3){let C=v[S+0],L=v[S+1],F=v[S+2];E[P++]=C,E[P++]=L,E[P++]=L,E[P++]=F,E[P++]=F,E[P++]=C}}else{g=d.version;for(let v=0,S=0;v<y;v+=3){let P=v+0,C=v+1,L=v+2;E[S++]=P,E[S++]=C,E[S++]=C,E[S++]=L,E[S++]=L,E[S++]=P}}_.version=g;let M=r.get(m);M&&t.remove(M),r.set(m,_)}function f(m){let x=r.get(m);if(x){let d=m.index;d!==null&&x.version<d.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function rx(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let d=0;d<p;d++)x+=f[d];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ax(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ox(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),x===!0&&(T=3);let _=o.attributes.position.count*T,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*E*4*u),v=new Ur(M,_,E,u);v.type=Cn,v.needsUpdate=!0;let S=T*4;for(let C=0;C<u;C++){let L=d[C],F=g[C],A=y[C],I=_*E*4*C;for(let D=0;D<L.count;D++){let B=D*S;p===!0&&(s.fromBufferAttribute(L,D),M[I+B+0]=s.x,M[I+B+1]=s.y,M[I+B+2]=s.z,M[I+B+3]=0),m===!0&&(s.fromBufferAttribute(F,D),M[I+B+4]=s.x,M[I+B+5]=s.y,M[I+B+6]=s.z,M[I+B+7]=0),x===!0&&(s.fromBufferAttribute(A,D),M[I+B+8]=s.x,M[I+B+9]=s.y,M[I+B+10]=s.z,M[I+B+11]=A.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new ct(_,E)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lx(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var cx={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[yh]:"AGX_TONE_MAPPING",[Mh]:"NEUTRAL_TONE_MAPPING",[_h]:"CUSTOM_TONE_MAPPING"};function hx(i,t,e,n,s,r){let a=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new me;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let u=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new we(h,u),p=new al(-1,1,1,-1,0,1),m=null,x=null,d=!1,g,y=null,T=[],_=!1,E=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),c!==null&&c.setSize(M,v);for(let S=0;S<T.length;S++){let P=T[S];P.setSize&&P.setSize(M,v)}},this.setEffects=function(M){T=M,_=T.length>0&&T[0].isRenderPass===!0;let v=a.width,S=a.height;T.length>0&&o===null&&(o=new pn(v,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),c=new pn(v,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new wi(v,S),r===!0&&(l.format=ui,l.type=vs)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<T.length;C++){let L=T[C];L.setSize&&L.setSize(v,S),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(M,v){if(d||M.toneMapping===hi&&T.length===0)return!1;if(y=v,v!==null){let S=v.width,P=v.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return _===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=hi,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=g,d=!0;let v=performance.now(),S=(v-E)/1e3;E=v;let P=a,C=o;for(let L=0;L<T.length;L++){let F=T[L];F.enabled!==!1&&(F.render(M,C,P,S),F.needsSwap!==!1&&(P=C,C=C===o?c:o))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,u.defines={},pe.getTransfer(m)===Se&&(u.defines.SRGB_TRANSFER="");let L=cx[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(y),M.render(f,p),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Hd=new dn,Wd=new wi(1,1),Xd=new Xr(1),qd=new Ur,Yd=new Lo,Zd=new Hr,Sd=[],bd=[],wd=new Float32Array(16),Td=new Float32Array(9),Ad=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ql(i,t){let e=bd[t];e===void 0&&(e=new Int32Array(t),bd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Ad.set(n),i.uniformMatrix2fv(this.addr,!1,Ad),Ze(e,n)}}function gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Td.set(n),i.uniformMatrix3fv(this.addr,!1,Td),Ze(e,n)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;wd.set(n),i.uniformMatrix4fv(this.addr,!1,wd),Ze(e,n)}}function xx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function tc(i){return i.version===0&&(i.compareFunction=Dh,i.needsUpdate=!0),i}function Ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tc(Wd):r=Hd,e.setTexture2D(t||r,s)}function Ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yd,s)}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tc(Xd):r=Zd,e.setTextureCube(t||r,s)}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qd,s)}function Px(i){switch(i){case 5126:return ux;case 35664:return fx;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return vx;case 5124:case 35670:return xx;case 35667:case 35671:return _x;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return bx;case 36295:return wx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Rx}}function Ix(i,t){i.uniform1fv(this.addr,t)}function Lx(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function Dx(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function Nx(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function Ux(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fx(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ox(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bx(i,t){i.uniform1iv(this.addr,t)}function zx(i,t){i.uniform2iv(this.addr,t)}function kx(i,t){i.uniform3iv(this.addr,t)}function Gx(i,t){i.uniform4iv(this.addr,t)}function Vx(i,t){i.uniform1uiv(this.addr,t)}function Hx(i,t){i.uniform2uiv(this.addr,t)}function Wx(i,t){i.uniform3uiv(this.addr,t)}function Xx(i,t){i.uniform4uiv(this.addr,t)}function qx(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=tc(Wd):a=Hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Yx(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yd,r[a])}function Zx(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=tc(Xd):a=Zd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Jx(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qd,r[a])}function $x(i){switch(i){case 5126:return Ix;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Hx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}var Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Px(e.type)}},Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function Ed(i,t){i.seq.push(t),i.map[t.id]=t}function Kx(i,t,e){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),a=Wh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ed(e,l===void 0?new Yh(o,i,t):new Zh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Jh(o),Ed(e,u)),e=u}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Kx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jx=37297,Qx=0;function t_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rd=new Yt;function e_(i){pe._getMatrix(Rd,pe.workingColorSpace,i);let t=`mat3( ${Rd.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+t_(i.getShaderSource(t),o)}else return r}function n_(i,t){let e=e_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i_={[mh]:"Linear",[gh]:"Reinhard",[vh]:"Cineon",[xh]:"ACESFilmic",[yh]:"AgX",[Mh]:"Neutral",[_h]:"Custom"};function s_(i,t){let e=i_[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new N;function r_(){pe.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function o_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function l_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ga(i){return i!==""}function Id(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(c_,h_)}function h_(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $h(e)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(i){return i.replace(u_,f_)}function f_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var d_={[ra]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function p_(i){return d_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m_={[Wi]:"ENVMAP_MODE_REFRACTION"};function g_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v_={[ph]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function x_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v_[i.combine]||"ENVMAP_BLENDING_NONE"}function __(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=p_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g_(e),u=x_(e),f=a_(e),p=o_(r),m=s.createProgram(),x,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ga).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ga).join(`
`),d.length>0&&(d+=`
`)):(x=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),d=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?te.tonemapping_pars_fragment:"",e.toneMapping!==hi?s_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),r_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),a=$h(a),a=Id(a,e),a=Ld(a,e),o=$h(o),o=Id(o,e),o=Ld(o,e),a=Dd(a),o=Dd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=g+x+a,T=g+d+o,_=Cd(s,s.VERTEX_SHADER,y),E=Cd(s,s.FRAGMENT_SHADER,T);s.attachShader(m,_),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(_)||"",A=s.getShaderInfoLog(E)||"",I=L.trim(),D=F.trim(),B=A.trim(),V=!0,W=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,E);else{let H=Pd(s,_,"vertex"),Z=Pd(s,E,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+H+`
`+Z)}else I!==""?zt("WebGLProgram: Program Info Log:",I):(D===""||B==="")&&(W=!1);W&&(C.diagnostics={runnable:V,programLog:I,vertexShader:{log:D,prefix:x},fragmentShader:{log:B,prefix:d}})}s.deleteShader(_),s.deleteShader(E),v=new rr(s,m),S=l_(s,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,jx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=E,this}var y_=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=y_++,this.code=t,this.usedTimes=0}};function M_(i){return i===Xi||i===fa||i===da}function S_(i,t,e,n,s,r){let a=new Fr,o=new Kh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,S,P,C,L,F){let A=C.fog,I=L.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=t.get(v.envMap||D,B),W=f[v.type],H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&zt("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,nt=Z!==void 0?Z.length:0,it=0;I.morphAttributes.position!==void 0&&(it=1),I.morphAttributes.normal!==void 0&&(it=2),I.morphAttributes.color!==void 0&&(it=3);let G,O,$,lt;if(W){let Tt=di[W];G=Tt.vertexShader,O=Tt.fragmentShader}else{G=v.vertexShader,O=v.fragmentShader;let Tt=o.getVertexShaderStage(v),Qt=o.getFragmentShaderStage(v);o.update(v,Tt,Qt),$=Tt.id,lt=Qt.id}let vt=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),Rt=L.isInstancedMesh===!0,ie=L.isBatchedMesh===!0,Nt=!!v.map,$t=!!v.matcap,se=!!V,et=se&&V.isPMREMTexture===!0,mt=!!v.aoMap,ft=!!v.lightMap,Pt=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,Jt=!!v.displacementMap,Ot=!!v.emissiveMap,re=!!v.metalnessMap,fe=!!v.roughnessMap,xe=v.anisotropy>0,k=v.clearcoat>0,Ve=v.diffuseRoughness>0,ae=v.dispersion>0,Ce=v.retroreflectivity>0,dt=v.iridescence>0,Ue=v.sheen>0,kt=v.transmission>0,qt=xe&&!!v.anisotropyMap,R=k&&!!v.clearcoatMap,b=k&&!!v.clearcoatNormalMap,X=k&&!!v.clearcoatRoughnessMap,st=Ve&&!!v.diffuseRoughnessMap,tt=dt&&!!v.iridescenceMap,pt=dt&&!!v.iridescenceThicknessMap,xt=Ue&&!!v.sheenColorMap,j=Ue&&!!v.sheenRoughnessMap,Q=!!v.specularMap,gt=!!v.specularColorMap,It=!!v.specularIntensityMap,U=kt&&!!v.transmissionMap,K=kt&&!!v.thicknessMap,rt=!!v.gradientMap,ht=!!v.alphaMap,St=v.alphaTest>0,wt=!!v.alphaHash,Vt=!!v.extensions,at=hi;v.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(at=i.toneMapping);let Kt=et?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ft={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:O,defines:v.defines,customVertexShaderID:$,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:ie,batchingColor:ie&&L._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&L.instanceColor!==null,instancingMorph:Rt&&L.morphTexture!==null,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Nt,matcap:$t,envMap:se,envMapMode:se&&V.mapping,envMapPMREM:et,envMapMaxLod:et?Kt.length-1:null,envMapSize:et?Kt[0].width:null,aoMap:mt,lightMap:ft,bumpMap:Pt,normalMap:Mt,displacementMap:Jt,emissiveMap:Ot,normalMapObjectSpace:Mt&&v.normalMapType===$f,normalMapTangentSpace:Mt&&v.normalMapType===Ph,packedNormalMap:Mt&&v.normalMapType===Ph&&M_(v.normalMap.format),metalnessMap:re,roughnessMap:fe,anisotropy:xe,anisotropyMap:qt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:Ve,diffuseRoughnessMap:st,dispersion:ae,retroreflection:Ce,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:pt,sheen:Ue,sheenColorMap:xt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:gt,specularIntensityMap:It,transmission:kt,transmissionMap:U,thicknessMap:K,gradientMap:rt,opaque:v.transparent===!1&&v.blending===ir&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:St,alphaHash:wt,combine:v.combine,mapUv:Nt&&p(v.map.channel),aoMapUv:mt&&p(v.aoMap.channel),lightMapUv:ft&&p(v.lightMap.channel),bumpMapUv:Pt&&p(v.bumpMap.channel),normalMapUv:Mt&&p(v.normalMap.channel),displacementMapUv:Jt&&p(v.displacementMap.channel),emissiveMapUv:Ot&&p(v.emissiveMap.channel),metalnessMapUv:re&&p(v.metalnessMap.channel),roughnessMapUv:fe&&p(v.roughnessMap.channel),anisotropyMapUv:qt&&p(v.anisotropyMap.channel),clearcoatMapUv:R&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(v.sheenRoughnessMap.channel),specularMapUv:Q&&p(v.specularMap.channel),specularColorMapUv:gt&&p(v.specularColorMap.channel),specularIntensityMapUv:It&&p(v.specularIntensityMap.channel),transmissionMapUv:U&&p(v.transmissionMap.channel),thicknessMapUv:K&&p(v.thicknessMap.channel),alphaMapUv:ht&&p(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Mt||xe),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Nt||ht),fog:!!A,useFog:v.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:it,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Nt&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===Se,decodeVideoTextureEmissive:Ot&&v.emissiveMap.isVideoTexture===!0&&pe.getTransfer(v.emissiveMap.colorSpace)===Se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Be,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(d(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function d(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=f[v.type],P;if(S){let C=di[S];P=md.clone(C.uniforms)}else P=v.uniforms;return P}function T(v,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new __(i,S,v,s),l.push(P),h.set(S,P)),P}function _(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:T,releaseProgram:_,releaseShaderCache:E,programs:l,dispose:M}}function b_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function w_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,x,d,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=m,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=d,y.group=g),t++,y}function c(f,p,m,x,d,g,y){y.reversedDepth===!0&&(d=-d);let T=o(f,p,m,x,d,g);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function l(f,p,m,x,d,g){let y=o(f,p,m,x,d,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,p){e.length>1&&e.sort(f||w_),n.length>1&&n.sort(p||Ud),s.length>1&&s.sort(p||Ud)}function u(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function T_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fd,i.set(n,[a])):s>=r.length?(a=new Fd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Wt};break;case"SpotLight":e={position:new N,direction:new N,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function E_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var C_=0;function R_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P_(i){let t=new A_,e=E_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new le,a=new le;function o(l){let h=0,u=0,f=0,p=0,m=0,x=0,d=0,g=0,y=0,T=0,_=0,E=0,M=0,v=0,S=0,P=0;l.sort(R_);for(let L=0,F=l.length;L<F;L++){let A=l[L],I=A.color,D=A.intensity,B=A.distance,V=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Xi?V=A.shadow.map.texture:V=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=I.r*D,u+=I.g*D,f+=I.b*D;else if(A.isSunLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let H=A.shadow,Z=e.get(A);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=V;let nt=H.getViewportCount();for(let it=0;it<nt;it++)n.sunShadowMatrix[x+it]=H.getMatrix(it),n.sunShadowCascade[x+it]=H._cascadeData[it];x+=nt,m++}n.sun[p]=W,p++}else if(A.isDirectionalLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let H=A.shadow,Z=e.get(A);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=A.shadow.matrix,E++}n.directional[d]=W,d++}else if(A.isSpotLight){let W=t.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(I).multiplyScalar(D),W.distance=B,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,n.spot[y]=W;let H=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,H.updateMatrices(A),A.castShadow&&P++),n.spotLightMatrix[y]=H.matrix,A.castShadow){let Z=e.get(A);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=V,v++}y++}else if(A.isRectAreaLight){let W=t.get(A);W.color.copy(I).multiplyScalar(D),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),n.rectArea[T]=W,T++}else if(A.isPointLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){let H=A.shadow,Z=e.get(A);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=W,g++}else if(A.isHemisphereLight){let W=t.get(A);W.skyColor.copy(A.color).multiplyScalar(D),W.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[_]=W,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==p||C.directionalLength!==d||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==T||C.hemiLength!==_||C.numSunShadows!==m||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=d,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,C.sunLength=p,C.directionalLength=d,C.pointLength=g,C.spotLength=y,C.rectAreaLength=T,C.hemiLength=_,C.numSunShadows=m,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=S,n.version=C_++)}function c(l,h){let u=0,f=0,p=0,m=0,x=0,d=0,g=h.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){let _=l[y];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(_.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),d++}}}return{setup:o,setupView:c,state:n}}function Od(i){let t=new P_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function I_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Od(i),t.set(s,[o])):r>=a.length?(o=new Od(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,N_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],U_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Bd=new le,ma=new N,Xh=new N;function F_(i,t,e){let n=new cs,s=new ct,r=new ct,a=new Me,o=new Zo,c=new Jo,l={},h=e.maxTextureSize,u={[Hi]:tn,[tn]:Hi,[Be]:Be},f=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:L_,fragmentShader:D_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new me;m.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new we(m,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let g=this.type;this.render=function(M,v,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===Ef&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ra);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ms),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let A=g!==this.type;A&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=M.length;I<D;I++){let B=M[I],V=B.shadow;if(V===void 0){zt("WebGLShadowMap:",B,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let W=V.getFrameExtents();s.multiply(W),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,V.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=H,V.map===null||A===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===nr){if(B.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new pn(s.x,s.y,{format:Xi,type:Rn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),V.map.texture.name=B.name+".shadowMap",V.map.depthTexture=new wi(s.x,s.y,Cn),V.map.depthTexture.name=B.name+".shadowMapDepth",V.map.depthTexture.format=ri,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ne,V.map.depthTexture.magFilter=Ne}else B.isPointLight?(V.map=new va(s.x),V.map.depthTexture=new Xr(s.x,Jn)):(V.map=new pn(s.x,s.y),V.map.depthTexture=new wi(s.x,s.y,Jn)),V.map.depthTexture.name=B.name+".shadowMap",V.map.depthTexture.format=ri,this.type===ra?(V.map.depthTexture.compareFunction=H?Lh:Ih,V.map.depthTexture.minFilter=fn,V.map.depthTexture.magFilter=fn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ne,V.map.depthTexture.magFilter=Ne);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Z=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();B.isPointLight!==!0&&V.updateMatrices(B,S);let nt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let it=0;it<Z;it++){let G=V.getCamera(it);if(B.isPointLight){let O=V.camera,$=V.matrix,lt=B.distance||O.far;lt!==O.far&&(O.far=lt,O.updateProjectionMatrix()),ma.setFromMatrixPosition(B.matrixWorld),O.position.copy(ma),Xh.copy(O.position),Xh.add(N_[it]),O.up.copy(U_[it]),O.lookAt(Xh),O.updateMatrixWorld(),$.makeTranslation(-ma.x,-ma.y,-ma.z),Bd.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Bd,O.coordinateSystem,O.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,it),i.clear();else{it===0&&(i.setRenderTarget(V.map),i.clear());let O=V.getViewport(it);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),F.viewport(a)}n=V.getFrustum(it),_(v,S,G,B,nt,this.type)}V.isPointLightShadow!==!0&&this.type===nr&&y(V,S),V.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(P,C,L)};function y(M,v){let S=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new pn(s.x,s.y,{format:Xi,type:Rn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,S,f,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,S,p,x,null)}function T(M,v,S,P){let C=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=C.uuid,A=v.uuid,I=l[F];I===void 0&&(I={},l[F]=I);let D=I[A];D===void 0&&(D=C.clone(),I[A]=D,v.addEventListener("dispose",E)),C=D}if(C.visible=v.visible,C.wireframe=v.wireframe,P===nr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=S}return C}function _(M,v,S,P,C,L){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===nr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let I=t.update(M),D=M.material;if(Array.isArray(D)){let B=I.groups;for(let V=0,W=B.length;V<W;V++){let H=B[V],Z=D[H.materialIndex];if(Z&&Z.visible){let nt=T(M,Z,P,L);M.onBeforeShadow(i,M,v,S,I,nt,H),i.renderBufferDirect(S,null,I,nt,M,H),M.onAfterShadow(i,M,v,S,I,nt,H)}}}else if(D.visible){let B=T(M,D,P,L);M.onBeforeShadow(i,M,v,S,I,B,null),i.renderBufferDirect(S,null,I,B,M,null),M.onAfterShadow(i,M,v,S,I,B,null)}}let A=M.children;for(let I=0,D=A.length;I<D;I++)_(A[I],v,S,P,C,L)}function E(M){M.target.removeEventListener("dispose",E);for(let S in l){let P=l[S],C=M.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function O_(i,t){function e(){let U=!1,K=new Me,rt=null,ht=new Me(0,0,0,0);return{setMask:function(St){rt!==St&&!U&&(i.colorMask(St,St,St,St),rt=St)},setLocked:function(St){U=St},setClear:function(St,wt,Vt,at,Kt){Kt===!0&&(St*=at,wt*=at,Vt*=at),K.set(St,wt,Vt,at),ht.equals(K)===!1&&(i.clearColor(St,wt,Vt,at),ht.copy(K))},reset:function(){U=!1,rt=null,ht.set(-1,0,0,0)}}}function n(){let U=!1,K=!1,rt=null,ht=null,St=null;return{setReversed:function(wt){if(K!==wt){let Vt=t.get("EXT_clip_control");wt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),K=wt;let at=St;St=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(wt){wt?ot(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(wt){rt!==wt&&!U&&(i.depthMask(wt),rt=wt)},setFunc:function(wt){if(K&&(wt=od[wt]),ht!==wt){switch(wt){case yo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=wt}},setLocked:function(wt){U=wt},setClear:function(wt){St!==wt&&(St=wt,K&&(wt=1-wt),i.clearDepth(wt))},reset:function(){U=!1,rt=null,ht=null,St=null,K=!1}}}function s(){let U=!1,K=null,rt=null,ht=null,St=null,wt=null,Vt=null,at=null,Kt=null;return{setTest:function(Ft){U||(Ft?ot(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(Ft){K!==Ft&&!U&&(i.stencilMask(Ft),K=Ft)},setFunc:function(Ft,Tt,Qt){(rt!==Ft||ht!==Tt||St!==Qt)&&(i.stencilFunc(Ft,Tt,Qt),rt=Ft,ht=Tt,St=Qt)},setOp:function(Ft,Tt,Qt){(wt!==Ft||Vt!==Tt||at!==Qt)&&(i.stencilOp(Ft,Tt,Qt),wt=Ft,Vt=Tt,at=Qt)},setLocked:function(Ft){U=Ft},setClear:function(Ft){Kt!==Ft&&(i.clearStencil(Ft),Kt=Ft)},reset:function(){U=!1,K=null,rt=null,ht=null,St=null,wt=null,Vt=null,at=null,Kt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},p=new WeakMap,m=[],x=null,d=!1,g=null,y=null,T=null,_=null,E=null,M=null,v=null,S=new Wt(0,0,0),P=0,C=!1,L=null,F=null,A=null,I=null,D=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,W=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=W>=2);let Z=null,nt={},it=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),O=new Me().fromArray(it),$=new Me().fromArray(G);function lt(U,K,rt,ht){let St=new Uint8Array(4),wt=i.createTexture();i.bindTexture(U,wt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<rt;Vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(K+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return wt}let vt={};vt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(qs),Mt(!1),Jt(ch),ot(i.CULL_FACE),ft(ms);function ot(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Rt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ie(U,K){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===K&&f[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),f[i.DRAW_FRAMEBUFFER]=K,f[i.READ_FRAMEBUFFER]=K,!0):f[U]===K?!1:(i.bindFramebuffer(U,K),f[U]=K,!0)}function Nt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function $t(U,K){let rt=m,ht=!1;if(U){rt=p.get(K),rt===void 0&&(rt=[],p.set(K,rt));let St=U.textures;if(rt.length!==St.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Vt=St.length;wt<Vt;wt++)rt[wt]=i.COLOR_ATTACHMENT0+wt;rt.length=St.length,ht=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ht=!0);ht&&i.drawBuffers(rt)}function se(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let et={[gs]:i.FUNC_ADD,[Rf]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};et[If]=i.MIN,et[Lf]=i.MAX;let mt={[Df]:i.ZERO,[Nf]:i.ONE,[Uf]:i.SRC_COLOR,[fh]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[Ff]:i.ONE_MINUS_SRC_COLOR,[dh]:i.ONE_MINUS_SRC_ALPHA,[kf]:i.ONE_MINUS_DST_COLOR,[Bf]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Wf]:i.CONSTANT_ALPHA,[Xf]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(U,K,rt,ht,St,wt,Vt,at,Kt,Ft){if(U===ms){d===!0&&(Rt(i.BLEND),d=!1);return}if(d===!1&&(ot(i.BLEND),d=!0),U!==Cf){if(U!==g||Ft!==C){if((y!==gs||E!==gs)&&(i.blendEquation(i.FUNC_ADD),y=gs,E=gs),Ft)switch(U){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Un:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",U);break}else switch(U){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Un:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",U);break}T=null,_=null,M=null,v=null,S.set(0,0,0),P=0,g=U,C=Ft}return}St=St||K,wt=wt||rt,Vt=Vt||ht,(K!==y||St!==E)&&(i.blendEquationSeparate(et[K],et[St]),y=K,E=St),(rt!==T||ht!==_||wt!==M||Vt!==v)&&(i.blendFuncSeparate(mt[rt],mt[ht],mt[wt],mt[Vt]),T=rt,_=ht,M=wt,v=Vt),(at.equals(S)===!1||Kt!==P)&&(i.blendColor(at.r,at.g,at.b,Kt),S.copy(at),P=Kt),g=U,C=!1}function Pt(U,K){U.side===Be?Rt(i.CULL_FACE):ot(i.CULL_FACE);let rt=U.side===tn;K&&(rt=!rt),Mt(rt),U.blending===ir&&U.transparent===!1?ft(ms):ft(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ht=U.stencilWrite;o.setTest(ht),ht&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function Jt(U){U!==Tf?(ot(i.CULL_FACE),U!==F&&(U===ch?i.cullFace(i.BACK):U===Af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),F=U}function Ot(U){U!==A&&(V&&i.lineWidth(U),A=U)}function re(U,K,rt){U?(ot(i.POLYGON_OFFSET_FILL),(I!==K||D!==rt)&&(I=K,D=rt,a.getReversed()&&(K=-K,rt=-rt),i.polygonOffset(K,rt))):Rt(i.POLYGON_OFFSET_FILL)}function fe(U){U?ot(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function xe(U){U===void 0&&(U=i.TEXTURE0+B-1),Z!==U&&(i.activeTexture(U),Z=U)}function k(U,K,rt){rt===void 0&&(Z===null?rt=i.TEXTURE0+B-1:rt=Z);let ht=nt[rt];ht===void 0&&(ht={type:void 0,texture:void 0},nt[rt]=ht),(ht.type!==U||ht.texture!==K)&&(Z!==rt&&(i.activeTexture(rt),Z=rt),i.bindTexture(U,K||vt[U]),ht.type=U,ht.texture=K)}function Ve(){let U=nt[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function dt(){try{i.texSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function R(){try{i.texStorage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function b(){try{i.texStorage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function X(){try{i.texImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function st(){try{i.texImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function tt(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function pt(U,K){u[U]!==K&&(i.pixelStorei(U,K),u[U]=K)}function xt(U){O.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),O.copy(U))}function j(U){$.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Q(U,K){let rt=l.get(K);rt===void 0&&(rt=new WeakMap,l.set(K,rt));let ht=rt.get(U);ht===void 0&&(ht=i.getUniformBlockIndex(K,U.name),i.uniformBlockBinding(K,ht,ht),rt.set(U,ht))}function gt(U,K,rt){let St=l.get(K).get(U);c[St]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,rt),c[St]=rt)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,nt={},f={},c={},p=new WeakMap,m=[],x=null,d=!1,g=null,y=null,T=null,_=null,E=null,M=null,v=null,S=new Wt(0,0,0),P=0,C=!1,L=null,F=null,A=null,I=null,D=null,O.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Rt,bindFramebuffer:ie,getBoundFramebuffer:Nt,drawBuffers:$t,useProgram:se,setBlending:ft,setMaterial:Pt,setFlipSided:Mt,setCullFace:Jt,setLineWidth:Ot,setPolygonOffset:re,setScissorTest:fe,activeTexture:xe,bindTexture:k,unbindTexture:Ve,compressedTexImage2D:ae,compressedTexImage3D:Ce,texImage2D:X,texImage3D:st,pixelStorei:pt,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:gt,texStorage2D:R,texStorage3D:b,texSubImage2D:dt,texSubImage3D:Ue,compressedTexSubImage2D:kt,compressedTexSubImage3D:qt,scissor:xt,viewport:j,reset:It}}function B_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap,u=new Set,f,p=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return d?new OffscreenCanvas(R,b):Nr("canvas")}function y(R,b,X){let st=1,tt=qt(R);if((tt.width>X||tt.height>X)&&(st=X/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let pt=Math.floor(st*tt.width),xt=Math.floor(st*tt.height);f===void 0&&(f=g(pt,xt));let j=b?g(pt,xt):f;return j.width=pt,j.height=xt,j.getContext("2d").drawImage(R,0,0,pt,xt),zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+pt+"x"+xt+")."),j}else return"data"in R&&zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function T(R){return R.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,b,X,st,tt,pt=!1){if(R!==null){if(i[R]!==void 0)return i[R];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&xt&&(j=xt.R16_EXT),X===i.SHORT&&xt&&(j=xt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),b===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&xt&&(j=xt.RG16_EXT),X===i.SHORT&&xt&&(j=xt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(X===i.UNSIGNED_SHORT&&xt&&(j=xt.RGB16_EXT),X===i.SHORT&&xt&&(j=xt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Q=pt?Lr:pe.getTransfer(tt);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=Q===Se?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&xt&&(j=xt.RGBA16_EXT),X===i.SHORT&&xt&&(j=xt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(R,b){let X;return R?b===null||b===Jn||b===vs?X=i.DEPTH24_STENCIL8:b===Cn?X=i.DEPTH32F_STENCIL8:b===sr&&(X=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Jn||b===vs?X=i.DEPTH_COMPONENT24:b===Cn?X=i.DEPTH_COMPONENT32F:b===sr&&(X=i.DEPTH_COMPONENT16),X}function S(R,b){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ne&&R.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);n.get(R).__ref=b,m.add(b),x.register(R,b,b)}function C(R){let b=n.get(R).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function L(R){A(R.target)}function F(R){I(R.target)}function A(R){R.removeEventListener("dispose",L),C(R),B(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",F),C(R),W(R)}function D(){for(let R of m){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):A(b))}m.clear(),u.clear()}function B(R){let b=n.get(R);if(b.__webglInit===void 0)return;let X=R.source,st=p.get(X);if(st){let tt=st[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&V(R),Object.keys(st).length===0&&p.delete(X)}n.remove(R)}function V(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let X=R.source,st=p.get(X);delete st[b.__cacheKey],a.memory.textures--}function W(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&A(X),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let pt=0;pt<b.__webglFramebuffer[tt].length;pt++)i.deleteFramebuffer(b.__webglFramebuffer[tt][pt]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=R.textures;for(let tt=0,pt=st.length;tt<pt;tt++){let xt=n.get(st[tt]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(st[tt])}n.remove(R)}let H=0;function Z(){H=0}function nt(){return H}function it(R){H=R}function G(){let R=H;return R>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function O(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function $(R,b){let X=n.get(R);if(R.isVideoTexture&&Ue(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let st=R.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(X,R,b);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function lt(R,b){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ft(X,R,b);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function vt(R,b){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ft(X,R,b);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function ot(R,b){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Pt(X,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}let Rt={[Eo]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},ie={[Ne]:i.NEAREST,[ll]:i.NEAREST_MIPMAP_NEAREST,[bh]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Zf]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Nt={[jf]:i.NEVER,[Dh]:i.ALWAYS,[Qf]:i.LESS,[Ih]:i.LEQUAL,[td]:i.EQUAL,[Lh]:i.GEQUAL,[ed]:i.GREATER,[nd]:i.NOTEQUAL};function $t(R,b){let X=b.magFilter,st=b.minFilter;if(b.type===Cn&&b.format!==ri&&b.format!==ui&&t.has("OES_texture_float_linear")===!1&&((X!==Ne||st!==Ne&&st!==ll)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ne,st=st!==Ne&&st!==fn&&b.mipmaps.length>0?ll:Ne),i.texParameteri(R,i.TEXTURE_WRAP_S,Rt[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Rt[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Rt[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ie[X]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ie[st]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ne||b.minFilter!==bh&&b.minFilter!==Zn||b.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function se(R,b){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",L),P(b));let st=b.source,tt=p.get(st);tt===void 0&&(tt={},p.set(st,tt));let pt=O(b);if(pt!==R.__cacheKey){tt[pt]===void 0&&(tt[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),tt[pt].usedTimes++;let xt=tt[R.__cacheKey];xt!==void 0&&(tt[R.__cacheKey].usedTimes--,xt.usedTimes===0&&V(b)),R.__cacheKey=pt,R.__webglTexture=tt[pt].texture}return X}function et(R,b,X){return Math.floor(Math.floor(R/X)/b)}function mt(R,b,X,st){let pt=R.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,X,st,b.data);else{pt.sort((It,U)=>It.start-U.start);let xt=0;for(let It=1;It<pt.length;It++){let U=pt[xt],K=pt[It],rt=U.start+U.count,ht=et(K.start,b.width,4),St=et(U.start,b.width,4);K.start<=rt+1&&ht===St&&et(K.start+K.count-1,b.width,4)===ht?U.count=Math.max(U.count,K.start+K.count-U.start):(++xt,pt[xt]=K)}pt.length=xt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let It=0,U=pt.length;It<U;It++){let K=pt[It],rt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),St=rt%b.width,wt=Math.floor(rt/b.width),Vt=ht,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,St,wt,Vt,at,X,st,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function ft(R,b,X){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let tt=se(R,b),pt=b.source;e.bindTexture(st,R.__webglTexture,i.TEXTURE0+X);let xt=n.get(pt);if(pt.version!==xt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let at=pe.getPrimaries(pe.workingColorSpace),Kt=b.colorSpace===Ai?null:pe.getPrimaries(b.colorSpace),Ft=b.colorSpace===Ai||at===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=y(b.image,!1,s.maxTextureSize);Q=kt(b,Q);let gt=r.convert(b.format,b.colorSpace),It=r.convert(b.type),U=M(b.internalFormat,gt,It,b.normalized,b.colorSpace,b.isVideoTexture);$t(st,b);let K,rt=b.mipmaps,ht=b.isVideoTexture!==!0,St=xt.__version===void 0||tt===!0,wt=pt.dataReady,Vt=S(b,Q);if(b.isDepthTexture)U=v(b.format===ui,b.type),St&&(ht?e.texStorage2D(i.TEXTURE_2D,1,U,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,gt,It,null));else if(b.isDataTexture)if(rt.length>0){ht&&St&&e.texStorage2D(i.TEXTURE_2D,Vt,U,rt[0].width,rt[0].height);for(let at=0,Kt=rt.length;at<Kt;at++)K=rt[at],ht?wt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,gt,It,K.data):e.texImage2D(i.TEXTURE_2D,at,U,K.width,K.height,0,gt,It,K.data);b.generateMipmaps=!1}else ht?(St&&e.texStorage2D(i.TEXTURE_2D,Vt,U,Q.width,Q.height),wt&&mt(b,Q,gt,It)):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,gt,It,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ht&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,U,rt[0].width,rt[0].height,Q.depth);for(let at=0,Kt=rt.length;at<Kt;at++)if(K=rt[at],b.format!==$n)if(gt!==null)if(ht){if(wt)if(b.layerUpdates.size>0){let Ft=Hh(K.width,K.height,b.format,b.type);for(let Tt of b.layerUpdates){let Qt=K.data.subarray(Tt*Ft/K.data.BYTES_PER_ELEMENT,(Tt+1)*Ft/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Tt,K.width,K.height,1,gt,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,gt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,U,K.width,K.height,Q.depth,0,K.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,gt,It,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,U,K.width,K.height,Q.depth,0,gt,It,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ht&&St&&e.texStorage2D(i.TEXTURE_2D,Vt,U,rt[0].width,rt[0].height);for(let at=0,Kt=rt.length;at<Kt;at++)K=rt[at],b.format!==$n?gt!==null?ht?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,gt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,at,U,K.width,K.height,0,K.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?wt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,gt,It,K.data):e.texImage2D(i.TEXTURE_2D,at,U,K.width,K.height,0,gt,It,K.data)}else if(b.isDataArrayTexture)if(ht){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,U,Q.width,Q.height,Q.depth),wt)if(b.layerUpdates.size>0){let at=Hh(Q.width,Q.height,b.format,b.type);for(let Kt of b.layerUpdates){let Ft=Q.data.subarray(Kt*at/Q.data.BYTES_PER_ELEMENT,(Kt+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,Q.width,Q.height,1,gt,It,Ft)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,It,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,gt,It,Q.data);else if(b.isData3DTexture)ht?(St&&e.texStorage3D(i.TEXTURE_3D,Vt,U,Q.width,Q.height,Q.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,It,Q.data)):e.texImage3D(i.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,gt,It,Q.data);else if(b.isFramebufferTexture){if(St)if(ht)e.texStorage2D(i.TEXTURE_2D,Vt,U,Q.width,Q.height);else{let at=Q.width,Kt=Q.height;for(let Ft=0;Ft<Vt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,U,at,Kt,0,gt,It,null),at>>=1,Kt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==at){at.appendChild(Q),u.add(b),at.onpaint=Qt=>{let He=Qt.changedElements;for(let kn of u)He.includes(kn.image)&&(kn.needsUpdate=!0)},at.requestPaint();return}let Kt;try{Kt=at.getElementImageDefaultSize(Q)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;at.requestPaint();return}let Ft=Math.ceil(Kt.width),Tt=Math.ceil(Kt.height);if(Ft===0||Tt===0)return;(St||R.__width!==Ft||R.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ft,R.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ft,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&St){let at=qt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Vt,U,at.width,at.height)}for(let at=0,Kt=rt.length;at<Kt;at++)K=rt[at],ht?wt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,gt,It,K):e.texImage2D(i.TEXTURE_2D,at,U,gt,It,K);b.generateMipmaps=!1}else if(ht){if(St){let at=qt(Q);e.texStorage2D(i.TEXTURE_2D,Vt,U,at.width,at.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,It,Q)}else e.texImage2D(i.TEXTURE_2D,0,U,gt,It,Q);T(b)&&b.mipmapsAutoUpdate===!0&&_(st),xt.__version=pt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Pt(R,b,X){if(b.image.length!==6)return;let st=se(R,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let pt=n.get(tt);if(tt.version!==pt.__version||st===!0){e.activeTexture(i.TEXTURE0+X);let xt=pe.getPrimaries(pe.workingColorSpace),j=b.colorSpace===Ai?null:pe.getPrimaries(b.colorSpace),Q=b.colorSpace===Ai||xt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=b.isCompressedTexture||b.image[0].isCompressedTexture,It=b.image[0]&&b.image[0].isDataTexture,U=[];for(let Tt=0;Tt<6;Tt++)!gt&&!It?U[Tt]=y(b.image[Tt],!0,s.maxCubemapSize):U[Tt]=It?b.image[Tt].image:b.image[Tt],U[Tt]=kt(b,U[Tt]);let K=U[0],rt=r.convert(b.format,b.colorSpace),ht=r.convert(b.type),St=M(b.internalFormat,rt,ht,b.normalized,b.colorSpace),wt=b.isVideoTexture!==!0,Vt=pt.__version===void 0||st===!0,at=tt.dataReady,Kt=S(b,K);$t(i.TEXTURE_CUBE_MAP,b);let Ft;if(b.isDepthTexture){if(St=v(b.format===ui,b.type),Vt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,K.width,K.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,K.width,K.height,0,rt,ht,null)}else if(gt){wt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,St,K.width,K.height);for(let Tt=0;Tt<6;Tt++){Ft=U[Tt].mipmaps;for(let Qt=0;Qt<Ft.length;Qt++){let He=Ft[Qt];b.format!==$n?rt!==null?wt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,0,0,He.width,He.height,rt,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,St,He.width,He.height,0,He.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,0,0,He.width,He.height,rt,ht,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,St,He.width,He.height,0,rt,ht,He.data)}}}else{if(Ft=b.mipmaps,wt&&Vt){Ft.length>0&&Kt++;let Tt=qt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,St,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(It){wt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,U[Tt].width,U[Tt].height,rt,ht,U[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,U[Tt].width,U[Tt].height,0,rt,ht,U[Tt].data);for(let Qt=0;Qt<Ft.length;Qt++){let kn=Ft[Qt].image[Tt].image;wt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,0,0,kn.width,kn.height,rt,ht,kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,St,kn.width,kn.height,0,rt,ht,kn.data)}}else{wt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,rt,ht,U[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,rt,ht,U[Tt]);for(let Qt=0;Qt<Ft.length;Qt++){let He=Ft[Qt];wt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,0,0,rt,ht,He.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,St,rt,ht,He.image[Tt])}}}T(b)&&b.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),pt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Mt(R,b,X,st,tt,pt){let xt=r.convert(X.format,X.colorSpace),j=r.convert(X.type),Q=M(X.internalFormat,xt,j,X.normalized,X.colorSpace),gt=n.get(b),It=n.get(X);if(It.__renderTarget=b,!gt.__hasExternalTextures){let U=Math.max(1,b.width>>pt),K=Math.max(1,b.height>>pt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,pt,Q,U,K,b.depth,0,xt,j,null):e.texImage2D(tt,pt,Q,U,K,0,xt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),dt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,It.__webglTexture,0,Ce(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,It.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(R,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let st=b.depthTexture,tt=st&&st.isDepthTexture?st.type:null,pt=v(b.stencilBuffer,tt),xt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(b),pt,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(b),pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,R)}else{let st=b.textures;for(let tt=0;tt<st.length;tt++){let pt=st[tt],xt=r.convert(pt.format,pt.colorSpace),j=r.convert(pt.type),Q=M(pt.internalFormat,xt,j,pt.normalized,pt.colorSpace);dt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(b),Q,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(R,b,X){let st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(b.depthTexture);tt.__renderTarget=b;let pt=st?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||pt.width!==b.width||pt.height!==b.height)&&(pt.width=b.width,pt.height=b.height,b.depthTexture.needsUpdate=!0),st?ot(b.depthTexture,0):$(b.depthTexture,0);let xt=tt.__webglTexture,j=Ce(b),Q=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,gt=b.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ri)dt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,xt,0);else if(b.depthTexture.format===ui)dt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(R){let b=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=st}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let st=0;st<6;st++)Ot(b.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?Ot(b.__webglFramebuffer[0],R,0):Ot(b.__webglFramebuffer,R,0);else if(X){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),Jt(b.__webglDepthbuffer[st],R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,pt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Jt(b.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(R,b,X){let st=n.get(R);b!==void 0&&Mt(st.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&re(R)}function xe(R){let b=R.texture,X=n.get(R),st=n.get(b);R.addEventListener("dispose",F),P(R);let tt=R.textures,pt=R.isWebGLCubeRenderTarget===!0,xt=tt.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,a.memory.textures++),pt){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)X.__webglFramebuffer[j][Q]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(xt)for(let j=0,Q=tt.length;j<Q;j++){let gt=n.get(tt[j]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&dt(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let gt=r.convert(Q.format,Q.colorSpace),It=r.convert(Q.type),U=M(Q.internalFormat,gt,It,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=Ce(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,U,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),$t(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Mt(X.__webglFramebuffer[j][Q],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Mt(X.__webglFramebuffer[j],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(b)?_(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let j=0,Q=tt.length;j<Q;j++){let gt=tt[j],It=n.get(gt),U=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,It.__webglTexture),$t(U,gt),Mt(X.__webglFramebuffer,R,gt,i.COLOR_ATTACHMENT0+j,U,0),T(gt)&&_(U)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),$t(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Mt(X.__webglFramebuffer[Q],R,b,i.COLOR_ATTACHMENT0,j,Q);else Mt(X.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,j,0);T(b)?_(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&re(R)}function k(R){let b=R.textures;for(let X=0,st=b.length;X<st;X++){let tt=b[X];if(T(tt)&&tt.mipmapsAutoUpdate===!0){let pt=E(R),xt=n.get(tt).__webglTexture;e.bindTexture(pt,xt),_(pt),e.unbindTexture()}}}let Ve=[];function ae(R){if(R.samples>0){if(dt(R)===!1){let b=R.textures,X=R.width,st=R.height,tt=i.COLOR_BUFFER_BIT,pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(R),j=b.length>1;if(j)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let It=n.get(b[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,X,st,0,0,X,st,tt,i.NEAREST),c===!0&&(Ve.length=0,Ve.push(i.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ve.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let It=n.get(b[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ce(R){return Math.min(s.maxSamples,R.samples)}function dt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ue(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function kt(R,b){let X=R.colorSpace,st=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==as&&X!==Ai&&(pe.getTransfer(X)===Se?(st!==$n||tt!==En)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",X)),b}function qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=Z,this.getTextureUnits=nt,this.setTextureUnits=it,this.setTexture2D=$,this.setTexture2DArray=lt,this.setTexture3D=vt,this.setTextureCube=ot,this.rebindTextures=fe,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=dt,this.dispose=D}function z_(i,t){function e(n,s=Ai){let r,a=pe.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Th)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Rh)return i.RGB;if(n===$n)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===vl||n===xl||n===_l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===Sl||n===bl||n===wl||n===fa||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===El||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Gl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Wl||n===da||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:k_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,m=null,x=typeof XRWebGLBinding<"u",d=new Qh,g={},y=e.getContextAttributes(),T=null,_=null,E=[],M=[],v=new ct,S=null,P=null,C=new je;C.viewport=new Me;let L=new je;L.viewport=new Me;let F=[C,L],A=new ol,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let $=E[O];return $===void 0&&($=new $s,E[O]=$),$.getTargetRaySpace()},this.getControllerGrip=function(O){let $=E[O];return $===void 0&&($=new $s,E[O]=$),$.getGripSpace()},this.getHand=function(O){let $=E[O];return $===void 0&&($=new $s,E[O]=$),$.getHandSpace()};function B(O){let $=M.indexOf(O.inputSource);if($===-1)return;let lt=E[$];lt!==void 0&&(lt.update(O.inputSource,O.frame,l||a),lt.dispatchEvent({type:O.type,data:O.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",W);for(let O=0;O<E.length;O++){let $=M[O];$!==null&&(M[O]=null,E[O].disconnect($))}I=null,D=null,d.reset();for(let O in g)delete g[O];if(t.setRenderTarget(T),p=null,f=null,u=null,s=null,_=null,G.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),P!==null){let O=P.camera;O.fov=P.fov,O.zoom=P.zoom,O.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,vt=null,ot=null;y.depth&&(ot=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=y.stencil?ui:ri,vt=y.stencil?vs:Jn);let Rt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new pn(f.textureWidth,f.textureHeight,{format:$n,type:En,depthTexture:new wi(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new pn(p.framebufferWidth,p.framebufferHeight,{format:$n,type:En,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),G.setContext(s),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function W(O){for(let $=0;$<O.removed.length;$++){let lt=O.removed[$],vt=M.indexOf(lt);vt>=0&&(M[vt]=null,E[vt].disconnect(lt))}for(let $=0;$<O.added.length;$++){let lt=O.added[$],vt=M.indexOf(lt);if(vt===-1){for(let Rt=0;Rt<E.length;Rt++)if(Rt>=M.length){M.push(lt),vt=Rt;break}else if(M[Rt]===null){M[Rt]=lt,vt=Rt;break}if(vt===-1)break}let ot=E[vt];ot&&ot.connect(lt)}}function H(O,$){$===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices($.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let $=O.near,lt=O.far;d.texture!==null&&(d.depthNear>0&&($=d.depthNear),d.depthFar>0&&(lt=d.depthFar)),A.near=L.near=C.near=$,A.far=L.far=C.far=lt,(I!==A.near||D!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,D=A.far),A.layers.mask=O.layers.mask|6,C.layers.mask=A.layers.mask&-5,L.layers.mask=A.layers.mask&-3;let vt=O.parent,ot=A.cameras;H(A,vt);for(let Rt=0;Rt<ot.length;Rt++)H(ot[Rt],vt);A.projectionMatrix.copy(C.projectionMatrix),A.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&O.isPerspectiveCamera&&(P={camera:O,fov:O.fov,zoom:O.zoom}),Z(O,A,vt)};function Z(O,$,lt){lt===null?O.matrix.copy($.matrixWorld):(O.matrix.copy(lt.matrixWorld),O.matrix.invert(),O.matrix.multiply($.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy($.projectionMatrix),O.projectionMatrixInverse.copy($.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Zs*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(O){c=O,f!==null&&(f.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(A)},this.getCameraTexture=function(O){return g[O]};let nt=null;function it(O,$){if(h=$.getViewerPose(l||a),m=$,h!==null){let lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let vt=!1;lt.length!==A.cameras.length&&(A.cameras.length=0,vt=!0);for(let Nt=0;Nt<lt.length;Nt++){let $t=lt[Nt],se=null;if(p!==null)se=p.getViewport($t);else{let mt=u.getViewSubImage(f,$t);se=mt.viewport,Nt===0&&(t.setRenderTargetTextures(_,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(_))}let et=F[Nt];et===void 0&&(et=new je,et.layers.enable(Nt),et.viewport=new Me,F[Nt]=et),et.matrix.fromArray($t.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray($t.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(se.x,se.y,se.width,se.height),Nt===0&&(A.matrix.copy(et.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),vt===!0&&A.cameras.push(et)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Nt=u.getDepthInformation(lt[0]);Nt&&Nt.isValid&&Nt.texture&&d.init(Nt,s.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Nt=0;Nt<lt.length;Nt++){let $t=lt[Nt].camera;if($t){let se=g[$t];se||(se=new qr,g[$t]=se);let et=u.getCameraImage($t);se.sourceTexture=et}}}}for(let lt=0;lt<E.length;lt++){let vt=M[lt],ot=E[lt];vt!==null&&ot!==void 0&&ot.update(vt,$,l||a)}nt&&nt(O,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let G=new zd;G.setAnimationLoop(it),this.setAnimationLoop=function(O){nt=O},this.dispose=function(){}}},V_=new le,Jd=new Yt;Jd.set(-1,0,0,0,1,0,0,0,1);function H_(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,kh(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,y,T,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),u(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),f(d,g),g.isMeshPhysicalMaterial&&p(d,g,_)):g.isMeshMatcapMaterial?(r(d,g),m(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),x(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?c(d,g,y,T):g.isSpriteMaterial?l(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===tn&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===tn&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let y=t.get(g),T=y.envMap,_=y.envMapRotation;T&&(d.envMap.value=T,d.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Jd),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function c(d,g,y,T){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*y,d.scale.value=T*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function l(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function u(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function f(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function p(d,g,y){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,g){g.matcap&&(d.matcap.value=g.matcap)}function x(d,g){let y=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W_(i,t,e,n){let s={},r={};function a(y,T){let _=T.program;n.uniformBlockBinding(y,_,s[y.id])}function o(y,T){let _=s[y.id];_===void 0&&(m(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",d));let E=T.program;n.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(l(y),r[y.id]=M)}function c(y){let T=i.createBuffer(),_=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(y){let T=s[y.id],_=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,v=_.length;M<v;M++){let S=_[M];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],M,P,E);else h(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,_,E){if(f(y,T,_,E)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){let C=v[P],L=x(C,!0);u(C,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function u(y,T,_){typeof y=="number"||typeof y=="boolean"?T[_]=y:y.isMatrix3?(T[_]=y.elements[0],T[_+1]=y.elements[1],T[_+2]=y.elements[2],T[_+3]=0,T[_+4]=y.elements[3],T[_+5]=y.elements[4],T[_+6]=y.elements[5],T[_+7]=0,T[_+8]=y.elements[6],T[_+9]=y.elements[7],T[_+10]=y.elements[8],T[_+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-_),_):y.toArray(T,_)}function f(y,T,_,E){let M=y.value,v=T+"_"+_;if(Array.isArray(M)){E[v]===void 0&&(E[v]=[]);let S=E[v],P=!1;for(let C=0;C<M.length;C++)p(M[C],S,C)===!0&&(P=!0);return P}return p(M,E,v)}function p(y,T,_){if(T[_]===void 0)return typeof y=="number"||typeof y=="boolean"?T[_]=y:ArrayBuffer.isView(y)?T[_]=y.slice():T[_]=y.clone(),!0;{let E=T[_];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return T[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function m(y){let T=y.uniforms,_=0,E=16;for(let v=0,S=T.length;v<S;v++){let P=Array.isArray(T[v])?T[v]:[T[v]];for(let C=0,L=P.length;C<L;C++){let F=P[C],A=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(T[v])||Array.isArray(F.value),D=_;for(let V=0,W=A.length;V<W;V++){let H=A[V],Z=x(H,I),nt=_%E,it=nt%Z.boundary,G=nt+it;_+=it,G!==0&&E-G<Z.storage&&(_+=E-G),V===0&&(D=_),_+=Z.storage}let B=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new B((_-D)/Float32Array.BYTES_PER_ELEMENT),F.__offset=D}}let M=_%E;return M>0&&(_+=E-M),y.__size=_,y.__cache={},this}function x(y,T){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function d(y){let T=y.target;T.removeEventListener("dispose",d),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function q_(){return fi===null&&(fi=new kr(X_,16,16,Xi,Rn),fi.name="DFG_LUT",fi.minFilter=fn,fi.magFilter=fn,fi.wrapS=ii,fi.wrapT=ii,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var jl=class{constructor(t={}){let{canvas:e=sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=En}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=p,d=new Set([ml,pl,dl]),g=new Set([En,Jn,sr,vs,hl,ul]),y=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,v=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,F=null,A=null,I=null,D=null;this._outputColorSpace=un;let B=0,V=0,W=null,H=-1,Z=null,nt=new Me,it=new Me,G=null,O=new Wt(0),$=0,lt=e.width,vt=e.height,ot=1,Rt=null,ie=null,Nt=new Me(0,0,lt,vt),$t=new Me(0,0,lt,vt),se=!1,et=new cs,mt=new No,ft=!1,Pt=!1,Mt=new le,Jt=new N,Ot=new Me,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function xe(){return W===null?ot:1}let k=n;function Ve(w,z){return e.getContext(w,z)}let ae,Ce,dt,Ue,kt,qt,R,b,X,st,tt,pt,xt,j,Q,gt,It,U,K,rt,ht,St,wt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),k===null){let z="webgl2";if(k=Ve(z,w),k===null)throw Ve(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(w){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Gt("WebGLRenderer: "+w.message),w}function Vt(){ae=new ix(k),ae.init(),ht=new z_(k,ae),Ce=new qv(k,ae,t,ht),dt=new O_(k,ae),Ce.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),A=k.createFramebuffer(),I=k.createFramebuffer(),D=k.createFramebuffer(),Ue=new ax(k),kt=new b_,qt=new B_(k,ae,dt,kt,Ce,ht,Ue),R=new nx(C),b=new r0(k),St=new Wv(k,b),X=new sx(k,b,Ue,St),st=new lx(k,X,b,St,Ue),U=new ox(k,Ce,qt),Q=new Yv(kt),tt=new S_(C,R,ae,Ce,St,Q),pt=new H_(C,kt),xt=new T_,j=new I_(ae),It=new Hv(C,R,dt,st,m,c),gt=new F_(C,st,Ce),wt=new W_(k,Ue,Ce,dt),K=new Xv(k,ae,Ue),rt=new rx(k,ae,Ue),Ue.programs=tt.programs,C.capabilities=Ce,C.extensions=ae,C.properties=kt,C.renderLists=xt,C.shadowMap=gt,C.state=dt,C.info=Ue}x!==En&&(P=new hx(x,e.width,e.height,o,s,r));let at=new tu(C,k);this.xr=at,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(w){w===void 0||w===ot||(ot=w,this.setSize(lt,vt,!1))},this.getSize=function(w){return w.set(lt,vt)},this.setSize=function(w,z,J=!0){if(at.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=w,vt=z,e.width=Math.floor(w*ot),e.height=Math.floor(z*ot),J===!0&&(e.style.width=w+"px",e.style.height=z+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(lt*ot,vt*ot).floor()},this.setDrawingBufferSize=function(w,z,J){lt=w,vt=z,ot=J,e.width=Math.floor(w*J),e.height=Math.floor(z*J),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(x===En){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(nt)},this.getViewport=function(w){return w.copy(Nt)},this.setViewport=function(w,z,J,q){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,z,J,q),dt.viewport(nt.copy(Nt).multiplyScalar(xe()).round())},this.getScissor=function(w){return w.copy($t)},this.setScissor=function(w,z,J,q){w.isVector4?$t.set(w.x,w.y,w.z,w.w):$t.set(w,z,J,q),dt.scissor(it.copy($t).multiplyScalar(xe()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){dt.setScissorTest(se=w)},this.setOpaqueSort=function(w){Rt=w},this.setTransparentSort=function(w){ie=w},this.getClearColor=function(w){return w.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,J=!0){let q=0;if(w){let Y=!1;if(W!==null){let _t=W.texture.format;Y=d.has(_t)}if(Y){let _t=W.texture.type,Lt=g.has(_t),yt=It.getClearColor(),Ct=It.getClearAlpha(),Bt=yt.r,Ht=yt.g,de=yt.b;Lt?(y[0]=Bt,y[1]=Ht,y[2]=de,y[3]=Ct,k.clearBufferuiv(k.COLOR,0,y)):(T[0]=Bt,T[1]=Ht,T[2]=de,T[3]=Ct,k.clearBufferiv(k.COLOR,0,T))}else q|=k.COLOR_BUFFER_BIT}z&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),P!==null&&P.dispose(),It.dispose(),xt.dispose(),j.dispose(),qt.dispose(),kt.dispose(),R.dispose(),st.dispose(),X.dispose(),St.dispose(),wt.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Ru),at.removeEventListener("sessionend",Pu),Ki.stop()};function Kt(w){w.preventDefault(),Uh("WebGLRenderer: Context Lost."),L=!0}function Ft(){Uh("WebGLRenderer: Context Restored."),L=!1;let w=Ue.autoReset,z=gt.enabled,J=gt.autoUpdate,q=gt.needsUpdate,Y=gt.type;Vt(),Ue.autoReset=w,gt.enabled=z,gt.autoUpdate=J,gt.needsUpdate=q,gt.type=Y}function Tt(w){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Qt(w){let z=w.target;z.removeEventListener("dispose",Qt),He(z)}function He(w){kn(w),kt.remove(w)}function kn(w){let z=kt.get(w).programs;z!==void 0&&(z.forEach(function(J){tt.releaseProgram(J)}),(w.isShaderMaterial||w.isNodeMaterial)&&tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,J,q,Y,_t){z===null&&(z=re);let Lt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=Ip(w,z,J,q,Y);dt.setMaterial(q,Lt);let Ct=J.index,Bt=1;if(q.wireframe===!0){if(Ct=X.getWireframeAttribute(J),Ct===void 0)return;Bt=2}let Ht=J.drawRange,de=J.attributes.position,Ut=Ht.start*Bt,oe=(Ht.start+Ht.count)*Bt;_t!==null&&(Ut=Math.max(Ut,_t.start*Bt),oe=Math.min(oe,(_t.start+_t.count)*Bt)),Ct!==null?(Ut=Math.max(Ut,0),oe=Math.min(oe,Ct.count)):de!=null&&(Ut=Math.max(Ut,0),oe=Math.min(oe,de.count));let Fe=oe-Ut;if(Fe<0||Fe===1/0)return;St.setup(Y,q,yt,J,Ct);let Pe,Re=K;if(Ct!==null&&(Pe=b.get(Ct),Re=rt,Re.setIndex(Pe)),Y.isMesh)q.wireframe===!0?(dt.setLineWidth(q.wireframeLinewidth*xe()),Re.setMode(k.LINES)):Re.setMode(k.TRIANGLES);else if(Y.isLine){let en=q.linewidth;en===void 0&&(en=1),dt.setLineWidth(en*xe()),Y.isLineSegments?Re.setMode(k.LINES):Y.isLineLoop?Re.setMode(k.LINE_LOOP):Re.setMode(k.LINE_STRIP)}else Y.isPoints?Re.setMode(k.POINTS):Y.isSprite&&Re.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let en=Y._multiDrawStarts,Dt=Y._multiDrawCounts,hn=Y._multiDrawCount,ye=Ct?b.get(Ct).bytesPerElement:1,ji=kt.get(q).currentProgram.getUniforms();for(let nn=0;nn<hn;nn++)ji.setValue(k,"_gl_DrawID",nn),Re.render(en[nn]/ye,Dt[nn])}else if(Y.isInstancedMesh)Re.renderInstances(Ut,Fe,Y.count);else if(J.isInstancedBufferGeometry){let en=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Dt=Math.min(J.instanceCount,en);Re.renderInstances(Ut,Fe,Dt)}else Re.render(Ut,Fe)};function Cu(w,z,J,q){F!==null&&w.isNodeMaterial&&F.setObject(q,w),ft===!0&&Q.setState(w,J,!1),w.transparent===!0&&w.side===Be&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,xr(w,z,q),w.side=Hi,w.needsUpdate=!0,xr(w,z,q),w.side=Be):xr(w,z,q)}this.compile=function(w,z,J=null){J===null&&(J=w),F!==null&&F.renderStart(w,z,J),M=j.get(J),M.init(z),S.push(M),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),w!==J&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Pt=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Pt),ft===!0&&Q.setGlobalState(this.clippingPlanes,z),F!==null&&gt.render(M.state.shadowsArray,J,z);let q=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _t=Y.material;if(_t)if(Array.isArray(_t))for(let Lt=0;Lt<_t.length;Lt++){let yt=_t[Lt];Cu(yt,J,z,Y),q.add(yt)}else Cu(_t,J,z,Y),q.add(_t)}),M=S.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(w,z,J=null){let q=this.compile(w,z,J);return new Promise(Y=>{function _t(){if(q.forEach(function(Lt){let Ct=kt.get(Lt).currentProgram;(Ct===void 0||Ct.isReady())&&q.delete(Lt)}),q.size===0){Y(w);return}setTimeout(_t,10)}ae.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Tc=null;function Rp(w){Tc&&Tc(w)}function Ru(){Ki.stop()}function Pu(){Ki.start()}let Ki=new zd;Ki.setAnimationLoop(Rp),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(w){Tc=w,at.setAnimationLoop(w),w===null?Ki.stop():Ki.start()},at.addEventListener("sessionstart",Ru),at.addEventListener("sessionend",Pu),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(w,z);let J=at.enabled===!0&&at.isPresenting===!0,q=P!==null&&(W===null||J)&&P.begin(C,W);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(z),z=at.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,z,W),M=j.get(w,S.length),M.init(z),M.state.textureUnits=qt.getTextureUnits(),S.push(M),Mt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?mt.setFromArrayCamera(z):et.setFromProjectionMatrix(Mt,Ln,z.reversedDepth),Pt=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Pt),E=xt.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Lt=C.xr.getDepthSensingMesh();Lt!==null&&Ac(Lt,z,-1/0,C.sortObjects)}Ac(w,z,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(M.state.lightsArray),C.sortObjects===!0&&E.sort(Rt,ie),fe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,fe&&It.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ft===!0&&Q.beginShadows();let Y=M.state.shadowsArray;if(gt.render(Y,w,z),ft===!0&&Q.endShadows(),(q&&P.hasRenderPass())===!1){let Lt=E.opaque,yt=E.transmissive;if(M.setupLights(),z.isArrayCamera){let Ct=z.cameras;if(yt.length>0)for(let Bt=0,Ht=Ct.length;Bt<Ht;Bt++){let de=Ct[Bt];Lu(Lt,yt,w,de)}fe&&It.render(w);for(let Bt=0,Ht=Ct.length;Bt<Ht;Bt++){let de=Ct[Bt];Iu(E,w,de,de.viewport)}}else yt.length>0&&Lu(Lt,yt,w,z),fe&&It.render(w),Iu(E,w,z)}W!==null&&V===0&&(qt.updateMultisampleRenderTarget(W),qt.updateRenderTargetMipmap(W)),q&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,z),St.resetDefaultState(),H=-1,Z=null,S.pop(),S.length>0?(M=S[S.length-1],qt.setTextureUnits(M.state.textureUnits),ft===!0&&Q.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,F!==null&&F.renderEnd()};function Ac(w,z,J,q){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Lt=z.isArrayCamera?mt:et;if(!w.frustumCulled||w.intersectsFrustum(Lt)){q&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Mt);let yt=st.update(w),Ct=w.material;Ct.visible&&E.push(w,yt,Ct,J,Ot.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let Lt=z.isArrayCamera?mt:et;if(!w.frustumCulled||w.intersectsFrustum(Lt)){let yt=st.update(w),Ct=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ot.copy(yt.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ct)){let Bt=yt.groups;for(let Ht=0,de=Bt.length;Ht<de;Ht++){let Ut=Bt[Ht],oe=Ct[Ut.materialIndex];oe&&oe.visible&&E.push(w,yt,oe,J,Ot.z,Ut,z)}}else Ct.visible&&E.push(w,yt,Ct,J,Ot.z,null,z)}}}let _t=w.children;for(let Lt=0,yt=_t.length;Lt<yt;Lt++)Ac(_t[Lt],z,J,q)}function Iu(w,z,J,q){let{opaque:Y,transmissive:_t,transparent:Lt}=w;M.setupLightsView(J),ft===!0&&Q.setGlobalState(C.clippingPlanes,J),q&&dt.viewport(nt.copy(q)),Y.length>0&&Oa(Y,z,J),_t.length>0&&Oa(_t,z,J),Lt.length>0&&Oa(Lt,z,J),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Lu(w,z,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let Ut=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new pn(1,1,{generateMipmaps:!0,type:Ut?Rn:En,minFilter:Zn,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let _t=M.state.transmissionRenderTarget[q.id],Lt=q.viewport||nt;_t.setSize(Lt.z*C.transmissionResolutionScale,Lt.w*C.transmissionResolutionScale);let yt=C.getRenderTarget(),Ct=C.getActiveCubeFace(),Bt=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor(O),$=C.getClearAlpha(),$<1&&C.setClearColor(16777215,.5),C.clear(),fe&&It.render(J);let Ht=C.toneMapping;C.toneMapping=hi;let de=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),ft===!0&&Q.setGlobalState(C.clippingPlanes,q),Oa(w,J,q),qt.updateMultisampleRenderTarget(_t),qt.updateRenderTargetMipmap(_t),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let oe=0,Fe=z.length;oe<Fe;oe++){let Pe=z[oe],{object:Re,geometry:en,material:Dt,group:hn}=Pe;if(Dt.side===Be&&Re.layers.test(q.layers)){let ye=Dt.side;Dt.side=tn,Dt.needsUpdate=!0,Du(Re,J,q,en,Dt,hn),Dt.side=ye,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(qt.updateMultisampleRenderTarget(_t),qt.updateRenderTargetMipmap(_t))}C.setRenderTarget(yt,Ct,Bt),C.setClearColor(O,$),de!==void 0&&(q.viewport=de),C.toneMapping=Ht}function Oa(w,z,J){let q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,_t=w.length;Y<_t;Y++){let Lt=w[Y],{object:yt,geometry:Ct,group:Bt}=Lt,Ht=Lt.material;Ht.allowOverride===!0&&q!==null&&(Ht=q),yt.layers.test(J.layers)&&Du(yt,z,J,Ct,Ht,Bt)}}function Du(w,z,J,q,Y,_t){F!==null&&Y.isNodeMaterial&&F.setObject(w,Y),w.onBeforeRender(C,z,J,q,Y,_t),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(C,z,J,q,w,_t),Y.transparent===!0&&Y.side===Be&&Y.forceSinglePass===!1?(Y.side=tn,Y.needsUpdate=!0,C.renderBufferDirect(J,z,q,Y,w,_t),Y.side=Hi,Y.needsUpdate=!0,C.renderBufferDirect(J,z,q,Y,w,_t),Y.side=Be):C.renderBufferDirect(J,z,q,Y,w,_t),w.onAfterRender(C,z,J,q,Y,_t)}function Nu(w){let z=0;for(let J of w)J.texture!==null&&z++;return z}function xr(w,z,J){z.isScene!==!0&&(z=re);let q=kt.get(w),Y=M.state.lights,_t=M.state.shadowsArray,Lt=Y.state.version,yt=tt.getParameters(w,Y.state,_t,z,J,M.state.lightProbeGridArray),Ct=tt.getProgramCacheKey(yt),Bt=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=R.get(w.envMap||q.environment,Ht),q.envMapRotation=q.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",Qt),Bt=new Map,q.programs=Bt,q.programVariants=new Map);let de=Bt.get(Ct);if(de!==void 0){if(q.currentProgram===de&&q.lightsStateVersion===Lt)return Fu(w,yt),de}else yt.uniforms=tt.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,J,yt),w.onBeforeCompile(yt,C),de=tt.acquireProgram(yt,Ct),Bt.set(Ct,de),q.uniforms=yt.uniforms;let Ut=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=Q.uniform),Fu(w,yt),q.needsLights=Dp(w),q.lightsStateVersion=Lt,q.needsLights&&(Ut.ambientLightColor.value=Y.state.ambient,Ut.sunLights.value=Y.state.sun,Ut.sunLightShadows.value=Y.state.sunShadow,Ut.directionalLights.value=Y.state.directional,Ut.directionalLightShadows.value=Y.state.directionalShadow,Ut.spotLights.value=Y.state.spot,Ut.spotLightShadows.value=Y.state.spotShadow,Ut.rectAreaLights.value=Y.state.rectArea,Ut.ltc_1.value=Y.state.rectAreaLTC1,Ut.ltc_2.value=Y.state.rectAreaLTC2,Ut.pointLights.value=Y.state.point,Ut.pointLightShadows.value=Y.state.pointShadow,Ut.hemisphereLights.value=Y.state.hemi,Ut.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ut.sunShadowCascade.value=Y.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Y.state.spotLightMatrix,Ut.spotLightMap.value=Y.state.spotLightMap,Ut.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Nu(M.state.lightProbeGridArray),q.currentProgram=de,q.uniformsList=null,de}function Pp(w,z,J,q,Y){let _t=kt.get(w),Lt=_t.currentProgram.id+","+q+","+Y,yt=_t.programVariants.get(Lt);return yt===void 0?(yt=xr(w,z,J),_t.programVariants.set(Lt,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=q,_t.toneMapping=Y),yt}function Uu(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=rr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Fu(w,z){let J=kt.get(w);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Ip(w,z,J,q,Y){z.isScene!==!0&&(z=re),qt.resetTextureUnits();let _t=z.fog,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,yt=W===null?C.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:pe.workingColorSpace,Ct=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Bt=R.get(q.envMap||Lt,Ct),Ht=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,de=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!J.morphAttributes.position,oe=!!J.morphAttributes.normal,Fe=!!J.morphAttributes.color,Pe=hi;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Pe=C.toneMapping);let Re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,en=Re!==void 0?Re.length:0,Dt=kt.get(q),hn=M.state.lights;if(ft===!0&&(Pt===!0||w!==Z)){let Ie=w===Z&&q.id===H;Q.setState(q,w,Ie)}let ye=!1,ji=!1;q.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==hn.state.version||Y.isBatchedMesh&&Dt.batching===!1||!Y.isBatchedMesh&&Dt.batching===!0||Y.isBatchedMesh&&Dt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Dt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Dt.instancing===!1||!Y.isInstancedMesh&&Dt.instancing===!0||Y.isSkinnedMesh&&Dt.skinning===!1||!Y.isSkinnedMesh&&Dt.skinning===!0||Y.isInstancedMesh&&Dt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Dt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Dt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Dt.instancingMorph===!1&&Y.morphTexture!==null||Dt.envMap!==Bt||q.fog===!0&&Dt.fog!==_t||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Q.numPlanes||Dt.numIntersection!==Q.numIntersection)||Dt.vertexAlphas!==Ht||Dt.vertexTangents!==de||Dt.morphTargets!==Ut||Dt.morphNormals!==oe||Dt.morphColors!==Fe||Dt.morphTargetsCount!==en||Dt.numLightProbeGrids!==Nu(M.state.lightProbeGridArray)?ye=!0:(Dt.outputColorSpace!==yt||Dt.toneMapping!==Pe)&&(ji=!0):(ye=!0,Dt.__version=q.version);let nn=Dt.currentProgram;(ye===!0||ji===!0)&&(nn=ji===!0?Pp(q,z,Y,yt,Pe):xr(q,z,Y),F&&q.isNodeMaterial&&F.onUpdateProgram(q,nn,Dt));let Ba=!1,Di=!1,Qi=!1,ge=nn.getUniforms(),Je=Dt.uniforms;if(dt.useProgram(nn.program)&&(Ba=!0,Di=!0,Qi=!0),q.id!==H&&(H=q.id,Di=!0),Ba||Z!==w){dt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ge.setValue(k,"projectionMatrix",w.projectionMatrix),ge.setValue(k,"viewMatrix",w.matrixWorldInverse);let qe=ge.map.cameraPosition;qe!==void 0&&qe.setValue(k,Jt.setFromMatrixPosition(w.matrixWorld)),Ce.logarithmicDepthBuffer&&ge.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ge.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Di=!0,Qi=!0)}if(Dt.needsLights&&(hn.state.sunShadowMap.length>0&&ge.setValue(k,"sunShadowMap",hn.state.sunShadowMap,qt),hn.state.directionalShadowMap.length>0&&ge.setValue(k,"directionalShadowMap",hn.state.directionalShadowMap,qt),hn.state.spotShadowMap.length>0&&ge.setValue(k,"spotShadowMap",hn.state.spotShadowMap,qt),hn.state.pointShadowMap.length>0&&ge.setValue(k,"pointShadowMap",hn.state.pointShadowMap,qt)),Y.isSkinnedMesh){ge.setOptional(k,Y,"bindMatrix"),ge.setOptional(k,Y,"bindMatrixInverse");let Ie=Y.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ge.setValue(k,"boneTexture",Ie.boneTexture,qt))}Y.isBatchedMesh&&(ge.setOptional(k,Y,"batchingTexture"),ge.setValue(k,"batchingTexture",Y._matricesTexture,qt),ge.setOptional(k,Y,"batchingIdTexture"),ge.setValue(k,"batchingIdTexture",Y._indirectTexture,qt),ge.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ge.setValue(k,"batchingColorTexture",Y._colorsTexture,qt));let Gn=J.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&U.update(Y,J,nn),(Di||Dt.receiveShadow!==Y.receiveShadow)&&(Dt.receiveShadow=Y.receiveShadow,ge.setValue(k,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(Je.envMapIntensity.value=z.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=q_()),Di){if(ge.setValue(k,"toneMappingExposure",C.toneMappingExposure),Dt.needsLights&&Lp(Je,Qi),_t&&q.fog===!0&&pt.refreshFogUniforms(Je,_t),pt.refreshMaterialUniforms(Je,q,ot,vt,M.state.transmissionRenderTarget[w.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ie=_,qe=0;for(let ti of M.state.lightProbeGridArray)ti.texture!==null&&(Ie.textures[qe]=ti.texture,Ie.min[qe]=ti.boundingBox.min,Ie.max[qe]=ti.boundingBox.max,Ie.resolution[qe]=ti.resolution,Ie.intensity[qe]=ti.intensity,qe++);for(let ti in Ie)Ie[ti].length=qe;Je.probesSH.value=Ie.textures,Je.probesMin.value=Ie.min,Je.probesMax.value=Ie.max,Je.probesResolution.value=Ie.resolution,Je.probesIntensity.value=Ie.intensity}rr.upload(k,Uu(Dt),Je,qt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(rr.upload(k,Uu(Dt),Je,qt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ge.setValue(k,"center",Y.center),ge.setValue(k,"modelViewMatrix",Y.modelViewMatrix),ge.setValue(k,"normalMatrix",Y.normalMatrix),ge.setValue(k,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Ie=q.uniformsGroups;for(let qe=0,ti=Ie.length;qe<ti;qe++){let Bu=Ie[qe];wt.update(Bu,nn),wt.bind(Bu,nn)}}return nn}function Lp(w,z){w.ambientLightColor.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Dp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(w,z,J){let q=kt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),kt.get(w.texture).__webglTexture=z,kt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let J=kt.get(w);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,J=0){W=w,B=z,V=J;let q=null,Y=!1,_t=!1;if(w){let yt=kt.get(w);if(yt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(k.FRAMEBUFFER,yt.__webglFramebuffer),nt.copy(w.viewport),it.copy(w.scissor),G=w.scissorTest,dt.viewport(nt),dt.scissor(it),dt.setScissorTest(G),H=-1;return}else if(yt.__webglFramebuffer===void 0)qt.setupRenderTarget(w);else if(yt.__hasExternalTextures)qt.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ht=w.depthTexture;if(yt.__boundDepthTexture!==Ht){if(Ht!==null&&kt.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(w)}}let Ct=w.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(_t=!0);let Bt=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[z])?q=Bt[z][J]:q=Bt[z],Y=!0):w.samples>0&&qt.useMultisampledRTT(w)===!1?q=kt.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?q=Bt[J]:q=Bt,nt.copy(w.viewport),it.copy(w.scissor),G=w.scissorTest}else nt.copy(Nt).multiplyScalar(ot).round(),it.copy($t).multiplyScalar(ot).round(),G=se;if(J!==0&&(q=A),dt.bindFramebuffer(k.FRAMEBUFFER,q)&&dt.drawBuffers(w,q),dt.viewport(nt),dt.scissor(it),dt.setScissorTest(G),Y){let yt=kt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,yt.__webglTexture,J)}else if(_t){let yt=z;for(let Ct=0;Ct<w.textures.length;Ct++){let Bt=kt.get(w.textures[Ct]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ct,Bt.__webglTexture,J,yt)}}else if(w!==null&&J!==0){let yt=kt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,J)}H=-1};function Ou(w){let z=kt.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=Ce.textureFormatReadable(w.format),z.__typeReadable=Ce.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,J,q,Y,_t,Lt,yt=0){if(!(w&&w.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Bt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Ct);try{let Ht=w.textures[yt],de=Ht.format,Ut=Ht.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let oe=Ou(Ht);if(oe.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-q&&J>=0&&J<=w.height-Y&&k.readPixels(z,J,q,Y,ht.convert(de),ht.convert(Ut),_t)}finally{dt.bindFramebuffer(k.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,z,J,q,Y,_t,Lt,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(z>=0&&z<=w.width-q&&J>=0&&J<=w.height-Y){let Bt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Ct);let Ht=w.textures[yt],de=Ht.format,Ut=Ht.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let oe=Ou(Ht);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.bufferData(k.PIXEL_PACK_BUFFER,_t.byteLength,k.STREAM_READ),k.readPixels(z,J,q,Y,ht.convert(de),ht.convert(Ut),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(k.READ_FRAMEBUFFER,Bt);let Pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ad(k,Pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_t),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Fe),k.deleteSync(Pe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,J=0){let q=Math.pow(2,-J),Y=Math.floor(w.image.width*q),_t=Math.floor(w.image.height*q),Lt=z!==null?z.x:0,yt=z!==null?z.y:0;qt.setTexture2D(w,0),dt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Lt,yt,Y,_t),dt.unbindTexture()},this.copyTextureToTexture=function(w,z,J=null,q=null,Y=0,_t=0){let Lt,yt,Ct,Bt,Ht,de,Ut,oe,Fe,Pe=w.isCompressedTexture?w.mipmaps[_t]:w.image;if(J!==null)Lt=J.max.x-J.min.x,yt=J.max.y-J.min.y,Ct=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,Ht=J.min.y,de=J.isBox3?J.min.z:0;else{let ge=Math.pow(2,-Y);Lt=Math.floor(w.width*ge),yt=Math.floor(w.height*ge),w.isDataArrayTexture?Ct=Pe.depth:w.isData3DTexture?Ct=Math.floor(Pe.depth*ge):Ct=1,Bt=0,Ht=0,de=0}q!==null?(Ut=q.x,oe=q.y,Fe=q.z):(Ut=0,oe=0,Fe=0);let Re=ht.convert(z.format),en=ht.convert(z.type),Dt;z.isData3DTexture?(qt.setTexture3D(z,0),Dt=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qt.setTexture2DArray(z,0),Dt=k.TEXTURE_2D_ARRAY):(qt.setTexture2D(z,0),Dt=k.TEXTURE_2D),dt.activeTexture(k.TEXTURE0),dt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),dt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),dt.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let hn=dt.getParameter(k.UNPACK_ROW_LENGTH),ye=dt.getParameter(k.UNPACK_IMAGE_HEIGHT),ji=dt.getParameter(k.UNPACK_SKIP_PIXELS),nn=dt.getParameter(k.UNPACK_SKIP_ROWS),Ba=dt.getParameter(k.UNPACK_SKIP_IMAGES);dt.pixelStorei(k.UNPACK_ROW_LENGTH,Pe.width),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pe.height),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,Bt),dt.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,de);let Di=w.isDataArrayTexture||w.isData3DTexture,Qi=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let ge=kt.get(w),Je=kt.get(z),Gn=kt.get(ge.__renderTarget),Ie=kt.get(Je.__renderTarget);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Gn.__webglFramebuffer),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let qe=0;qe<Ct;qe++)Di&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.get(w).__webglTexture,Y,de+qe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.get(z).__webglTexture,_t,Fe+qe)),k.blitFramebuffer(Bt,Ht,Bt+Lt,Ht+yt,Ut,oe,Ut+Lt,oe+yt,k.DEPTH_BUFFER_BIT,k.NEAREST);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||kt.has(w)){let ge=kt.get(w),Je=kt.get(z);dt.bindFramebuffer(k.READ_FRAMEBUFFER,I),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,D);for(let Gn=0;Gn<Ct;Gn++)Di?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.__webglTexture,Y,de+Gn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ge.__webglTexture,Y),Qi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Je.__webglTexture,_t,Fe+Gn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Je.__webglTexture,_t),Y!==0?k.blitFramebuffer(Bt,Ht,Bt+Lt,Ht+yt,Ut,oe,Ut+Lt,oe+yt,k.COLOR_BUFFER_BIT,k.NEAREST):Qi?k.copyTexSubImage3D(Dt,_t,Ut,oe,Fe+Gn,Bt,Ht,Lt,yt):k.copyTexSubImage2D(Dt,_t,Ut,oe,Bt,Ht,Lt,yt);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Qi?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Dt,_t,Ut,oe,Fe,Lt,yt,Ct,Re,en,Pe.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Dt,_t,Ut,oe,Fe,Pe.width,Pe.height,Ct,Re,Pe.data):k.texSubImage3D(Dt,_t,Ut,oe,Fe,Lt,yt,Ct,Re,en,Pe):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_t,Ut,oe,Lt,yt,Re,en,Pe.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_t,Ut,oe,Pe.width,Pe.height,Re,Pe.data):k.texSubImage2D(k.TEXTURE_2D,_t,Ut,oe,Lt,yt,Re,en,Pe);dt.pixelStorei(k.UNPACK_ROW_LENGTH,hn),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ye),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,ji),dt.pixelStorei(k.UNPACK_SKIP_ROWS,nn),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,Ba),_t===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Dt),dt.unbindTexture()},this.initRenderTarget=function(w){kt.get(w).__webglFramebuffer===void 0&&qt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?qt.setTextureCube(w,0):w.isData3DTexture?qt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?qt.setTexture2DArray(w,0):qt.setTexture2D(w,0),dt.unbindTexture()},this.resetState=function(){B=0,V=0,W=null,dt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var be=(i,t=1)=>new Wt(i).multiplyScalar(t),Te={uTime:{value:0},uFog:{value:.0021},uTop:{value:be("#05041a")},uMid:{value:be("#1c0f4a")},uHor:{value:be("#7a1f7e")},uA:{value:be("#ff2a8a")},uB:{value:be("#19d3ff")},uC:{value:be("#b44dff")},uLamp:{value:be("#ffb3e6")},uRefl:{value:null},uReflM:{value:new le},uReflOn:{value:1},uWet:{value:.7},uRain:{value:0},uStreet:{value:1},uMoon:{value:new N(.35,.42,-.84).normalize()},uFlash:{value:0},uTun:{value:0}},$d=`
uniform float uTime,uFog,uWet,uRain,uStreet,uFlash,uReflOn,uTun;
uniform vec3 uTop,uMid,uHor,uA,uB,uC,uLamp,uMoon;
float h1(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
vec3 neon(float h){return h<.4?uA:h<.75?uB:uC;}
vec3 skyGrad(vec3 d){float y=max(d.y,0.);vec3 c=mix(uHor*.5,uMid,smoothstep(0.,.26,y));c=mix(c,uTop,smoothstep(.16,.75,y));return c+uFlash*vec3(.35,.4,.6)*(1.-y*.6);}
vec3 fogged(vec3 c,vec3 w){vec3 v=w-cameraPosition;float d=length(v);float f=1.-exp(-pow(d*uFog*(1.+uRain*.35),1.7));return mix(c,skyGrad(v/max(d,.01)),f);}
`;function on(i){let{vert:t,frag:e,uniforms:n={},...s}=i;return new Tn({uniforms:{...Te,...n},vertexShader:$d+t,fragmentShader:$d+e,...s})}function Kd(i,t){Te.uTop.value.set(i.top),Te.uMid.value.set(i.mid),Te.uHor.value.set(i.hor),Te.uA.value.set(i.a),Te.uB.value.set(i.b),Te.uC.value.set(i.c),Te.uLamp.value.set(i.lamp),Te.uWet.value=Math.min(1,i.wet+t*.35),Te.uRain.value=t,Te.uStreet.value=i.street}var Y_="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",eu=(i,t,e={})=>new Tn({vertexShader:Y_,fragmentShader:"varying vec2 vUv;"+i,uniforms:t,depthTest:!1,depthWrite:!1,...e}),ec=class{constructor(t){this.r=t,this.tier=2,this.scale=1,this.cap=5e6,this.quad=new we(new me().setAttribute("position",new he(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)).setAttribute("uv",new he(new Float32Array([0,0,2,0,0,2]),2))),this.quad.frustumCulled=!1,this.flat=new os,this.flat.add(this.quad),this.cam=new ps,this.mirror=new je,this.down=eu(`uniform sampler2D t;uniform vec2 px;uniform float first;
      vec3 S(vec2 o){vec3 c=min(texture2D(t,vUv+o*px).rgb,vec3(24.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.8,2.2,l);}return c;}
      vec4 K(vec3 c){float w=first>.5?1./(1.+max(c.r,max(c.g,c.b))*.6):1.;return vec4(c*w,w);}
      void main(){vec4 s=K(S(vec2(-1.)))+K(S(vec2(1.,-1.)))+K(S(vec2(-1.,1.)))+K(S(vec2(1.)));s+=K(S(vec2(0.)))*2.;
      s+=(K(S(vec2(-2.,0.)))+K(S(vec2(2.,0.)))+K(S(vec2(0.,-2.)))+K(S(vec2(0.,2.))))*.5;gl_FragColor=vec4(s.rgb/s.a,1.);}`,{t:{value:null},px:{value:new ct},first:{value:0}}),this.up=eu(`uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 s=texture2D(t,vUv).rgb*4.;
      s+=(texture2D(t,vUv+vec2(px.x,0.)).rgb+texture2D(t,vUv-vec2(px.x,0.)).rgb+texture2D(t,vUv+vec2(0.,px.y)).rgb+texture2D(t,vUv-vec2(0.,px.y)).rgb)*2.;
      s+=texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(s/16.*k,1.);}`,{t:{value:null},px:{value:new ct},k:{value:1}},{blending:Un,transparent:!0}),this.film=eu(`
      uniform sampler2D t,b;uniform float time,blur,ab,lines,rain,fade,bloom,aspect,hurt;uniform vec3 tint;uniform vec2 focus;
      float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      vec2 drops(vec2 uv,float n,float sp){vec2 g=vec2(n*aspect,n*.55);vec2 p=uv*g;float cx=floor(p.x);p.y+=time*sp*(.35+h2(vec2(cx,3.)))+h2(vec2(cx,9.))*9.;vec2 id=floor(p),f=fract(p)-.5;float r=h2(id);if(r>.38)return vec2(0.);
        f-=vec2(h2(id+4.)-.5,h2(id+7.)-.5)*.5;f.y*=.62;float d=length(f),s=.05+.12*h2(id+2.);return d<s?-f*(1.-d/s)*1.1/g*2.2:vec2(0.);}
      vec3 tone(vec3 x){ // keeps neon colours saturated on their way to white
        float m=max(x.r,max(x.g,x.b))+1e-4;vec3 hue=x/m;float y=1.-exp(-m*1.12);vec3 a=hue*y;vec3 w=1.-exp(-x*1.12);vec3 c=mix(a,w,.42);return mix(c,vec3(y),smoothstep(3.,14.,m)*.55);}
      void main(){
        vec2 uv=vUv;if(rain>.01)uv+=(drops(uv,9.,.18)+drops(uv+.37,17.,.09))*rain;
        vec2 c=uv-focus;float r=length(c*vec2(aspect>1.?1.:aspect,1.));
        float bl=blur*smoothstep(.1,.85,r),ca=ab*(.25+r*r*3.);
        vec3 col=vec3(0.);float j=h2(gl_FragCoord.xy+fract(time)*61.);
        for(int i=0;i<8;i++){float f=(float(i)+j)/8.;vec2 o=c*(1.-bl*f);col+=vec3(texture2D(t,focus+o*(1.-ca)).r,texture2D(t,focus+o).g,texture2D(t,focus+o*(1.+ca)).b);}
        col/=8.;
        vec3 gl=texture2D(b,uv).rgb;col+=gl*bloom*.42;
        if(lines>.01){float a=atan(c.y,c.x*aspect);float n=h2(vec2(floor(a*70.),floor(time*22.)));float s=smoothstep(.985,1.,n)*smoothstep(.36,.8,r+h2(vec2(floor(a*70.),1.))*.12);col+=s*lines*mix(vec3(.6,.9,1.),tint,.5)*.55;}
        col*=mix(1.,.3,smoothstep(.45,1.12,r*1.15));
        col=tone(col);
        col=max(col-.012,0.)*1.012;col=mix(col,col*col*(3.-2.*col),.55);
        float l=dot(col,vec3(.2,.7,.1));col=mix(vec3(l),col,1.2);
        col+=vec3(.004,.002,.010)*(1.-l);
        col=mix(col,vec3(.9,.05,.12),hurt*smoothstep(.25,.8,r)*.5);
        col=pow(max(col,0.),vec3(1./2.2));
        col+=(h2(gl_FragCoord.xy*.7+fract(time*7.)*91.)-.5)*.028;
        gl_FragColor=vec4(col*fade,1.);
      }`,{t:{value:null},b:{value:null},time:{value:0},blur:{value:0},ab:{value:.002},lines:{value:0},rain:{value:0},fade:{value:1},bloom:{value:1},aspect:{value:1.6},hurt:{value:0},tint:{value:be("#fff")},focus:{value:new ct(.5,.52)}}),this.plane=new bn,this.clip=new Me,this.q=new Me}size(t,e){let n=Math.min(devicePixelRatio||1,2),s=Math.min(n,Math.sqrt(this.cap/(t*e)))*this.scale,r=Math.max(2,Math.round(t*s)),a=Math.max(2,Math.round(e*s));this.r.setPixelRatio(1),this.r.setSize(r,a,!1);for(let l of[this.main,this.refl,...this.mips??[]])l?.dispose();let o=(l,h,u={})=>new pn(Math.max(1,l|0),Math.max(1,h|0),{type:Rn,depthBuffer:!1,...u});this.main=o(r,a,{depthBuffer:!0,samples:this.tier===2?4:this.tier===1?2:0});let c=this.tier===2?.6:this.tier===1?.42:.3;this.refl=o(r*c,a*c,{depthBuffer:!0,generateMipmaps:!0,minFilter:Zn}),this.mips=[];for(let l=0,h=r/2,u=a/2;l<(this.tier?7:6)&&Math.min(h,u)>3;l++,h/=2,u/=2)this.mips.push(o(h,u));this.film.uniforms.aspect.value=r/a,Te.uRefl.value=this.refl.texture}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.flat,this.cam)}reflect(t,e,n,s){let r=this.mirror,a=new N().subVectors(n,e.position);if(a.dot(s)>0)return;r.position.copy(a.reflect(s).negate().add(n));let o=new le().extractRotation(e.matrixWorld),c=new N(0,0,-1).applyMatrix4(o).add(e.position),l=new N().subVectors(n,c).reflect(s).negate().add(n);r.up.set(0,1,0).applyMatrix4(o).reflect(s),r.lookAt(l),r.near=e.near,r.far=e.far,r.updateMatrixWorld(),r.projectionMatrix.copy(e.projectionMatrix),Te.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),this.plane.setFromNormalAndCoplanarPoint(s,n).applyMatrix4(r.matrixWorldInverse);let h=this.clip.set(this.plane.normal.x,this.plane.normal.y,this.plane.normal.z,this.plane.constant),u=r.projectionMatrix.elements,f=this.q;f.x=(Math.sign(h.x)+u[8])/u[0],f.y=(Math.sign(h.y)+u[9])/u[5],f.z=-1,f.w=(1+u[10])/u[14],h.multiplyScalar(2/h.dot(f)),u[2]=h.x,u[6]=h.y,u[10]=h.z+1,u[14]=h.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.layers.set(0),this.r.setRenderTarget(this.refl),this.r.clear(),this.r.render(t,r)}render(t,e){let{r:n,mips:s}=this;e.layers.enable(1),n.setRenderTarget(this.main),n.clear(),n.render(t,e),n.autoClear=!1;let r=this.main;s.forEach((a,o)=>{let c=this.down.uniforms;c.t.value=r.texture,c.px.value.set(1/r.width,1/r.height),c.first.value=o?0:1,this.draw(this.down,a),r=a});for(let a=s.length-1;a>0;a--){let o=this.up.uniforms;o.t.value=s[a].texture,o.px.value.set(1/s[a].width,1/s[a].height),o.k.value=.72,this.draw(this.up,s[a-1])}this.film.uniforms.t.value=this.main.texture,this.film.uniforms.b.value=s[0].texture,this.film.uniforms.time.value=Te.uTime.value%100,this.draw(this.film,null),n.autoClear=!0}},Z_=`
attribute vec3 color;attribute vec2 aMat;
#ifdef USE_INSTANCING
attribute vec3 aPaint;attribute vec3 aGlow;
#else
uniform vec3 uPaint,uGlow;
#endif
varying vec3 vC,vN,vNo,vVo,vPo,vW,vPaint,vGlow;varying vec2 vM;
void main(){
  #ifdef USE_INSTANCING
  mat4 M=modelMatrix*instanceMatrix;vPaint=aPaint;vGlow=aGlow;
  #else
  mat4 M=modelMatrix;vPaint=uPaint;vGlow=uGlow;
  #endif
  vec4 w=M*vec4(position,1.);vW=w.xyz;vC=color;vM=aMat;vNo=normal;vPo=position;
  vN=normalize(mat3(M)*normal);
  #ifdef CAR
  vVo=position-(inverse(M)*vec4(cameraPosition,1.)).xyz;
  #else
  vVo=vW-cameraPosition;
  #endif
  gl_Position=projectionMatrix*viewMatrix*w;
}`,J_=`
uniform vec3 uFlip;uniform float uS,uBrake,uLat,uShow;
varying vec3 vC,vN,vNo,vVo,vPo,vW,vPaint,vGlow;varying vec2 vM;
// The street around a car, as seen in its paint.
vec3 street(vec3 p,vec3 r,float soft){
  vec3 c=skyGrad(normalize(r+vec3(0.,.0,0.)))*(r.y>0.?.9:.25);
  if(r.y>.04){float t=(8.-p.y)/r.y;float z=uS-p.z-r.z*t,x=p.x+uLat+r.x*t;float f=abs(fract(z/18.)-.5)*18.;
    float bar=smoothstep(1.6+soft*3.,.3,f-.2)*smoothstep(2.6+soft*3.,1.2,abs(abs(x)-5.2)-.2);c+=mix(uLamp,vec3(1.),.35)*bar*3.4/(1.+t*.04);
    float run=smoothstep(.55+soft,.1,abs(abs(x)-9.6))*.9;c+=neon(h1(floor(z/40.)))*run;}
  float ax=max(abs(r.x),.02),t=(11.-sign(r.x)*(p.x+uLat))/ax;float z=uS-p.z-r.z*t,y=p.y+r.y*t;
  if(y>0.&&y<34.&&abs(r.x)>.05){vec2 g=vec2(z/5.5,y/3.2),i=floor(g),f=fract(g);float side=r.x>0.?31.:0.;float h=h2(i+side);
    float m=smoothstep(0.,.18+soft*.3,f.x)*smoothstep(1.,.82-soft*.3,f.x)*smoothstep(0.,.2+soft*.3,f.y)*smoothstep(1.,.8-soft*.3,f.y);
    float k=step(.52,h)*m*exp(-y*.045)*smoothstep(90.,20.,t);c+=mix(neon(fract(h*7.3)),vec3(1.,.85,.65),step(.86,h))*k*2.3;}
  if(r.y<0.){float q=-p.y/min(r.y,-.02);c=mix(c,uHor*.12+vGlow*exp(-abs(p.x+r.x*q)*.35)*.35,smoothstep(0.,-.12,r.y));}
  return mix(c,vec3(.02)+uLamp*.12*step(.8,fract((uS-p.z)/12.)),uTun*.6);
}
void main(){
  vec3 n=normalize(vN),v=normalize(vW-cameraPosition);if(!gl_FrontFacing)n=-n;
  float kind=floor(vM.x+.5);vec3 c;
  float up=n.y*.5+.5;
  vec3 amb=mix(uHor*.3,uMid*.7+uHor*.22,up)+uLamp*.13*max(n.y,0.)+uA*.16*max(n.x,0.)+uB*.16*max(-n.x,0.)+uFlash*.5;
  if(kind<.5){c=vC*(amb+.05)*(1.+vM.y);}
  else if(kind<3.5){
    #ifdef CAR
    vec3 no=normalize(vNo),vo=normalize(vVo);if(dot(no,vo)>0.)no=-no;vec3 R=reflect(vo,no);float nv=max(dot(-vo,no),0.);
    float fr=pow(1.-nv,5.);
    if(kind<1.5){
      vec3 base=mix(vPaint,uFlip,pow(1.-nv,2.2)*.75)*vC;
      float key=max(dot(no,normalize(vec3(-.35,.8,.45))),0.);
      vec3 H=normalize(normalize(vec3(-.35,.8,.45))-vo);float fl=pow(max(dot(no,H),0.),18.);
      c=base*(amb*.55+key*mix(uLamp,vec3(1.),.5)*.42)+base*fl*.55;
      float sp=h2(floor(vPo.zy*520.+vPo.x*241.));c+=base*step(.972,sp)*(.06+fl*2.2)*(1.-smoothstep(3.5,8.,length(vW-cameraPosition)));
      c+=street(vPo,R,.0)*(.11+.85*fr)+street(vPo,R,.8)*base*.42;
      c+=vGlow*smoothstep(.55,.1,vPo.y)*max(-no.y*.5+.5,.2)*.55;
    }else if(kind<2.5){c=vC*.05+street(vPo,R,.05)*(.16+.8*fr);}
    else{c=vC*street(vPo,R,.6)*1.1+vC*amb*.3;}
    #else
    vec3 R=reflect(v,n);c=vC*amb+skyGrad(R)*(.3+.6*pow(1.-max(dot(-v,n),0.),4.));if(kind<1.5)c+=vPaint*vC*amb*2.;
    #endif
  }else if(kind<4.5)c=vC*vM.y;
  else if(kind<5.5)c=vC*vM.y*(.75+uBrake*2.4);
  else if(kind<6.5)c=vGlow*vM.y;
  else c=vPaint*vM.y;
  gl_FragColor=vec4(fogged(c,vW),1.);
}`,Kn=(i={},t=!1)=>on({vert:Z_,frag:J_,defines:t?{CAR:1}:{},uniforms:{uPaint:{value:be("#fff")},uFlip:{value:be("#f0f")},uGlow:{value:be("#0ff")},uS:{value:0},uLat:{value:0},uBrake:{value:0},uShow:{value:0}},...i});function Zt(i,t,e=0,n=0){let s=i.index?i.toNonIndexed():i,r=s.attributes.position.count,a=new Wt(t),o=new Float32Array(r*3),c=new Float32Array(r*2);for(let l=0;l<r;l++)o[l*3]=a.r,o[l*3+1]=a.g,o[l*3+2]=a.b,c[l*2]=e,c[l*2+1]=n;return s.setAttribute("color",new he(o,3)),s.setAttribute("aMat",new he(c,2)),s.deleteAttribute("uv"),s}function ze(i){let t=new me;for(let[e,n]of[["position",3],["normal",3],["color",3],["aMat",2]]){let s=new Float32Array(i.reduce((a,o)=>a+o.attributes.position.count,0)*n),r=0;for(let a of i)s.set(a.attributes[e].array,r),r+=a.attributes[e].array.length;t.setAttribute(e,new he(s,n))}return t}var Xt=(i,t,e,n,s,r,a,o=0,c=0)=>Zt(new $e(i,t,e).translate(n,s,r),a,o,c);function jt(i,t,e,n,s=0,r=0){let a=new N(...i),o=new N(...t),c=a.distanceTo(o);return Zt(new $e(e,e,c).applyQuaternion(new Qe().setFromUnitVectors(new N(0,0,1),o.clone().sub(a).normalize())).translate((a.x+o.x)/2,(a.y+o.y)/2,(a.z+o.z)/2),n,s,r)}function Ei(i,t,e,n={}){let s=new me;for(let a in i.attributes)s.setAttribute(a,i.attributes[a]);i.index&&s.setIndex(i.index);let r=new Gr(s,t,e.length);e.forEach((a,o)=>r.setMatrixAt(o,a.m));for(let[a,o]of Object.entries(n)){let c=new Float32Array(e.length*o);e.forEach((l,h)=>{let u=l[a];o===1?c[h]=u:u?.isColor?c.set([u.r,u.g,u.b],h*3):u&&c.set(u,h*o)}),s.setAttribute(a,new ls(c,o))}return r.frustumCulled=!1,r}var ys=(i,t,e,n=0,s=1,r=s,a=s)=>new le().compose(new N(i,t,e),new Qe().setFromAxisAngle(new N(0,1,0),n),new N(s,r,a));var xa={shibuya:{a:"#ff2a8a",b:"#19d3ff",c:"#b44dff",top:"#05041a",mid:"#1c0f4a",hor:"#7a1f7e",lamp:"#ffb3e6",signs:1.5,tall:1.05,screens:.55,crowd:1,street:1,wet:.75},akiba:{a:"#18a8ff",b:"#ffe22e",c:"#2effa8",top:"#020a1e",mid:"#07245a",hor:"#1464a8",lamp:"#bfe6ff",signs:1.7,tall:.95,screens:.7,crowd:.9,street:1,wet:.7,cross:1},shinjuku:{a:"#ff1f3d",b:"#ffb01f",c:"#ff3fd0",top:"#0a0212",mid:"#3a0a30",hor:"#a3263c",lamp:"#ffd08a",signs:1.9,tall:1.15,screens:.45,crowd:1,street:1,wet:.85,gates:1,lanterns:.4},asakusa:{a:"#ff3a1f",b:"#ffc14a",c:"#b06bff",top:"#07051c",mid:"#2a1450",hor:"#8a3560",lamp:"#ffcf8f",signs:.8,tall:.6,screens:.1,crowd:.7,street:1,wet:.6,lanterns:1,trees:1,torii:1,petals:1,landmark:"skytree"},shuto:{a:"#ff7a1f",b:"#1fe0d0",c:"#ff2f6a",top:"#03081a",mid:"#0b2348",hor:"#9a4a2a",lamp:"#ffb25a",signs:.5,tall:1.5,screens:.3,crowd:0,street:0,wet:.6,gantry:1,landmark:"tower"},odaiba:{a:"#1fe8ff",b:"#ff4fb0",c:"#fff06a",top:"#02061a",mid:"#0a1f5a",hor:"#3a4fc0",lamp:"#d6f4ff",signs:.3,tall:1.2,screens:.25,crowd:0,street:0,wet:.65,gantry:1,water:1,landmark:"wheel"},ginza:{a:"#ffd27a",b:"#ff5aa0",c:"#7ad8ff",top:"#04060f",mid:"#1a1f42",hor:"#6a5a78",lamp:"#fff0cf",signs:1,tall:1,screens:.5,crowd:.8,street:1,wet:1,trees:.4},shiba:{a:"#ff5a1f",b:"#ff8ad0",c:"#5a8bff",top:"#05061e",mid:"#251a58",hor:"#b0486a",lamp:"#ffd9b0",signs:.7,tall:.9,screens:.2,crowd:.5,street:1,wet:.7,trees:1.3,petals:1,landmark:"tower"}},Xe=(i,t,e,n,s,r,a,o,c,l={})=>({name:i,jp:t,theme:e,type:n,km:s,pace:r,curve:a,traffic:o,rivals:c,rain:0,...l}),Ms=[Xe("Scramble Start","\u6E0B\u8C37","shibuya","sprint",3.6,51,.35,.25,5),Xe("Electric Town","\u79CB\u8449\u539F","akiba","sprint",4,54,.45,.35,5),Xe("Thousand Lanterns","\u6D45\u8349","asakusa","sprint",4.2,56.5,.55,.35,5),Xe("Inner Loop","\u9996\u90FD\u9AD8","shuto","sprint",4.8,59.5,.55,.5,6,{tunnel:1}),Xe("Fox Hour","\u65B0\u5BBF","shinjuku","duel",4.6,61,.6,.45,1,{boss:"Miko, the Neon Fox",prize:"kitsune",rain:.5}),Xe("Rainbow Bridge","\u304A\u53F0\u5834","odaiba","sprint",5.4,64.5,.5,.5,6),Xe("Golden Rain","\u9280\u5EA7","ginza","sprint",5,66,.65,.5,6,{rain:1}),Xe("Last Call","\u6B4C\u821E\u4F0E","shinjuku","knockout",5.4,67.5,.65,.5,6),Xe("Tower Run","\u6771\u4EAC\u5854","shiba","sprint",5.6,70,.7,.55,6),Xe("Thunder Road","\u96F7\u795E","shuto","duel",5.8,72,.75,.6,1,{boss:"Raiden, the Drummer",prize:"raijin",rain:1,tunnel:1}),Xe("Overclock","\u96FB\u6C17\u8857","akiba","knockout",5.8,73.5,.75,.6,6),Xe("Bayshore Flat Out","\u6E7E\u5CB8","odaiba","sprint",6.6,77,.45,.7,7),Xe("Scramble Storm","\u8C6A\u96E8","shibuya","sprint",6,77.5,.85,.65,7,{rain:1}),Xe("Gate of Thunder","\u96F7\u9580","asakusa","knockout",6,79,.9,.6,7),Xe("Shadow Line","\u5F71","shinjuku","duel",6.2,78.5,.9,.65,1,{boss:"Kage, who has no reflection",prize:"akuma",rain:.6}),Xe("Sky High","\u6469\u5929\u697C","shuto","sprint",6.6,81,.9,.7,7,{tunnel:1}),Xe("Silk and Chrome","\u591C\u4F1A","ginza","knockout",6.4,82,.95,.7,7,{rain:.7}),Xe("Blossom Blackout","\u591C\u685C","shiba","sprint",6.8,84,1,.7,7),Xe("Eight Lanes to Dawn","\u516B\u8ECA\u7DDA","odaiba","knockout",7.2,86.5,.7,.85,7,{rain:.8}),Xe("Dragon Gate","\u9F8D\u795E","asakusa","duel",7,87.5,1,.7,1,{boss:"Ryujin, the last name on the board",prize:"ryujin",dragon:1})],$_=["Midnight","Phantom","Violet","Static","Hollow","Electric","Crimson","Silent","Velvet","Feral","Mirror","Neon"],K_=["Circuit","Run","Hour","Signal","Pulse","Descent","Line","Drift","Mile","Ghost","Storm","Parade"],jd=["\u5E7B","\u5D50","\u708E","\u6708","\u5F71","\u9B3C","\u864E","\u9F8D","\u96F7","\u5922","\u96F6","\u6975"];function _a(i){if(i<Ms.length)return{...Ms[i],n:i,seed:101+i*37};let t=i-Ms.length,e=Object.keys(xa),n=1-Math.exp(-t/22),s=a=>{let o=Math.sin((i+1)*91.7+a*47.3)*43758.5453;return o-Math.floor(o)},r=e[(t*3+1+Math.floor(t/8))%e.length];return{n:i,seed:101+i*37,theme:r,endless:!0,name:`${$_[Math.floor(s(1)*12)]} ${K_[Math.floor(s(2)*12)]}`,jp:jd[Math.floor(s(3)*12)]+jd[Math.floor(s(4)*12)],type:t%5===4?"duel":t%5===2?"knockout":"sprint",boss:"A driver nobody can name",km:6.4+s(5)*1.6,pace:88.5+15*n,curve:.8+.4*n,traffic:.75+.55*n,rivals:t%5===4?1:7,rain:s(6)<.45?.5+s(7)*.5:0,tunnel:1,dragon:t%4===3?1:0}}var nu=i=>Math.round((900+i*420+Math.max(0,i-19)*180)/50)*50,cr=[{id:"kaze",name:"Kaze 86",jp:"\u98A8",note:"Light, honest, a little slow. Everyone starts here.",top:57,acc:15,grip:1,nitro:1,price:0,need:0,paint:1,glow:1},{id:"suzume",name:"Suzume R",jp:"\u96C0",note:"A hot hatch that corners like it is late for school.",top:61,acc:17,grip:1.12,nitro:.95,price:2600,need:1,paint:3,glow:2},{id:"ronin",name:"Ronin GT",jp:"\u6D6A\u4EBA",note:"Four round lamps and no master. Strong everywhere.",top:66,acc:18.5,grip:1.05,nitro:1.05,price:7500,need:3,paint:5,glow:1},{id:"kitsune",name:"Kitsune RX",jp:"\u72D0",note:"Miko\u2019s old car. Low, light, and very hard to shake.",top:69,acc:19,grip:1.18,nitro:1.1,price:0,need:5,prize:1,paint:2,glow:5},{id:"shinobi",name:"Shinobi Z",jp:"\u5FCD",note:"All bonnet. Long legs for the bayshore.",top:75,acc:20,grip:1.06,nitro:1.15,price:21e3,need:8,paint:6,glow:3},{id:"raijin",name:"Raijin GT-4",jp:"\u96F7\u795E",note:"Drives all four wheels and most of the street.",top:78,acc:24,grip:1.22,nitro:1.1,price:0,need:10,prize:1,paint:4,glow:0},{id:"akuma",name:"Akuma V12",jp:"\u60AA\u9B54",note:"Twelve cylinders of bad advice.",top:85,acc:25,grip:1.2,nitro:1.2,price:0,need:15,prize:1,paint:0,glow:4},{id:"ryujin",name:"Ryujin Zero",jp:"\u9F8D\u795E",note:"The dragon at the end of the road.",top:92,acc:28,grip:1.3,nitro:1.3,price:0,need:20,prize:1,paint:7,glow:6}],Ci=i=>cr.find(t=>t.id===i),nc=[{id:"engine",name:"Engine",jp:"\u6A5F",what:"Top speed",gain:.021,stat:"top"},{id:"turbo",name:"Turbo",jp:"\u5727",what:"Acceleration",gain:.07,stat:"acc"},{id:"tyres",name:"Tyres",jp:"\u8F2A",what:"Grip in corners",gain:.045,stat:"grip"},{id:"nitro",name:"Nitro",jp:"\u706B",what:"Boost power and tank",gain:.09,stat:"nitro"}],ic=6,ya=[0,1,4,7,11,15],iu=(i,t)=>Math.round((500+(i.top-50)*42)*1.52**t/50)*50;function sc(i,t={}){let e={top:i.top,acc:i.acc,grip:i.grip,nitro:i.nitro};for(let n of nc)e[n.stat]*=1+n.gain*(t[n.id]??0);return e}var Ma=[{name:"Lacquer red",c:"#c4061c",f:"#ff6a00",need:0},{name:"Panda white",c:"#dfe6f5",f:"#9fc4ff",need:0},{name:"Fox orange",c:"#ff5200",f:"#ff1a7a",need:0},{name:"Taxi yellow",c:"#ffb800",f:"#ff5a00",need:0},{name:"Bayside blue",c:"#0a3cff",f:"#00d0ff",need:2},{name:"Gunmetal",c:"#39414f",f:"#8fb4ff",need:3},{name:"Midnight plum",c:"#3a0a7a",f:"#ff2aa8",need:5},{name:"Dragon jade",c:"#00805a",f:"#7dff5a",need:8},{name:"Bubblegum",c:"#ff4fa8",f:"#8a5aff",need:11},{name:"Black pearl",c:"#07080f",f:"#7a3aff",need:14},{name:"Beetle shell",c:"#063a52",f:"#ff3ad0",need:17},{name:"Pure gold",c:"#e09a1a",f:"#fff0a0",need:20}],Sa=[{name:"Cyan",c:"#12d8ff",need:0},{name:"Hot pink",c:"#ff1f8f",need:0},{name:"Acid",c:"#9dff1f",need:2},{name:"Violet",c:"#8a3dff",need:4},{name:"Blood",c:"#ff1226",need:7},{name:"Amber",c:"#ff8a12",need:10},{name:"Ghost white",c:"#dff2ff",need:13},{name:"Rainbow",c:"rainbow",need:16}],Qd=["Aoi","Hoshi","Taro","Reika","Jun","Suki","Daigo","Yuki","Nao","Kenzo","Mei","Goro","Rin","Sora"],tp=["\u30E9\u30FC\u30E1\u30F3","\u30AB\u30E9\u30AA\u30B1","\u5C45\u9152\u5C4B","\u5BFF\u53F8","\u55AB\u8336\u5E97","\u713C\u8089","\u30B2\u30FC\u30E0","\u85AC","\u9152\u5834","\u9EBB\u96C0","\u30DB\u30C6\u30EB","\u96FB\u6C17","\u672C","\u6771\u4EAC","\u5929\u3077\u3089","\u92AD\u6E6F","\u5360\u3044","\u3046\u3069\u3093","\u6620\u753B\u9928","\u6B6F\u79D1","\u97F3\u697D","\u82B1\u5C4B","\u725B\u4E3C","\u30D0\u30FC","\u591C\u5E02","\u9903\u5B50","\u5199\u771F","\u53E4\u7740","\u304A\u8336","\u8CEA\u5C4B","\u6A21\u578B","\u5730\u4E0B"],ep=["\u591C\u306E\u6771\u4EAC","\u30E9\u30FC\u30E1\u30F3","\u30AB\u30E9\u30AA\u30B1\u9928","\u7121\u6599\u6848\u5185","\u55B6\u696D\u4E2D","\u5927\u5B89\u58F2\u308A","\u30B2\u30FC\u30E0\u30BB\u30F3\u30BF\u30FC","\u6DF1\u591C\u55B6\u696D","\u96FB\u6C17\u8857","\u5473\u81EA\u6162","\u65B0\u9BAE\u5BFF\u53F8","\u4E8C\u5341\u56DB\u6642\u9593","\u591C\u9593\u98DB\u884C","\u55AB\u8336\u30CD\u30AA\u30F3","\u5360\u3044\u306E\u9928","\u85AC\u5C40"],np=[["\u6E0B\u8C37","Shibuya"],["\u65B0\u5BBF","Shinjuku"],["\u6E7E\u5CB8\u7DDA","Bayshore"],["\u9280\u5EA7","Ginza"]],ip=["\u65B0\u5BBF\u4E00\u756A\u8857","\u591C\u306E\u6771\u4EAC","\u79CB\u8449\u539F\u96FB\u6C17\u8857","\u6E0B\u8C37\u4E2D\u592E\u901A\u308A"];var Ri=(i,t,e)=>Math.max(t,Math.min(e,i));var qi=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function j_(i,t){let e=qi(i.seed),n=i.km*1e3,s=1300,r=Math.ceil((n+s)/4)+2,a={len:n,n:r,half:t.street?8.4:8.8,px:new Float32Array(r),py:new Float32Array(r),pz:new Float32Array(r),h:new Float32Array(r),k:new Float32Array(r),g:new Float32Array(r),pads:[],zones:[]},o=new Float32Array(r),c=new Float32Array(r),l=Math.round(170/4),h=0;for(;l<r;){let y=Math.round((60+e()*190*(1.5-i.curve*.7))/4),T=Math.round((70+e()*170)/4),_=(.0016+e()**1.25*.0042*i.curve)*(e()<.5?-1:1);Math.abs(h+_*T*4)>.95&&(_=-Math.sign(h)*Math.abs(_)),l+=y;for(let E=0;E<T&&l<r;E++,l++)o[l]=_,h+=_*4;if(e()<.35*i.curve){let E=Math.round(T*.8);for(let M=0;M<E&&l<r;M++,l++)o[l]=-_,h-=_*4}}for(let y=45;y<r;){let T=Math.round((90+e()*160)/4),_=(e()-.5)*(t.street?.05:.075);for(let E=0;E<T&&y<r;E++,y++)c[y]=_}let u=(y,T,_)=>a.zones.push({type:y,a:Math.round(T/4)*4,b:Math.round(_/4)*4});i.tunnel&&(u("tunnel",n*.24,n*.24+420),i.km>5.5&&u("tunnel",n*.68,n*.68+520)),t.water&&u("bridge",n*.3,n*.3+1500),t.torii&&(u("torii",n*.2,n*.2+260),u("torii",n*.74,n*.74+340));let f=0,p=0,m=0,x=0,d=0,g=0;for(let y=0;y<r;y++){let T=y*4,_=a.zones.find(M=>M.type==="bridge"&&T>M.a-260&&T<M.b+260);f+=(o[y]*(_?.35:1)-f)*.1;let E=c[y]-d*9e-4;_&&(E=T<_.a?.05:T>_.b?-.05:.02*Math.cos((T-_.a)/(_.b-_.a)*Math.PI)),p+=(E-p)*.06,a.px[y]=x,a.py[y]=d,a.pz[y]=g,a.h[y]=m,a.k[y]=f,a.g[y]=p,m+=f*4,x+=Math.sin(m)*4,g-=Math.cos(m)*4,d+=p*4}for(let y=420;y<n-250;y+=330+e()*420)a.pads.push({s:y,x:(Math.floor(e()*4)-1.5)*3.9});return a}var Ss=(i,t)=>{let e=Ri(t/4,0,i.length-1.001),n=e|0;return i[n]+(i[n+1]-i[n])*(e-n)},Pi=(i,t)=>Ss(i.k,t);function ke(i,t,e,n={}){let s=Ss(i.h,t);return n.h=s,n.g=Ss(i.g,t),n.k=Ss(i.k,t),n.x=Ss(i.px,t)+Math.cos(s)*e,n.y=Ss(i.py,t),n.z=Ss(i.pz,t)+Math.sin(s)*e,t<0&&(n.z-=t),n}var hr=[-5.85,-1.95,1.95,5.85],Q_=[{id:"taxi",len:4.6,w:1.8},{id:"kei",len:3.4,w:1.55},{id:"van",len:4.8,w:1.9},{id:"truck",len:8.4,w:2.5},{id:"bus",len:11,w:2.55}];function su(i,t,e,n){let s=j_(i,t),r=qi(i.seed*7+3),a=s.half,o=n.length+1,c=[...n.map((d,g)=>({...d,ai:!0,slot:g})),{...e,ai:!1,slot:o-1}].map((d,g)=>({...d,i:g,s:14+(o-1-d.slot)*8.5,x:d.slot%2?3.2:-3.2,v:0,vx:0,st:0,yaw:0,nitro:.4,boost:0,drift:0,side:0,draft:0,brake:0,lane:d.slot%2?2:1,think:r(),phase:r()*9,burst:4+r()*8,out:0,time:0,hurt:0,spin:0,lift:0})),l={race:i,track:s,cars:c,me:c.at(-1),traffic:[],events:[],t:0,on:!1,over:!1,place:o,style:0,drifted:0,misses:0,hits:0,knock:i.type==="knockout"?26:0};i.type==="knockout"&&(l.gap=i.km*1e3/i.pace/(n.length+.35),l.knock=l.gap+10);let h=Math.round(8+i.traffic*26),u=(d,g)=>{let y=t.street?[0,0,1,2,2,3,4]:[0,1,2,2,3,3,3,4],T=Q_[y[Math.floor(r()*y.length)]],_=Math.floor(r()*4);for(let E=0;E<4&&l.traffic.some(M=>M!==d&&Math.abs(M.s-g)<26&&Math.abs(M.lane-_)<(Math.abs(M.s-g)<13?4:1));E++)_=(_+1)%4;return Object.assign(d,{kind:T.id,len:T.len,w:T.w,s:g,lane:_,x:hr[_],v:15+r()*7+_*1.6,near:9,seen:!1,tint:r(),kick:0})};for(let d=0;d<h;d++)l.traffic.push(u({},190+(d+r()*.7)*(900/h)));let f=(d,g)=>l.events.push({type:d,...g}),p=(d,g)=>{let y=a-1.05;if(Math.abs(d.x)<=y){d.touch=0;return}let T=Math.sign(d.x),_=Math.abs(d.vx);d.x=T*y,!d.touch&&_>3&&(d.v*=1-Math.min(.2,_*.012),d.ai||(l.hits++,f("wall",{power:_,side:T}))),d.v>22&&(d.v-=13*g),d.vx*=-.25,d.touch=1,d.ai||f("scrape",{side:T})};function m(d,g,y){let T=Pi(s,d.s),_=Ri(T*d.v*d.v,-58,58);d.st+=(Ri(g.steer,-1,1)-d.st)*(1-Math.exp(-y*10)),d.spin>0&&(d.spin-=y,d.st*=.4),g.slide&&Math.abs(d.st)>.25&&d.v>24&&!d.side&&(d.side=Math.sign(d.st)),d.side&&(!g.slide||d.st*d.side<-.2||d.v<20)&&(d.drift>.5&&d.held>.9&&(d.nitro=Math.min(1,d.nitro+.08),d.v=Math.min(d.v+5,d.top*1.08),f("snap")),d.side=0,d.held=0),d.drift+=((d.side?1:0)-d.drift)*(1-Math.exp(-y*7)),d.side&&(d.held=(d.held??0)+y,d.nitro=Math.min(1,d.nitro+y*(.1+Math.abs(_)*.0035)*d.nit),l.drifted+=d.v*y,l.style+=d.v*y*.25);let M=c.find(D=>D!==d&&!D.out&&D.s-d.s>4&&D.s-d.s<34&&Math.abs(D.x-d.x)<1.9);d.draft+=((M?1:0)-d.draft)*y*2.2,M&&(d.nitro=Math.min(1,d.nitro+y*.05));let v=g.nitro&&d.nitro>(d.boost>.2?0:.06)&&d.spin<=0;v&&(d.boost<.1&&f("nitro"),d.nitro=Math.max(0,d.nitro-y*.3/(.7+d.nit*.3))),d.boost+=((v?1:0)-d.boost)*(1-Math.exp(-y*(v?7:2.6)));let S=d.top*(1+d.boost*(.13+.05*d.nit)+d.draft*.035),P=g.slide&&!d.side&&Math.abs(d.st)<.2;d.brake=P||d.side?1:0;let C=d.v<S?d.acc*(1+d.boost*1.1)*(1-(d.v/S)**2.4):(S-d.v)*.9;P&&(C=-34),d.side&&(C-=2.6+d.v*.012),d.spin>0&&(C=Math.min(C,4)),d.v=Math.max(0,d.v+C*y);let L=d.grip*(1-(i.rain||0)*.07),F=(9+d.v*.1)*L*(1+d.drift*.42),A=d.st*F*Math.min(1,d.v/12)-_*.36/L*(1-d.drift*.28);d.vx+=(A-d.vx)*(1-Math.exp(-y*(6.2+L*1.4)));let I=Ri(d.vx/Math.max(18,d.v),-.22,.22)+d.st*.05+d.drift*d.side*(.36+Math.abs(d.st)*.14);d.yaw+=(I-d.yaw)*(1-Math.exp(-y*9))}function x(d,g){let y=l.me,T=y.s-d.s,_=Ri(T/520,-.075,.07);d.burst-=g,d.burst<-1.7&&(d.burst=6+r()*9);let E=d.burst<0&&l.t>6;d.boost+=((E?1:0)-d.boost)*g*5;let M=d.top*(1+_+Math.sin(l.t*.31+d.phase)*.018+d.boost*.05),v=Pi(s,d.s+d.v*.5);M=Math.min(M,Math.sqrt((46+d.top*.35)/Math.max(1e-4,Math.abs(v))/.9)),d.think-=g;let S=(F,A)=>{let I=A;for(let D of l.traffic)if(Math.abs(D.x-hr[F])<2.6){let B=D.s-D.len/2-d.s;B>-7&&B<I&&(I=B)}for(let D of c)if(D!==d&&!D.out&&Math.abs(D.x-hr[F])<2.3){let B=D.s-d.s;B>-4&&B<I&&D.v<d.v+3&&(I=Math.max(0,B)+14)}return I};if(d.think<=0){d.think=.18+r()*.2;let F=40+d.v*1.4,A=S(d.lane,F),I=d.lane,D=A+14;for(let B=0;B<4;B++){let V=Math.abs(B-d.lane);if(!V)continue;let W=S(B,F)-V*13-(Math.sign(v)*hr[B]<0?3:0);W>D&&(D=W,I=B)}d.lane=I,d.room=S(I,F)}d.done&&(M=Math.max(0,Math.min(M,(s.len+620-d.s)*.22))),d.room<24&&(M=Math.min(M,24+Math.max(0,d.room)*1.4)),d.brake=M<d.v-6?1:0,d.v+=Ri((M-d.v)*1.6,-30,d.acc*(1.05-.75*(d.v/d.top))*(1+d.boost*.5))*g;let P=hr[d.lane]+Math.sin(l.t*.7+d.phase)*.35-d.x,C=Ri(P*2.2,-11,11);d.vx+=(C-d.vx)*g*6;let L=Math.abs(v)*d.v*d.v>17?Math.sign(v):0;d.drift+=((L?.75:0)-d.drift)*g*3,d.yaw+=(Ri(d.vx/Math.max(20,d.v),-.2,.2)+L*d.drift*.34-d.yaw)*g*6}return l.step=(d,g)=>{if(l.events.length=0,!l.on)return;l.t+=d;for(let _ of c){if(_.out){_.v=Math.max(0,_.v-22*d),_.boost=0,_.s+=_.v*d;continue}_.done&&!_.ai?(_.lane=Math.abs(_.x)<4?_.x<0?1:2:_.x<0?0:3,x(_,d)):_.ai?x(_,d):m(_,g,d),_.x+=_.vx*d,_.s+=_.v*d/Math.max(.6,1-Pi(s,_.s)*_.x),_.hurt=Math.max(0,_.hurt-d),p(_,d),!_.done&&_.s>=s.len&&(_.done=!0,_.time=l.t-(_.s-s.len)/Math.max(1,_.v))}for(let _=0;_<c.length;_++)for(let E=_+1;E<c.length;E++){let M=c[_],v=c[E];if(M.out||v.out)continue;let S=v.s-M.s,P=v.x-M.x;if(Math.abs(S)>4.4||Math.abs(P)>1.9)continue;let C=M===l.me||v===l.me;if(Math.abs(S)>3.4&&Math.abs(P)<1.5){let[L,F]=S>0?[v,M]:[M,v];if(F.v>L.v){let A=F.v;F.v=Math.max(L.v*.96,A-9),L.v+=Math.min(4,(A-L.v)*.4),C&&A-L.v>3&&f("bump",{power:A-L.v})}}else{let L=Math.sign(P)||1,F=(1.9-Math.abs(P))/2;M.x-=L*F,v.x+=L*F;let A=M.vx-v.vx;A*L>0&&(M.vx-=A*.8,v.vx+=A*.8,C&&Math.abs(A)>3&&f("bump",{power:Math.abs(A)}))}}for(let _ of l.traffic){_.s+=_.v*d,_.kick*=1-d*3,_.x=hr[_.lane]+_.kick;for(let M of c){if(M.out)continue;let v=_.s-M.s,S=Math.abs(_.x-M.x),P=(_.len+4.2)/2,C=(_.w+1.75)/2;if(Math.abs(v)<P&&S<C&&M.v>_.v){if(M.ai){M.v=Math.max(_.v,M.v-60*d),M.x+=Math.sign(M.x-_.x||1)*5*d;continue}if(S>C-.42)M.x+=Math.sign(M.x-_.x)*(C-S),M.vx=Math.sign(M.x-_.x)*2,M.hurt||(M.v*=.93,M.hurt=.4,f("bump",{power:6}));else if(M.hurt)M.x+=Math.sign(M.x-_.x||1)*9*d;else{let L=M.v-_.v;M.v=Math.max(_.v*.9,M.v*.5),M.hurt=1,M.spin=.35,M.nitro*=.7,M.x+=Math.sign(M.x-_.x||r()-.5)*.7,_.s+=3,_.v+=5,_.kick=Math.sign(_.x-M.x||1)*1.2,l.hits++,f("crash",{power:L})}}M===l.me&&!M.done&&(Math.abs(v)<P?S<_.near&&(_.near=S):v<-P&&!_.seen&&(_.seen=!0,_.near<C+.95&&M.hurt<=0&&M.v>_.v+12&&(l.misses++,M.nitro=Math.min(1,M.nitro+.11*M.nit),l.style+=60,f("miss",{side:Math.sign(_.x-M.x)}))))}let E=Math.min(l.me.s-70,1/0);if(_.s<E){let M=l.me.s+620+r()*330;M<s.len+600?u(_,M):_.s=E-50}}if(!l.me.done)for(let _ of s.pads)!_.used&&Math.abs(l.me.s-_.s)<3&&Math.abs(l.me.x-_.x)<2.2&&(_.used=!0,l.me.v=Math.min(l.me.v+13,l.me.top*1.25),l.me.nitro=Math.min(1,l.me.nitro+.12),f("pad"));let y=c.filter(_=>!_.out).sort((_,E)=>_.done&&E.done?_.time-E.time:E.s-_.s),T=l.place;if(l.place=y.indexOf(l.me)+1,l.order=y,l.left=y.length,l.place&&l.place<T&&l.t>4&&f("pass"),i.type==="knockout"&&!l.over&&!l.me.done&&(l.knock-=d,l.knock<=0)){let _=y.at(-1);_.out=1,l.knock=l.gap,f("out",{name:_.name,me:_===l.me}),_===l.me?(l.over=!0,l.place=y.length):y.length===2&&(l.over=!0,l.place=1,l.me.done=!0,l.me.time=l.t)}l.me.done&&!l.over&&(l.over=!0),l.over&&!l.said&&(l.said=!0,f("finish"))},l.cleared=()=>i.type==="sprint"?l.place<=3:l.place===1,l}function sp(i,t,e,n=0){let s=qi(i.seed*3+11),r=[...t].sort(()=>s()-.5);return Array.from({length:i.rivals},(a,o)=>({name:i.type==="duel"?i.boss.split(",")[0]:r[o%r.length],top:i.pace*(1-n)*(1-(i.rivals>1?o/(i.rivals-1)*.1:0)),acc:15+i.pace*.12+s()*2,grip:1,nit:1,model:i.prize&&i.type==="duel"?i.prize:e[Math.min(e.length-1,Math.floor(s()*3+(i.n??0)/4))],paint:Math.floor(s()*12),glow:Math.floor(s()*7)}))}function rp(i,t=1){let e=i.me,n=Pi(i.track,e.s+e.v*.35),s=26+e.v*1.1*t,r=0,a=-1e9;for(let l=-6.8;l<=6.8;l+=.85){let h=-Math.abs(l-e.x)*2.4+Math.sign(n)*l*.7;for(let u of[...i.traffic,...i.cars]){if(u===e||u.out)continue;let f=u.s-e.s;f>-6&&f<s&&u.v<e.v+2&&Math.abs(u.x-l)<((u.w??1.8)+1.9)/2+.35&&(h-=(s-f)*1.5+20)}for(let u of i.track.pads)!u.used&&u.s-e.s>0&&u.s-e.s<90&&Math.abs(u.x-l)<1.6&&(h+=12);h>a&&(a=h,r=l)}let o=Pi(i.track,e.s)*e.v*e.v*.36/e.grip,c=((r-e.x)*3+o)/((9+e.v*.1)*e.grip);return{steer:Ri(c,-1,1),slide:Math.abs(o)>7.5&&c*o>0&&Math.abs(c)>.45,nitro:e.nitro>(e.boost>.3?.03:.6)&&Math.abs(r-e.x)<3}}var Yi=2048,gn={v:[],h:[],screen:[],gantry:[],gate:[]},ba=["#ff2a8a","#19d3ff","#ffb01f","#ff2233","#2effa8","#b44dff","#fff2d0","#ffe22e"];function ap(i){let t=Object.assign(document.createElement("canvas"),{width:Yi,height:Yi}),e=t.getContext("2d"),n=qi(77),s=h=>h[Math.floor(n()*h.length)];e.fillStyle="#000",e.fillRect(0,0,Yi,Yi),e.textAlign="center",e.textBaseline="middle";let r=(h,u,f,p,m)=>h.push([u/Yi,1-(f+m)/Yi,p/Yi,m/Yi]),a=(h,u,f)=>{e.lineJoin=e.lineCap="round",e.shadowColor=u,e.shadowBlur=f*5,e.strokeStyle=u,e.lineWidth=f*1.6,h(),h(),e.shadowBlur=f,e.lineWidth=f,h(),e.shadowBlur=0,e.strokeStyle="#ffffffd0",e.lineWidth=f*.38,h()},o=(h,u,f,p,m,x,d,g)=>{let y=m%4,T=ba[(m*5+(m>>3))%ba.length],_=ba[(m*3+2)%ba.length],E=m%3===1?"NeonTube":"GameFont";e.save(),e.beginPath(),e.rect(h,u,f,p),e.clip();let M=S=>{let P=x.length,C=g?Math.min(d*1.12,(p-34)/P):Math.min(d*1.06,(f-34)/P),L=Math.min(d,C*.98);e.font=`400 ${L}px ${E}, sans-serif`,x.forEach((F,A)=>{let I=(A-(P-1)/2)*C,D=h+f/2+(g?0:I),B=u+p/2+(g?I:0)+L*.03;g&&F==="\u30FC"?(e.save(),e.translate(D,B),e.rotate(Math.PI/2),S(F,0,0),e.restore()):S(F,D,B)})},v=(S,P)=>{e.beginPath(),e.roundRect(h+S,u+S,f-S*2,p-S*2,P)};if(y===0){let S=e.createLinearGradient(h,u,h+(g?f:0),u+(g?0:p));S.addColorStop(0,T),S.addColorStop(.5,"#fff"),S.addColorStop(.5,T),S.addColorStop(1,T),e.fillStyle=T,e.fillRect(h,u,f,p),e.globalAlpha=.16,e.fillStyle=S,e.fillRect(h,u,f,p),e.globalAlpha=1,e.fillStyle=T==="#fff2d0"||T==="#ffe22e"||T==="#ffb01f"||T==="#2effa8"?"#1a0410":"#fff",M((P,C,L)=>e.fillText(P,C,L)),v(7,8),e.strokeStyle="#ffffffb0",e.lineWidth=3,e.stroke()}if(y===1&&(e.fillStyle="#08060e",e.fillRect(h,u,f,p),a(()=>{v(12,14),e.stroke()},_,4.5),M((S,P,C)=>a(()=>e.strokeText(S,P,C),T,3.4))),y===2){e.fillStyle="#fbf4e4",e.fillRect(h,u,f,p),e.fillStyle=T==="#fff2d0"||T==="#ffe22e"?"#d81030":T;let S=g?26:16;e.fillRect(h,u,f,S),e.fillRect(h,u+p-S,f,S),e.fillStyle=m%8>3?"#c40824":"#14101c",M((P,C,L)=>e.fillText(P,C,L))}if(y===3){e.fillStyle="#0a0410",e.fillRect(h,u,f,p),e.fillStyle=T,e.shadowColor=T,e.shadowBlur=18,M((P,C,L)=>e.fillText(P,C,L)),e.shadowBlur=0,e.globalAlpha=.45,e.fillStyle="#fff",M((P,C,L)=>e.fillText(P,C,L)),e.globalAlpha=1;let S=g?22:24;for(let P=0;P<S;P++){e.fillStyle=P%2?_:"#fff";let C=(P+.5)/S;for(let L of[0,1])e.beginPath(),g?e.arc(h+9+L*(f-18),u+C*p,4.2,0,7):e.arc(h+C*f,u+9+L*(p-18),4.2,0,7),e.fill()}}e.restore()};for(let h=0;h<32;h++){let u=h%16*128,f=(h>>4)*512;o(u,f,128,512,h,[...tp[h]],96,!0),r(gn.v,u+1,f+1,126,510)}for(let h=0;h<16;h++){let u=h%2*512,f=1024+(h>>1)*96;o(u,f,512,96,h+1,[...ep[h]],74,!1),r(gn.h,u+1,f+1,510,94)}np.forEach(([h,u],f)=>{let p=f%2*512,m=1792+(f>>1)*128;e.fillStyle=f%2?"#05512c":"#063f8f",e.fillRect(p,m,512,128),e.strokeStyle="#eafff2",e.lineWidth=5,e.beginPath(),e.roundRect(p+8,m+8,496,112,14),e.stroke(),e.fillStyle="#f4fff8",e.font="400 56px GameFont, sans-serif",e.fillText(h,p+205,m+48),e.font="700 30px Dash, sans-serif",e.fillText(u,p+205,m+97),e.lineWidth=14,e.strokeStyle="#f4fff8",e.beginPath(),e.moveTo(p+430,m+102),e.lineTo(p+430,m+34),e.moveTo(p+402,m+60),e.lineTo(p+430,m+30),e.lineTo(p+458,m+60),e.stroke(),r(gn.gantry,p+1,m+1,510,126)}),[ty,ey,ny,iy,sy,ry].forEach((h,u)=>{let p=1028+u%3*340,m=1026+(u>2?340:0);e.save(),e.beginPath(),e.rect(p,m,336,336),e.clip(),e.translate(p,m),e.scale(336/100,336/100),h(e),e.restore(),r(gn.screen,p+1,m+1,334,334)}),ip.forEach((h,u)=>{let f=1024+u%2*512,p=1712+(u>>1)*160;e.save(),e.beginPath(),e.rect(f,p,512,160),e.clip(),e.fillStyle="#12040a",e.fillRect(f,p,512,160);let m=ba[[3,0,1,2][u]];a(()=>{e.beginPath(),e.roundRect(f+14,p+14,484,132,20),e.stroke()},m,6),e.font=`400 ${Math.min(84,440/[...h].length)}px GameFont, sans-serif`,e.fillStyle="#fff",e.shadowColor=m,e.shadowBlur=30,e.fillText(h,f+256,p+84),e.fillText(h,f+256,p+84),e.restore(),r(gn.gate,f+1,p+1,510,158)});let l=new Wr(t);return l.colorSpace=un,l.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),l.generateMipmaps=!0,l.minFilter=Zn,l}var ur=(i,t,e)=>{let n=i.createLinearGradient(0,0,0,100);n.addColorStop(0,t),n.addColorStop(1,e),i.fillStyle=n,i.fillRect(0,0,100,100)},Ae=(i,t,e,n,s,r=s,a=0,o=0,c=7)=>{i.fillStyle=t,i.beginPath(),i.ellipse(e,n,s,r,a,o,c),i.fill()};function ty(i){ur(i,"#ff1f4a","#ff8a1a"),i.fillStyle="#ffffff20";for(let t=0;t<12;t++)i.beginPath(),i.moveTo(50,52),i.arc(50,52,90,t*.52,t*.52+.26),i.fill();Ae(i,"#10131f",50,55,40,40,0,0,Math.PI),Ae(i,"#1c2a6a",50,55,37,34,0,0,Math.PI),Ae(i,"#fff",50,55,40,12),Ae(i,"#e88a1e",50,55,36,9.5),i.strokeStyle="#ffe9a0",i.lineWidth=2;for(let t=0;t<7;t++)i.beginPath(),i.arc(30+t*5,58,9,3.4,6),i.stroke();Ae(i,"#fff",62,52,8,5),Ae(i,"#ff9a1a",62,52,4,2.8),Ae(i,"#fff",40,51,6,4),Ae(i,"#ff5a9a",40,51,2.5,1.8),i.fillStyle="#0d3a20",i.fillRect(72,34,9,18),i.strokeStyle="#10131f",i.lineWidth=2.6,i.beginPath(),i.moveTo(20,20),i.lineTo(56,52),i.moveTo(27,16),i.lineTo(60,50),i.stroke(),i.strokeStyle="#ffffffc0",i.lineWidth=3;for(let t of[38,52,66])i.beginPath(),i.moveTo(t,38),i.bezierCurveTo(t-9,28,t+9,22,t,9),i.stroke()}function ey(i){ur(i,"#ffe22e","#ff9a1a");for(let t=0;t<40;t++)Ae(i,"#ffffff50",t*37%100,t*61%100,1.4);Ae(i,"#fff",50,78,32,34),Ae(i,"#fff",50,44,28,24),i.fillStyle="#fff",i.beginPath(),i.moveTo(24,36),i.lineTo(24,10),i.lineTo(44,24),i.moveTo(76,36),i.lineTo(76,10),i.lineTo(56,24),i.fill(),i.fillStyle="#ff4a6a",i.beginPath(),i.moveTo(28,28),i.lineTo(28,17),i.lineTo(37,23),i.moveTo(72,28),i.lineTo(72,17),i.lineTo(63,23),i.fill(),i.strokeStyle="#1a0a14",i.lineWidth=2.6,i.lineCap="round",i.beginPath(),i.arc(38,45,5,3.4,6),i.moveTo(67,43),i.arc(62,45,5,3.4,6),i.moveTo(50,52),i.arc(46,52,4,0,2.8),i.moveTo(54,52),i.arc(54,52,4,.3,3.1),i.stroke(),i.fillStyle="#d8102e",i.fillRect(24,65,52,6),Ae(i,"#ffc21a",50,72,6),Ae(i,"#1a0a14",50,74,1.6),Ae(i,"#fff",84,40,9,11),i.fillStyle="#fff",i.fillRect(76,44,14,30),Ae(i,"#ff4a6a",84,40,4)}function ny(i){ur(i,"#04103a","#0a5ac8"),Ae(i,"#ff2a4a",68,32,17);let t=(e,n,s,r)=>{i.fillStyle=n,i.beginPath(),i.moveTo(0,100);for(let a=0;a<=100;a+=2)i.lineTo(a,e+Math.sin(a*.09+r)*s+Math.abs(Math.sin(a*.045+r))*-s);i.lineTo(100,100),i.fill()};t(66,"#1a8aff",12,1),t(76,"#fff",11,2.4),t(79,"#0a2a8a",11,2.4),t(90,"#19d3ff",8,.4);for(let e=0;e<26;e++)Ae(i,"#ffffffd0",e*29%100,46+e*17%26,1+e%3*.5)}function iy(i){ur(i,"#1a0a4a","#ff2a8a"),i.strokeStyle="#ffffff30",i.lineWidth=.7;for(let t=0;t<100;t+=8)i.beginPath(),i.moveTo(0,t),i.lineTo(100,t),i.moveTo(t,0),i.lineTo(t,100),i.stroke();i.fillStyle="#e8ecff",i.beginPath(),i.roundRect(20,26,60,46,12),i.fill(),i.fillStyle="#080a1e",i.beginPath(),i.roundRect(27,34,46,26,8),i.fill(),Ae(i,"#19f0ff",39,47,5.5,7),Ae(i,"#19f0ff",61,47,5.5,7),Ae(i,"#fff",41,44,1.8),Ae(i,"#fff",63,44,1.8),i.strokeStyle="#e8ecff",i.lineWidth=3,i.beginPath(),i.moveTo(50,26),i.lineTo(50,13),i.stroke(),Ae(i,"#ffe22e",50,11,5),i.fillStyle="#c8ceea",i.beginPath(),i.roundRect(28,76,44,30,8),i.fill(),Ae(i,"#ff2a8a",50,87,5)}function sy(i){ur(i,"#ff5aa0","#ffd02a"),i.save(),i.beginPath(),i.arc(50,46,30,0,7),i.clip(),i.fillStyle="#fff6d8",i.fillRect(0,0,100,100),i.fillStyle="#ff5a6a";for(let t=0;t<6;t++)i.fillRect(0,46+t*6,100,1.4+t*.8);i.restore(),i.fillStyle="#2a0a5a",i.beginPath(),i.moveTo(0,100),i.lineTo(0,84),i.lineTo(34,58),i.lineTo(40,61),i.lineTo(50,56),i.lineTo(58,62),i.lineTo(66,58),i.lineTo(100,86),i.lineTo(100,100),i.fill(),i.fillStyle="#fff",i.beginPath(),i.moveTo(26,64),i.lineTo(34,58),i.lineTo(40,61),i.lineTo(50,56),i.lineTo(58,62),i.lineTo(66,58),i.lineTo(74,65),i.lineTo(66,66),i.lineTo(58,70),i.lineTo(48,65),i.lineTo(38,70),i.fill()}function ry(i){ur(i,"#021a2a","#00707a");for(let e=0;e<7;e++)i.strokeStyle="#5affe050",i.lineWidth=1,i.beginPath(),i.ellipse(30+e*9,50+e*23%40-20,12+e,5,0,0,7),i.stroke();let t=(e,n,s,r)=>{i.save(),i.translate(e,n),i.rotate(s),Ae(i,"#fff",0,0,9,25),Ae(i,r,0,-14,7.5,9),Ae(i,r,1,8,8,7),i.fillStyle="#ffffffe0",i.beginPath(),i.moveTo(0,20),i.quadraticCurveTo(-13,32,-10,42),i.quadraticCurveTo(0,34,0,30),i.quadraticCurveTo(2,36,11,41),i.quadraticCurveTo(12,30,0,20),i.moveTo(-7,-4),i.lineTo(-19,5),i.lineTo(-7,6),i.moveTo(7,-4),i.lineTo(19,5),i.lineTo(7,6),i.fill(),Ae(i,"#100818",-4,-19,1.4),Ae(i,"#100818",4,-19,1.4),i.restore()};t(34,42,.6,"#ff3a1a"),t(70,58,-2.4,"#ff8a1a")}function hp(){let i=new we(new ci(4e3,48,32),on({side:tn,depthWrite:!1,vert:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",frag:`varying vec3 vD;
    float line(float a,float n,float lo,float hi,float seed){float i=floor(a*n);float h=h1(i+seed);float f=fract(a*n);float t=h1(i*3.7+seed);h=lo+(hi-lo)*h*h;if(t>.8&&abs(f-.5)<.04)h+=.02;return h;}
    void main(){vec3 d=normalize(vD);vec3 c=skyGrad(d);float az=atan(d.x,-d.z)/6.28318+.5;
      vec2 cu=d.xz/(abs(d.y)+.14);float cl=fbm(cu*1.4+uTime*.006);float cl2=fbm(cu*3.1-uTime*.01+4.);float cm=smoothstep(.42,.85,cl*.7+cl2*.36)*smoothstep(.0,.16,d.y);
      vec3 st=vec3(0.);vec2 sg=vec2(az*420.,d.y*160.);vec2 si=floor(sg);float sh=h2(si);if(sh>.972&&d.y>.06){float r=length(fract(sg)-.5-(vec2(h2(si+3.),h2(si+9.))-.5)*.6);st=mix(vec3(.7,.85,1.),vec3(1.,.8,.7),h2(si+5.))*smoothstep(.16,.0,r)*(.5+.5*sin(uTime*2.+sh*900.))*2.2;}
      c+=st*(1.-cm)*(1.-uRain);
      float md=acos(clamp(dot(d,uMoon),-1.,1.));vec3 mt=normalize(cross(uMoon,vec3(0.,1.,0.)));vec2 mp=vec2(dot(d,mt),d.y-uMoon.y)/.085;
      float disc=smoothstep(.086,.083,md);float tex=.72+.38*fbm(mp*2.3+3.)-.3*smoothstep(.45,.75,fbm(mp*1.3+9.));
      c=mix(c,mix(vec3(1.5,1.35,1.2),uHor*2.2+.5,.28)*tex*1.15,disc*(1.-uRain*.75));c+=(uHor*.8+.12)*exp(-md*5.5)*.5+vec3(1.,.8,.7)*exp(-md*22.)*.22*(1.-uRain*.7);
      vec3 cc=mix(uMid*.8+uHor*.55,uHor*1.25+uA*.12,smoothstep(.5,.05,d.y));c=mix(c,cc*(.55+.8*cl2)+uFlash*vec3(.5,.55,.9)*cl,cm*(.62+uRain*.3));
      for(int i=0;i<4;i++){float fi=float(i);float ba=.2+.2*fi+sin(uTime*(.09+.03*fi)+fi*2.)*.07;float x=az-ba-(d.y)*(.12*sin(uTime*.13+fi*1.7));float w=.0025+d.y*.012;c+=neon(h1(fi+2.))*exp(-pow(x/w,2.))*exp(-d.y*2.6)*.35*step(0.,d.y);}
      for(int k=0;k<3;k++){float fk=float(k);float n=90.+fk*70.;float a=az+fk*.013;float h=line(a,n,.012,.17-fk*.035,fk*40.+3.);if(d.y<h){vec3 b=mix(uHor*.62,uMid*.35,.35+fk*.25);vec2 g=vec2(a*n*7.,d.y*(330.));float li=step(.66,h2(floor(g)+fk*31.))*step(.25,fract(g.x))*step(.3,fract(g.y));float hh=h1(floor(a*n)+fk);b+=mix(vec3(1.,.72,.42),neon(hh),step(.55,hh))*li*(.2+.22*fk)*smoothstep(-.03,.03,d.y);
        if(h-d.y<.0016)b+=neon(hh)*step(.7,hh)*1.4;c=mix(c,b,.72+.1*fk);}}
      gl_FragColor=vec4(c,1.);}`}));return i.frustumCulled=!1,i.renderOrder=-10,i}var ay=`
uniform sampler2D uRefl;uniform mat4 uReflM;uniform float uHalf,uLen,uElev,uPS,uPX,uGrid;uniform vec4 uCars[8];uniform vec3 uCarC[8];uniform vec4 uTunA;
varying vec2 vUv;varying vec3 vW,vN;
void main(){
  float x=vUv.x,s=vUv.y,ax=abs(x);vec3 V=cameraPosition-vW;float dist=length(V);V/=dist;
  float px=max(fwidth(x),.0001),ps=max(fwidth(s),.0001);
  float tun=max(smoothstep(uTunA.x-6.,uTunA.x+6.,s)*smoothstep(uTunA.y+6.,uTunA.y-6.,s),smoothstep(uTunA.z-6.,uTunA.z+6.,s)*smoothstep(uTunA.w+6.,uTunA.w-6.,s));
  float n=vn(vW.xz*5.)*.5+vn(vW.xz*19.)*.5,big=fbm(vec2(x*.17,s*.041)+3.);
  float walk=smoothstep(uHalf-.05,uHalf+.05,ax);
  vec3 a=vec3(.020,.020,.030)*(.55+.9*n);a*=1.-.3*smoothstep(.5,.0,abs(abs(mod(x+3.9*4.,3.9)-1.95)-.95));
  float pud=smoothstep(.5-uRain*.1,.6,big)*(1.-tun);float wet=mix(uWet*.62,1.,pud)*mix(1.,.55,tun);
  // paint
  float lw=.075+px*.5;float lane=0.;for(int i=-1;i<=1;i++)lane=max(lane,smoothstep(lw+px,lw-px,abs(x-float(i)*3.9))*(i==0?1.:1.));
  float dash=smoothstep(.0,ps+.05,fract(s/11.)*11.)*smoothstep(4.6+ps,4.6,fract(s/11.)*11.);lane*=dash;
  float edge=smoothstep(.09+px,.09-px*.5,abs(ax-(uHalf-.55)));
  float worn=smoothstep(.25,.55,vn(vW.xz*2.3)+.18);
  float mark=max(lane,edge)*worn;
  if(uStreet>.5){float q=mod(s,460.)-230.;float z=smoothstep(3.,2.9,abs(q))*step(ax,uHalf-.9)*smoothstep(.02,.02+px,abs(fract(x/1.05)-.5)-.24);mark=max(mark,z*worn*.8);}
  float fin=smoothstep(3.2,3.1,abs(s-uLen))*(1.-walk);float chk=mod(floor(x/1.05)+floor((s-uLen)/1.05),2.);
  float grid=0.;if(s<uGrid&&s>6.){float r=mod(s-14.+2.7,17.);float side=step(0.,-x)*step(8.5,0.)+1.;grid=smoothstep(.09+px,.09,abs(fract((s-16.4)/8.5+.5)-.5)*8.5)*smoothstep(1.35,1.3,abs(ax-3.2));}
  vec3 c=mix(a,vec3(.36,.37,.42),mark);c=mix(c,vec3(.02)+chk*1.3,fin);c=mix(c,vec3(.8),grid*.8);
  if(walk>.0){vec2 g=vec2(x*1.6,s*1.6);float t=smoothstep(.0,.06+fwidth(g.x),min(fract(g.x),fract(g.y)));vec3 w=vec3(.045,.043,.055)*(.6+.6*h2(floor(g)))*mix(.6,1.,t);float tac=smoothstep(.22,.2,abs(ax-uHalf-1.1));w=mix(w,vec3(.35,.25,.03)*(.7+.3*step(.5,fract(s*4.))),tac*uStreet);
    w+=mix(neon(h1(floor(s/11.)+step(0.,x)*50.)),vec3(1.,.85,.6),.35)*.10*uStreet*smoothstep(uHalf+.5,uHalf+5.,ax)*(.6+.5*h1(floor(s/11.)));c=mix(c,w,walk);wet*=mix(1.,.8,walk);if(uElev>.5)c=mix(c,vec3(.03),walk);}
  // light falling on the ground
  float sl=mod(s,36.)-18.;vec3 L=uLamp*.95*exp(-(sl*sl/70.+pow(ax-uHalf+.8,2.)/22.))*(1.-tun);
  L+=(uHor*.35+uMid*.3)*(1.-tun*.7)+uFlash;
  L+=tun*mix(uLamp,vec3(1.),.2)*(.55+.45*smoothstep(3.5,0.,abs(mod(s,12.)-6.)));
  float ds=s-uPS,dx=x-uPX;if(ds>1.5){float w=1.+ds*.115;float b=exp(-pow(dx/w,2.)*1.3)*smoothstep(1.5,7.,ds)/(1.+pow(ds/30.,2.));float two=exp(-pow((abs(dx)-.62)/(.35+ds*.05),2.));L+=vec3(.92,.96,1.15)*(b*3.1+two*b*2.);}
  c*=.28+L*2.4;
  for(int i=0;i<8;i++){vec4 k=uCars[i];if(k.w>0.){vec2 d=vec2(x-k.x,s-k.y);float g=exp(-(pow(max(abs(d.x)-.55,0.),2.)*1.5+pow(max(abs(d.y)-1.5,0.),2.)*.75));c+=uCarC[i]*g*k.w*(.13+n*.24);float b=exp(-(d.x*d.x*.5+pow(d.y+4.6,2.)*.12));c+=vec3(1.,.02,.05)*b*.16*k.z;c*=1.-.85*smoothstep(1.05,.7,abs(d.x))*smoothstep(2.3,1.9,abs(d.y));}}
  // the mirror
  vec2 rip=(vec2(fbm(vW.xz*4.6+uTime*uRain*2.),fbm(vW.zx*4.9+9.-uTime*uRain*2.))-.47);
  if(uRain>.05&&dist<70.){vec2 g=vW.xz*1.7;for(int k=0;k<2;k++){vec2 id=floor(g),f=fract(g)-.5;float h=h2(id+float(k)*17.);float t=fract(uTime*1.4+h);float r=length(f-(vec2(h2(id+2.),h2(id+5.))-.5)*.5);float w=sin((r-t*.45)*48.)*smoothstep(.09,.0,abs(r-t*.45))*(1.-t);rip+=normalize(f+.001)*w*.75*uRain*smoothstep(70.,20.,dist);g=g*1.6+7.3;}}
  float rough=mix(1.,.12,pud);vec4 q=uReflM*vec4(vW,1.);vec2 r=q.xy/q.w+rip*mix(vec2(.012,.05),vec2(.0035,.012),pud)*(.35+6./(6.+dist))+vec2(0.,(n-.5)*.02*rough);
  vec3 R=vec3(0.);float ww=0.;for(int i=-2;i<=3;i++){float f=float(i);float w=exp(-f*f*.22);R+=min(texture2D(uRefl,r+vec2(0.,f*.017*rough),rough*2.6).rgb,vec3(9.))*w;ww+=w;}R/=ww;
  float fr=mix(.2,1.,pow(1.-max(dot(V,vec3(0.,1.,0.)),0.),3.2));
  c+=R*fr*wet*mix(.78,1.12,pud)*(1.-mark*.55)*uReflOn;c+=(1.-uReflOn)*skyGrad(reflect(-V,vec3(0.,1.,0.)))*fr*wet*.5;
  gl_FragColor=vec4(fogged(c,vW),1.);
}`,oy=`varying vec2 vUv;varying vec3 vW,vN;uniform float uElev;
void main(){float y=vUv.x,s=vUv.y,k=vN.x;float h=uElev>.5?1.15:.95;vec3 c=vec3(.035,.035,.05)*(.6+y)*(1.+2.*uLamp*exp(-pow(mod(s,36.)-18.,2.)/60.));
  float py=fwidth(y)+.004;float seg=smoothstep(.0,.05,fract(s/6.))*smoothstep(1.,.95,fract(s/6.));
  vec3 strip=mix(uA,uB,step(0.,vN.y));c+=strip*smoothstep(.055+py,.03,abs(y-.86))*2.3*seg*(.8+.2*sin(s*.02-uTime*3.));
  if(k>.05){float f=fract((s/5.2)-abs(y-.42)*.62*1.+0.);float m=smoothstep(.0,.03,f)*smoothstep(.46,.42,f)*smoothstep(.36,.33,abs(y-.42));float run=.35+.65*step(.5,fract(s/41.6-uTime*1.7));c=mix(c,mix(uA,vec3(1.,.9,.3),.35)*4.2*run,m*min(1.,k));}
  gl_FragColor=vec4(fogged(c,vW),1.);}`,Pn={uHalf:{value:8.4},uLen:{value:1},uElev:{value:0},uPS:{value:0},uPX:{value:0},uGrid:{value:80},uCars:{value:Array.from({length:8},()=>new Me)},uCarC:{value:Array.from({length:8},()=>new Wt)},uTunA:{value:new Me(-1e6,-1e6,-1e6,-1e6)}};function wa(i,t,e,n,s){let r=Math.max(0,Math.floor(e/4)),a=Math.min(i.n-1,Math.ceil(n/4)),o=e<0?Math.ceil(-e/4):0,c=a-r+1+o,l=t.length,h=new Float32Array(c*l*3),u=new Float32Array(c*l*3),f=new Float32Array(c*l*2),p=[],m={};for(let d=0;d<c;d++){let g=(r+d-o)*4;ke(i,g,0,m);let y=Math.cos(m.h),T=Math.sin(m.h);for(let _=0;_<l;_++){let[E,M,v]=t[_],S=d*l+_;h[S*3]=m.x+y*E,h[S*3+1]=m.y+M,h[S*3+2]=m.z+T*E;let P=s?.(g,E)??[0,1,0];if(u.set(P,S*3),f[S*2]=v??E,f[S*2+1]=g,d&&_){let C=S,L=S-1,F=S-l,A=S-l-1;p.push(A,F,L,L,F,C)}}}let x=new me;return x.setAttribute("position",new he(h,3)),x.setAttribute("normal",new he(u,3)),x.setAttribute("uv",new he(f,2)),x.setIndex(p),x}var ru="varying vec2 vUv;varying vec3 vW,vN;void main(){vUv=uv;vN=normal;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",ly=i=>on({uniforms:{map:{value:i}},vert:`attribute vec4 aB;attribute vec3 aC;varying vec2 vF;varying vec3 vW;flat varying vec3 vN,vC;flat varying vec4 vB;flat varying float vFw,vSide;
  void main(){vec3 p=position;p.xz*=aB.xy;p.y=p.y*(aB.z+34.)-34.;vB=aB;vC=aC;vFw=abs(normal.x)>.5?aB.y:aB.x;vF=vec2((normal.x>.5?-p.z:normal.x<-.5?p.z:normal.z>.5?p.x:-p.x)+vFw*.5,p.y);vSide=normal.x+normal.z*2.;
  vec4 w=instanceMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,frag:`uniform sampler2D map;varying vec2 vF;varying vec3 vW;flat varying vec3 vN,vC;flat varying vec4 vB;flat varying float vFw,vSide;
  void main(){float sd=vB.w;vec3 v=normalize(vW-cameraPosition);vec3 body=mix(vec3(.030,.030,.045),vec3(.055,.045,.05),h1(sd*3.1));
  if(vN.y>.5){gl_FragColor=vec4(fogged(body*.5+uHor*.05,vW),1.);return;}
  float st=floor(h1(sd*7.7)*6.);float cw=st==1.?4.2:st==2.?1.3:st==4.?1.7:mix(1.7,2.9,h1(sd*2.3)),fh=st==4.?3.8:3.3;
  vec2 g=vec2(vF.x/cw,(vF.y-4.6)/fh);vec2 id=floor(g),f=fract(g);vec2 fw=fwidth(g);float lod=smoothstep(.3,.95,max(fw.x,fw.y));
  vec4 r=st<1.?vec4(.16,.84,.24,.82):st<2.?vec4(.02,.98,.3,.78):st<3.?vec4(.26,.74,.04,.96):st<4.?vec4(.1,.62,.3,.86):st<5.?vec4(.05,.95,.05,.95):vec4(.2,.8,.2,.7);
  vec2 aa=fw*.7+.012;float m=smoothstep(r.x-aa.x,r.x+aa.x,f.x)*smoothstep(r.y+aa.x,r.y-aa.x,f.x)*smoothstep(r.z-aa.y,r.z+aa.y,f.y)*smoothstep(r.w+aa.y,r.w-aa.y,f.y);
  float k=h2(id+floor(sd*91.)+vSide*17.),fl=h1(id.y*1.7+sd*50.);float occ=mix(.26,.5,h1(sd*5.));float on=step(1.-occ,k);if(fl<.09)on=1.;if(fl>.93)on=0.;
  float area=(r.y-r.x)*(r.w-r.z);m=mix(m,area,lod);on=mix(on,occ,lod);
  float hue=h2(id*1.3+sd*13.);vec3 wc=mix(vec3(1.,.66,.33),vec3(.72,.87,1.),step(.62,hue));wc=mix(wc,neon(fract(hue*9.)),step(.86,hue)*.85);wc=mix(wc,vec3(1.,.72,.42),h1(sd*8.)*.4);
  float room=.45+.75*smoothstep(r.z,r.w,f.y)+.5*smoothstep(.1,.0,abs(f.y-r.w+.12));room*=mix(.55+.75*h2(id+3.),1.,lod);room*=1.-.45*step(.7,h2(floor(vec2(f.x*5.,f.y*3.))+id*7.))*(1.-lod);
  vec3 R=reflect(v,vN);float fr=.05+.6*pow(1.-abs(dot(v,vN)),3.);
  float st0=max(vF.y,0.);vec3 spill=mix(vC,neon(h1(sd*4.4)),.4);
  vec3 c=body*(uHor*.9+uMid*.6+.1)+spill*exp(-st0/11.)*.10*uStreet+spill*.03*exp(-st0/40.);
  float wall=1.-smoothstep(.5,1.2,max(fwidth(vF.x),fwidth(vF.y))*3.);
  { // what the wall is made of, seen up close
    float ml=vn(vF*vec2(.7,.22)+sd*31.);c*=.7+.6*ml;
    vec2 pn=st==3.||st==0.?vec2(vF.x/.42,vF.y/.21):vec2(vF.x/1.45,(vF.y-4.6)/1.1);vec2 pf=fract(pn+vec2(mod(floor(pn.y),2.)*.5*step(.5,float(st==3.||st==0.)),0.));vec2 pw=fwidth(pn)+.03;float seam=min(smoothstep(0.,pw.x+.03,pf.x),smoothstep(0.,pw.y+.05,pf.y));c*=mix(1.,.55+.5*seam+.12*h2(floor(pn)),wall);
    float ledge=smoothstep(.93,.95,f.y)-smoothstep(.02,.05,f.y)*0.;c=mix(c,c*2.1+spill*.02,ledge*wall*step(4.6,vF.y));c*=1.-.55*smoothstep(.93,.86,f.y)*smoothstep(.8,.92,f.y)*wall;
    float ac=step(.72,h2(id+sd*3.))*smoothstep(r.x,r.x+.02,f.x)*smoothstep(r.x+.36,r.x+.34,f.x)*smoothstep(.03,.05,f.y)*smoothstep(.2,.18,f.y)*step(4.6,vF.y);float fan=smoothstep(.09,.07,length((f-vec2(r.x+.24,.115))*vec2(cw/fh,1.)));c=mix(c,vec3(.16,.16,.19)*(.5+uHor+spill*.6)*(1.-fan*.75),ac*wall);
    float fr3=smoothstep(r.x-.05,r.x-.03,f.x)*smoothstep(r.y+.05,r.y+.03,f.x)*smoothstep(r.z-.04,r.z-.025,f.y)*smoothstep(r.w+.04,r.w+.025,f.y);c=mix(c,c*1.9+.006,fr3*(1.-m)*wall);
  }
  c+=m*(1.-on)*skyGrad(R)*fr*1.5;c+=wc*m*on*room*1.05*step(4.6,vF.y);
  // tubes along the edges, crowns and running light strips
  float e=min(vF.x,vFw-vF.x);float pe=fwidth(vF.x);float t1=h1(sd*6.1);
  float hor=vB.z-vF.y;float near=smoothstep(.16+pe,.05,e);
  if(t1<.24)c+=vC*near*4.*(.7+.3*sin(uTime*2.+sd*40.));
  if(t1>.16&&t1<.42)c+=vC*smoothstep(.28+fwidth(vF.y),.1,abs(hor-.5))*4.5;
  if(t1>.8&&vB.z>24.){float q=abs(fract(vF.x/vFw*3.)-.5)*vFw/3.;float run=smoothstep(.0,.5,fract(vF.y*.035-uTime*.35+floor(vF.x/vFw*3.)*.33));c+=vC*smoothstep(.13+pe,.03,q)*run*run*5.*step(5.,vF.y);}
  if(t1>.42&&t1<.52){float b=fract(vF.y/(fh*4.));c+=vC*smoothstep(.03,.012,abs(b-.5))*2.6*step(6.,vF.y);}
  // shops at street level
  if(uStreet>.5&&vF.y<4.6){float sw=5.4;float sx=vF.x/sw,si=floor(sx),sf=fract(sx);float sh=h2(vec2(si,sd*77.+vSide));vec3 sc=mix(neon(sh),vec3(1.,.86,.62),step(.5,fract(sh*5.)));
    float fr2=smoothstep(.02,.03,sf)*smoothstep(.98,.97,sf);float gl=fr2*smoothstep(.25,.35,vF.y)*smoothstep(3.15,3.05,vF.y);
    vec2 q=vec2(sf*sw,vF.y);float ty=fract(sh*11.);vec3 shop;
    if(ty<.34){vec2 g3=vec2(q.x*4.2,q.y*1.9);vec2 i3=floor(g3)+si*9.;vec2 f3=fract(g3);vec3 goods=vec3(h2(i3),h2(i3+4.),h2(i3+8.));goods=mix(goods,goods*goods*1.6,.6);float bx=smoothstep(.06,.14,f3.x)*smoothstep(.94,.86,f3.x)*smoothstep(.1,.18,f3.y)*smoothstep(.86,.78,f3.y);vec3 bg=vec3(.95,.97,1.)*.75;shop=mix(bg,goods*1.15,bx);shop*=.7+.6*smoothstep(1.,3.1,q.y);shop+=smoothstep(.07,.03,abs(q.y-2.95))*2.2;}
    else if(ty<.64){vec3 warm=vec3(1.,.58,.24);float n1=vn(q*vec2(1.2,.8)+si*5.);shop=warm*(.35+.9*exp(-pow((q.y-2.3)/.9,2.)))*(.55+.7*n1);float sl=smoothstep(.02,.05,abs(fract(q.x*2.2)-.5));shop*=.45+.55*sl;float nor=step(1.95,q.y)*step(q.y,2.75)*step(.15,sf)*step(sf,.85);float cut=smoothstep(.02,.04,abs(fract((sf-.15)/.7*5.)-.0));vec3 nc=mix(vec3(.55,.02,.05),vec3(.03,.06,.4),step(.5,fract(sh*17.)));shop=mix(shop,nc*(.9+.4*sin(q.x*9.+uTime))*1.2,nor*cut);float pp=smoothstep(.34,.3,length((q-vec2(1.6+2.2*fract(sh*23.),1.05))*vec2(1.,.62)));shop*=1.-.85*pp*step(q.y,1.75);}
    else if(ty<.88){vec2 g3=vec2(q.x*1.35,q.y);float cab=smoothstep(.06,.1,fract(g3.x))*smoothstep(.94,.9,fract(g3.x));vec3 k3=neon(h2(vec2(floor(g3.x),si)));float scr=smoothstep(1.,1.05,q.y)*smoothstep(1.75,1.7,q.y)*cab*smoothstep(.18,.22,fract(g3.x))*smoothstep(.82,.78,fract(g3.x));shop=mix(uC,uA,.5)*.22+.1*vec3(1.)*smoothstep(2.2,3.1,q.y);shop=mix(shop,k3*.16,cab*step(q.y,2.1));shop=mix(shop,k3*(.8+1.6*vn(vec2(q.x*9.,q.y*9.-uTime*3.))),scr);shop+=k3*smoothstep(.05,.02,abs(q.y-2.05))*cab*2.4;shop+=uB*smoothstep(.05,.02,abs(q.y-2.9))*2.6;}
    else{shop=vec3(.09,.09,.12)*(.55+.45*smoothstep(.1,.3,abs(fract(q.y*7.)-.5)))*(.5+uHor);}
    shop*=smoothstep(.0,.03,abs(sf-.5)-.008);
    float fas=smoothstep(3.2,3.25,vF.y)*smoothstep(4.3,4.25,vF.y)*fr2;float ci=floor(fract(sh*29.)*16.);vec2 cu=vec2(mod(ci,2.)*.25,1.-(1024.+(floor(ci/2.)+1.)*96.)/2048.)+vec2(sf*.98+.01,clamp((vF.y-3.22)/1.06,.02,.98))*vec2(.25,.046875);vec3 tx=texture2D(map,cu,-.3).rgb;
    c=mix(c,shop,gl);c=mix(c,tx*(tx*.35+.95),fas);c=mix(c,c*.25,smoothstep(3.25,3.2,vF.y)*smoothstep(2.95,3.15,vF.y)*(1.-gl)*fr2);if(vF.y<0.)c=vec3(.02);}
  if(uStreet<.5){float d=max(-vF.y,0.);c+=mix(uLamp,vC,.5)*exp(-pow((d-30.)/9.,2.))*.35;}
  gl_FragColor=vec4(fogged(c,vW),1.);}`}),cy=i=>on({uniforms:{map:{value:i}},vert:`attribute vec4 aUv,aUv2;attribute vec4 aFx;varying vec2 vU;varying vec4 vR,vR2,vFx;varying vec3 vW,vC;varying float vF;attribute vec3 aC;
  void main(){vR=aUv;vR2=aUv2;vFx=aFx;vU=uv;vC=aC;vF=abs(normal.z);vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,frag:`uniform sampler2D map;varying vec2 vU;varying vec4 vR,vR2,vFx;varying vec3 vW,vC;varying float vF;
  void main(){vec3 c;if(vF<.5)c=vC*1.7;else if(vFx.x>.5){ // a video wall
      vec2 u=vU;float t=uTime*.22+vFx.y*7.;float ph=fract(t);float gl=step(.93,h1(floor(uTime*9.)+vFx.y*50.));u.x+=gl*(h1(floor(u.y*18.)+floor(uTime*20.))-.5)*.12;
      vec2 a=vR.xy+vR.zw*fract(u),b=vR2.xy+vR2.zw*fract(u);float w=smoothstep(.0,.06,ph-.94+(u.y)*.0)+0.;float odd=mod(floor(t),2.);vec3 A=texture2D(map,a,-.5).rgb,B=texture2D(map,b,-.5).rgb;float wipe=smoothstep(0.,.05,ph*1.6-.05*sin(u.y*9.)-u.x*.4-.0);c=odd<.5?mix(B,A,wipe):mix(A,B,wipe);
      vec2 px=u*vec2(120.,120.*vFx.w);vec2 f=fract(px)-.5;float lod=smoothstep(.25,.7,max(fwidth(px.x),fwidth(px.y)));c*=mix(1.55*smoothstep(.62,.2,length(f)),1.,lod);c*=1.55+.25*sin(vU.y*7.-uTime*4.);
    }else{c=texture2D(map,vR.xy+vR.zw*vU,-.4).rgb;c*=c*.35+.75;float s=vFx.y;float fl=1.;if(s>.9)fl=.35+.65*step(.25,fract(sin(floor(uTime*14.)+s*90.)*43.));else if(s>.75)fl=.72+.28*sin(uTime*5.+s*60.);c*=vFx.z*fl;}
    gl_FragColor=vec4(fogged(c,vW),1.);}`}),ln={};function hy(){if(ln.lamp)return;let i="#15151d";ln.lamp=ze([Xt(.14,7.6,.14,0,3.8,0,i),Xt(2.5,.1,.16,-1.2,7.6,0,i),Xt(1.7,.07,.3,-1.6,7.52,0,"#ffffff",7,5),Xt(.05,2.2,.05,.1,4.8,0,"#ffffff",6,3.2),Xt(.3,.5,.3,0,.25,0,i)]),ln.vend=ze([Xt(1.05,1.9,.75,0,.95,0,"#d8dce8"),Xt(.92,1.05,.03,0,1.25,-.39,"#eaf4ff",4,1.5),...Array.from({length:18},(c,l)=>Xt(.1,.22,.04,-.37+l%6*.148,.95+Math.floor(l/6)*.32,-.41,["#e0142a","#1450ff","#12b04a","#ff8a10","#7a1aff","#ffffff"][l*5%6],4,.9)),Xt(.92,.1,.03,0,1.83,-.39,"#ffffff",7,2.4)]);let t=new ci(.42,14,10).scale(1,1.15,1);ln.lantern=ze([Zt(t,"#ff2a10",4,1.9),Zt(new Yn(.4,.02,4,16).rotateX(Math.PI/2),"#ffb050",4,2.5),Zt(new Oe(.2,.24,.1,12).translate(0,.48,0),"#0a0608"),Zt(new Oe(.24,.2,.1,12).translate(0,-.48,0),"#0a0608")]);let e=[],n=qi(5),s=new Wt;for(let c=0;c<74;c++){let l=c*2.4,h=Math.sqrt((c+.5)/74),u=1+.22*Math.sin(l*3),f=Math.cos(l)*h*2.5*u,p=Math.sin(l)*h*2.5*u,m=4.1+Math.sqrt(1-h*h)*1.9*(c%3?1:-.32)+n()*.35,x=.34+n()*.34;e.push(Zt(new na(x,0).rotateX(n()*6).rotateY(n()*6).translate(f,m,p),s.set(["#ff7ab8","#ffa6d2","#ff5aa0","#ffc4e2"][c%4]),0,(m<4.3?3.4:1.2)*(.55+n()*.9)))}ln.tree=ze([jt([0,0,0],[.1,3.6,0],.26,"#1a1014"),jt([.1,2.4,0],[1.5,4.4,.5],.13,"#1a1014"),jt([.1,2.6,0],[-1.4,4.5,-.6],.13,"#1a1014"),jt([.1,2.8,0],[.3,4.6,1.4],.11,"#1a1014"),Xt(.5,.06,.5,0,.05,0,"#ffffff",7,3),...e]),ln.person=ze([Zt(new Yr(.2,.85,4,8).translate(0,.78,0),"#14121c",0,.4),Zt(new ci(.13,8,6).translate(0,1.56,0),"#5a4038"),Zt(new ci(.62,14,5,0,7,0,1.15).scale(1,.6,1).translate(0,1.62,0),"#8f98b8",2),Zt(new Yn(.565,.012,4,22).rotateX(Math.PI/2).translate(0,1.775,0),"#ffffff",6,1.5),jt([0,1,0],[0,2,0],.02,"#333"),Xt(.14,.09,.02,.18,1.2,-.2,"#cfe8ff",4,1.3)]);let r="#d01508",a=c=>Zt(new Oe(.42,.5,9.4,18).translate(c,4.7,0),r,0,1.6),o=[];for(let c=0;c<16;c++){let l=c/16*2-1,h=(c+1)/16*2-1,u=f=>9.6+f*f*.85;o.push(jt([l*12.6,u(l),0],[h*12.6,u(h),0],.72,r,0,1.6),jt([l*12.9,u(l)+.5,0],[h*12.9,u(h)+.5,0],.4,"#0c0608"),jt([l*12.6,u(l)-.42,.38],[h*12.6,u(h)-.42,.38],.09,"#ff7a2a",4,4.2))}ln.torii=ze([a(-10.2),a(10.2),...o,Xt(21.6,.55,.5,0,7.6,0,r,0,1.6),Xt(1.6,1.5,.4,0,8.6,0,"#120608"),Xt(1.3,1.2,.44,0,8.6,0,"#ffb040",4,1.4),...[-10.2,10.2].flatMap(c=>[Xt(1.3,.7,1.3,c,.35,0,"#0c0a10"),Xt(.09,8,.09,c-Math.sign(c)*.52,4.9,0,"#ff5a1a",4,3.6)])]),ln.pylon=ze([-9.9,9.9].flatMap(c=>[Xt(.5,9.6,.5,c,4.8,0,"#2a2d3a"),Xt(.06,9,.06,c,4.8,.3,"#ffffff",6,2.4)]).concat([Xt(20.6,.4,.4,0,9.5,0,"#2a2d3a"),Xt(20.6,.3,.3,0,7.4,0,"#2a2d3a"),...Array.from({length:16},(c,l)=>jt([-9.9+l*1.24,l%2?9.5:7.4,0],[-8.66+l*1.24,l%2?7.4:9.5,0],.13,"#2a2d3a"))])),ln.box=new $e(1,1,1),ln.cube=new $e(1,1,1).translate(0,.5,0),ln.tank=ze([Zt(new Oe(1.1,1.1,2,14).translate(0,2.3,0),"#2a2a36"),Zt(new hs(1.2,.6,14).translate(0,3.6,0),"#1c1c26"),...[-.7,.7].flatMap(c=>[-.7,.7].map(l=>Xt(.1,1.4,.1,c,.7,l,"#1c1c26"))),jt([1.8,0,0],[1.8,6.5,0],.09,"#22222c"),Xt(.3,.3,.3,1.8,6.6,0,"#ff1a20",4,6)]),ln.portal=(()=>{let c=new Bi([[-34,-6],[34,-6],[34,26],[-34,26]].map(([u,f])=>new ct(u,f))),l=new us;l.moveTo(11,-5),l.lineTo(-11,-5),l.lineTo(-11,3),l.absarc(0,0,11.4,Math.PI-.27,.27,!0),l.lineTo(11,-5),c.holes.push(l);let h=[Zt(new ds(c,{depth:2,bevelEnabled:!1}).translate(0,0,-2),"#1a1a26",0,.3)];for(let u=0;u<40;u++){let f=Math.PI*(u/40),p=Math.PI*((u+1)/40);for(let[m,x,d]of[[11.75,6,4],[12.5,7,3]])h.push(jt([Math.cos(f)*m,Math.sin(f)*m,.1],[Math.cos(p)*m,Math.sin(p)*m,.1],.2,"#ffffff",x,d))}for(let u=0;u<12;u++)h.push(Xt(3.6,.35,.1,-27+u*4.9,17+u%2*2.4,.1,"#ffffff",u%2?6:7,2.4));return ze(h)})()}function op(){let i=[],t=s=>38*Math.exp(-s/72)+2.2,e=s=>Math.floor(s/36)%2?"#ffd8b0":"#ff5a12",n=[];for(let s=0;s<250;s+=Math.max(6,t(s)*.42))n.push(s);n.push(250);for(let s=0;s<n.length-1;s++){let r=n[s],a=n[s+1],o=t(r),c=t(a),l=2.1,h=.55+o*.02;for(let[u,f]of[[1,1],[1,-1],[-1,1],[-1,-1]]){i.push(jt([u*o,r,f*o],[u*c,a,f*c],h*1.7,e(r),4,l));let[p,m]=[f,-u];i.push(jt([u*o,r,f*o],[p*c,a,m*c],h*.6,e(r),4,l*.7),jt([p*o,r,m*o],[u*c,a,f*c],h*.6,e(r),4,l*.7),jt([u*c,a,f*c],[p*c,a,m*c],h*.8,e(r),4,l*.8))}}return i.push(Xt(26,11,26,0,128,0,"#20202c"),Xt(26.6,3,26.6,0,130,0,"#fff0d0",4,2.4),Xt(26.6,.8,26.6,0,123.5,0,"#ffffff",6,4),Xt(10,7,10,0,226,0,"#20202c"),Xt(10.4,2,10.4,0,227,0,"#fff0d0",4,2.4),Xt(1.6,80,1.6,0,292,0,"#ffd8b0",4,1.9),Xt(3,3,3,0,332,0,"#ff1020",4,8)),ze(i)}function lp(){let i=[],t=e=>24*(1-e/560)+5;for(let e=0;e<3;e++)for(let n=0;n<16;n++){let s=n*28,r=s+28,a=12;for(let o=0;o<a;o++)if((o+n)%3===e){let c=o/a*6.283,l=(o+(n%2?1:-1))/a*6.283;i.push(jt([Math.cos(c)*t(s),s,Math.sin(c)*t(s)],[Math.cos(l)*t(r),r,Math.sin(l)*t(r)],.95,["#8a6aff","#5ad0ff","#c04aff"][e],4,1.5))}}for(let[e,n,s]of[[330,24,16],[350,21,10],[430,14,14]])i.push(Zt(new Oe(n,n*.72,s,30).translate(0,e,0),"#20202e",0,.6),Zt(new Oe(n+.4,n+.4,2.6,30).translate(0,e+s*.28,0),"#e8d8ff",4,2.6),Zt(new Yn(n+.8,.6,6,40).rotateX(Math.PI/2).translate(0,e-s*.4,0),"#ffffff",6,5));return i.push(Xt(5,460,5,0,230,0,"#2a2440",0,1),Xt(3,120,3,0,500,0,"#d8c8ff",4,1.6),Xt(5,5,5,0,562,0,"#ff1020",4,8)),ze(i)}function uy(){let i=[];for(let n=0;n<48;n++){let s=n/48*6.283,r=(n+1)/48*6.283,a=(o,c,l=0)=>[Math.cos(c)*o,Math.sin(c)*o,l];for(let o of[-2,2])i.push(jt(a(52,s,o),a(52,r,o),.6,n%6<3?"#19e8ff":"#ff3aa0",4,3.2)),n%2===0&&i.push(jt(a(3,s,o),a(52,s,o),.28,["#19e8ff","#7a5aff","#ff3aa0","#ffd02a"][n/2%4],4,2.2));n%2===0&&i.push(Xt(3,3,5,Math.cos(s)*55,Math.sin(s)*55,0,n%4?"#ffe2b0":"#c8ecff",4,1.8));for(let o of[18,34])i.push(jt(a(o,s,2),a(o,r,2),.35,o===18?"#ffd02a":"#7a5aff",4,2.6))}return ze(i)}var cp=1150,rc=320,ac=class{constructor(t){this.root=new qn,this.sheet=t,this.mats={lit:Kn({side:Be}),facade:ly(t),sign:cy(t),solid:Kn()},this.road=on({vert:ru,frag:ay,uniforms:Pn,side:Be}),this.rail=on({vert:ru,frag:oy,uniforms:{uElev:Pn.uElev},side:Be}),this.pad=on({transparent:!0,depthWrite:!1,blending:Un,vert:"varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",frag:"varying vec2 vU;varying vec3 vW;void main(){float x=abs(vU.x-.5)*2.;float f=fract(vU.y*4.+x*.9-uTime*3.);float m=smoothstep(.0,.08,f)*smoothstep(.5,.4,f)*step(x,.94);float e=smoothstep(.9,.97,x)*step(x,1.);float d=length(vW-cameraPosition);gl_FragColor=vec4(mix(uB,vec3(1.),.25)*(m*2.8+e*2.4)*smoothstep(0.,.12,vU.y)*smoothstep(1.,.88,vU.y)*exp(-d*.004),1.);}"}),this.tunnel=on({side:Be,vert:ru,frag:"varying vec2 vUv;varying vec3 vW,vN;void main(){float a=vUv.x,s=vUv.y;vec2 g=vec2(a*26.,s*.8);float t=smoothstep(.0,.09+fwidth(g.x),fract(g.x))*smoothstep(.0,.09+fwidth(g.y),fract(g.y));float hi=abs(a-.5);vec3 c=mix(vec3(.05,.05,.065),vec3(.11,.10,.11),smoothstep(.3,.42,hi))*mix(.6,1.,t);float p=mod(s,12.)-6.;float pool=.35+1.2*exp(-p*p/7.);c*=uLamp*pool*1.6;float bar=smoothstep(2.3,2.1,abs(p))*smoothstep(.022,.014,abs(hi-.17));c+=mix(uLamp,vec3(1.),.3)*bar*7.;float rn=smoothstep(.007+fwidth(a),.003,abs(hi-.40));c+=uA*rn*4.5;float rn2=smoothstep(.007+fwidth(a),.003,abs(hi-.375));c+=uB*rn2*3.*step(.4,fract(s*.02-uTime*1.2));float ar=smoothstep(.5,.3,abs(mod(s,48.)-24.));c+=uC*ar*3.5;gl_FragColor=vec4(fogged(c,vW),1.);}"}),this.water=on({vert:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",frag:"varying vec3 vW;void main(){vec3 v=normalize(vW-cameraPosition);float d=length(vW-cameraPosition);vec2 p=vW.xz*.09;float a=vn(p+uTime*.35)+.5*vn(p*2.7-uTime*.5),b=vn(p.yx*1.1+uTime*.3+7.)+.5*vn(p*3.1+uTime*.4);vec3 n=normalize(vec3((a-.75)*.34,1.,(b-.75)*.34));vec3 r=reflect(v,n);r.y=abs(r.y);vec3 c=vec3(.004,.008,.02)+skyGrad(r)*(.12+.8*pow(1.-abs(dot(v,n)),4.));float m=pow(max(dot(r,uMoon),0.),160.);c+=vec3(1.4,1.2,1.1)*m*2.;float col=floor(atan(v.x,-v.z)*60.);float sp=pow(vn(vec2(vW.x*.12+a*2.,vW.z*.12+b*2.)),5.);c+=neon(h1(col))*sp*2.6*step(.4,h1(col+7.))*smoothstep(1700.,150.,d);gl_FragColor=vec4(fogged(c,vW),1.);}"}),this.dragonM=on({transparent:!0,depthWrite:!1,blending:Un,side:Be,vert:"attribute vec3 aC;varying vec3 vN,vW,vC;varying vec3 vP;void main(){vP=position;vC=aC;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",frag:"varying vec3 vN,vW,vC,vP;void main(){vec3 v=normalize(cameraPosition-vW);float f=pow(1.-abs(dot(normalize(vN),v)),1.6);float sc=smoothstep(.1,.0,abs(fract(vP.z*2.+abs(fract(atan(vP.y,vP.x)*3.2)-.5))-.5));float l=.7+.3*sin(vW.y*3.-uTime*9.);gl_FragColor=vec4(vC*(f*1.5+sc*.8+.05)*l,1.);}"})}clear(){this.root.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry&&!Object.values(ln).includes(t.geometry)&&t.geometry.dispose()}),this.root.clear(),this.chunks=[],this.dragon=null,this.wheel=null,this.trains=[]}build(t,e,n){hy(),this.clear();let{root:s,mats:r}=this,a=qi(n.seed*13+5),o=t.half,c=t.len+1200,l=e.street,h=be(e.a),u=be(e.b),f=be(e.c),p=()=>{let A=a();return A<.4?h:A<.75?u:f},m=(A,I,D=0)=>t.zones.some(B=>(!I||B.type===I)&&A>B.a-D&&A<B.b+D),x={},d=A=>{let I=Math.max(0,Math.floor((A+200)/rc));return this.chunks[I]??={s:I*rc-200+rc/2,build:[],sign:[],items:{}}},g=(A,I,D,B=0,V=0,W=1,H={})=>{ke(t,I,D,x);let Z=d(I).items[A]??=[];return Z.push({m:ys(x.x,x.y+B,x.z,-x.h+V,W,H.sy??W,H.sz??W),aPaint:H.paint??Te.uLamp.value,aGlow:H.glow??p()}),Z.at(-1)},y=l?o+24:o+1,T=(A,I,D=0)=>{let B=new we(A,I);return B.frustumCulled=!1,B.layers.set(D),s.add(B),B};T(wa(t,[-y,-o-4,-o,0,o,o+4,y].filter((A,I,D)=>!I||A>D[I-1]).map(A=>[A,0]),-160,c),this.road,1).renderOrder=-2,Pn.uHalf.value=o,Pn.uLen.value=t.len,Pn.uElev.value=l?0:1;let _=t.zones.filter(A=>A.type==="tunnel");Pn.uTunA.value.set(_[0]?.a??-1e6,_[0]?.b??-1e6,_[1]?.a??-1e6,_[1]?.b??-1e6);let E=l?.95:1.15;for(let A of[-1,1])T(wa(t,[[A*(o+.12),0,0],[A*(o+.12),E,1]],-160,c,I=>{let D=Pi(t,Math.max(0,I));return[Math.max(0,Math.min(1,(-D*A-.0016)*600)),A,0]}),this.rail),l||T(wa(t,[[A*(o+1),-2.4,.1],[A*(o+1),E,.3]],-160,c,()=>[0,A,0]),this.rail);l||T(wa(t,[[-o-1,-2.4,0],[o+1,-2.4,0]],-160,c,()=>[0,0,0]),this.rail);for(let A of _){let I=[];for(let D=0;D<=26;D++){let B=-.16+(Math.PI+.32)*(D/26);I.push([-Math.cos(B)*11.4,Math.sin(B)*11.4*.86+.4,D/26])}T(wa(t,I,A.a,A.b),this.tunnel),g("portal",A.a,0),g("portal",A.b,0,0,Math.PI)}let M=A=>m(A,"tunnel",30);for(let A=6;A<c;A+=36)if(!M(A))for(let I of[-1,1])g("lamp",A+(I>0?18:0),I*(o+(l?.9:.6)),0,I>0?0:Math.PI,1,{glow:I>0?h:u});for(let A of t.zones)if(A.type==="torii")for(let I=A.a;I<A.b;I+=15)g("torii",I,0);g("torii",t.len,0,0,0,1.02);let v=(A,I,D,B,V,W,H,Z,nt,it,G)=>{ke(t,A,I,x),d(A).sign.push({m:ys(x.x,x.y+D,x.z,-x.h+H,B,V,W),aUv:Z,aUv2:G??Z,aFx:nt,aC:it})},S=A=>A[Math.floor(a()*A.length)];if(e.gantry){for(let A=260;A<c;A+=520)if(!M(A)){g("pylon",A,0);for(let I of[-1,1])v(A,I*4.7,8.5,8.2,2.05,.2,0,S(gn.gantry),[0,.1,1.15,1],be("#0a2a18"))}}if(e.gates||l)for(let A=330+a()*100;A<t.len;A+=e.gates?640:1150)m(A,null,40)||(g("pylon",A,0,0,0,1,{sy:.9,glow:h}),v(A,0,9.4,16,5,.5,0,S(gn.gate),[0,.8,1.6,1],h));if(e.lanterns){for(let A=90;A<c;A+=e.lanterns>=1?26:52)if(!m(A,null,14))for(let I=0;I<=14;I++){let D=I/7-1;g("lantern",A,D*(o+3.4),6.6+D*D*2.3,0,I%7===0?1.25:.85)}}let P=(A,I,D,B)=>{ke(t,A,I,x);let V=x.x,W=x.z,H=Math.max(0,Math.floor(A/4)-45),Z=Math.min(t.n-1,H+90),nt=Math.hypot(D,B)/2+o+2.2;for(let it=H;it<Z;it+=2)if((t.px[it]-V)**2+(t.pz[it]-W)**2<nt*nt)return!1;return!0},C=(A,I,D,B,V,W=0)=>{ke(t,A,I,x);let H=p(),Z=ys(x.x,x.y,x.z,-x.h+W);return d(A).build.push({m:Z,aB:[D,B,V,a()+.001],aC:H}),H};for(let A of[-1,1]){for(let I=-120;I<c;){let D=10+a()*13,B=I+D/2;if(I+=D+(a()<.12?5:.6),m(B,"tunnel",12)||m(B,"bridge",60))continue;let V=12+a()*6,W=l?5+a()*.6:7+a()*12,H=A*(o+W+V/2),Z=(l?11+a()**1.6*34:4+a()*26)*e.tall;if(!P(B,H,V,D))continue;let nt=C(B,H,V,D,Z),it=A*(o+W);Z>20&&a()<.5?C(B,H+A*1.5,V*.66,D*.66,Z+5+a()*12):a()<.45&&g("tank",B,H+A*2,Z,a()*6);let G=e.signs;if(l){for(let O=0;O<3;O++)if(a()<G*.42){let $=3.6+a()*5,lt=$*.25,vt=5.6+$/2+a()*Math.max(1,Math.min(Z,26)-$-6);v(B+(a()-.5)*D*.9,it-A*(lt/2+.25),vt,lt,$,.32,0,S(gn.v),[0,a(),1.25+a()*.6,1],p())}if(a()<G*.5){let O=Math.min(D*.8,6+a()*5);v(B,it-A*.2,5.5,O,O*.188,.3,-A*Math.PI/2,S(gn.h),[0,a(),1.5,1],p())}a()<.1+e.crowd*.12&&g("vend",B+(a()-.5)*D*.7,it-A*.6,0,A*-Math.PI/2+Math.PI,1,{paint:p()})}if(a()<e.screens*(Z>14?.42:.16)){let O=6+a()*6,$=.72+a()*.6,lt=Math.min(Z-1,8+O*$/2+a()*9),vt=Math.floor(a()*6);v(B-D*.35,it-A*(l?.6:-1),Math.max(lt,l?9:5),O,O*$,.5,-A*.72,gn.screen[vt],[1,a(),1.4,$],nt,gn.screen[(vt+1+Math.floor(a()*5))%6])}}for(let I=-60;I<c;I+=26+a()*22){let D=16+a()*12,B=A*(o+34+a()*16),V=(26+a()**1.5*74)*e.tall;if(!m(I,"tunnel",20)&&!m(I,"bridge",120)&&P(I,B,D,D)&&(C(I,B,D,D,V,a()*.3),a()<e.screens*.3&&V>40)){let W=Math.floor(a()*6),H=14+a()*8;v(I-D*.52,B-A*D*.3,V*.62,H,H*.8,.6,-A*.35,gn.screen[W],[1,a(),1.4,.8],p(),gn.screen[(W+2)%6])}}for(let I=0;I<c;I+=70+a()*70){let D=24+a()*18,B=A*(100+a()*120),V=(80+a()*130)*Math.min(1.25,e.tall);!m(I,"bridge",0)&&P(I,B,D,D)&&C(I,B,D,D,V,a())}if(e.crowd)for(let I=0;I<t.len+200;I+=(2.4+a()*6)/e.crowd)m(I,null,6)||g("person",I,A*(o+1.7+a()*2.6),0,a()*6,.94+a()*.12);if(e.trees)for(let I=12+A*6;I<c;I+=24/Math.min(1.2,e.trees))m(I,null,6)||g("tree",I,A*(o+2.6),0,a()*6,.95+a()*.4)}let L=A=>{ke(t,A,0,x);let I=new qn;I.position.set(x.x,x.y+10.4,x.z),I.rotation.y=-x.h;let D=[Xt(150,1.1,5.4,0,0,0,"#1b2030",0,.5)];for(let H of[-1,1]){D.push(Xt(150,1.3,.2,0,1.1,H*2.7,"#232a3e",0,.8),Xt(150,.09,.06,0,.62,H*2.84,"#ffffff",6,4.2),Xt(150,.09,.06,0,-.4,H*2.84,"#ffffff",6,3));for(let Z=-12;Z<=12;Z++)D.push(Xt(.16,1.7,.1,Z*6,.8,H*2.8,"#2c3550"))}for(let H of[-o-2.4,o+2.4])D.push(Xt(1.2,10.4,2.4,H,-5.3,0,"#1a1c28",0,.4));let B=new we(ze(D),Kn({uniforms:{...r.solid.uniforms,uGlow:{value:u},uPaint:{value:h}}}));I.add(B);let V=[];for(let H=0;H<6;H++){let Z=H*19.4-48;V.push(Xt(18.8,3,2.9,Z,2.6,0,"#9aa4b8",0,.6),Xt(18.8,.3,2.96,Z,1.6,0,"#ffffff",7,1.8));for(let nt=0;nt<6;nt++)V.push(Xt(2.1,1.05,3,Z-7.6+nt*3.05,2.95,0,"#fff0cc",4,2.1))}V.push(Xt(.1,1.2,2.2,-57.6,2.8,0,"#fffbe0",4,3));let W=new we(ze(V),Kn({uniforms:{...r.solid.uniforms,uGlow:{value:u},uPaint:{value:u}}}));I.add(W),this.trains.push({m:W,at:a()*200,s:A});for(let H of[B,W])H.frustumCulled=!1;s.add(I),I.userData.s=A,(this.big??=[]).push(I)};if(this.big=[],e.cross)for(let A=560;A<t.len;A+=1250)L(A);for(let A of t.zones.filter(I=>I.type==="bridge")){let I=[],D=A.a+380,B=A.b-380,V=62,W=(it,G,O)=>(ke(t,it,G,x),[x.x,x.y+O,x.z]);for(let it of[D,B]){for(let G of[-1,1])I.push(jt(W(it,G*(o+3),-60),W(it,G*(o+2.2),V),2.6,"#c8d2e8",0,2.6)),I.push(jt(W(it,G*(o+1.4),0),W(it,G*(o+.8),V),.22,"#ffffff",6,5));for(let G of[22,42,60])I.push(jt(W(it,-o-3,G),W(it,o+3,G),2.2,"#c8d2e8",0,2.6),jt(W(it,-o-2,G-1.2),W(it,o+2,G-1.2),.25,"#ffffff",7,5))}let H=it=>{if(it<D)return V*((it-A.a)/(D-A.a))**1.7;if(it>B)return V*((A.b-it)/(A.b-B))**1.7;let G=(it-D)/(B-D)*2-1;return 7+(V-7)*G*G},Z=["#ff2a50","#ff8a1a","#ffe22e","#2eff8a","#19c8ff","#7a5aff","#ff3ad0"];for(let it of[-1,1])for(let G=A.a;G<A.b;G+=12){let O=it*(o+2.4),$=Z[Math.floor((G-A.a)/(A.b-A.a)*21)%7];I.push(jt(W(G,O,H(G)),W(G+12,O,H(G+12)),.5,$,4,3.4)),H(G)>4&&I.push(jt(W(G,O,0),W(G,O,H(G)),.1,$,4,1.3))}let nt=new we(ze(I),Kn({uniforms:{...r.solid.uniforms,uGlow:{value:u},uPaint:{value:be("#fff")}}}));nt.frustumCulled=!1,s.add(nt),this.big.push(Object.assign(nt,{userData:{s:(A.a+A.b)/2,far:2600}}))}if(e.water){let A=new we(new zi(14e3,14e3).rotateX(-Math.PI/2),this.water);ke(t,t.len/2,0,x),A.position.set(x.x,-46,x.z),A.layers.set(1),s.add(A)}let F=(A,I,D,B,V)=>{ke(t,I,D,x);let W=new we(A,Kn({uniforms:{...r.solid.uniforms,uFog:{value:7e-4},uGlow:{value:u},uPaint:{value:h}}}));if(W.position.set(x.x,x.y-(V?-44:6),x.z),W.scale.setScalar(B),W.rotation.y=-x.h,W.frustumCulled=!1,s.add(W),V){this.wheel=W;let H=new we(ze([jt([-22,-60,5],[0,0,4],1.6,"#c8d2e8",0,2),jt([22,-60,5],[0,0,4],1.6,"#c8d2e8",0,2),Zt(new Oe(4,4,6,24).rotateX(Math.PI/2),"#ffffff",6,4)]),W.material);H.position.copy(W.position),H.scale.copy(W.scale),H.rotation.copy(W.rotation),s.add(H)}};if(e.landmark==="tower"&&(F(op(),t.len*.42,-120,.92),F(op(),t.len+900,90,1)),e.landmark==="skytree"&&(F(lp(),t.len*.55,150,.8),F(lp(),t.len+950,-130,.8)),e.landmark==="wheel"&&F(uy(),t.len*.3-330,110,1.1,!0),n.dragon&&this.makeDragon(e),t.pads.length){let A=Ei(new zi(1,1).rotateX(-Math.PI/2),this.pad,t.pads.map(I=>(ke(t,I.s,I.x,x),{m:new le().compose(new N(x.x,x.y+.05,x.z),new Qe().setFromEuler(new Dn(Math.atan(x.g),-x.h,0,"YXZ")),new N(3.3,1,11))})));A.layers.set(1),s.add(A)}for(let A of this.chunks)if(A){A.g=new qn,s.add(A.g),A.build.length&&A.g.add(Ei(ln.cube,r.facade,A.build,{aB:4,aC:3})),A.sign.length&&A.g.add(Ei(ln.box,r.sign,A.sign,{aUv:4,aUv2:4,aFx:4,aC:3}));for(let[I,D]of Object.entries(A.items))A.g.add(Ei(ln[I],r.lit,D,{aPaint:3,aGlow:3}))}this.track=t,this.theme=e}makeDragon(t){let n=new Oe(1,1,1.5,14,1,!0).rotateX(Math.PI/2),s=new hs(.4,1.5,4).rotateX(-.7).translate(0,1.4,0),r=new me,a=n.toNonIndexed(),o=s.toNonIndexed();for(let u of["position","normal"])r.setAttribute(u,new he(new Float32Array([...a.attributes[u].array,...o.attributes[u].array]),3));let c=be(t.b,1),l=be(t.a,1);this.dragon=Ei(r,this.dragonM,Array.from({length:90},(u,f)=>({m:new le,aC:c.clone().lerp(l,f/90).multiplyScalar(1.6)})),{aC:3});let h=[Zt(new hs(1.5,4.4,8).rotateX(-Math.PI/2).translate(0,0,-2.2),"#ffc040",4,1.1),Zt(new ci(1.7,12,8),"#ff7a20",4,.9)];for(let u of[-1,1])h.push(Zt(new ci(.42,10,8).translate(u*1.05,.95,-1.3),"#ffffff",4,9),jt([u*.8,1.2,0],[u*2,3.4,3.2],.34,"#ffe08a",4,2.6),jt([u*2,3.4,3.2],[u*1.7,5,5],.22,"#ffe08a",4,2.6),jt([u*1,-.2,-3],[u*3.6,.8,1],.12,"#ff5a30",4,4),jt([u*3.6,.8,1],[u*4.6,-.6,6],.1,"#ff5a30",4,4));h.push(jt([0,-1.2,-.6],[0,-1.5,-3.8],.8,"#ff5a20",4,1.4)),this.head=new we(ze(h),this.mats.solid),this.head.scale.setScalar(1.5),this.head.frustumCulled=!1,this.root.add(this.dragon,this.head)}update(t,e,n){for(let s of this.chunks)s&&(s.g.visible=s.s>t-rc*.5-170&&s.s<t+cp);for(let s of this.big)s.visible=Math.abs(s.userData.s-t)<(s.userData.far??cp);for(let s of this.trains)s.at=(s.at+e*26)%330,s.m.position.x=165-s.at;if(this.wheel&&(this.wheel.rotation.z=n*.06),this.dragon){let s=new N,r=new N,a={},o=new le,c=new N(0,1,0),l=(h,u)=>{let f=t+128-h*1.7+Math.sin(n*.3)*26;return ke(this.track,Math.max(0,f),Math.sin(f*.045-n*1.1)*11,a),u.set(a.x,a.y+17+Math.sin(f*.062-n*1.6)*5.5,a.z)};for(let h=0;h<this.dragon.count;h++){l(h,s),l(h-1,r),o.lookAt(s,r,c);let u=1.75*Math.min(1,(h+6)/14)*(1-(h/this.dragon.count)**2*.86);o.scale(new N(u,u,1.2)),o.setPosition(s),this.dragon.setMatrixAt(h,o)}this.dragon.instanceMatrix.needsUpdate=!0,l(-2,s),l(-3.5,r),this.head.position.copy(s),this.head.lookAt(r.multiplyScalar(-1).add(s).add(s))}}};var pp=(i,t,e)=>Math.max(t,Math.min(e,i)),mn=(i,t,e)=>i+(t-i)*e;function oc(i){let t=i.length,e=[],n=[];for(let s=0;s<t-1;s++)e.push((i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]));n[0]=e[0],n[t-1]=e[t-2];for(let s=1;s<t-1;s++)n[s]=e[s-1]*e[s]<=0?0:2*e[s-1]*e[s]/(e[s-1]+e[s]);return s=>{s=pp(s,i[0][0],i[t-1][0]);let r=0;for(;r<t-2&&s>i[r+1][0];)r++;let a=i[r+1][0]-i[r][0],o=(s-i[r][0])/a,c=o*o*(3-2*o),l=o*(1-o)**2,h=o*o*(o-1);return i[r][1]*(1-c)+i[r+1][1]*c+a*(n[r]*l+n[r+1]*h)}}var fy={kaze:{L:4.1,W:.82,yb:.22,top:[[-2.05,.6],[-1.9,.7],[-.8,.84],[.9,.9],[1.55,.95],[2.05,.9]],plan:[[-2.05,.88],[-1.6,.97],[0,1],[1.6,.98],[2.05,.92]],cab:{fb:-.85,rf:-.12,rr:1,rb:1.8,y:1.3,wb:.86,wr:.68,b:.62},ax:[-1.28,1.2],r:.32,flare:.02,tail:"block",nose:"pop",wing:"lip",two:1},suzume:{L:3.85,W:.86,yb:.2,top:[[-1.92,.62],[-1.7,.76],[-.95,.9],[.9,.96],[1.92,.99]],plan:[[-1.92,.8],[-1.4,.98],[0,.98],[1.4,1],[1.92,.9]],cab:{fb:-1.05,rf:-.25,rr:1.35,rb:1.86,y:1.46,wb:.87,wr:.7,b:.35},ax:[-1.22,1.22],r:.34,flare:.05,tail:"boomerang",nose:"round",wing:"roof"},ronin:{L:4.55,W:.92,yb:.17,top:[[-2.27,.6],[-2.1,.74],[-.9,.88],[.9,.93],[1.6,.98],[2.27,.95]],plan:[[-2.27,.88],[-1.75,.98],[0,.97],[1.5,1],[2.27,.92]],cab:{fb:-.9,rf:-.15,rr:.95,rb:1.72,y:1.34,wb:.84,wr:.66,b:.55},ax:[-1.4,1.32],r:.35,flare:.05,tail:"round4",nose:"slim",wing:"gt"},kitsune:{L:4.3,W:.92,yb:.14,top:[[-2.15,.48],[-1.9,.6],[-1.1,.8],[-.4,.84],[.8,.88],[1.6,.94],[2.15,.88]],plan:[[-2.15,.7],[-1.75,.92],[-1.2,1],[0,.93],[1.3,1.02],[2.15,.82]],cab:{fb:-.75,rf:0,rr:.7,rb:1.75,y:1.2,wb:.82,wr:.58,b:.6},ax:[-1.3,1.24],r:.34,flare:.07,tail:"full",nose:"slim",wing:"lip",wide:1},shinobi:{L:4.6,W:.93,yb:.15,top:[[-2.3,.5],[-2.05,.66],[-1,.84],[0,.87],[1.1,.92],[1.7,.98],[2.3,.88]],plan:[[-2.3,.74],[-1.8,.94],[-1.35,1],[0,.93],[1.35,1.03],[2.3,.84]],cab:{fb:-.35,rf:.35,rr:.95,rb:2.05,y:1.25,wb:.82,wr:.6,b:.85},ax:[-1.48,1.34],r:.36,flare:.07,tail:"blades",nose:"slant",wing:"duck"},raijin:{L:4.65,W:.97,yb:.13,top:[[-2.32,.6],[-2.15,.76],[-1,.9],[.9,.95],[1.7,1.02],[2.32,.98]],plan:[[-2.32,.9],[-1.8,1],[-1.35,1.02],[0,.95],[1.4,1.04],[2.32,.94]],cab:{fb:-.95,rf:-.2,rr:.9,rb:1.85,y:1.34,wb:.84,wr:.65,b:.55},ax:[-1.42,1.36],r:.37,flare:.08,tail:"round4big",nose:"mask",wing:"gtbig",scoop:1,wide:1},akuma:{L:4.6,W:1,yb:.11,top:[[-2.3,.36],[-2,.5],[-1.2,.76],[-.5,.8],[.7,.92],[1.6,1],[2.3,.94]],plan:[[-2.3,.72],[-1.8,.96],[-1.35,1.01],[-.2,.9],[1.35,1.05],[2.3,.95]],cab:{fb:-1.1,rf:0,rr:.5,rb:1.75,y:1.14,wb:.78,wr:.54,b:.45},ax:[-1.4,1.36],r:.37,flare:.09,tail:"arrow",nose:"blade",wing:"swan",louvre:1,wide:1},ryujin:{L:4.75,W:1.02,yb:.09,top:[[-2.37,.3],[-2,.46],[-1.35,.74],[-.6,.76],[.6,.86],[1.5,.98],[2.37,.8]],plan:[[-2.37,.62],[-1.9,.9],[-1.4,1.02],[-.1,.82],[1.4,1.06],[2.37,.9]],cab:{fb:-1.25,rf:-.1,rr:.45,rb:1.95,y:1.12,wb:.74,wr:.48,b:.5},ax:[-1.45,1.42],r:.38,flare:.1,tail:"dragon",nose:"fang",wing:"float",louvre:1,wide:1,lines:1}};function up(i,t,e=[]){let n=new Map,s=i.length,r=i[0].length,a=(h,u)=>i[h][u],o=i.map(h=>h.map(()=>[new N,new N])),c=new N,l=new N;for(let h=0;h<s-1;h++)for(let u=0;u<r-1;u++){c.subVectors(a(h+1,u+1),a(h,u)),l.subVectors(a(h,u+1),a(h+1,u));let f=c.clone().cross(l);for(let[p,m,x]of[[h,u,1],[h+1,u,1],[h,u+1,0],[h+1,u+1,0]])e.includes(m)?o[p][m][x].add(f):(o[p][m][0].add(f),o[p][m][1].add(f))}for(let h=0;h<s-1;h++)for(let u=0;u<r-1;u++){let f=t(h,u);if(!f)continue;let p=f.join();n.has(p)||n.set(p,{w:f,p:[],n:[]});let m=n.get(p);for(let[x,d,g]of[[h,u,1],[h+1,u+1,0],[h+1,u,1],[h,u,1],[h,u+1,0],[h+1,u+1,0]]){let y=a(x,d),T=o[x][d][g].clone().normalize();m.p.push(y.x,y.y,y.z),m.n.push(-T.x,-T.y,-T.z)}}return[...n.values()].map(({w:h,p:u,n:f})=>{let p=new me;return p.setAttribute("position",new he(new Float32Array(u),3)),p.setAttribute("normal",new he(new Float32Array(f),3)),Zt(p,...h)})}var fp=i=>[...i.map(t=>new N(-t.x,t.y,t.z)),...i.slice(0,-1).reverse()],dy="#07070c",bs="#ff0a18",dp="#ff7a10";function mp(i){let t=fy[i],e=t.L/2,n=oc(t.top),s=oc(t.plan),r=[],a=t.r+.055,o=t.r,c=G=>t.W*s(G)+t.ax.reduce((O,$)=>O+t.flare*Math.exp(-(((G-$)/.4)**2)),0),l=new Set;for(let G=0;G<=44;G++)l.add(+(-e+t.L*G/44).toFixed(3));for(let G of t.ax)for(let O=0;O<=14;O++)l.add(+(G-Math.cos(O/14*Math.PI)*a).toFixed(3));let h=[...l].sort((G,O)=>G-O).filter((G,O,$)=>!O||G-$[O-1]>.012),u=oc([[-e,t.yb+.12],[-e+.25,t.yb],[e-.3,t.yb],[e,t.yb+.16]]),f=h.map(G=>{let O=c(G),$=n(G),lt=u(G),vt=0;for(let ie of t.ax){let Nt=Math.abs(G-ie);Nt<=a&&(vt=Math.max(vt,o+Math.sqrt(Math.max(0,a*a-Nt*Nt))))}let ot=mn(lt,$,.52),Rt=[[O*.95,lt],[O*.985,mn(lt,ot,.4)],[O,ot],[O*.985,mn(ot,$,.62)],[O*.9,$-.025],[O*.62,$+.012],[0,$+.028]];return fp(Rt.map(([ie,Nt],$t)=>new N(ie,Math.max(Nt,vt?vt+$t*.004:0),G)))}),p=t.two,m=[3,9];r.push(...up(f,(G,O)=>{let $=Math.min(O,11-O);return $<1?[t.wide?dy:p?"#0b0b10":"#ffffff",t.wide||p?0:1,0]:p&&$===1?["#0b0b10",1,0]:["#ffffff",1,0]},m));for(let[G,O]of[[f[0],0],[f.at(-1),1]]){let $=new N(0,(G[0].y+G[6].y)/2,G[0].z),lt=[],vt=[];for(let Rt=0;Rt<G.length;Rt++){let ie=G[Rt],Nt=G[(Rt+1)%G.length],$t=O?[$,Nt,ie]:[$,ie,Nt];for(let se of $t)lt.push(se.x,se.y,se.z),vt.push(0,0,O?1:-1)}let ot=new me;ot.setAttribute("position",new he(new Float32Array(lt),3)),ot.setAttribute("normal",new he(new Float32Array(vt),3)),r.push(Zt(ot,"#ffffff",1))}let x=t.cab,d=G=>n(G)-.03,g=new Set([x.fb,x.rf,x.rr,x.rb,x.b-.045,x.b+.045]);for(let G=0;G<=34;G++)g.add(+mn(x.fb,x.rb,G/34).toFixed(3));let y=oc([[x.fb,d(x.fb)],[mn(x.fb,x.rf,.5),mn(d(x.fb),x.y,.56)],[x.rf,x.y-.03],[mn(x.rf,x.rr,.45),x.y],[x.rr,x.y-.035],[mn(x.rr,x.rb,.5),mn(x.y,d(x.rb),.42)],[x.rb,d(x.rb)]]),T=[...g].sort((G,O)=>G-O),_=T.map(G=>{let O=Math.max(y(G),d(G)),$=d(G),lt=pp((O-$)/(x.y-$),0,1),vt=x.wb*s(G)*(G>x.rr?mn(1,.9,(G-x.rr)/(x.rb-x.rr)):1)*(t.W/.92)*.98,ot=mn(vt*.97,x.wr*(t.W/.92),lt);return fp([[vt,$],[mn(vt,ot,.55)+.02*lt,mn($,O,.6)],[ot,O-.055*lt],[ot*.88,O-.008],[0,O+.02*lt]].map(([Rt,ie])=>new N(Rt,ie,G)))});r.push(...up(_,(G,O)=>{let $=(T[G]+T[G+1])/2,lt=Math.min(O,7-O),vt=y($)-d($),ot=x.y-d($);return lt===2?["#ffffff",1,0]:lt===3?$<x.rf?["#8fa8d0",2,0]:$<x.rr?t.louvre?["#101018",2,0]:["#ffffff",1,0]:t.louvre&&G%3===0?["#15151c",0,0]:["#7088b0",2,0]:Math.abs($-x.b)<.05?["#0a0a10",0,0]:vt<ot*.2||$>mn(x.rr,x.rb,.36)?["#ffffff",1,0]:["#7f98c4",2,0]},[2,6]));let E=e+.004,M=t.W*s(e),v=n(e),S=-e,P=t.W*s(-e),C=n(-e),L=(...G)=>r.push(Xt(...G)),F=G=>{G(1),G(-1)},A=Math.min(...h.filter(G=>Math.abs(G)<e*.8).map(G=>c(G)));L(A*1.5,.34,t.L*.8,0,.36,0,"#030306"),L(A*1.84,.3,t.ax[1]-t.ax[0]-t.r*2.6,0,t.yb+.17,(t.ax[0]+t.ax[1])/2,"#030306");let I=(G,O,$,lt,vt,ot,Rt,ie)=>r.push(Zt(new Oe(G,G,O,28).rotateX(Math.PI/2).translate($,lt,vt),ot,Rt,ie)),D=(G,O,$,lt,vt,ot,Rt,ie)=>r.push(Zt(new Yn(G,O,8,32).translate($,lt,vt),ot,Rt,ie)),B=v-.2;t.tail!=="blades"&&L(M*1.72,.2,.03,0,B,E,"#060609",2);let V=(G,O,$,lt,vt=E+.02,ot=1.5,Rt=bs)=>L(G,O,.03,$,lt,vt,Rt,5,ot);if(t.tail==="block"&&F(G=>{V(.34,.13,G*M*.6,B+.01),L(.1,.13,.03,G*M*.82,B+.01,E+.02,dp,4,1.1)}),t.tail==="boomerang"&&F(G=>{V(.09,.36,G*M*.86,B+.04),V(.34,.06,G*M*.66,B-.1),V(.2,.04,G*M*.7,B+.08)}),t.tail==="round4"||t.tail==="round4big"){let G=t.tail==="round4big"?1.14:1;F(O=>{for(let[$,lt]of[[.77,.094],[.44,.094]])D(lt*G,.021,O*M*$,B,E+.02,bs,5,2),I(lt*G*.55,.03,O*M*$,B,E+.015,bs,5,1.2)})}if(t.tail==="full"&&(V(M*1.62,.05,0,B+.05,E+.02,2),F(G=>{V(.32,.05,G*M*.64,B-.04,E+.02,1.4)})),t.tail==="blades"&&(L(M*1.7,.26,.03,0,B-.02,E,"#060609",2),F(G=>{for(let O of[0,1,2])V(.42-O*.07,.035,G*M*(.64+O*.03),B+.07-O*.075,E+.02,2)})),t.tail==="arrow"&&F(G=>{for(let O of[0,1,2])for(let $ of[1,-1])r.push(jt([G*M*(.42+O*.17),B,E+.02],[G*M*(.53+O*.17),B+$*.09,E+.02],.028,bs,5,2.2))}),t.tail==="dragon"){let G=[];for(let O=0;O<=40;O++){let $=O/40*2-1;G.push([$*M*.9,B+.02+Math.abs($)**1.6*.12-Math.exp(-(($/.12)**2))*.09,E+.02])}for(let O=0;O<40;O++)r.push(jt(G[O],G[O+1],.034,bs,5,2.4));F(O=>V(.02,.24,O*M*.93,B-.14,E+.01,1.6))}L(.36,.115,.025,0,B-.225,E+.012,"#d8ffe0",4,.42);for(let G of[-.12,-.05,.03,.11])L(.035,.065,.01,G,B-.235,E+.028,"#04140a");L(M*1.55,.13,.12,0,t.yb+.16,e-.02,"#08080c");for(let G=-3;G<=3;G++)L(.02,.14,.3,G*.17,t.yb+.1,e-.08,"#111118");let W=t.wide?[.34,.5]:[.52];F(G=>{for(let O of W)r.push(Zt(new Oe(.062,.062,.2,18,1,!0).rotateX(Math.PI/2).translate(G*O,t.yb+.17,e+.03),"#c8d0e0",3)),I(.05,.02,G*O,t.yb+.17,e+.02,"#ff5a1a",4,.35)}),L(.34,.022,.02,0,x.y-.075,x.rr+.06,bs,5,1),L(P*1.3,.13,.03,0,t.yb+.17,S-.005,"#050508"),L(P*1.9,.03,.34,0,t.yb+.03,S+.12,"#0a0a10");let H="#dfeaff",Z=S-.006,nt=C-.075;t.nose==="pop"?F(G=>{L(.34,.13,.05,G*P*.68,nt,Z,H,4,3.2),L(.2,.05,.03,G*P*.7,nt-.14,Z,dp,4,1)}):t.nose==="round"?F(G=>{I(.13,.05,G*P*.72,nt-.04,Z,H,4,2.6),D(.15,.015,G*P*.72,nt-.04,Z,H,4,4)}):t.nose==="mask"?(F(G=>{L(.36,.08,.04,G*P*.7,nt,Z,H,4,3.4),L(.05,.2,.04,G*P*.93,nt-.1,Z,H,4,2)}),L(P*.9,.2,.03,0,nt-.1,Z,"#050508")):F(G=>{r.push(jt([G*P*.36,nt-.03,Z],[G*P*.96,nt+.05,Z+.05],.045,H,4,3.6)),(t.nose==="fang"||t.nose==="blade")&&r.push(jt([G*P*.92,nt,Z],[G*P*.7,t.yb+.08,Z],.03,H,4,2.6))}),F(G=>{L(.17,.1,.12,G*(x.wb*t.W/.92+.12),d(x.rf)+.09,mn(x.fb,x.rf,.6),"#ffffff",1),L(.03,.05,t.ax[1]-t.ax[0]-a*2.1,G*(c(0)*.965),t.yb+.02,(t.ax[0]+t.ax[1])/2,"#ffffff",6,t.lines?2.6:1.1)});let it=(G,O,$,lt,vt)=>{r.push(Zt(new $e($*2,.035,lt).rotateX(-.12).translate(0,G,O),"#0c0c12",1)),F(ot=>L(.02,.13,lt+.04,ot*$,G-.02,O,"#ffffff",1)),F(ot=>L(.03,vt,.14,ot*$*.55,G-vt/2,O-.04,"#0a0a10")),L($*1.9,.014,.012,0,G+.02,O+lt/2+.01,bs,5,1.2)};if(t.wing==="lip"&&L(M*1.72,.05,.2,0,v+.045,e-.1,"#ffffff",1),t.wing==="duck"&&r.push(Zt(new $e(M*1.8,.045,.36).rotateX(.34).translate(0,v+.1,e-.12),"#ffffff",1)),t.wing==="roof"&&r.push(Zt(new $e(x.wr*2,.04,.34).rotateX(-.08).translate(0,x.y+.02,x.rr+.16),"#ffffff",1)),t.wing==="gt"&&it(v+.3,e-.18,.8,.3,.3),t.wing==="gtbig"&&it(v+.42,e-.16,.92,.38,.42),t.wing==="swan"&&it(v+.36,e-.1,.98,.34,.36),t.wing==="float"){it(v+.42,e-.12,1,.26,.38),r.push(Zt(new $e(1.3,.03,.2).translate(0,v+.27,e-.16),"#ffffff",6,1.6));for(let G of[1,-1])r.push(jt([G*c(-1.4)*.9,n(-1.3)+.012,-1.3],[G*.42,n(-2.2)+.03,-2.2],.02,"#ffffff",6,3))}return t.scoop&&(L(.7,.08,.5,0,n(-1.4)+.05,-1.4,"#ffffff",1),L(.6,.05,.02,0,n(-1.65)+.05,-1.66,"#050508")),i==="raijin"&&F(G=>L(.13,.008,1.3,G*.16,n(-1.5)+.034,-1.6,"#111118",1)),i==="kaze"&&F(G=>L(.02,.05,2,G*(c(0)*.997),.62,0,"#0b0b10",1)),{geo:ze(r),spec:t,tail:[M*.7,B,e+.1],width:c(t.ax[1]),pipes:[W[0],t.yb+.17,e+.1]}}function gp(){let i=[Zt(new Oe(1,1,.72,34,1,!0).rotateZ(Math.PI/2),"#0b0b0f")];i.push(Zt(new ia(.8,1,34).rotateY(Math.PI/2).translate(.36,0,0),"#101016")),i.push(Zt(new Oe(.8,.8,.1,34,1,!0).rotateZ(Math.PI/2).translate(.33,0,0),"#cfd6e6",3)),i.push(Zt(new Zr(.8,34).rotateY(Math.PI/2).translate(.12,0,0),"#050507")),i.push(Zt(new Yn(.79,.017,6,40).rotateY(Math.PI/2).translate(.38,0,0),"#ffffff",6,1.3));for(let t=0;t<10;t++)i.push(Zt(new $e(.1,.74,.085).translate(.33,.41,0).rotateX(t/10*Math.PI*2+(t%2?.1:-.1)),"#8a90a4",3));return i.push(Zt(new Oe(.12,.12,.16,12).rotateZ(Math.PI/2).translate(.34,0,0),"#e8ecf6",3)),i.push(Zt(new Oe(.5,.5,.05,28).rotateZ(Math.PI/2).translate(.2,0,0),"#6a7084",3),Zt(new Yn(.5,.018,4,28).rotateY(Math.PI/2).translate(.23,0,0),"#ff3a10",4,.9)),ze(i)}function vp(i){let t=[],e=(...a)=>t.push(Xt(...a)),n=a=>{a(1),a(-1)},s=(a,o,c=.33)=>{for(let l of o)n(h=>t.push(Zt(new Oe(c,c,.24,18).rotateZ(Math.PI/2).translate(h*(a/2-.1),c,l),"#08080b")))},r=(a,o,c,l=1)=>{let h=new ds(new Bi(a.map(([u,f])=>new ct(u,f))),{depth:o-.16,bevelEnabled:!0,bevelSize:.07,bevelThickness:.08,bevelSegments:3}).translate(0,0,-(o-.16)/2).rotateY(-Math.PI/2);return t.push(Zt(h,c,l))};if(i==="taxi"&&(r([[-2.25,.32],[-2.25,.68],[-1.2,.86],[1.5,.92],[2.25,.86],[2.25,.32]],1.76,"#ffffff"),r([[-1.15,.86],[-.5,1.4],[.9,1.44],[1.6,.92]],1.5,"#6f86b0",2),e(1.36,.05,1.3,0,1.5,.2,"#ffffff",1),e(.5,.17,.2,0,1.62,.1,"#fff0b0",7,2.6),s(1.76,[-1.35,1.35]),n(a=>{e(.34,.16,.04,a*.62,.72,2.33,"#ff0a18",5,1.5),e(.34,.13,.04,a*.6,.62,-2.33,"#dfeaff",4,2.6)}),e(.36,.13,.03,0,.6,2.33,"#d8ffe0",4,.5),e(1.6,.14,.06,0,.36,2.31,"#0a0a10")),i==="kei"&&(r([[-1.65,.3],[-1.65,.8],[-1.3,1],[-.95,1.62],[1.6,1.68],[1.66,.3]],1.5,"#ffffff"),e(1.32,.5,.03,0,1.3,1.735,"#7f98c4",2),n(a=>e(.03,.48,2,a*.755,1.28,.3,"#7f98c4",2)),s(1.5,[-1.1,1.1],.28),n(a=>{e(.1,.42,.04,a*.66,.92,1.74,"#ff0a18",5,1.5),e(.24,.18,.04,a*.52,.72,-1.73,"#dfeaff",4,2.6)}),e(.34,.13,.03,0,.6,1.74,"#fff0a0",4,.5)),i==="van"&&(r([[-2.35,.32],[-2.35,.95],[-2,1.15],[-1.5,1.85],[2.3,1.95],[2.36,.32]],1.86,"#ffffff"),e(1.6,.6,.03,0,1.45,2.44,"#7f98c4",2),n(a=>e(.03,.5,3,a*.935,1.45,.3,"#7f98c4",2)),s(1.86,[-1.5,1.5]),n(a=>{e(.14,.62,.04,a*.82,1.05,2.44,"#ff0a18",5,1.4),e(.34,.16,.04,a*.66,.75,-2.43,"#dfeaff",4,2.6)}),e(.36,.13,.03,0,.72,2.44,"#d8ffe0",4,.5)),i==="truck"){e(2.4,2.75,5.9,0,2.05,1.1,"#20222e",1),r([[-4.1,.5],[-4.1,1.5],[-3.7,2.6],[-2.1,2.7],[-2.1,.5]],2.3,"#ffffff"),e(2.02,.8,.05,0,2.1,-4.02,"#7f98c4",2),e(2.2,.35,7.6,0,.62,0,"#08080c"),s(2.4,[-3,1.7,2.8],.46);let a=4.07;n(o=>{e(.05,2.75,.05,o*1.2,2.05,a,"#ffffff",6,3);for(let c=0;c<5;c++)t.push(Zt(new Oe(.1,.1,.06,16).rotateX(Math.PI/2).translate(o*(.35+c*.19),.72,a+.02),c%2?"#ff7a10":"#ff0a18",5,1.8));for(let c=0;c<9;c++)e(.05,.1,.3,o*1.23,.62,-3+c*.8,c%2?"#ffb020":"#ff2a90",4,2.4);e(.05,.05,5.9,o*1.21,3.42,1.1,"#ffffff",6,2.6),e(.3,.2,.05,o*.85,.85,-4.18,"#dfeaff",4,2.6)}),e(2.4,.05,.05,0,3.42,a,"#ffffff",6,3),e(2.4,.05,.05,0,.98,a,"#ffffff",7,2.4);for(let o=0;o<24;o++){let c=o/24*Math.PI*2,l=(o+1)/24*Math.PI*2;for(let h of[.85,.6])t.push(jt([Math.cos(c)*h,2.2+Math.sin(c)*h,a],[Math.cos(l)*h,2.2+Math.sin(l)*h,a],.045,"#ffffff",h>.7?7:6,2.6))}for(let o=0;o<12;o++){let c=o/12*Math.PI*2;t.push(jt([Math.cos(c)*.12,2.2+Math.sin(c)*.12,a],[Math.cos(c)*.52,2.2+Math.sin(c)*.52,a],.04,o%2?"#ffb020":"#ff2a90",4,2.2))}}return i==="bus"&&(r([[-5.4,.4],[-5.4,1.4],[-5.2,3],[5.35,3.05],[5.4,.4]],2.5,"#ffffff"),e(2.1,.8,.04,0,2.2,5.49,"#ffe2b0",4,.7),e(1.5,.28,.05,0,2.82,5.49,"#ff9a1a",4,1.8),n(a=>{for(let o=0;o<8;o++)e(.03,.85,1.05,a*1.265,2.05,-4.2+o*1.2,o%3?"#ffe6bd":"#d8ecff",4,.9);e(.03,.08,10.4,a*1.27,1.3,0,"#ffffff",7,1.6),e(.26,.3,.05,a*1,1.05,5.49,"#ff0a18",5,1.6),e(.34,.2,.05,a*.92,.8,-5.48,"#dfeaff",4,2.6)}),s(2.5,[-3.6,3.2],.48)),ze(t)}var ws=44,lc=class{constructor(t){this.n=t;let e=t*2*ws*2,n=[];this.p=new Float32Array(e*3),this.c=new Float32Array(e*4);for(let r=0;r<t*2;r++)for(let a=0;a<ws-1;a++){let o=(r*ws+a)*2;n.push(o,o+1,o+2,o+1,o+3,o+2)}let s=new me;s.setAttribute("position",new he(this.p,3).setUsage(ql)),s.setAttribute("aC",new he(this.c,4).setUsage(ql)),s.setIndex(n),this.mesh=new we(s,on({transparent:!0,depthWrite:!1,blending:Un,side:Be,vert:"attribute vec4 aC;varying vec4 vC;varying float vE;void main(){vC=aC;vE=mod(float(gl_VertexID),2.)*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",frag:"varying vec4 vC;varying float vE;void main(){float e=1.-abs(vE);gl_FragColor=vec4((vC.rgb*pow(e,1.4)*1.9+vec3(1.)*pow(e,9.)*.8*smoothstep(.35,1.1,vC.a))*vC.a,1.);}"})),this.mesh.frustumCulled=!1,this.h=Array.from({length:t*2},()=>[])}reset(){this.h.forEach(t=>t.length=0),this.c.fill(0),this.mesh.geometry.attributes.aC.needsUpdate=!0}push(t,e,n,s,r,a,o,c,l){let h=this.h[t],u=h[0];u&&(u.x-e)**2+(u.z-s)**2<.8?h[0]={...u,x:e,y:n,z:s,rx:r,rz:a}:(h.unshift({x:e,y:n,z:s,rx:r,rz:a,a:c,w:l,r:o.r,g:o.g,b:o.b}),h.length>ws&&h.pop())}flush(t){for(let e=0;e<this.h.length;e++){let n=this.h[e];for(let s=0;s<ws;s++){let r=n[Math.min(s,n.length-1)],a=(e*ws+s)*2;if(!r){this.c[a*4+3]=this.c[a*4+7]=0;continue}s<n.length&&s&&(r.a*=1-t*1.5);let o=s>=n.length?0:r.a*(1-s/ws)**1.3;for(let[c,l]of[[0,-1],[1,1]]){let h=(a+c)*3;this.p[h]=r.x+r.rx*r.w*l,this.p[h+1]=r.y+l*r.w*.35,this.p[h+2]=r.z+r.rz*r.w*l,this.c.set([r.r,r.g,r.b,o],(a+c)*4)}}}this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.aC.needsUpdate=!0}},Aa=520,cc=class{constructor(){this.l=Array.from({length:Aa},()=>({life:0})),this.i=0,this.p=new Float32Array(Aa*3),this.c=new Float32Array(Aa*4),this.d=new Float32Array(Aa*2);let t=new me;t.setAttribute("position",new he(this.p,3)),t.setAttribute("aC",new he(this.c,4)),t.setAttribute("aD",new he(this.d,2)),this.px={value:900},this.mesh=new js(t,on({transparent:!0,depthWrite:!1,blending:Un,uniforms:{uPx:this.px},vert:"attribute vec4 aC;attribute vec2 aD;varying vec4 vC;varying float vS;uniform float uPx;void main(){vC=aC;vS=aD.y;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(aD.x*uPx/max(-m.z,.3),420.);}",frag:"varying vec4 vC;varying float vS;void main(){vec2 q=gl_PointCoord-.5;float r=length(q)*2.;float a=vS>.5?smoothstep(1.,.0,r)*(.5+.6*vn(gl_PointCoord*4.+vC.a*9.)):pow(max(1.-r,0.),1.6)*2.2;gl_FragColor=vec4(vC.rgb*vC.a*a,1.);}"})),this.mesh.frustumCulled=!1,this.mesh.layers.set(1)}add(t,e,n,s,r,a,o,c,l,h,u=0,f=0){let p=this.l[this.i=(this.i+1)%Aa];Object.assign(p,{x:t,y:e,z:n,vx:s,vy:r,vz:a,r:o.r*c,g:o.g*c,b:o.b*c,life:l,max:l,size:h,smoke:u,grow:f})}step(t,e){this.l.forEach((n,s)=>{n.life>0&&(n.life-=t,n.smoke?(n.vx*=1-t*1.6,n.vz*=1-t*1.6):(n.vy-=17*t,n.y<e+.04&&n.vy<0&&(n.vy*=-.45,n.vx*=.7,n.vz*=.7)),n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.size+=n.grow*t);let r=n.life>0?n.life/n.max:0;this.p.set([n.x??0,n.y??-99,n.z??0],s*3),this.c.set([n.r??0,n.g??0,n.b??0,n.smoke?r*r:r],s*4),this.d.set([r>0?n.size:0,n.smoke?1:0],s*2)});for(let n of["position","aC","aD"])this.mesh.geometry.attributes[n].needsUpdate=!0}},hc=class{constructor(){let e=new Float32Array(20800);for(let o=0;o<2600;o++){let c=[Math.random(),Math.random(),Math.random()];e.set([...c,0],o*8),e.set([...c,1],o*8+4)}let n=new me;n.setAttribute("position",new he(new Float32Array(2600*6),3)),n.setAttribute("aS",new he(e,4)),this.vel={value:new N},this.off={value:new N},this.amt={value:0},this.rain=new Vr(n,on({transparent:!0,depthWrite:!1,blending:Un,uniforms:{uVel:this.vel,uOff:this.off,uAmt:this.amt},vert:"attribute vec4 aS;uniform vec3 uVel,uOff;uniform float uAmt;varying float vA;void main(){vec3 B=vec3(44.,24.,64.);vec3 p=mod(aS.xyz*B+uOff-cameraPosition,B)-B*.5+cameraPosition;p+=uVel*aS.w*.020;vec4 m=viewMatrix*vec4(p,1.);vA=(1.-aS.w*.8)*step(aS.x*.999,uAmt)*smoothstep(34.,8.,-m.z)*smoothstep(.4,2.5,-m.z);gl_Position=projectionMatrix*m;}",frag:"varying float vA;void main(){gl_FragColor=vec4((uHor*.7+uLamp*.28+vec3(.10,.13,.2))*vA*.62,1.);}"}));let s=420,r=new Float32Array(s*4);for(let o=0;o<r.length;o++)r[o]=Math.random();let a=new me;a.setAttribute("position",new he(new Float32Array(s*3),3)),a.setAttribute("aS",new he(r,4)),this.px={value:900},this.poff={value:0},this.petals=new js(a,on({transparent:!0,depthWrite:!1,uniforms:{uPx:this.px},vert:"attribute vec4 aS;uniform float uPx;varying float vR,vK;void main(){vec3 B=vec3(46.,18.,70.);vec3 q=aS.xyz*B;q.y-=uTime*(.7+aS.w*.8);q.x+=uTime*1.6+sin(uTime*1.3+aS.w*40.)*1.1;vec3 p=mod(q-cameraPosition,B)-B*.5+cameraPosition;vec4 m=viewMatrix*vec4(p,1.);vR=aS.w*30.+uTime*(1.+aS.x*3.);vK=.45+.55*abs(sin(uTime*2.+aS.y*30.));gl_Position=projectionMatrix*m;gl_PointSize=.17*uPx/max(-m.z,.6);}",frag:"varying float vR,vK;void main(){vec2 q=gl_PointCoord-.5;float c=cos(vR),s=sin(vR);q=mat2(c,-s,s,c)*q;q.x/=vK;float d=length(q*vec2(1.5,1.))+.12*step(.0,q.y)*smoothstep(.1,.0,abs(q.x));if(d>.42)discard;gl_FragColor=vec4(mix(vec3(1.,.42,.68),vec3(1.,.8,.9),q.y+.5)*(.75+uLamp*.5),1.);}"}));for(let o of[this.rain,this.petals])o.frustumCulled=!1,o.layers.set(1)}step(t,e){this.off.value.x+=3*t,this.off.value.y-=21*t;for(let n of["x","y","z"])this.off.value[n]=(this.off.value[n]%10560+10560)%10560;this.vel.value.set(3-e.x,-21,-e.z)}};var{clamp:py}=kit,my=[[0,[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,20]]],[-3,[[0,3,7,14],[5,8,12,15],[8,12,15,19],[7,11,14,17]]],[2,[[0,3,7,10],[3,7,10,14],[10,14,17,21],[5,9,12,15]]],[-5,[[0,3,7,10],[-2,2,5,9],[8,12,15,19],[7,10,14,17]]]],gy=[[7,-1,10,7,-1,12,-1,10,7,-1,5,-1,3,-1,5,-1],[12,-1,-1,10,-1,-1,7,-1,10,-1,12,-1,15,-1,14,-1],[3,-1,7,-1,10,-1,14,12,-1,10,-1,7,-1,-1,5,-1],[0,7,-1,12,-1,7,10,-1,15,-1,14,-1,10,-1,12,-1]],uc=i=>55*2**(i/12),fc=class{constructor(){this.on=kit.load("redline-music",!0),this.step=0,this.next=0,this.mood=0,this.song=0,this.bpm=124}toggle(){this.on=!this.on,kit.store("redline-music",this.on),this.bus&&(this.bus.gain.value=this.on?.55:0)}setup(){let t=kit.audio();if(!t)return!1;if(this.ac)return!0;let{ac:e,out:n}=t;this.ac=e,this.out=n,this.bus=e.createGain(),this.bus.gain.value=this.on?.55:0,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=900,this.duck=e.createGain(),this.duck.connect(this.lp),this.drum=e.createGain(),this.drum.connect(this.lp),this.lp.connect(this.bus).connect(n);let s=e.createDelay(1);s.delayTime.value=60/this.bpm*.75;let r=e.createGain();r.gain.value=.36,this.echo=e.createGain(),this.echo.gain.value=.42,this.echo.connect(s),s.connect(r).connect(s),s.connect(this.duck);let a=(this.hiss=e.createBuffer(1,e.sampleRate,e.sampleRate)).getChannelData(0);for(let p=0;p<a.length;p++)a[p]=Math.random()*2-1;let o=p=>{let m=e.createGain();return m.gain.value=p,m},c=p=>{let m=e.createOscillator();return m.type=p,m.start(),m};this.e={a:c("sawtooth"),b:c("square"),c:c("sawtooth"),f:e.createBiquadFilter(),g:o(0),w:e.createBufferSource(),wf:e.createBiquadFilter(),wg:o(0),sk:o(0),sf:e.createBiquadFilter(),wh:c("sine"),whg:o(0)};let l=this.e;l.f.type="lowpass",l.f.Q.value=3;let h=o(.5),u=o(.26),f=o(.3);return l.a.connect(h).connect(l.f),l.b.connect(u).connect(l.f),l.c.connect(f).connect(l.f),l.f.connect(l.g).connect(n),l.w.buffer=this.hiss,l.w.loop=!0,l.w.start(),l.wf.type="bandpass",l.wf.Q.value=.6,l.w.connect(l.wf).connect(l.wg).connect(n),l.sf.type="bandpass",l.sf.frequency.value=1500,l.sf.Q.value=5,l.w.connect(l.sf).connect(l.sk).connect(n),l.wh.connect(l.whg).connect(n),this.next=e.currentTime+.05,!0}note(t,e,n,s,r,a,o,c=this.duck,l=0){let{ac:h}=this,u=h.createGain(),f=h.createBiquadFilter();f.type="lowpass",f.Q.value=4,f.frequency.setValueAtTime(a,t),f.frequency.exponentialRampToValueAtTime(Math.max(60,o),t+n),u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(r,t+.006),u.gain.setValueAtTime(r,t+n*.5),u.gain.exponentialRampToValueAtTime(1e-4,t+n),f.connect(u).connect(c);for(let p of l?[-l,l]:[0]){let m=h.createOscillator();m.type=s,m.frequency.value=e,m.detune.value=p,m.connect(f),m.start(t),m.stop(t+n+.03)}return u}hit(t,e,n,s,r){let{ac:a}=this,o=a.createBufferSource(),c=a.createBiquadFilter(),l=a.createGain();o.buffer=this.hiss,c.type=r,c.frequency.value=s,l.gain.setValueAtTime(n,t),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.connect(c).connect(l).connect(this.drum),o.start(t,Math.random()*.8,e+.02)}tick(){if(!this.setup()||this.ac.state!=="running")return;let t=this.ac,e=60/this.bpm/4;if(this.next<t.currentTime-.3&&(this.next=t.currentTime+.05),this.lp.frequency.setTargetAtTime([700,1500,15e3][this.mood],t.currentTime,.35),!this.on){this.next=t.currentTime+.05;return}for(;this.next<t.currentTime+.14;){let n=this.next,s=this.step%16,r=Math.floor(this.step/16),[a,o]=my[this.song%4],c=o[r%4],l=gy[(this.song+(r>>3))%4],h=Math.floor(r/8)%4;if(s%4===0){let f=t.createOscillator(),p=t.createGain();f.frequency.setValueAtTime(165,n),f.frequency.exponentialRampToValueAtTime(42,n+.11),p.gain.setValueAtTime(.85,n),p.gain.exponentialRampToValueAtTime(.001,n+.27),f.connect(p).connect(this.drum),f.start(n),f.stop(n+.3),this.duck.gain.cancelScheduledValues(n),this.duck.gain.setValueAtTime(.25,n),this.duck.gain.linearRampToValueAtTime(1,n+e*2.6)}s%8===4&&(this.hit(n,.2,.42,1900,"bandpass"),this.hit(n,.12,.2,5200,"highpass")),(h||r%8>3)&&this.hit(n,s%4===2?.12:.035,s%4===2?.16:.07,8200,"highpass"),s%4&&this.note(n,uc(a+c[0]+(s%8===6?12:0)),e*.95,"sawtooth",.3,900,160,this.duck,7);let u=c[[0,2,1,3,2,3,1,2][s%8]]+24+(s%16>11?12:0);if((h!==0||s%2===0)&&this.note(n,uc(a+u),e*.9,"square",.055,3600,700).connect(this.echo),s===0)for(let f of c)this.note(n,uc(a+f+12),e*15.5,"sawtooth",.034,1500,700,this.duck,11);h>=2&&l[s]>=0&&this.note(n,uc(a+l[s]+36),e*1.7,"sawtooth",.085,5200,1500,this.duck,9).connect(this.echo),r%8===7&&s>11&&this.hit(n,.1,.12+(s-11)*.06,1400+s*120,"bandpass"),this.step++,this.next+=e}}engine(t,e,n,s){let r=[0,.16,.3,.46,.64,.83,1.4],a=t?e.v/e.top:0,o=0;for(;o<5&&a>r[o+1];)o++;let c=py((a-r[o])/(r[o+1]-r[o]),0,1);if(this.rev=t?.35+c*.65:0,this.gear=o+1,!this.ac)return;let l=this.e,h=this.ac.currentTime,u=(p,m,x=.05)=>p.setTargetAtTime(m,h,x),f=46+(o*.12+.55+c*.75)*88*(t?1:.3);u(l.a.frequency,f),u(l.b.frequency,f*.5),u(l.c.frequency,f*1.503),u(l.f.frequency,380+c*1500+(t?e.boost*2600:0)),u(l.g.gain,t?.085+e.boost*.035:0,.1),u(l.wf.frequency,500+a*1700),u(l.wg.gain,t?a*a*.12+e.boost*.09:s*.03,.1),u(l.sk.gain,t?Math.max(e.drift*.17*Math.min(1,e.v/30),n*.24):0,.05),u(l.sf.frequency,n?3300:1250+e.v*6),u(l.wh.frequency,1800+c*2600+(t?e.boost*1500:0)),u(l.whg.gain,t?.006+c*.01+e.boost*.013:0,.1)}};var{clamp:Ke,lerp:vn,rand:Ee}=kit,ut=i=>document.querySelector(i),vy=Math.PI*2,Ii=i=>"\xA5"+Math.round(i).toLocaleString("en-US"),Mc=i=>i+(["th","st","nd","rd"][i%100>10&&i%100<14?0:i%10]??"th"),yu=i=>`${Math.floor(i/60)}:${(i%60).toFixed(2).padStart(5,"0")}`,xy=matchMedia("(prefers-reduced-motion: reduce)").matches,Et=Object.assign({v:1,cash:800,cleared:0,car:"kaze",own:{kaze:{up:{},paint:1,glow:1}},best:{},losses:{},quality:"auto",calm:xy,best_score:0},kit.load("tokyo-redline",{})),Ts=()=>kit.store("tokyo-redline",Et),mc=()=>Et.own[Et.car],gr=new jl({antialias:!1,powerPreference:"high-performance",stencil:!1});gr.outputColorSpace=as;gr.domElement.id="view";ut("#stage").append(gr.domElement);var yn=new ec(gr),Li=new os,ve=new je(58,1,.25,6e3),cu=hp();Li.add(cu);var hu=matchMedia("(pointer: coarse)").matches,Mu=()=>{let i=Et.quality;yn.cap=i==="high"?6e6:hu?16e5:26e5,yn.tier=i==="high"?2:i==="medium"?1:i==="low"?0:hu?1:2,yn.scale=i==="low"?.6:1,vc()},xn=1,jn=1,mr,pi,Ji;function vc(){xn=innerWidth||1,jn=innerHeight||1,ve.aspect=xn/jn,yn.size(xn,jn);let i=yn.main.height*.5/Math.tan(Bh.degToRad(ve.fov/2));pi&&(pi.px.value=i,Ji.px.value=i)}addEventListener("resize",vc);var _y={},yy=i=>_y[i]??=mp(i),wp=(i,t=0)=>{let e=Sa[i];return e.c==="rainbow"?new Wt().setHSL(t*.12%1,1,.5):be(e.c)},uu=class{constructor(){this.mat=Kn({side:Be},!0),this.mesh=new we(new me,this.mat),this.mesh.frustumCulled=!1,this.mesh.visible=!1,Li.add(this.mesh),this.roll=0,this.steer=0,this.pitch=0,this.lean=0,this.glow=new Wt}dress(t,e,n){this.model=t,this.body=yy(t),this.mesh.geometry=this.body.geo;let s=this.mat.uniforms;s.uPaint.value=be(Ma[e].c),s.uFlip.value=be(Ma[e].f),this.glowId=n,s.uGlow.value=this.glow.copy(wp(n))}},gi=Array.from({length:8},()=>new uu),Rs,Zi={},Na,bt,_n,ce,_e={},Su=new N,Tp=new Qe,Ua=new le,fu=new Dn;function My(i,t,e,n,s,r,a,o,c,l=0){ke(bt.track,e,n,_e);let h=i.mesh,u=i.body.spec;h.visible=!0,h.position.set(_e.x,_e.y+l,_e.z),h.rotation.set(Math.atan(_e.g)-i.pitch,-_e.h-s,i.lean,"YXZ"),h.updateMatrixWorld();let f=i.mat.uniforms;f.uS.value=e,f.uLat.value=n,f.uBrake.value=c,i.roll-=a/u.r*r,i.steer+=(o*.42-i.steer)*Math.min(1,r*12);let p=t*4;for(let[m,x]of u.ax.entries())for(let d of[1,-1]){let g=i.body.width-.13;fu.set(i.roll*d,(d<0?Math.PI:0)-(m?0:i.steer),0,"YXZ"),Ua.compose(Su.set(d*g*(m?1:.985),u.r-0-l*.5,x),Tp.setFromEuler(fu),new N(u.r*.78,u.r,u.r)).premultiply(h.matrixWorld),Rs.setMatrixAt(p,Ua),Rs.geometry.attributes.aGlow.setXYZ(p,i.glow.r,i.glow.g,i.glow.b),p++}}function xc(i){gi[i].mesh.visible=!1;for(let t=i*4;t<i*4+4;t++)Rs.setMatrixAt(t,Ua.makeScale(0,0,0));Pn.uCars.value[i].w=0}var _c=-1,Ge="home",cn=0,Ap=()=>{let i=sc(Ci(Et.car),mc().up);return{...i,nit:i.nitro,name:"You",model:Et.car,paint:mc().paint,glow:mc().glow}};function Sc(i,t=!0){ce=_a(i),_n=xa[ce.theme];let e=Math.min(.06,Math.max(0,(Et.losses[i]??0)-1)*.015),n=sp(ce,Qd,cr.map(s=>s.id),e);bt=su(ce,_n,Ap(),n),window.game.race=bt,_c!==i&&(Kd(_n,ce.rain),Na.build(bt.track,_n,ce),_c=i,Ji.amt.value=ce.rain,Ji.rain.visible=ce.rain>0,Ji.petals.visible=!!_n.petals,Te.uMoon.value.set(Math.sin(.2+i*.7%.5),.36,-.9).normalize(),zn.song=i,zn.bpm=Math.min(158,122+i*1.6),Uy());for(let s of bt.track.pads)s.used=!1;gi.forEach((s,r)=>xc(r)),bt.cars.forEach((s,r)=>gi[r].dress(s.model,s.paint,s.glow)),mr.reset()}var bu=()=>bt.cars.length-1;var zn=new fc,pr=0,Bn=0,On=0,gc=0,yc=0,Ea=0,au=9,As=kit.load("redline-cam",0),Fn=0,dc=0,wb=new N,pc=new N,xp=new N,Ra=0,du=1,Pa=null,La=.6,pu=0,mu=0;var Qn=0,Da=null,wu=null,Tu=null,Au=1;var $i=i=>{du=0,Pa=()=>{i(),du=1}},bc=i=>{document.body.dataset.mode=i,Ge=i;for(let t of document.querySelectorAll(".screen"))t.hidden=t.id!==i};function Ps(i=Math.min(cn,Et.cleared)){cn=i,wu=Tu=Da=null,_c!==i||bt.on?Sc(i):bt=su(ce,_n,Ap(),[]),window.game.race=bt,gi.forEach((t,e)=>xc(e)),bt.cars.forEach((t,e)=>gi[e].dress(t.model,t.paint,t.glow)),mr.reset(),zn.mood=1,bc("home"),Cp()}function vr(i=cn){cn=i,Sc(i),bc("hud"),bt.on=!1,Bn=4.2,Qn=0,Au=1,Fn=0,zy(),zn.mood=2,mi=!1}var mi=!1,Fa=i=>{Ge!=="hud"||Qn||(mi=i,ut("#pause").hidden=!i,i&&ut("#resume").focus({preventScroll:!0}))};function Sy(){let i=bt,t=ce.n,e=i.cleared(),n=!(Et.cleared>t),s=i.place===1,r=nu(t),a=Math.round(r*(s?1:e?i.place===2?.75:.6:.25)*(n?1:.45)),o=Math.round(i.style*.45*(1+t*.12)/10)*10,c=Math.round((e?1e3+t*400:200)*(s?1.5:1)+i.style*2+(s?Math.max(0,200-i.me.time)*10:0));Et.cash+=a+o;let l=[];if(e){delete Et.losses[t];let h=Et.best[t];if((!h||i.place<h.p||i.place===h.p&&i.me.time<h.t)&&(Et.best[t]={p:i.place,t:+i.me.time.toFixed(2)}),n){if(Et.cleared=t+1,ce.prize&&!Et.own[ce.prize]){let f=Ci(ce.prize);Et.own[f.id]={up:{},paint:f.paint,glow:f.glow},l.push(["prize",f.id,`${f.name} is yours`,"Won from "+ce.boss.split(",")[0]])}for(let f of cr)!f.prize&&f.need===Et.cleared&&l.push(["car",f.id,`${f.name} is for sale`,Ii(f.price)+" in the garage"]);let u=ya.indexOf(Et.cleared);u>0&&l.push(["part","",`Stage ${u+1} parts unlocked`,"For every car you own"]);for(let f of[...Ma,...Sa])f.need===Et.cleared&&l.push(["paint",f.c,f.name,"New "+(Sa.includes(f)?"underglow":"paint")])}}else Et.losses[t]=(Et.losses[t]??0)+1;Et.best_score=Math.max(Et.best_score,c),Ts(),window.postHighScore?.(c),Hy({ok:e,win:s,prize:a,style:o,score:c,news:l,first:n}),zn.mood=1,bc("result")}var Es={steer:0,nitro:!1,slide:!1},_p=(...i)=>i.some(t=>kit.keys.has(t));function by(){let i={steer:kit.axis().x+Es.steer,nitro:_p("Space")||Es.nitro,slide:_p("ArrowDown","KeyS","ShiftLeft","ShiftRight")||Es.slide};for(let t of navigator.getGamepads?.()??[])if(t?.connected){let e=t.axes[0]??0;Math.abs(e)>.12&&(i.steer+=e),t.buttons[14]?.pressed&&(i.steer-=1),t.buttons[15]?.pressed&&(i.steer+=1),i.nitro||=t.buttons[0]?.pressed||t.buttons[7]?.value>.3,i.slide||=t.buttons[1]?.pressed||t.buttons[2]?.pressed||t.buttons[6]?.value>.3}return i}addEventListener("keydown",i=>{i.repeat||(Ge==="hud"?((i.code==="Escape"||i.code==="KeyP")&&Fa(!mi),i.code==="KeyC"&&(As=(As+1)%3,kit.store("redline-cam",As)),i.code==="KeyR"&&!Qn&&$i(()=>vr(cn))):i.code==="Escape"&&Ge!=="home"?Ps():Ge==="home"&&(i.code==="ArrowRight"&&_u(cn+1),i.code==="ArrowLeft"&&_u(cn-1),i.code==="KeyG"&&wc(),i.code==="Enter"&&document.activeElement?.tagName!=="BUTTON"&&ut("#start").click()))});document.addEventListener("visibilitychange",()=>document.hidden&&Fa(!0));addEventListener("blur",()=>Ge==="hud"&&Bn<=0&&!window.game.auto&&Fa(!0));{let i=ut("#steer"),t=null,e=0,n=(a,o,c)=>{let l=ut("#knob");l.style.opacity=c?1:0,c&&(l.style.transform=`translate(${a}px,${o}px)`)};i.addEventListener("pointerdown",a=>{t=a.pointerId,e=a.clientX,i.setPointerCapture?.(t),n(e,a.clientY,1),document.body.classList.add("touched")}),i.addEventListener("pointermove",a=>{if(a.pointerId!==t)return;let o=a.clientX-e;Es.steer=Ke(o/46,-1,1),Math.abs(o)>62&&(e=a.clientX-Math.sign(o)*62),ut("#knob i").style.transform=`translateX(${Ke(o,-46,46)}px)`});for(let a of["pointerup","pointercancel"])i.addEventListener(a,o=>{o.pointerId===t&&(t=null,Es.steer=0,n(0,0,0),ut("#knob i").style.transform="")});for(let[a,o]of[["#tN","nitro"],["#tD","slide"]]){let c=ut(a);c.addEventListener("pointerdown",l=>{c.setPointerCapture?.(l.pointerId),Es[o]=!0,c.classList.add("on")});for(let l of["pointerup","pointercancel"])c.addEventListener(l,()=>{Es[o]=!1,c.classList.remove("on")});c.addEventListener("contextmenu",l=>l.preventDefault())}let s=gr.domElement,r=null;s.addEventListener("pointerdown",a=>{r={x:a.clientX,y:a.clientY}}),addEventListener("pointerup",()=>r=null),addEventListener("pointermove",a=>{!r||Ge==="hud"||(pu=-(a.clientX-r.x)*.0075*60,La-=(a.clientX-r.x)*.0075,mu=Ke(mu+(a.clientY-r.y)*.004,-.12,.7),r={x:a.clientX,y:a.clientY})})}var ou={steer:0,nitro:!1,slide:!1};function wy(){let i=bt.me;for(let t of bt.events){ke(bt.track,i.s,i.x,_e);let{x:e,y:n,z:s,h:r}=_e,a=Math.sin(r),o=-Math.cos(r),c=Math.cos(r),l=Math.sin(r),h=i.v,u=(f,p,m)=>{for(let x=0;x<p;x++)pi.add(e+c*f*.95+a*Ee(-1.6,1.6),n+Ee(.2,.7),s+l*f*.95+o*Ee(-1.6,1.6),a*h*Ee(.45,.85)-c*f*Ee(1,7)*m,Ee(1,6)*m,o*h*Ee(.45,.85)-l*f*Ee(1,7)*m,Ty,Ee(3,9),Ee(.25,.8),Ee(.05,.13))};if(t.type==="wall"&&(u(t.side,34,1),On=Math.max(On,Math.min(.7,t.power*.045)),kit.noise({d:.3,v:.5,f:3200,to:300}),kit.tone({f:120,to:50,d:.2,type:"square",v:.2})),t.type==="scrape"&&(yc=1,Math.random()<.7&&u(t.side,3,.7)),t.type==="bump"&&(u(1,10,.8),u(-1,10,.8),On=Math.max(On,.25),kit.noise({d:.2,v:.4,f:1500,to:200})),t.type==="crash"&&(u(1,50,1.6),u(-1,50,1.6),On=1,gc=1,i.lift=.001,kit.noise({d:.8,v:.9,f:2600,to:90}),kit.tone({f:150,to:34,d:.6,type:"sawtooth",v:.45}),fr("Crash","bad")),t.type==="miss"&&(fr("Close +60","good"),kit.noise({d:.3,v:.32,f:900,to:260,type:"bandpass",q:2}),kit.tone({f:kit.note(bt.misses%10,440),d:.16,type:"triangle",v:.16})),t.type==="nitro"&&(kit.noise({d:.9,v:.4,f:400,to:4200,type:"bandpass"}),kit.tone({f:90,to:260,d:.5,type:"sawtooth",v:.16})),t.type==="snap"&&(fr("Drift boost","good"),kit.tone({f:330,to:880,d:.22,type:"sawtooth",v:.1})),t.type==="pad"&&(fr("Boost","good"),On=Math.max(On,.15),kit.tone({f:260,to:1300,d:.35,type:"square",v:.13})),t.type==="pass"&&(kit.tone({f:660,to:990,d:.12,type:"triangle",v:.15}),ut("#pos").classList.remove("hit"),ut("#pos").offsetWidth,ut("#pos").classList.add("hit")),t.type==="out"&&(fr(t.me?"Knocked out":`${t.name} is out`,t.me?"bad":"info"),kit.tone({f:440,to:110,d:.5,type:"square",v:.15})),t.type==="finish"){Qn=pr,Au=Et.calm?1:.35,i.boost=0;let f=bt.cleared();fr(bt.place===1?"First place":f?Mc(bt.place)+" place":"Not this time",f?"good":"bad",3),[0,4,7,12].forEach((p,m)=>kit.tone({f:330*2**((f?p:-p)/12),d:.4,type:"sawtooth",v:.13,at:m*.1}))}}}var Ty=new Wt(1,.52,.16),Ay=new Wt(.3,.65,1),Ey=new Wt(1,1,1);function Cy(i,t,e){let n=gi[t],s=n.body,r=n.mesh,a=new N(1,0,0).applyQuaternion(r.quaternion),o=new N(0,0,1).applyQuaternion(r.quaternion),c=r.position,l=Ke((i.v-24)/60,0,1)*.5+i.boost*1.5+i.drift*.7,h=i.boost>.3?n.glow:Ry;for(let u of[0,1]){let f=(u?1:-1)*s.tail[0];mr.push(t*2+u,c.x+a.x*f+o.x*s.tail[2],c.y+s.tail[1],c.z+a.z*f+o.z*s.tail[2],a.x,a.z,h,l,.075+i.boost*.06)}if(i.boost>.25)for(let u of[1,-1])for(let f=0;f<(i===bt.me?3:1);f++){let p=f*.3+Math.random()*.2;pi.add(c.x+a.x*u*s.pipes[0]+o.x*(s.pipes[2]+p),c.y+s.pipes[1],c.z+a.z*u*s.pipes[0]+o.z*(s.pipes[2]+p),-o.x*i.v*.9,Ee(-.2,.4),-o.z*i.v*.9,f?Ay:Ey,(f?4:6)*i.boost,.075,Ee(.3,.55)*(1-f*.2),0,0)}if(i.drift>.35&&i.v>20&&Math.random()<e*90)for(let u of[1,-1]){let f=n.glow;pi.add(c.x+a.x*u*.8+o.x*1.4,c.y+.25,c.z+a.z*u*.8+o.z*1.4,-o.x*i.v*.35+Ee(-1,1),Ee(.4,1.6),-o.z*i.v*.35+Ee(-1,1),f,.16,Ee(.5,.95),.9,1,3.4),Math.random()<.5&&pi.add(c.x+a.x*u*.8+o.x*1.4,c.y+.08,c.z+a.z*u*.8+o.z*1.4,-o.x*i.v*.7+Ee(-2,2),Ee(1,3),-o.z*i.v*.7+Ee(-2,2),f,5,.35,.07)}ce.rain>.3&&i.v>30&&Math.random()<e*40*ce.rain&&pi.add(c.x+o.x*2.2+a.x*Ee(-.8,.8),c.y+.3,c.z+o.z*2.2+a.z*Ee(-.8,.8),-o.x*i.v*.6,Ee(.8,2),-o.z*i.v*.6,Te.uLamp.value,.05,.6,.9,1,3)}var Ry=new Wt(1,.03,.09);function Py(){let i={};for(let t in Zi)i[t]=0;for(let t of bt.traffic){let e=Zi[t.kind],n=i[t.kind];if(Qn&&Math.abs(t.s-bt.me.s)<45||n>=e.count0||t.s<bt.me.s-80||t.s>bt.me.s+900||t.s<0)continue;i[t.kind]++,ke(bt.track,t.s,t.x,_e),Ua.compose(Su.set(_e.x,_e.y,_e.z),Tp.setFromEuler(fu.set(Math.atan(_e.g),-_e.h-t.kick*.12,0,"YXZ")),new N(1,1,1)),e.setMatrixAt(n,Ua);let s=yp[Math.floor(t.tint*yp.length)],r=Iy[Math.floor(t.tint*97)%5];e.geometry.attributes.aPaint.setXYZ(n,s.r,s.g,s.b),e.geometry.attributes.aGlow.setXYZ(n,r.r,r.g,r.b)}for(let t in Zi){let e=Zi[t];e.count=i[t],e.instanceMatrix.needsUpdate=e.geometry.attributes.aPaint.needsUpdate=e.geometry.attributes.aGlow.needsUpdate=!0}}var yp=["#0c8a3c","#e8a800","#11131c","#c8ccd8","#8a1420","#1c3a8a","#e8e8f0","#ff7a1a"].map(i=>be(i)),Iy=["#19e0ff","#ff2a90","#ffe22e","#7a4dff","#2effa0"].map(i=>be(i));function Ly(i){let t=bt.me,e=ve.aspect<1,n=Qn>0;ke(bt.track,t.s,t.x,_e);let s=_e.x,r=_e.y,a=_e.z,o=ke(bt.track,t.s+8+t.v*.22,t.x*.55,{}),c=Math.atan2(o.x-s,-(o.z-a)),l=(e?76:60)+Ke(t.v/100,0,1.2)*13+t.boost*11;if(Bn>.9){let h=Ke((4.2-Bn)/3.3,0,1),u=h*h*(3-2*h),f=vn(2.5,0,u),p=vn(4.6,e?8:6.2,u),m=vn(.7,e?3:2.15,u),x=_e.h+f;ve.position.set(s-Math.sin(x)*p,r+m,a+Math.cos(x)*p),ve.up.set(0,1,0),ve.lookAt(s+Math.sin(_e.h)*5*u,r+vn(.6,1.1,u),a-Math.cos(_e.h)*5*u),Fn=_e.h,l=vn(42,e?76:60,u)}else if(n){let h=_e.h+Math.PI*.82+(pr-Qn)*.35,u=5.6;ve.position.lerp(Su.set(s-Math.sin(h)*u,r+1.25,a+Math.cos(h)*u),1-Math.exp(-i*5)),ve.up.set(0,1,0),ve.lookAt(s,r+.65,a),l=50}else{Fn+=((c*.8+_e.h*.2+t.yaw*.16-Fn+Math.PI*3)%vy-Math.PI)*(1-Math.exp(-i*7.5));let h=[e?7.8:5.7,e?10.5:8.2,.15][As]+t.boost*.85-t.brake*.35,u=[e?3:1.95,e?4.2:3.1,1.24][As],f=ke(bt.track,t.s-h,t.x,{});dc+=(t.vx*.055-dc)*i*4;let p=Math.cos(Fn)*dc,m=Math.sin(Fn)*dc,x=On*On*(Et.calm?.25:1)+t.boost*(Et.calm?0:.012)+(yc?.03:0);ve.position.set(s-Math.sin(Fn)*h-p+Ee(-1,1)*x*.5,vn(r,f.y,.6)+u+Ee(-1,1)*x*.5,a+Math.cos(Fn)*h-m+Ee(-1,1)*x*.5);let d=Ke(t.vx*.0042+Pi(bt.track,t.s+20)*t.v*.09,-.075,.075)*(Et.calm?.3:1);ve.up.set(Math.cos(Fn)*d,1,Math.sin(Fn)*d),ve.lookAt(s+Math.sin(Fn)*11,vn(r,o.y,.6)+1.05,a-Math.cos(Fn)*11)}n&&xn>860?ve.setViewOffset(xn,jn,-.2*xn,0,xn,jn):ve.clearViewOffset(),gi[bu()].mesh.visible=As!==2||Bn>.9||n,Math.abs(l-ve.fov)>.01&&(ve.fov=Bn>.9?l:vn(ve.fov,l,1-Math.exp(-i*6))),ve.updateProjectionMatrix()}function Dy(i){let t=bt.me;pu*=1-Math.min(1,i*3),La+=i*(.13+pu*.12),ke(bt.track,t.s,t.x,_e);let e=xn>860,n=Ge==="garage",s=Math.max(n?6.3:6,5.4*jn/xn),r=.72+mu*5+Math.sin(pr*.2)*.12;ve.position.set(_e.x+Math.sin(La)*s,_e.y+r,_e.z+Math.cos(La)*s),ve.up.set(0,1,0),ve.lookAt(_e.x,_e.y+.62,_e.z),ve.fov=vn(ve.fov,42,Math.min(1,i*5));let a=n&&e?170/xn:n&&xn>jn?.2:0,o=n?e?0:.24:Ge==="result"?0:jn<560?.02:.09;ve.setViewOffset(xn,jn,a*xn,o*jn,xn,jn),ve.updateProjectionMatrix()}var Ca=0;var gu=performance.now();function Ep(i){let t=Math.min(.1,(i-gu)/1e3);gu=i,Et.quality==="auto"&&Ge==="hud"&&!mi&&(t>1/45?Ca++:Ca=Math.max(0,Ca-.5),Ca>45&&(Ca=0,yn.scale>.62?(yn.scale*=.84,vc()):yn.tier&&(yn.tier--,vc()))),Eu(Math.min(t,.05)),requestAnimationFrame(Ep)}function Eu(i){let t=mi?0:i*(Qn?Au:1);if(pr+=i,Te.uTime.value+=t,yc=0,Ra+=Ke(du-Ra,-i*4,i*2.6),Ra<=0&&Pa){let l=Pa;Pa=null,l()}let e=Ge==="hud"||Ge==="result",n=bt.me;if(Ge==="hud"&&Bn>0){let l=Math.ceil(Bn);Bn-=t;let h=Math.ceil(Bn);h!==l&&h<=3&&(h>0?(Mp(["","\u4E00","\u4E8C","\u4E09"][h],String(h)),kit.tone({f:392,d:.25,type:"square",v:.2})):(Mp("\u884C\u3051","Go"),bt.on=!0,kit.tone({f:784,d:.6,type:"square",v:.22})))}if(Object.assign(ou,window.game.auto?rp(bt):by()),Bn>0&&(ou.nitro=!1),e&&bt.on&&t>0){let l=Math.max(1,Math.ceil(t*90)),h=[];for(let f=0;f<l;f++)bt.step(t/l,ou),h.push(...bt.events);bt.events=h;let u=new Set;bt.events=h.filter(f=>f.type!=="scrape"||!u.has("scrape")&&u.add("scrape")),wy(),bt.events=[]}let s=!e;bt.cars.forEach((l,h)=>{let u=gi[h];if(u.pitch+=((l.boost-l.brake)*.018+(l.v<20&&bt.on?.012:0)-u.pitch)*Math.min(1,t*8),u.lean+=(Ke(-l.vx*.0045-l.drift*l.side*.02,-.07,.07)-u.lean)*Math.min(1,t*8),u.mat.uniforms.uGlow.value.copy(u.glow.copy(wp(u.glowId,pr))),s&&h!==bu()){xc(h);return}if(l.spin>0?l.spun=(l.spun??0)+t*14:l.spun=0,l.out&&l.v<.5&&Math.abs(l.s-n.s)>60){xc(h);return}My(u,h,l.s,l.x,l.yaw+Math.sin(l.spun)*.22,t,l.v,s?.6:l===n?l.st:Ke(l.vx*.05,-1,1),l.brake||(s?.35:0),0),Pn.uCars.value[h].set(l.x,l.s,.4+l.brake,l.out?0:1+l.boost*.5),Pn.uCarC.value[h].copy(u.glow),e&&Cy(l,h,t)});for(let l=bt.cars.length;l<8;l++)Pn.uCars.value[l].w=0;Rs.instanceMatrix.needsUpdate=Rs.geometry.attributes.aGlow.needsUpdate=!0,Py(),Pn.uPS.value=n.s,Pn.uPX.value=n.x;let r=bt.track.zones.some(l=>l.type==="tunnel"&&n.s>l.a&&n.s<l.b);Te.uTun.value+=((r?1:0)-Te.uTun.value)*Math.min(1,t*8),On=Math.max(0,On-i*1.7),gc=Math.max(0,gc-i*1.6),e?Ly(i):Dy(i),ve.updateMatrixWorld(),i>0&&(pc.subVectors(ve.position,xp).divideScalar(i),pc.length()>200&&pc.set(0,0,0),xp.copy(ve.position)),ce.rain>.7&&!Et.calm&&(au-=t,au<0&&(au=Ee(7,16),Ea=1,kit.noise({d:2.6,v:.35,f:260,to:50,at:Ee(.3,.9)}))),Ea=Math.max(0,Ea-i*1.6),Te.uFlash.value=Ea*Ea*.8,Ji.step(t,pc),mr.flush(t),pi.step(t,_e.y),Na.update(ve===null?0:n.s,t,Te.uTime.value),cu.position.copy(ve.position),cu.updateMatrixWorld();let a=yn.film.uniforms,o=e&&!mi?Ke((n.v-40)/70,0,1):0,c=Et.calm?.25:1;a.blur.value=(o*.034+n.boost*.06*(e?1:0))*c,a.ab.value=(.0016+n.boost*.007*(e?1:0)+On*.012)*c,a.lines.value=(e?n.boost*.9+o*.12:0)*c,a.tint.value.copy(Te.uB.value),a.rain.value=e&&!r?ce.rain*.5:0,a.fade.value=Ra*(mi?.45:1),a.hurt.value=gc*c,a.focus.value.set(.5,e?.55:.5),Ge==="hud"&&ky(i),Qn&&Ge==="hud"&&pr-Qn>2.6&&!Pa&&Sy(),zn.tick(),zn.engine(Ge==="hud"&&!mi&&!Qn,n,yc,ce.rain),Ny()}function Ny(){if(Li.updateMatrixWorld(),yn.tier>=0&&window.game.mirror!==!1){let i=bt.me,t=Ke(i.s+(Ge==="hud"?9:0),0,bt.track.len+900),e=ke(bt.track,t,0,{});Te.uReflOn.value=1,yn.reflect(Li,ve,new N(e.x,e.y,e.z),new N(-Math.sin(e.h)*e.g,1,Math.cos(e.h)*e.g).normalize())}else Te.uReflOn.value=0;yn.render(Li,ve)}var vu=0;var fr=(i,t,e=1.1)=>{let n=ut("#call");n.textContent=i,n.className=t,n.offsetWidth,n.classList.add("go"),vu=e},Mp=(i,t)=>{let e=ut("#count");e.innerHTML="",e.append(Object.assign(document.createElement("b"),{textContent:i}),Object.assign(document.createElement("span"),{textContent:t})),e.classList.remove("go"),e.offsetWidth,e.classList.add("go")},Cs=[];function Uy(){let i=bt.track,t=ut("#map"),e=t.getContext("2d"),n=Math.floor(i.len/40),s=1e9,r=-1e9,a=1e9,o=-1e9;Cs=Array.from({length:n+1},(l,h)=>{let u=ke(i,h*40,0,{});return s=Math.min(s,u.x),r=Math.max(r,u.x),a=Math.min(a,u.z),o=Math.max(o,u.z),[u.x,u.z]});let c=Math.min(128/(r-s||1),288/(o-a||1));Cs=Cs.map(([l,h])=>[80+(l-(s+r)/2)*c,160+(h-(a+o)/2)*c])}function Fy(){let i=ut("#map"),t=i.getContext("2d");t.clearRect(0,0,160,320),t.lineJoin=t.lineCap="round";let e=a=>{t.beginPath(),Cs.slice(0,a).forEach(([o,c],l)=>l?t.lineTo(o,c):t.moveTo(o,c))},n=a=>{let o=Ke(a/40,0,Cs.length-1.01),c=o|0,l=Cs[c],h=Cs[c+1];return[vn(l[0],h[0],o-c),vn(l[1],h[1],o-c)]};e(1e9),t.strokeStyle="#000000a0",t.lineWidth=11,t.stroke(),t.strokeStyle="#ffffff50",t.lineWidth=5,t.stroke(),e(Math.max(2,bt.me.s/40+1)),t.strokeStyle=_n.b,t.stroke();for(let a of bt.cars)if(a!==bt.me&&!a.out){let[o,c]=n(a.s);t.fillStyle="#fff",t.beginPath(),t.arc(o,c,5,0,7),t.fill()}let[s,r]=n(bt.me.s);t.fillStyle=_n.a,t.strokeStyle="#fff",t.lineWidth=3,t.beginPath(),t.arc(s,r,8.5,0,7),t.fill(),t.stroke()}var Oy=ut("#dial").getContext("2d");function By(i){let t=Oy,e=118,n=150,s=Math.PI*.78,r=Math.PI*2.02;t.clearRect(0,0,300,300),t.lineCap="butt";let a=Ke(i.v*3.6/420,0,1),o=zn.rev||Ke(i.v/i.top*1,0,1);for(let c=0;c<44;c++){let l=c/44,h=l<o;t.strokeStyle=h?l>.84?"#ff2146":_n.b:"#ffffff22",t.lineWidth=l>.84?24:18,t.beginPath(),t.arc(n,n,e,vn(s,r,l),vn(s,r,l+.6/44)),t.stroke()}t.lineWidth=9,t.strokeStyle="#ffffff22",t.beginPath(),t.arc(n,n,92,s,r),t.stroke(),t.strokeStyle=i.boost>.2?"#fff":_n.a,t.beginPath(),t.arc(n,n,92,s,vn(s,r,i.nitro)),t.stroke()}function zy(){ut("#hud").style.setProperty("--a",_n.a),ut("#hud").style.setProperty("--b",_n.b),ut("#total").textContent="/"+bt.cars.length,ut("#call").className="",ut("#knock").hidden=ce.type!=="knockout",ut("#hint").textContent=hu?"Drag on the left to steer. Hold Drift in the bends.":"Steer with \u2190 \u2192. Hold \u2193 in a bend to drift. Space for nitro.",ut("#hint").hidden=ce.n>1&&!(Et.losses[ce.n]>0),ut("#rival").textContent=ce.type==="duel"?ce.boss:ce.type==="knockout"?"Do not be last when the clock runs out":"Finish in the top three"}var lu=0;function ky(i){let t=bt.me;vu-=i,vu<0&&ut("#call").classList.remove("go"),lu-=i,!(lu>0)&&(lu=1/30,ut("#pos").textContent=bt.place||bt.cars.length,ut("#ord").textContent=Mc(bt.place||bt.cars.length).slice(-2),ut("#kmh").textContent=Math.round(t.v*3.6),ut("#gear").textContent=zn.gear??1,ut("#clock").textContent=yu(bt.t),ut("#pts").textContent="Score: "+Math.round(bt.style*2),ut("#left").textContent=Math.max(0,(bt.track.len-t.s)/1e3).toFixed(1)+" km",bt.type!==0&&ce.type==="knockout"&&(ut("#knock b").textContent=Math.max(0,bt.knock).toFixed(0),ut("#knock").classList.toggle("hot",bt.knock<6&&bt.place===bt.left)),ut("#hint").classList.toggle("fade",bt.t>9),ut("#rival").classList.toggle("fade",bt.t>4),ut("#hud").classList.toggle("boost",t.boost>.3),ut("#tN").style.setProperty("--n",t.nitro),By(t),Fy())}var ee=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},xu='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M7 10V7a5 5 0 0 1 10 0v3h1.500v11h-13V10H7Zm2.500 0h5V7a2.500 2.500 0 0 0-5 0v3Z"/></svg>',Sp=0;function _u(i){i=Ke(i,0,Math.max(Et.cleared,0)),!(i===cn&&_c===i)&&(cn=i,Cp(),clearTimeout(Sp),Sp=setTimeout(()=>{Ge==="home"&&$i(()=>{Sc(cn),Ps(cn)})},160))}function Cp(){let i=ut("#signs"),t=cn,e=_a(t),n=xa[e.theme];i.replaceChildren();for(let o of document.querySelectorAll(".cash"))o.textContent=Ii(Et.cash);let s=Math.max(Ms.length,Et.cleared+1)+3;for(let o=0;o<s;o++){let c=_a(o),l=xa[c.theme],h=o<=Et.cleared,u=ee("button","sign"+(h?"":" off")+(o===t?" on":""));u.type="button",u.style.setProperty("--c",l.a),u.style.setProperty("--d",l.b),u.disabled=!h,u.setAttribute("aria-label",`Race ${o+1}, ${c.name}${h?"":", locked"}`);let f=ee("b",c.jp.length>2?"long":"",c.jp);u.append(ee("i","",o+1),f);let p=Et.best[o]?.p,m=ee("em",p?"p"+p:"");p?m.textContent=Mc(p):h?m.textContent="New":m.innerHTML=xu,u.append(m),u.onclick=()=>_u(o),i.append(u)}let r=i.children[t];i.scrollLeft=r.offsetLeft-i.clientWidth/2+r.clientWidth/2,ut("#home").style.setProperty("--a",n.a),ut("#home").style.setProperty("--b",n.b),ut("#rname").textContent=e.name,ut("#rgoal").textContent=e.type==="duel"?`Duel with ${e.boss}. Win and ${e.prize&&!Et.own[e.prize]?`take the ${Ci(e.prize).name}`:"take the purse"}.`:e.type==="knockout"?"Knockout. Every time the clock hits zero, last place is out.":"Finish in the top three to open the next race.";let a=Et.best[t];ut("#rfacts").replaceChildren(...[[e.km.toFixed(1)+" km","Distance"],[Ii(nu(t)*(Et.cleared>t?.45:1)),"First prize"],[e.type==="duel"?"One":e.rivals,e.type==="duel"?"Rival":"Rivals"],[e.rain>.7?"Storm":e.rain?"Rain":"Clear","Weather"],...a?[[yu(a.t),"Your best"]]:[]].map(([o,c])=>{let l=ee("div");return l.append(ee("dd","",o),ee("dt","",c)),l}))}var dr="cars";function wc(i=dr){dr=i,Da=null,Ge!=="garage"&&(La=.75,bc("garage")),zn.mood=1,Ia()}var Gy=()=>{let i=Ci(Et.car),t=mc().up;return nc.some(e=>{let n=t[e.id]??0;return n<ic&&ya[n]<=Et.cleared&&iu(i,n)<=Et.cash})||cr.some(e=>!Et.own[e.id]&&!e.prize&&e.need<=Et.cleared&&e.price<=Et.cash)};function Vy(i){let t=gi[bu()],e=Et.own[i],n=Ci(i);t.dress(i,wu??e?.paint??n.paint,Tu??e?.glow??n.glow)}function Ia(){let i=Da??Et.car,t=Ci(i),e=Et.own[i],n=e?.up??{},s=sc(t,n),r=ut("#gbody");for(let h of document.querySelectorAll(".cash"))h.textContent=Ii(Et.cash);Vy(i),ut("#gname").textContent=t.name,ut("#gjp").textContent=t.jp,ut("#gnote").textContent=t.note;let a=sc(Ci("ryujin"),{engine:6,turbo:6,tyres:6,nitro:6}),o=[["Top speed",s.top,48,a.top,Math.round(s.top*3.6)+" km/h",t.top],["Acceleration",s.acc,8,a.acc,s.acc.toFixed(1),t.acc],["Grip",s.grip,.6,a.grip,s.grip.toFixed(2),t.grip],["Nitro",s.nitro,.4,a.nitro,s.nitro.toFixed(2),t.nitro]];ut("#gstats").replaceChildren(...o.map(([h,u,f,p,m,x])=>{let d=ee("div","stat"),g=ee("span","track"),y=ee("i","up");y.style.width=Ke((u-f)/(p-f),.03,1)*100+"%";let T=ee("i");return T.style.width=Ke((x-f)/(p-f),.03,1)*100+"%",g.append(y,T),d.append(ee("span","",h),g,ee("b","",m)),d}));for(let h of document.querySelectorAll("#tabs button"))h.setAttribute("aria-selected",h.dataset.t===dr);if(r.replaceChildren(),dr==="cars")for(let h of cr){let u=!!Et.own[h.id],f=u||!h.prize&&h.need<=Et.cleared,p=ee("button","car"+(h.id===i?" on":"")+(f?"":" off"));p.type="button",p.append(ee("b","jp",h.jp));let m=ee("span");if(m.append(ee("strong","",h.name),ee("small","",u?h.id===Et.car?"Driving this one":"In your garage":h.prize?`Win it in race ${h.need}: ${Ms[h.need-1].name}`:f?`For sale, ${Ii(h.price)}`:`Clear race ${h.need} first`)),p.append(m),!f){let x=ee("i","lock");x.innerHTML=xu,p.append(x)}p.onclick=()=>{Da=h.id,wu=Tu=null,Et.own[h.id]&&(Et.car=h.id,Ts()),kit.tone({f:420,to:640,d:.08,type:"square",v:.08}),Ia()},r.append(p)}if(dr==="parts")if(!e)r.append(ee("p","note","Buy or win this car before you tune it."));else for(let h of nc){let u=n[h.id]??0,f=u>=ic,p=ya[u],m=!f&&p>Et.cleared,x=f?0:iu(t,u),d=ee("div","part"),g=ee("span","txt");g.append(ee("strong","",h.name),ee("small","",h.what));let y=ee("span","pips");for(let _=0;_<ic;_++)y.append(ee("i",_<u?"on":ya[_]>Et.cleared?"no":""));g.append(y);let T=ee("button","buy",f?"Maxed":m?`Clear race ${p}`:Ii(x));T.type="button",T.id="buy-"+h.id,T.disabled=f||m||x>Et.cash,T.onclick=()=>{Et.cash-=x,n[h.id]=u+1,Ts(),bp(),Ia(),ut("#buy-"+h.id)?.focus({preventScroll:!0})},d.append(ee("b","jp",h.jp),g,T),r.append(d)}if(dr==="paint")if(!e)r.append(ee("p","note","Buy or win this car before you paint it."));else for(let[h,u,f]of[["Paint",Ma,"paint"],["Underglow",Sa,"glow"]]){r.append(ee("h3","",h));let p=ee("div","swatches");u.forEach((m,x)=>{let d=m.need<=Et.cleared,g=ee("button","sw"+(e[f]===x?" on":""));g.type="button",g.disabled=!d,g.title=d?m.name:`Clear race ${m.need}`,g.setAttribute("aria-label",d?m.name:`${m.name}, clear race ${m.need} first`),g.style.background=m.c==="rainbow"?"conic-gradient(#f05,#fb0,#3f6,#0cf,#84f,#f05)":f==="paint"?`linear-gradient(135deg,${m.f},${m.c} 45%)`:m.c,d||(g.innerHTML=xu),g.onclick=()=>{e[f]=x,Ts(),kit.noise({d:.25,v:.12,f:5e3,type:"highpass"}),Ia()},p.append(g)}),r.append(p)}let c=ut("#gbuy"),l=!e&&!t.prize&&t.need<=Et.cleared;c.hidden=!l,c.textContent=`Buy for ${Ii(t.price)}`,c.disabled=t.price>Et.cash,c.onclick=()=>{Et.cash-=t.price,Et.own[t.id]={up:{},paint:t.paint,glow:t.glow},Et.car=t.id,Ts(),bp(),Da=null,Ia()}}var bp=()=>[0,7,12,19].forEach((i,t)=>kit.tone({f:392*2**(i/12),d:.22,type:"square",v:.1,at:t*.06}));function Hy(i){ut("#result").style.setProperty("--a",_n.a),ut("#result").style.setProperty("--b",_n.b),ut("#rjp").textContent=i.win?"\u512A\u52DD":i.ok?"\u7A81\u7834":"\u6557\u5317",ut("#rplace").textContent=bt.me.out?"Knocked out":i.win&&ce.type==="duel"?"You won the duel":Mc(bt.place)+" place",ut("#rsub").textContent=i.ok?i.first?ce.n+1===Ms.length?"That was the last name on the board. The Midnight League starts now, and it never ends.":`${ce.name} cleared. ${_a(ce.n+1).name} is open.`:`${ce.name} beaten again.`:ce.type==="sprint"?"Top three opens the next race. Spend the prize money and go again.":"You need to win this one. Spend the prize money and go again.",ut("#rmoney").replaceChildren(...[["Prize money",Ii(i.prize)],["Style bonus",Ii(i.style)],["Close calls",bt.misses],["Time",bt.me.time?yu(bt.me.time):"\u2013"],["Score",i.score.toLocaleString("en-US")]].map(([t,e])=>{let n=ee("div");return n.append(ee("dt","",t),ee("dd","",e)),n})),ut("#rnews").replaceChildren(...i.news.map(([t,e,n,s])=>{let r=ee("li",t),a=ee("b","jp",t==="paint"?"":t==="part"?"\u6539":Ci(e).jp);t==="paint"&&(a.style.background=e==="rainbow"?"conic-gradient(#f05,#fb0,#3f6,#0cf,#84f,#f05)":e);let o=ee("span");return o.append(ee("strong","",n),ee("small","",s)),r.append(a,o),r})),ut("#rnext").textContent=i.ok?"Next race":"Race again",ut("#rnext").onclick=()=>$i(()=>vr(i.ok?Math.min(ce.n+1,Et.cleared):ce.n)),ut("#ragain").hidden=!i.ok,ut("#rgar").classList.toggle("hint",Gy()),ut("#rnext").focus({preventScroll:!0})}function Wy(){ut("#sq").value=Et.quality,ut("#sm").checked=zn.on,ut("#ss").checked=!kit.load("muted",!1),ut("#sc").checked=Et.calm}ut("#start").onclick=()=>$i(()=>vr(cn));for(let i of document.querySelectorAll("[data-go]"))i.onclick=()=>({garage:()=>wc(),home:()=>Ge==="garage"?Ps():$i(()=>Ps(Math.min(Et.cleared,ce.n+(bt.cleared()?1:0)))),settings:()=>{Wy(),ut("#settings").hidden=!1}})[i.dataset.go]();for(let i of document.querySelectorAll("#tabs button"))i.onclick=()=>wc(i.dataset.t);ut("#ragain").onclick=()=>$i(()=>vr(ce.n));ut("#resume").onclick=()=>Fa(!1);ut("#pq").onclick=()=>{ut("#pause").hidden=!0,mi=!1,$i(()=>Ps(ce.n))};ut("#pr").onclick=()=>{ut("#pause").hidden=!0,mi=!1,$i(()=>vr(ce.n))};ut("#pbtn").onclick=()=>Fa(!0);ut("#sdone").onclick=()=>{ut("#settings").hidden=!0};ut("#sq").onchange=i=>{Et.quality=i.target.value,Ts(),Mu()};ut("#sm").onchange=()=>zn.toggle();ut("#ss").onchange=()=>kit.mute();ut("#sc").onchange=i=>{Et.calm=i.target.checked,Ts()};window.game={save:Et,auto:!1,get mode(){return Ge},frame:Eu,startRace:vr,home:Ps,garage:wc,views:gi,pipe:yn,U:Te,setQuality:Mu,get camera(){return ve},jump:i=>{bt.me.s=i},city:()=>Na,count:i=>Bn=i};async function Xy(){let i=(t,e)=>(ut("#bar i").style.width=e+"%",ut("#boot p").textContent=t,new Promise(n=>setTimeout(n,20)));await i("Bending the neon tubes",15),await Promise.all(["400 40px GameFont","400 40px NeonTube","700 40px Dash"].map(t=>document.fonts.load(t,"\u6771\u4EACAa").catch(()=>{}))),await i("Switching on the signs",35),Na=new ac(ap(gr)),Li.add(Na.root),await i("Tuning the cars",55),Rs=Ei(gp(),Kn({side:Be}),Array.from({length:32},()=>({m:ys(0,-99,0),aPaint:be("#fff"),aGlow:be("#fff")})),{aPaint:3,aGlow:3}),Li.add(Rs);for(let[t,e]of[["taxi",14],["kei",14],["van",14],["truck",14],["bus",8]])Zi[t]=Ei(vp(t),Kn({side:Be}),Array.from({length:e},()=>({m:ys(0,-99,0),aPaint:be("#fff"),aGlow:be("#fff")})),{aPaint:3,aGlow:3}),Zi[t].count0=e,Zi[t].material.uniforms.uBrake.value=.1,Li.add(Zi[t]);mr=new lc(8),pi=new cc,Ji=new hc,Li.add(mr.mesh,pi.mesh,Ji.rain,Ji.petals),await i("Laying the road",78),Mu(),cn=Math.min(Et.cleared,Et.last??Et.cleared),Sc(cn),Ps(cn),await i("Warming the engine",95),Eu(.016),Ra=0,ut("#boot").classList.add("gone"),setTimeout(()=>ut("#boot").remove(),700),window.game.ready=!0,gu=performance.now(),window.manual||requestAnimationFrame(Ep)}Xy().catch(i=>{console.error(i),ut("#boot p").textContent="This device could not start 3D graphics. Try another browser, or turn on hardware acceleration."});

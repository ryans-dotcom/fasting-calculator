/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var yh=0,_c=1,Ch=2;var Yi=1,_h=2,Us=3,$n=0,zt=1,mt=2,Ji=0,Ps=1,_i=2,Sc=3,bc=4,Sa=5;var Ki=100,Sh=101,bh=102,Th=103,Dh=104,Ih=200,ba=201,Rh=202,Fh=203,Tc=204,Or=205,Qh=206,Uh=207,Ph=208,Lh=209,Nh=210,Oh=211,Gh=212,kh=213,Hh=214,Jo=0,Ko=1,Xo=2,Bs=3,qo=4,Zo=5,jo=6,$o=7,Ta=0,Vh=1,zh=2,ei=0,Dc=1,Ic=2,Rc=3,Fc=4,Qc=5,Uc=6,Pc=7;var Lc=300,di=301,Si=302,Gr=303,kr=304,Es=1e3,Bn=1001,ea=1002,Mt=1003,Da=1004;var Nc=1005;var Jt=1006,Wh=1007;var Xi=1008;var gn=1009,Oc=1010,Gc=1011,Ls=1012,Ia=1013,Ln=1014,yn=1015,nn=1016,Ra=1017,Fa=1018,qi=1020,kc=35902,Hc=35899,Vc=1021,zc=1022,Nn=1023,zn=1026,ti=1027,Qa=1028,Ua=1029,bi=1030,Pa=1031;var La=1033,Hr=33776,Vr=33777,zr=33778,Wr=33779,Na=35840,Oa=35841,Ga=35842,ka=35843,Ha=36196,Va=37492,za=37496,Wa=37488,Ya=37489,Yr=37490,Ja=37491,Ka=37808,Xa=37809,qa=37810,Za=37811,ja=37812,$a=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,ll=36492,cl=36494,Al=36495,hl=36283,ul=36284,Jr=36285,dl=36286;var rr=2300,ta=2301,zo=2302,fc=2303,pc=2400,gc=2401,mc=2402;var Yh=3200;var Kr=0,Jh=1,Cn="",hn="srgb",ki="srgb-linear",or="linear",rt="srgb";var Wo=7680;var Kh=519,Xh=512,qh=513,Zh=514,Wc=515,jh=516,$h=517,Yc=518,Jc=519,eu=35044;var Kc="300 es",Tn=2e3,vs=2001;function Ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var vd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vd.Float16Array=Float16Array);function yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tu(){let i=ys("canvas");return i.style.display="block",i}var kA={},Cs=null;function Xc(...i){let e="THREE."+i.shift();Cs?Cs("log",e,...i):console.log(e,...i)}function nu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=nu(i);let e="THREE."+i.shift();if(Cs)Cs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pe(...i){i=nu(i);let e="THREE."+i.shift();if(Cs)Cs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vn(...i){let e=i.join(" ");e in kA||(kA[e]=!0,Le(...i))}function iu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var su={[Jo]:Jo,[Xo]:jo,[qo]:qo,[Bs]:Zo,[Ko]:Ko,[jo]:Xo,[$o]:$o,[Zo]:Bs},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kl=Math.PI/180,na=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function Cd(i,e){return(i%e+e)%e}function Hl(i,e,t){return(1-t)*i+t*e}function fl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _d(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Sd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],A=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||l!==A||c!==f||h!==g){let p=l*A+c*f+h*g+u*v;p<0&&(A=-A,f=-f,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),_=Math.sin(x);m=Math.sin(m*x)/_,a=Math.sin(a*x)/_,l=l*m+A*a,c=c*m+f*a,h=h*m+g*a,u=u*m+v*a}else{l=l*m+A*a,c=c*m+f*a,h=h*m+g*a,u=u*m+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],A=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*A,e[t+1]=l*g+h*A+c*u-a*f,e[t+2]=c*g+h*f+a*A-l*u,e[t+3]=h*g-a*u-l*A-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),A=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=A*h*u+c*f*g,this._y=c*f*u-A*h*g,this._z=c*h*g+A*f*u,this._w=c*h*u-A*f*g;break;case"YXZ":this._x=A*h*u+c*f*g,this._y=c*f*u-A*h*g,this._z=c*h*g-A*f*u,this._w=c*h*u+A*f*g;break;case"ZXY":this._x=A*h*u-c*f*g,this._y=c*f*u+A*h*g,this._z=c*h*g+A*f*u,this._w=c*h*u-A*f*g;break;case"ZYX":this._x=A*h*u-c*f*g,this._y=c*f*u+A*h*g,this._z=c*h*g-A*f*u,this._w=c*h*u+A*f*g;break;case"YZX":this._x=A*h*u+c*f*g,this._y=c*f*u+A*h*g,this._z=c*h*g-A*f*u,this._w=c*h*u-A*f*g;break;case"XZY":this._x=A*h*u-c*f*g,this._y=c*f*u-A*h*g,this._z=c*h*g+A*f*u,this._w=c*h*u+A*f*g;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],A=n+a+u;if(A>0){let f=.5/Math.sqrt(A+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(HA.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(HA.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vl.copy(this).projectOnVector(e),this.sub(Vl)}reflect(e){return this.sub(Vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new U,HA=new Yn,ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],A=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],x=s[1],_=s[4],w=s[7],C=s[2],E=s[5],d=s[8];return r[0]=o*v+a*x+l*C,r[3]=o*p+a*_+l*E,r[6]=o*m+a*w+l*d,r[1]=c*v+h*x+u*C,r[4]=c*p+h*_+u*E,r[7]=c*m+h*w+u*d,r[2]=A*v+f*x+g*C,r[5]=A*p+f*_+g*E,r[8]=A*m+f*w+g*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,A=a*l-h*r,f=c*r-o*l,g=t*u+n*A+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=A*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(e,t)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-e)),this}translate(e,t){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zl=new ke,VA=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zA=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bd(){let i={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rt&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ki]:{primaries:e,whitePoint:n,transfer:or,toXYZ:VA,fromXYZ:zA,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:VA,fromXYZ:zA,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var Ze=bd();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=ys("canvas")),ss.width=e.width,ss.height=e.height;let s=ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Td=0,_s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wl(s[o].image)):r.push(Wl(s[o]))}else r=Wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Dd=0,Yl=new U,tn=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Jt,o=Xi,a=Nn,l=gn,c=i.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Ns(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Lc;tn.DEFAULT_ANISOTROPY=1;var ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ye(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],A=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-A)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+A)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,w=(f+1)/2,C=(m+1)/2,E=(h+A)/4,d=(u+v)/4,M=(g+p)/4;return _>w&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=d/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=E/s,r=M/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=d/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(A-h)*(A-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(A-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,A,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,A,f,g,v,p)}set(e,t,n,s,r,o,a,l,c,h,u,A,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=A,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let A=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=A-v*c,t[9]=-a*l,t[2]=v-A*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let A=l*h,f=l*u,g=c*h,v=c*u;t[0]=A+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+A*a,t[10]=o*l}else if(e.order==="ZXY"){let A=l*h,f=l*u,g=c*h,v=c*u;t[0]=A-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-A*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let A=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=A*c+v,t[1]=l*u,t[5]=v*c+A,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let A=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-A*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=A-v*u}else if(e.order==="XZY"){let A=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=A*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+A}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Rd)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),mi.crossVectors(n,wn),mi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),mi.crossVectors(n,wn)),mi.normalize(),fo.crossVectors(wn,mi),s[0]=mi.x,s[4]=fo.x,s[8]=wn.x,s[1]=mi.y,s[5]=fo.y,s[9]=wn.y,s[2]=mi.z,s[6]=fo.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],A=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],_=n[7],w=n[11],C=n[15],E=s[0],d=s[4],M=s[8],D=s[12],b=s[1],F=s[5],P=s[9],R=s[13],L=s[2],V=s[6],k=s[10],H=s[14],j=s[3],K=s[7],ee=s[11],Z=s[15];return r[0]=o*E+a*b+l*L+c*j,r[4]=o*d+a*F+l*V+c*K,r[8]=o*M+a*P+l*k+c*ee,r[12]=o*D+a*R+l*H+c*Z,r[1]=h*E+u*b+A*L+f*j,r[5]=h*d+u*F+A*V+f*K,r[9]=h*M+u*P+A*k+f*ee,r[13]=h*D+u*R+A*H+f*Z,r[2]=g*E+v*b+p*L+m*j,r[6]=g*d+v*F+p*V+m*K,r[10]=g*M+v*P+p*k+m*ee,r[14]=g*D+v*R+p*H+m*Z,r[3]=x*E+_*b+w*L+C*j,r[7]=x*d+_*F+w*V+C*K,r[11]=x*M+_*P+w*k+C*ee,r[15]=x*D+_*R+w*H+C*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],A=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],x=l*f-c*A,_=a*f-c*u,w=a*A-l*u,C=o*f-c*h,E=o*A-l*h,d=o*u-a*h;return t*(v*x-p*_+m*w)-n*(g*x-p*C+m*E)+s*(g*_-v*C+m*d)-r*(g*w-v*E+p*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],A=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],x=t*a-n*o,_=t*l-s*o,w=t*c-r*o,C=n*l-s*a,E=n*c-r*a,d=s*c-r*l,M=h*v-u*g,D=h*p-A*g,b=h*m-f*g,F=u*p-A*v,P=u*m-f*v,R=A*m-f*p,L=x*R-_*P+w*F+C*b-E*D+d*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/L;return e[0]=(a*R-l*P+c*F)*V,e[1]=(s*P-n*R-r*F)*V,e[2]=(v*d-p*E+m*C)*V,e[3]=(A*E-u*d-f*C)*V,e[4]=(l*b-o*R-c*D)*V,e[5]=(t*R-s*b+r*D)*V,e[6]=(p*w-g*d-m*_)*V,e[7]=(h*d-A*w+f*_)*V,e[8]=(o*P-a*b+c*M)*V,e[9]=(n*b-t*P-r*M)*V,e[10]=(g*E-v*w+m*x)*V,e[11]=(u*w-h*E-f*x)*V,e[12]=(a*D-o*F-l*M)*V,e[13]=(t*F-n*D+s*M)*V,e[14]=(v*_-g*C-p*x)*V,e[15]=(h*C-u*_+A*x)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,A=r*c,f=r*h,g=r*u,v=o*h,p=o*u,m=a*u,x=l*c,_=l*h,w=l*u,C=n.x,E=n.y,d=n.z;return s[0]=(1-(v+m))*C,s[1]=(f+w)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(f-w)*E,s[5]=(1-(A+m))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(g+_)*d,s[9]=(p-x)*d,s[10]=(1-(A+v))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=rs.set(s[0],s[1],s[2]).length(),a=rs.set(s[4],s[5],s[6]).length(),l=rs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Rn.copy(this);let c=1/o,h=1/a,u=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),A=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Tn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===vs)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=A,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),A=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Tn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===vs)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=A,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rs=new U,Rn=new Ke,Id=new U(0,0,0),Rd=new U(1,1,1),mi=new U,fo=new U,wn=new U,WA=new Ke,YA=new Yn,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],A=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(A,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(A,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(A,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return WA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(WA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return YA.setFromEuler(this),this.setFromQuaternion(YA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fd=0,JA=new U,os=new Yn,si=new Ke,po=new U,qs=new U,Qd=new U,Ud=new Yn,KA=new U(1,0,0),XA=new U(0,1,0),qA=new U(0,0,1),ZA={type:"added"},Pd={type:"removed"},as={type:"childadded",child:null},Jl={type:"childremoved",child:null},Kl=!0,Xl=!0,Ct=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Jn,n=new Yn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new ke}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Kl,this.matrixWorldAutoUpdate=Xl,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(KA,e)}rotateY(e){return this.rotateOnAxis(XA,e)}rotateZ(e){return this.rotateOnAxis(qA,e)}translateOnAxis(e,t){return JA.copy(e).applyQuaternion(this.quaternion),this.position.add(JA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(KA,e)}translateY(e){return this.translateOnAxis(XA,e)}translateZ(e){return this.translateOnAxis(qA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(qs,po,this.up):si.lookAt(po,qs,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),os.setFromRotationMatrix(si),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ZA),as.child=e,this.dispatchEvent(as),as.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pd),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ZA),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),A=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),A.length>0&&(n.skeletons=A),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl=e}};Ct.DEFAULT_UP=new U(0,1,0);var un=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ld={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],A=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&A>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&A<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ld)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Pi={h:0,s:0,l:0};function ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=Cd(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ql(o,r,e+1/3),this.g=ql(o,r,e),this.b=ql(o,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Ze.workingToColorSpace(en.copy(this),e),Math.round(Ye(en.r*255,0,255))*65536+Math.round(Ye(en.g*255,0,255))*256+Math.round(Ye(en.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=hn){Ze.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Pi),Fn.s===0&&(Fn.h=Pi.h),Pi.s===0&&(Pi.h=Fn.h);let n=Hl(Fn.h,Pi.h,t),s=Hl(Fn.s,Pi.s,t),r=Hl(Fn.l,Pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Fe;Fe.NAMES=ru;var cr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bi=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new U,ri=new U,Zl=new U,oi=new U,ls=new U,cs=new U,jA=new U,jl=new U,$l=new U,ec=new U,tc=new ot,nc=new ot,ic=new ot,Ar=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),ri.subVectors(n,t),Zl.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(ri),l=Qn.dot(Zl),c=ri.dot(ri),h=ri.dot(Zl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let A=1/u,f=(c*l-a*h)*A,g=(o*h-a*l)*A;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return tc.setScalar(0),nc.setScalar(0),ic.setScalar(0),tc.fromBufferAttribute(e,t),nc.fromBufferAttribute(e,n),ic.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(tc,r.x),o.addScaledVector(nc,r.y),o.addScaledVector(ic,r.z),o}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),ri.subVectors(e,t),Qn.cross(ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Qn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ls.subVectors(s,n),cs.subVectors(r,n),jl.subVectors(e,n);let l=ls.dot(jl),c=cs.dot(jl);if(l<=0&&c<=0)return t.copy(n);$l.subVectors(e,s);let h=ls.dot($l),u=cs.dot($l);if(h>=0&&u<=h)return t.copy(s);let A=l*u-h*c;if(A<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(ls,o);ec.subVectors(e,r);let f=ls.dot(ec),g=cs.dot(ec);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(cs,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return jA.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(jA,a);let m=1/(p+v+A);return o=v*m,a=A*m,t.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zs),mo.subVectors(this.max,Zs),As.subVectors(e.a,Zs),hs.subVectors(e.b,Zs),us.subVectors(e.c,Zs),!sc(Nd,As,hs,us,mo)))return!1;wi.subVectors(hs,As),xi.subVectors(us,hs),Li.subVectors(As,us);let t=[0,-wi.z,wi.y,0,-xi.z,xi.y,0,-Li.z,Li.y,wi.z,0,-wi.x,xi.z,0,-xi.x,Li.z,0,-Li.x,-wi.y,wi.x,0,-xi.y,xi.x,0,-Li.y,Li.x,0];return sc(t,As,hs,us,mo)?(wo.crossVectors(wi,xi),t=[wo.x,wo.y,wo.z],sc(t,As,hs,us,mo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new U,new U,new U,new U,new U,new U,new U,new U],Un=new U,go=new Kn,As=new U,hs=new U,us=new U,wi=new U,xi=new U,Li=new U,Zs=new U,mo=new U,wo=new U,Ni=new U,Nd=[1,0,0,0,1,0,0,0,1];function sc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ni.fromArray(i,r);let a=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var It=new U,xo=new fe,Od=0,Ht=class extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_d(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sd(e,this.array)}};var hr=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ur=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ie=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gd=new Kn,js=new U,rc=new U,Ai=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(rc)),this.expandByPoint(js.copy(e.center).sub(rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kd=0,bn=new Ke,oc=new Ct,ds=new U,xn=new Kn,$s=new Kn,kn=new U,Mo=new U,Bo=new U,et=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ed(e)?ur:hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mo.addVectors(this.boundingBox.min,xn.min),Bo.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Mo),this.boundingBox.expandByPoint(Bo)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(Mo.addVectors(xn.min,$s.min),Bo.addVectors(xn.max,$s.max),xn.expandByPoint(Mo),xn.expandByPoint(Bo)):(xn.expandByPoint($s.min),xn.expandByPoint($s.max))}xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)kn.fromBufferAttribute(a,c),l&&(ds.fromBufferAttribute(e,c),kn.add(ds)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new U,l[D]=new U;let h=new U,u=new U,A=new U,f=new fe,g=new fe,v=new fe,p=new U,m=new U;function x(D,b,F){c[D]=c[b]=c[F]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,b),A.fromBufferAttribute(n,F),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,b),v.fromBufferAttribute(r,F),u.sub(h),A.sub(h),g.sub(f),v.sub(f);let P=1/(g.x*v.y-v.x*g.y);isFinite(P)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(A,-g.y).multiplyScalar(P),m.copy(A).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(P),a[D].add(p),a[b].add(p),a[F].add(p),l[D].add(m),l[b].add(m),l[F].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,b=_.length;D<b;++D){let F=_[D],P=F.start,R=F.count;for(let L=P,V=Math.min(e.count,P+R);L<V;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new U,C=new U,E=new U,d=new U;function M(D){E.fromBufferAttribute(s,D),d.copy(E);let b=a[D];w.copy(b),w.sub(E.multiplyScalar(E.dot(b))).normalize(),w.lengthSq()===0&&(Math.abs(d.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(d,w).normalize()),C.crossVectors(d,b);let P=C.dot(l[D])<0?-1:1;o.setXYZW(D,w.x,w.y,w.z,P)}for(let D=0,b=n.count;D<b;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let A=0,f=n.count;A<f;A++)n.setXYZ(A,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let A=0,f=e.count;A<f;A+=3){let g=e.getX(A+0),v=e.getX(A+1),p=e.getX(A+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let A=0,f=t.count;A<f;A+=3)s.fromBufferAttribute(t,A+0),r.fromBufferAttribute(t,A+1),o.fromBufferAttribute(t,A+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(A+0,h.x,h.y,h.z),n.setXYZ(A+1,h.x,h.y,h.z),n.setXYZ(A+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,A=new c.constructor(l.length*h),f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)A[g++]=c[f++]}return new Ht(A,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let A=c[h],f=e(A,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,A=c.length;u<A;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let A=0,f=u.length;A<f;A++)h.push(u[A].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new U,Hd=new U,Vd=new ke,Mn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ac.subVectors(n,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vd.getNormalMatrix(e),s=this.coplanarPoint(ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zd=0,Xn=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Ps,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Or,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var li=new U,lc=new U,Eo=new U,vo=new U,dr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lc.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(lc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Eo),a=vo.dot(this.direction),l=-vo.dot(Eo),c=vo.lengthSq(),h=Math.abs(1-o*o),u,A,f,g;if(h>0)if(u=o*l-a,A=o*a-l,g=r*h,u>=0)if(A>=-g)if(A<=g){let v=1/h;u*=v,A*=v,f=u*(u+o*A+2*a)+A*(o*u+A+2*l)+c}else A=r,u=Math.max(0,-(o*A+a)),f=-u*u+A*(A+2*l)+c;else A=-r,u=Math.max(0,-(o*A+a)),f=-u*u+A*(A+2*l)+c;else A<=-g?(u=Math.max(0,-(-o*r+a)),A=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+A*(A+2*l)+c):A<=g?(u=0,A=Math.min(Math.max(-r,-l),r),f=A*(A+2*l)+c):(u=Math.max(0,-(o*r+a)),A=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+A*(A+2*l)+c);else A=o>0?-r:r,u=Math.max(0,-(o*A+a)),f=-u*u+A*(A+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lc).addScaledVector(Eo,A),f}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,A=this.origin;return c>=0?(n=(e.min.x-A.x)*c,s=(e.max.x-A.x)*c):(n=(e.max.x-A.x)*c,s=(e.min.x-A.x)*c),h>=0?(r=(e.min.y-A.y)*h,o=(e.max.y-A.y)*h):(r=(e.max.y-A.y)*h,o=(e.min.y-A.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-A.z)*u,l=(e.max.z-A.z)*u):(a=(e.max.z-A.z)*u,l=(e.min.z-A.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,A=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=n.x-o.x,x=n.y-o.y,_=n.z-o.z,w=Math.abs(l),C=Math.abs(c),E=Math.abs(h),d,M,D,b,F,P,R,L,V,k,H,j;if(w>=C&&w>=E?(D=l,P=u,V=g,j=m,l>=0?(d=c,M=h,b=A,F=f,R=v,L=p,k=x,H=_):(d=h,M=c,b=f,F=A,R=p,L=v,k=_,H=x)):C>=E?(D=c,P=A,V=v,j=x,c>=0?(d=h,M=l,b=f,F=u,R=p,L=g,k=_,H=m):(d=l,M=h,b=u,F=f,R=g,L=p,k=m,H=_)):(D=h,P=f,V=p,j=_,h>=0?(d=l,M=c,b=u,F=A,R=g,L=v,k=m,H=x):(d=c,M=l,b=A,F=u,R=v,L=g,k=x,H=m)),D===0)return null;let K=d/D,ee=M/D,Z=1/D,re=b-K*P,de=F-ee*P,G=R-K*V,se=L-ee*V,Ae=k-K*j,pe=H-ee*j,oe=Ae*se-pe*G,Ee=re*pe-de*Ae,De=G*de-se*re;if(s){if(oe<0||Ee<0||De<0)return null}else if((oe<0||Ee<0||De<0)&&(oe>0||Ee>0||De>0))return null;let Ce=oe+Ee+De;if(Ce===0)return null;let Ve=Z*(oe*P+Ee*V+De*j);return(Ce>0?Ve<0:Ve>0)?null:this.at(Ve/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bs=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$A=new Ke,Oi=new dr,yo=new Ai,eh=new U,Co=new U,_o=new U,So=new U,th=new U,nh=new U,ih=new U,bo=new fe,To=new fe,Do=new fe,cc=new ot,Io=new ot,sh=new U,Ro=new U,st=class extends Ct{constructor(e=new et,t=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Io.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(cc.fromBufferAttribute(o[c],t),a?Io.addScaledVector(cc,u):Io.addScaledVector(cc.sub(n),u))}n.add(Io)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),Oi.copy(e.ray).recast(e.near),!(yo.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(yo,eh)===null||Oi.origin.distanceToSquared(eh)>(e.far-e.near)**2))&&($A.copy(r).invert(),Oi.copy(e.ray).applyMatrix4($A),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,A=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=A.length;g<v;g++){let p=A[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let w=x,C=_;w<C;w+=3){let E=a.getX(w),d=a.getX(w+1),M=a.getX(w+2);s=Fo(this,m,e,n,c,h,u,E,d,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let x=a.getX(p),_=a.getX(p+1),w=a.getX(p+2);s=Fo(this,o,e,n,c,h,u,x,_,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=A.length;g<v;g++){let p=A[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=x,C=_;w<C;w+=3){let E=w,d=w+1,M=w+2;s=Fo(this,m,e,n,c,h,u,E,d,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let x=p,_=p+1,w=p+2;s=Fo(this,o,e,n,c,h,u,x,_,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Wd(i,e,t,n,s,r,o,a){let l;if(e.side===zt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===$n,a),l===null)return null;Ro.copy(a),Ro.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ro);return c<t.near||c>t.far?null:{distance:c,point:Ro.clone(),object:i}}function Fo(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Co),i.getVertexAttribute("position",l,_o),i.getVertexAttribute("position",c,So);let h=Wd(i,e,t,n,Co,_o,So,sh);if(h){let u=new U;Ar.getBarycoord(sh,Co,_o,So,u),s&&(i.getVertexAttribute("uv",a,bo),i.getVertexAttribute("uv",l,To),i.getVertexAttribute("uv",c,Do),h.uv=new fe().addScaledVector(bo,u.x).addScaledVector(To,u.y).addScaledVector(Do,u.z)),r&&(i.getVertexAttribute("uv1",a,bo),i.getVertexAttribute("uv1",l,To),i.getVertexAttribute("uv1",c,Do),h.uv1=new fe().addScaledVector(bo,u.x).addScaledVector(To,u.y).addScaledVector(Do,u.z)),o&&(i.getVertexAttribute("normal",a,th),i.getVertexAttribute("normal",l,nh),i.getVertexAttribute("normal",c,ih),h.normal=new U().addScaledVector(th,u.x).addScaledVector(nh,u.y).addScaledVector(ih,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let A={a,b:l,c,normal:new U,materialIndex:0};Ar.getNormal(Co,_o,So,A.normal),h.face=A,h.barycoord=u}return h}var fr=class extends tn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Mt,h=Mt,u,A){super(null,o,a,l,c,h,s,r,u,A),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fs=new Ke,rh=new Ke,Qo=[],oh=new Kn,Yd=new Ke,er=new st,tr=new Ai,Pn=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),oh.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(oh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),tr.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),e.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),rh.multiplyMatrices(n,fs),er.matrixWorld=rh,er.raycast(e,Qo);for(let o=0,a=Qo.length;o<a;o++){let l=Qo[o];l.instanceId=r,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(s*this.count),s,this.count,Qa,yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gi=new Ai,Jd=new fe(.5,.5),Uo=new U,Ei=class{constructor(e=new Mn,t=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],A=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],x=r[12],_=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-o,f-h,m-g,C-x).normalize(),s[1].setComponents(c+o,f+h,m+g,C+x).normalize(),s[2].setComponents(c+a,f+u,m+v,C+_).normalize(),s[3].setComponents(c-a,f-u,m-v,C-_).normalize(),n)s[4].setComponents(l,A,p,w).normalize(),s[5].setComponents(c-l,f-A,m-p,C-w).normalize();else if(s[4].setComponents(c-l,f-A,m-p,C-w).normalize(),t===Tn)s[5].setComponents(c+l,f+A,m+p,C+w).normalize();else if(t===vs)s[5].setComponents(l,A,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=Jd.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Uo.x=s.normal.x>0?e.max.x:e.min.x,Uo.y=s.normal.y>0?e.max.y:e.min.y,Uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ah=new Ke,oa=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(ah,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var aa=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lh=new Ke,wc=new dr,Po=new Ai,Lo=new U,pr=class extends Ct{constructor(e=new et,t=new aa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;lh.copy(s).invert(),wc.copy(e.ray).applyMatrix4(lh);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let A=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=A,v=f;g<v;g++){let p=c.getX(g);Lo.fromBufferAttribute(u,p),ch(Lo,p,l,s,e,t,this)}}else{let A=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=A,v=f;g<v;g++)Lo.fromBufferAttribute(u,g),ch(Lo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ch(i,e,t,n,s,r,o){let a=wc.distanceSqToPoint(i);if(a<t){let l=new U;wc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var gr=class extends tn{constructor(e=[],t=di,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mr=class extends tn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends tn{constructor(e,t,n=Ln,s,r,o,a=Mt,l=Mt,c,h=zn,u=1){if(h!==zn&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let A={width:e,height:t,depth:u};super(A,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends hi{constructor(e,t=Ln,n=di,s,r,o=Mt,a=Mt,l,c=zn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xr=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ts=class i extends et{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],A=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2));function g(v,p,m,x,_,w,C,E,d,M,D){let b=w/d,F=C/M,P=w/2,R=C/2,L=E/2,V=d+1,k=M+1,H=0,j=0,K=new U;for(let ee=0;ee<k;ee++){let Z=ee*F-R;for(let re=0;re<V;re++){let de=re*b-P;K[v]=de*x,K[p]=Z*_,K[m]=L,c.push(K.x,K.y,K.z),K[v]=0,K[p]=0,K[m]=E>0?1:-1,h.push(K.x,K.y,K.z),u.push(re/d),u.push(1-ee/M),H+=1}}for(let ee=0;ee<M;ee++)for(let Z=0;Z<d;Z++){let re=A+Z+V*ee,de=A+Z+V*(ee+1),G=A+(Z+1)+V*(ee+1),se=A+(Z+1)+V*ee;l.push(re,de,se),l.push(de,G,se),j+=6}a.addGroup(f,j,D),f+=j,A+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mr=class i extends et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,A=3;u<=t;u++,A+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[A]/e+1)/2,h.y=(o[A+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Hi=class i extends et{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],A=[],f=[],g=0,v=[],p=n/2,m=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(A,3)),this.setAttribute("uv",new Ie(f,2));function x(){let w=new U,C=new U,E=0,d=(t-e)/n;for(let M=0;M<=r;M++){let D=[],b=M/r,F=b*(t-e)+e;for(let P=0;P<=s;P++){let R=P/s,L=R*l+a,V=Math.sin(L),k=Math.cos(L);C.x=F*V,C.y=-b*n+p,C.z=F*k,u.push(C.x,C.y,C.z),w.set(V,d,k).normalize(),A.push(w.x,w.y,w.z),f.push(R,1-b),D.push(g++)}v.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let b=v[D][M],F=v[D+1][M],P=v[D+1][M+1],R=v[D][M+1];(e>0||D!==0)&&(h.push(b,F,R),E+=3),(t>0||D!==r-1)&&(h.push(F,P,R),E+=3)}c.addGroup(m,E,0),m+=E}function _(w){let C=g,E=new fe,d=new U,M=0,D=w===!0?e:t,b=w===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,p*b,0),A.push(0,b,0),f.push(.5,.5),g++;let F=g;for(let P=0;P<=s;P++){let L=P/s*l+a,V=Math.cos(L),k=Math.sin(L);d.x=D*k,d.y=p*b,d.z=D*V,u.push(d.x,d.y,d.z),A.push(0,b,0),E.x=V*.5+.5,E.y=k*.5*b+.5,f.push(E.x,E.y),g++}for(let P=0;P<s;P++){let R=C+P,L=F+P;w===!0?h.push(L,L+1,R):h.push(L+1,L,R),M+=3}c.addGroup(m,M,w===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],A=n[s+1]-h,f=(o-h)/A;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new Ke;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),A=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),A<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends En{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),A=l-this.aX,f=c-this.aY;l=A*h-f*u+this.aX,c=A*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},la=class extends Ds{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let A=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;A*=h,f*=h,s(o,a,A,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ah=new U,hh=new U,Ac=new Zc,hc=new Zc,uc=new Zc,qn=class extends En{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(hh.subVectors(s[0],s[1]).add(s[0]),c=hh);let u=s[a%r],A=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ah.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ah),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(A),f),p=Math.pow(A.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Ac.initNonuniformCatmullRom(c.x,u.x,A.x,h.x,g,v,p),hc.initNonuniformCatmullRom(c.y,u.y,A.y,h.y,g,v,p),uc.initNonuniformCatmullRom(c.z,u.z,A.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,u.x,A.x,h.x,this.tension),hc.initCatmullRom(c.y,u.y,A.y,h.y,this.tension),uc.initCatmullRom(c.z,u.z,A.z,h.z,this.tension));return n.set(Ac.calc(l),hc.calc(l),uc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Kd(i,e){let t=1-i;return t*t*e}function Xd(i,e){return 2*(1-i)*i*e}function qd(i,e){return i*i*e}function ir(i,e,t,n){return Kd(i,e)+Xd(i,t)+qd(i,n)}function Zd(i,e){let t=1-i;return t*t*t*e}function jd(i,e){let t=1-i;return 3*t*t*i*e}function $d(i,e){return 3*(1-i)*i*i*e}function ef(i,e){return i*i*i*e}function sr(i,e,t,n,s){return Zd(i,e)+jd(i,t)+$d(i,n)+ef(i,s)}var Br=class extends En{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(e,s.x,r.x,o.x,a.x),sr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends En{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(e,s.x,r.x,o.x,a.x),sr(e,s.y,r.y,o.y,a.y),sr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Er=class extends En{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends En{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vr=class extends En{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ir(e,s.x,r.x,o.x),ir(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends En{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ir(e,s.x,r.x,o.x),ir(e,s.y,r.y,o.y),ir(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(uh(a,l.x,c.x,h.x,u.x),uh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},xc=Object.freeze({__proto__:null,ArcCurve:la,CatmullRomCurve3:qn,CubicBezierCurve:Br,CubicBezierCurve3:ca,EllipseCurve:Ds,LineCurve:Er,LineCurve3:Aa,QuadraticBezierCurve:vr,QuadraticBezierCurve3:yr,SplineCurve:Cr}),ha=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_r=class extends ha{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Er(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new vr(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Br(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Cr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ds(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Is=class extends _r{constructor(e){super(e),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _r().fromJSON(s))}return this}};function tf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ou(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=af(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let A=t;A<s;A+=t){let f=i[A],g=i[A+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Sr(r,o,t,a,l,c,0),o}function ou(i,e,t,n,s){let r;if(s===wf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=dh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=dh(o/n|0,i[o],i[o+1],r);return r&&Rs(r,r.next)&&(Tr(r),r=r.next),r}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rs(t,t.next)||xt(t.prev,t,t.next)===0)){if(Tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&uf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?sf(i,n,s,r):nf(i)){e.push(l.i,i.i,c.i),Tr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rf(Vi(i),e),Sr(i,e,t,n,s,r,2)):o===2&&of(i,e,t,n,s,r):Sr(Vi(i),e,t,n,s,r,1);break}}}function nf(i){let e=i.prev,t=i,n=i.next;if(xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),A=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=A&&g.y>=u&&g.y<=f&&nr(s,a,r,l,o,c,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(xt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,A=o.y,f=Math.min(a,l,c),g=Math.min(h,u,A),v=Math.max(a,l,c),p=Math.max(h,u,A),m=Mc(f,g,e,t,n),x=Mc(v,p,e,t,n),_=i.prevZ,w=i.nextZ;for(;_&&_.z>=m&&w&&w.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&nr(a,h,l,u,c,A,_.x,_.y)&&xt(_.prev,_,_.next)>=0||(_=_.prevZ,w.x>=f&&w.x<=v&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&nr(a,h,l,u,c,A,w.x,w.y)&&xt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&nr(a,h,l,u,c,A,_.x,_.y)&&xt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;w&&w.z<=x;){if(w.x>=f&&w.x<=v&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&nr(a,h,l,u,c,A,w.x,w.y)&&xt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function rf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Rs(n,s)&&lu(n,t,t.next,s)&&br(n,s)&&br(s,n)&&(e.push(n.i,t.i,s.i),Tr(t),Tr(t.next),t=i=s),t=t.next}while(t!==i);return Vi(t)}function of(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pf(o,a)){let l=cu(o,a);o=Vi(o,o.next),l=Vi(l,l.next),Sr(o,e,t,n,s,r,0),Sr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function af(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ou(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ff(c))}s.sort(lf);for(let r=0;r<s.length;r++)t=cf(s[r],t);return t}function lf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cf(i,e){let t=Af(i,e);if(!t)return e;let n=cu(t,i);return Vi(n,n.next),Vi(t,t.next)}function Af(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Rs(i,t))return t;do{if(Rs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&au(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);br(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&hf(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function hf(i,e){return xt(i.prev,i,e.prev)<0&&xt(e.next,i,i.next)<0}function uf(i,e,t,n){let s=i;do s.z===0&&(s.z=Mc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,df(s)}function df(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Mc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ff(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function au(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function nr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&au(i,e,t,n,s,r,o,a)}function pf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gf(i,e)&&(br(i,e)&&br(e,i)&&mf(i,e)&&(xt(i.prev,i,e.prev)||xt(i,e.prev,e))||Rs(i,e)&&xt(i.prev,i,i.next)>0&&xt(e.prev,e,e.next)>0)}function xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rs(i,e){return i.x===e.x&&i.y===e.y}function lu(i,e,t,n){let s=Oo(xt(i,e,t)),r=Oo(xt(i,e,n)),o=Oo(xt(t,n,i)),a=Oo(xt(t,n,e));return!!(s!==r&&o!==a||s===0&&No(i,t,e)||r===0&&No(i,n,e)||o===0&&No(t,i,n)||a===0&&No(t,e,n))}function No(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oo(i){return i>0?1:i<0?-1:0}function gf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function br(i,e){return xt(i.prev,i,i.next)<0?xt(i,e,i.next)>=0&&xt(i,i.prev,e)>=0:xt(i,e,i.prev)<0||xt(i,i.next,e)<0}function mf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cu(i,e){let t=Bc(i.i,i.x,i.y),n=Bc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function dh(i,e,t,n){let s=Bc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ec=class{static triangulate(e,t,n=2){return tf(e,t,n)}},Ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];fh(e),ph(n,e);let o=e.length;t.forEach(fh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ph(n,t[l]);let a=Ec.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function fh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ph(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Dr=class i extends et{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new U,A=new fe,f=new U,g=new U,v=new U,p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=t;x++){let _=n+x*h*s,w=Math.sin(_),C=Math.cos(_);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*w,u.y=e[E].y,u.z=e[E].x*C,o.push(u.x,u.y,u.z),A.x=x/t,A.y=E/(e.length-1),a.push(A.x,A.y);let d=l[3*E+0]*w,M=l[3*E+1],D=l[3*E+0]*C;c.push(d,M,D)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let w=_+x*e.length,C=w,E=w+e.length,d=w+e.length+1,M=w+1;r.push(C,E,M),r.push(d,M,E)}this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ui=class i extends et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,A=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let x=m*A-o;for(let _=0;_<c;_++){let w=_*u-r;g.push(w,-x,0),v.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let _=x+c*m,w=x+c*(m+1),C=x+1+c*(m+1),E=x+1+c*m;f.push(_,w,E),f.push(w,C,E)}this.setIndex(f),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ir=class i extends et{constructor(e=new Is([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(r,3)),this.setAttribute("uv",new Ie(o,2));function c(h){let u=s.length/3,A=h.extractPoints(t),f=A.shape,g=A.holes;Ms.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];Ms.isClockWise(x)===!0&&(g[p]=x.reverse())}let v=Ms.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){let x=v[p],_=x[0]+u,w=x[1]+u,C=x[2]+u;n.push(_,w,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return xf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function xf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Zn=class i extends et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,A=new U,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let x=[],_=m/n,w=o+_*a,C=e*Math.cos(w),E=Math.sqrt(e*e-C*C),d=0;m===0&&o===0?d=.5/t:m===n&&l===Math.PI&&(d=-.5/t);for(let M=0;M<=t;M++){let D=M/t,b=s+D*r;u.x=-E*Math.cos(b),u.y=C,u.z=E*Math.sin(b),g.push(u.x,u.y,u.z),A.copy(u).normalize(),v.push(A.x,A.y,A.z),p.push(D+d,1-_),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let _=h[m][x+1],w=h[m][x],C=h[m+1][x],E=h[m+1][x+1];(m!==0||o>0)&&f.push(_,w,E),(m!==n-1||l<Math.PI)&&f.push(w,C,E)}this.setIndex(f),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zi=class i extends et{constructor(e=new yr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new fe,h=new U,u=[],A=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(A,3)),this.setAttribute("uv",new Ie(f,2));function v(){for(let _=0;_<t;_++)p(_);p(r===!1?t:0),x(),m()}function p(_){h=e.getPointAt(_/t,h);let w=o.normals[_],C=o.binormals[_];for(let E=0;E<=s;E++){let d=E/s*Math.PI*2,M=Math.sin(d),D=-Math.cos(d);l.x=D*w.x+M*C.x,l.y=D*w.y+M*C.y,l.z=D*w.z+M*C.z,l.normalize(),A.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let w=1;w<=s;w++){let C=(s+1)*(_-1)+(w-1),E=(s+1)*_+(w-1),d=(s+1)*_+w,M=(s+1)*(_-1)+w;g.push(C,E,M),g.push(E,d,M)}}function x(){for(let _=0;_<=t;_++)for(let w=0;w<=s;w++)c.x=_/t,c.y=w/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new xc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(gh(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(gh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=Zi(i[t]);for(let s in n)e[s]=n[s]}return e}function gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Au={clone:Zi,merge:sn},Bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ua=class extends _t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jn=class extends Xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ta,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},da=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fa=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pa=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gc:r=e,a=2*t-n;break;case mc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gc:o=e,l=2*n-t;break;case mc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,A=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-A*p+2*A*v-A*g,x=(1+A)*p+(-1.5-2*A)*v+(-.5+A)*g+1,_=(-1-f)*p+(1.5+f)*v+.5*g,w=f*p-f*v;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+x*o[c+C]+_*o[l+C]+w*o[u+C];return r}},ga=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let A=0;A!==a;++A)r[A]=o[c+A]*u+o[l+A]*h;return r}},ma=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wa=class extends vi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*g;return r}let A=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[c+g],p=o[l+g],m=f*A+g*2,x=u[m],_=u[m+1],w=e*A+g*2,C=h[w],E=h[w+1],d=yf(n,t,x,C,s);r[g]=hu(d,v,_,E,p)}return r}};function hu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function vf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function yf(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=hu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=vf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Go(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break;case fc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Go(this.settings)&&(mh(this.settings.inTangents,e),mh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Go(this.settings)&&(wh(this.settings.inTangents,e),wh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Pe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Pe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&yd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Pe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,A=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[A+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,A=o*n;for(let f=0;f!==n;++f)t[A+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function wh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=ta;var yi=class extends vn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=rr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="color";var Ma=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Ma.prototype.ValueTypeName="number";var Ba=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Rr=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends vn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=rr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Ea.prototype.ValueTypeName="vector";var Yo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(xh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!xh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var va=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,A=c.length;u<A;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new va,Fs=class{constructor(e){this.manager=e!==void 0?e:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=new WeakMap,ya=class extends Fs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=gs.get(o);u===void 0&&(u=[],gs.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ys("img");function l(){h(),t&&t(this);let u=gs.get(this)||[];for(let A=0;A<u.length;A++){let f=u[A];f.onLoad&&f.onLoad(this)}gs.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Yo.remove(`image:${e}`);let A=gs.get(this)||[];for(let f=0;f<A.length;f++){let g=A[f];g.onError&&g.onError(u)}gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yo.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Fr=class extends Fs{constructor(e){super(e)}load(e,t,n,s){let r=new tn,o=new ya(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Qr=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ur=class extends Qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dc=new Ke,Mh=new U,Bh=new U,Ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mh),Bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ko=new U,Ho=new Yn,Hn=new U,Pr=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,Ho,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ko,Ho,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new U,Eh=new fe,vh=new fe,Yt=class extends Pr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,Eh,vh),t.subVectors(vh,Eh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wi=class extends Pr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vc=class extends Ca{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Nr=class extends et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ms=-90,ws=1,Qs=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(ms,ws,e,t);s.layers=this.layers,this.add(s);let r=new Yt(ms,ws,e,t);r.layers=this.layers,this.add(r);let o=new Yt(ms,ws,e,t);o.layers=this.layers,this.add(o);let a=new Yt(ms,ws,e,t);a.layers=this.layers,this.add(a);let l=new Yt(ms,ws,e,t);l.layers=this.layers,this.add(l);let c=new Yt(ms,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),A=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,A,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_a=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $c="\\[\\]\\.:\\/",Cf=new RegExp("["+$c+"]","g"),eA="[^"+$c+"]",_f="[^"+$c.replace("\\.","")+"]",Sf=/((?:WC+[\/:])*)/.source.replace("WC",eA),bf=/(WCOD+)?/.source.replace("WCOD",_f),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eA),Df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eA),If=new RegExp("^"+Sf+bf+Tf+Df+"$"),Rf=["material","materials","bones","map"],Vo=["__proto__","constructor","prototype"],yc=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cf,"")}static parseTrackName(e){let t=If.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vo.includes(n)||Vo.includes(t.objectIndex)||Vo.includes(s)||Vo.includes(r)){Pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=yc;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zw=new Float32Array(1);var Cc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function tA(i,e,t,n){let s=Ff(n);switch(t){case Vc:return i*e;case Qa:return i*e/s.components*s.byteLength;case Ua:return i*e/s.components*s.byteLength;case bi:return i*e*2/s.components*s.byteLength;case Pa:return i*e*2/s.components*s.byteLength;case zc:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case La:return i*e*4/s.components*s.byteLength;case Hr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:case ka:return Math.max(i,16)*Math.max(e,8)/4;case Na:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Ha:case Va:case Wa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case za:case Yr:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ll:case cl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jr:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ff(i){switch(i){case gn:case Oc:return{byteLength:1,components:1};case Ls:case Gc:case nn:return{byteLength:2,components:1};case Ra:case Fa:return{byteLength:2,components:4};case Ln:case Ia:case yn:return{byteLength:4,components:1};case kc:case Hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Uf(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,A=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:A}}function n(l,c,h){let u=c.array,A=c.updateRanges;if(i.bindBuffer(h,l),A.length===0)i.bufferSubData(h,0,u);else{A.sort(s);let f=0;for(let g=1;g<A.length;g++){let v=A[f],p=A[g];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,A[f]=p)}A.length=f+1;for(let g=0,v=A.length;g<v;g++){let p=A[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,Vf=`#ifdef USE_AOMAP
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sp=`#ifdef USE_ANISOTROPY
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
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
}`,Qp=`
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vp=`#ifdef USE_MAP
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mg=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Ng=`uniform float backgroundBlurriness;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,zg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,am=`#define TOON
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
}`,lm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,um=`uniform vec3 color;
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
}`,dm=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Pf,alphahash_pars_fragment:Lf,alphamap_fragment:Nf,alphamap_pars_fragment:Of,alphatest_fragment:Gf,alphatest_pars_fragment:kf,aomap_fragment:Hf,aomap_pars_fragment:Vf,batching_pars_vertex:zf,batching_vertex:Wf,begin_vertex:Yf,beginnormal_vertex:Jf,bsdfs:Kf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,defaultnormal_vertex:op,displacementmap_pars_vertex:ap,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:Ap,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Sp,envmap_vertex:mp,fog_vertex:wp,fog_pars_vertex:xp,fog_fragment:Mp,fog_pars_fragment:Bp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:vp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Cp,lights_pars_begin:_p,lights_toon_fragment:bp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Dp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Rp,lights_physical_pars_fragment:Fp,lights_fragment_begin:Qp,lights_fragment_maps:Up,lights_fragment_end:Pp,lightprobes_pars_fragment:Lp,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:kp,map_fragment:Hp,map_pars_fragment:Vp,map_particle_fragment:zp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:Jp,morphinstance_vertex:Kp,morphcolor_vertex:Xp,morphnormal_vertex:qp,morphtarget_pars_vertex:Zp,morphtarget_vertex:jp,normal_fragment_begin:$p,normal_fragment_maps:eg,normal_pars_fragment:tg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:ag,iridescence_pars_fragment:lg,opaque_fragment:cg,packing:Ag,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:wg,shadowmap_vertex:xg,shadowmask_pars_fragment:Mg,skinbase_vertex:Bg,skinning_pars_vertex:Eg,skinning_vertex:vg,skinnormal_vertex:yg,specularmap_fragment:Cg,specularmap_pars_fragment:_g,tonemapping_fragment:Sg,tonemapping_pars_fragment:bg,transmission_fragment:Tg,transmission_pars_fragment:Dg,uv_pars_fragment:Ig,uv_pars_vertex:Rg,uv_vertex:Fg,worldpos_vertex:Qg,background_vert:Ug,background_frag:Pg,backgroundCube_vert:Lg,backgroundCube_frag:Ng,cube_vert:Og,cube_frag:Gg,depth_vert:kg,depth_frag:Hg,distance_vert:Vg,distance_frag:zg,equirect_vert:Wg,equirect_frag:Yg,linedashed_vert:Jg,linedashed_frag:Kg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Zg,meshlambert_frag:jg,meshmatcap_vert:$g,meshmatcap_frag:em,meshnormal_vert:tm,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:om,meshtoon_vert:am,meshtoon_frag:lm,points_vert:cm,points_frag:Am,shadow_vert:hm,shadow_frag:um,sprite_vert:dm,sprite_frag:fm},Zr=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ts(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Ji});r.uniforms.tEquirect.value=t;let o=new st(s,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Jt),new Qs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ml=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new st(new Ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===di||e.mapping===Si?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=du(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wl(i,e,t){return new Zr(i,{minFilter:Xi,generateMipmaps:e,type:nn,colorSpace:ki,depthBuffer:t})}function ks(i,e,t){return new _t({name:i,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:zt,blending:Ji,depthTest:!1,depthWrite:!1})}function du(i){return ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fu(i){return ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pm=256,pu=256,gm=512,sA=class{constructor(e){this._cubeMapGenerator=new ml(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(fl(6/r),16),pm),a=Math.min(2*o,pu),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=wl(o,!1,!1),n.texture.minFilter=Jt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mm());let A=this._blurMaterial.uniforms;return A.envMap.value=u.texture,A.falloff.value=-.5/(h*h),A.level.value=Math.log2(u.width/a),A.sourceSize.value=a,A.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===di||e.mapping===Si?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fl(s),pu),gm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mm(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ve={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},ii={basic:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:sn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:sn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:sn([ve.points,ve.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:sn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:sn([ve.common,ve.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:sn([ve.sprite,ve.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:sn([ve.common,ve.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:sn([ve.lights,ve.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ii.physical={uniforms:sn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var pl={r:0,b:0,g:0},wm=new Ke,Uu=new ke;Uu.set(-1,0,0,0,1,0,0,0,1);function xm(i,e,t,n,s,r){let o=new Fe(0),a=s===!0?0:1,l,c,h=null,u=0,A=null,f=new WeakMap,g=null;function v(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture){let d=E.mapping;(d===di||d===Si||d===Gr||d===kr)&&C.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(C):E=e.get(E)}return E}function p(C){let E=C.background,d=f.get(C);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},f.set(C,d));let M=C.backgroundBlurriness;if(d.texture!==E||d.version!==E.pmremVersion||d.blurriness!==M){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new sA(i)),d.renderTarget=g.fromTexture(E,M,d.renderTarget),d.texture!==E&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),E.addEventListener("dispose",d.onTextureDispose),d.texture=E),d.version=E.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function m(C){let E=!1,d=v(C);d===null?_(o,a):d&&d.isColor&&(_(d,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(C,E){let d=v(E);d&&d.isCubeTexture?(c===void 0&&(c=new st(new Ts(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Zi(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,D,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(E.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uu),c.material.toneMapped=Ze.getTransfer(d.colorSpace)!==rt,(h!==d||u!==d.version||A!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,u=d.version,A=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new st(new ui(2,2),new _t({name:"BackgroundMaterial",uniforms:Zi(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(d.colorSpace)!==rt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||u!==d.version||A!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,u=d.version,A=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function _(C,E){C.getRGB(pl,jc(i)),t.buffers.color.setClear(pl.r,pl.g,pl.b,E,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(C,E=1){o.set(C),a=E,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,_(o,a)},render:m,addToRenderList:x,dispose:w}}function Mm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=A(null),r=s,o=!1;function a(F,P,R,L,V){let k=!1,H=u(F,L,R,P);r!==H&&(r=H,c(r.object)),k=f(F,L,R,V),k&&g(F,L,R,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,w(F,P,R,L),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,P,R,L){let V=L.wireframe===!0,k=n[P.id];k===void 0&&(k={},n[P.id]=k);let H=F.isInstancedMesh===!0?F.id:0,j=k[H];j===void 0&&(j={},k[H]=j);let K=j[R.id];K===void 0&&(K={},j[R.id]=K);let ee=K[V];return ee===void 0&&(ee=A(l()),K[V]=ee),ee}function A(F){let P=[],R=[],L=[];for(let V=0;V<t;V++)P[V]=0,R[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:L,object:F,attributes:{},index:null}}function f(F,P,R,L){let V=r.attributes,k=P.attributes,H=0,j=R.getAttributes();for(let K in j)if(j[K].location>=0){let Z=V[K],re=k[K];if(re===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(re=F.instanceColor)),Z===void 0||Z.attribute!==re||re&&Z.data!==re.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function g(F,P,R,L){let V={},k=P.attributes,H=0,j=R.getAttributes();for(let K in j)if(j[K].location>=0){let Z=k[K];Z===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor));let re={};re.attribute=Z,Z&&Z.data&&(re.data=Z.data),V[K]=re,H++}r.attributes=V,r.attributesNum=H,r.index=L}function v(){let F=r.newAttributes;for(let P=0,R=F.length;P<R;P++)F[P]=0}function p(F){m(F,0)}function m(F,P){let R=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;R[F]=1,L[F]===0&&(i.enableVertexAttribArray(F),L[F]=1),V[F]!==P&&(i.vertexAttribDivisor(F,P),V[F]=P)}function x(){let F=r.newAttributes,P=r.enabledAttributes;for(let R=0,L=P.length;R<L;R++)P[R]!==F[R]&&(i.disableVertexAttribArray(R),P[R]=0)}function _(F,P,R,L,V,k,H){H===!0?i.vertexAttribIPointer(F,P,R,V,k):i.vertexAttribPointer(F,P,R,L,V,k)}function w(F,P,R,L){v();let V=L.attributes,k=R.getAttributes(),H=P.defaultAttributeValues;for(let j in k){let K=k[j];if(K.location>=0){let ee=V[j];if(ee===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor)),ee!==void 0){let Z=ee.normalized,re=ee.itemSize,de=e.get(ee);if(de===void 0)continue;let G=de.buffer,se=de.type,Ae=de.bytesPerElement,pe=se===i.INT||se===i.UNSIGNED_INT||ee.gpuType===Ia;if(ee.isInterleavedBufferAttribute){let oe=ee.data,Ee=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,De=ee.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ce=0;Ce<K.locationSize;Ce++)m(K.location+Ce,oe.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ce=0;Ce<K.locationSize;Ce++)p(K.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Ce=0;Ce<K.locationSize;Ce++)_(K.location+Ce,re/K.locationSize,se,Z,Ee*Ae,(De+re/K.locationSize*Ce)*Ae,pe)}else{if(ee.isInstancedBufferAttribute){for(let oe=0;oe<K.locationSize;oe++)m(K.location+oe,ee.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let oe=0;oe<K.locationSize;oe++)p(K.location+oe);i.bindBuffer(i.ARRAY_BUFFER,G);for(let oe=0;oe<K.locationSize;oe++)_(K.location+oe,re/K.locationSize,se,Z,re*Ae,re/K.locationSize*oe*Ae,pe)}}else if(H!==void 0){let Z=H[j];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(K.location,Z);break;case 3:i.vertexAttrib3fv(K.location,Z);break;case 4:i.vertexAttrib4fv(K.location,Z);break;default:i.vertexAttrib1fv(K.location,Z)}}}}x()}function C(){D();for(let F in n){let P=n[F];for(let R in P){let L=P[R];for(let V in L){let k=L[V];for(let H in k)h(k[H].object),delete k[H];delete L[V]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let P=n[F.id];for(let R in P){let L=P[R];for(let V in L){let k=L[V];for(let H in k)h(k[H].object),delete k[H];delete L[V]}}delete n[F.id]}function d(F){for(let P in n){let R=n[P];for(let L in R){let V=R[L];if(V[F.id]===void 0)continue;let k=V[F.id];for(let H in k)h(k[H].object),delete k[H];delete V[F.id]}}}function M(F){for(let P in n){let R=n[P],L=F.isInstancedMesh===!0?F.id:0,V=R[L];if(V!==void 0){for(let k in V){let H=V[k];for(let j in H)h(H[j].object),delete H[j];delete V[k]}delete R[L],Object.keys(R).length===0&&delete n[P]}}}function D(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Bm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let A=0;for(let f=0;f<h;f++)A+=c[f];t.update(A,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Em(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==Nn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let M=d===nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==gn&&d!==yn&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),A=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:A,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:w,maxSamples:C,samples:E}}function vm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Mn,a=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,A){let f=u.length!==0||A||n!==0||s;return s=A,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,A){t=h(u,A,0)},this.setState=function(u,A,f){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,_=x*4,w=m.clippingState||null;l.value=w,w=h(g,A,_,f);for(let C=0;C!==_;++C)w[C]=t[C];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,A,f,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,x=A.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,w=f;_!==v;++_,w+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var gu=256,ym=3,Cm=20,Pu=256,Lu=16,_m=3,Sm=new U,bm=new Fe,Gs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ml(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Sm}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,A=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(bm));let p=new Qs(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=A,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gu,fl(e))}_fromTexture(e,t){e.mapping===di||e.mapping===Si?this._setSize(e.image.length===0?gu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wl(e,!1,!1),n=Math.log2(e)-ym;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tm(),this._integrationMaterial=Dm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-_m)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Pu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Im());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Tm(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pu}u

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
	`)}function Dm(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lu}},`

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
	`)}function Im(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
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
	`)}function Rm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(A,f=!1){return A==null?null:f?o(A):r(A)}function r(A){if(A&&A.isTexture){let f=A.mapping;if(f===Gr||f===kr)if(e.has(A)){let g=e.get(A).texture;return a(g,A.mapping)}else{let g=A.image;if(g&&g.height>0){let v=new Zr(g.height);return v.fromEquirectangularTexture(i,A),e.set(A,v),A.addEventListener("dispose",c),a(v.texture,A.mapping)}else return null}}return A}function o(A){if(A&&A.isTexture&&A.isPMREMTexture!==!0){let f=A.mapping,g=f===Gr||f===kr,v=f===di||f===Si;if(g||v){let p=t.get(A),m=p!==void 0?p.texture.pmremVersion:0;if(A.isRenderTargetTexture&&A.pmremVersion!==m)return n===null&&(n=new Gs(i)),p=g?n.fromEquirectangular(A,p):n.fromCubemap(A,p),p.texture.pmremVersion=A.pmremVersion,t.set(A,p),p.texture;if(p!==void 0)return p.texture;{let x=A.image;return g&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Gs(i)),p=g?n.fromEquirectangular(A):n.fromCubemap(A),p.texture.pmremVersion=A.pmremVersion,t.set(A,p),A.addEventListener("dispose",h),p.texture):null}}}return A}function a(A,f){return f===Gr?A.mapping=di:f===kr&&(A.mapping=Si),A}function l(A){let f=0,g=6;for(let v=0;v<g;v++)A[v]!==void 0&&f++;return f===g}function c(A){let f=A.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(A){let f=A.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Fm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vn("WebGLRenderer: "+n+" extension not supported."),s}}}function Qm(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=v!==null?v.count:p.count-1,_=p.count>=65535?ur:hr,w=new _(Math.ceil(x/3)*6,1),C=w.array;if(v!==null){let d=v.array;m=v.version;for(let M=0,D=0;M<x;M+=3){let b=d[M+0],F=d[M+1],P=d[M+2];C[D++]=b,C[D++]=F,C[D++]=F,C[D++]=P,C[D++]=P,C[D++]=b}}else{m=p.version;for(let d=0,M=0;d<x;d+=3){let D=d+0,b=d+1,F=d+2;C[M++]=D,C[M++]=b,C[M++]=b,C[M++]=F,C[M++]=F,C[M++]=D}}w.version=m;let E=r.get(g);E&&e.remove(E),r.set(g,w)}function A(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:A,dispose:f}}function Um(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,A){i.drawElements(n,A,r,u*o),t.update(A,n,1)}function c(u,A,f){f!==0&&(i.drawElementsInstanced(n,A,r,u*o,f),t.update(A,n,f))}function h(u,A,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,A,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=A[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Pm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Pe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lm(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,A=n.get(a);if(A===void 0||A.count!==u){let D=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",D)};A!==void 0&&A.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let w=a.attributes.position.count*_,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let E=new Float32Array(w*C*4*u),d=new ar(E,w,C,u);d.type=yn,d.needsUpdate=!0;let M=_*4;for(let b=0;b<u;b++){let F=p[b],P=m[b],R=x[b],L=w*C*4*b;for(let V=0;V<F.count;V++){let k=V*M;f===!0&&(s.fromBufferAttribute(F,V),E[L+k+0]=s.x,E[L+k+1]=s.y,E[L+k+2]=s.z,E[L+k+3]=0),g===!0&&(s.fromBufferAttribute(P,V),E[L+k+4]=s.x,E[L+k+5]=s.y,E[L+k+6]=s.z,E[L+k+7]=0),v===!0&&(s.fromBufferAttribute(R,V),E[L+k+8]=s.x,E[L+k+9]=s.y,E[L+k+10]=s.z,E[L+k+11]=R.itemSize===4?s.w:1)}}A={count:u,texture:d,size:new fe(w,C)},n.set(a,A),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",A.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",A.size)}return{update:r}}function Nm(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,A=e.get(c,u);if(r.get(A)!==h&&(e.update(A),r.set(A,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return A}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Om={[Dc]:"LINEAR_TONE_MAPPING",[Ic]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function Gm(i,e,t,n,s,r){let o=new Vt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new et;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let u=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),A=new st(h,u),f=new Wi(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,x=null,_=[],w=!1,C=performance.now();this.setSize=function(E,d){o.setSize(E,d),a!==null&&a.setSize(E,d),l!==null&&l.setSize(E,d);for(let M=0;M<_.length;M++){let D=_[M];D.setSize&&D.setSize(E,d)}},this.setEffects=function(E){_=E,w=_.length>0&&_[0].isRenderPass===!0;let d=o.width,M=o.height;_.length>0&&a===null&&(a=new Vt(d,M,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(d,M,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&_.some(b=>b.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new hi(d,M),r===!0&&(c.format=ti,c.type=qi)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let b=0;b<_.length;b++){let F=_[b];F.setSize&&F.setSize(d,M),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(E,d){if(p||E.toneMapping===ei&&_.length===0)return!1;if(x=d,d!==null){let M=d.width,D=d.height;(o.width!==M||o.height!==D)&&this.setSize(M,D)}return w===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=ei,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=m,p=!0;let d=performance.now(),M=(d-C)/1e3;C=d;let D=o,b=a;for(let F=0;F<_.length;F++){let P=_[F];P.enabled!==!1&&(P.render(E,b,D,M),P.needsSwap!==!1&&(D=b,b=b===a?l:a))}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,u.defines={},Ze.getTransfer(g)===rt&&(u.defines.SRGB_TRANSFER="");let F=Om[v];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(x),E.render(A,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Nu=new tn,Ou=new hi(1,1),Gu=new wr(1),ku=new ar,Hu=new ra,Vu=new gr,mu=[],wu=[],xu=new Float32Array(16),Mu=new Float32Array(9),Bu=new Float32Array(4);function Hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ml(i,e){let t=wu[e];t===void 0&&(t=new Int32Array(e),wu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function km(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function Wm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ut(t,n))return;Bu.set(n),i.uniformMatrix2fv(this.addr,!1,Bu),Pt(t,n)}}function Ym(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ut(t,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),Pt(t,n)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ut(t,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),Pt(t,n)}}function Km(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function Bl(i){return i.version===0&&(i.compareFunction=Jc,i.needsUpdate=!0),i}function n0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bl(Ou):r=Nu,t.setTexture2D(e||r,s)}function i0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hu,s)}function s0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bl(Gu):r=Vu,t.setTextureCube(e||r,s)}function r0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ku,s)}function o0(i){switch(i){case 5126:return km;case 35664:return Hm;case 35665:return Vm;case 35666:return zm;case 35674:return Wm;case 35675:return Ym;case 35676:return Jm;case 5124:case 35670:return Km;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Zm;case 5125:return jm;case 36294:return $m;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}function a0(i,e){i.uniform1fv(this.addr,e)}function l0(i,e){let t=Hs(e,this.size,2);i.uniform2fv(this.addr,t)}function c0(i,e){let t=Hs(e,this.size,3);i.uniform3fv(this.addr,t)}function A0(i,e){let t=Hs(e,this.size,4);i.uniform4fv(this.addr,t)}function h0(i,e){let t=Hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u0(i,e){let t=Hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d0(i,e){let t=Hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f0(i,e){i.uniform1iv(this.addr,e)}function p0(i,e){i.uniform2iv(this.addr,e)}function g0(i,e){i.uniform3iv(this.addr,e)}function m0(i,e){i.uniform4iv(this.addr,e)}function w0(i,e){i.uniform1uiv(this.addr,e)}function x0(i,e){i.uniform2uiv(this.addr,e)}function M0(i,e){i.uniform3uiv(this.addr,e)}function B0(i,e){i.uniform4uiv(this.addr,e)}function E0(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bl(Ou):o=Nu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function v0(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hu,r[o])}function y0(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bl(Gu):o=Vu;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function C0(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ku,r[o])}function _0(i){switch(i){case 5126:return a0;case 35664:return l0;case 35665:return c0;case 35666:return A0;case 35674:return h0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return g0;case 35669:case 35673:return m0;case 5125:return w0;case 36294:return x0;case 36295:return M0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return C0}}var rA=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o0(t.type)}},oA=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_0(t.type)}},aA=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},nA=/(\w+)(\])?(\[|\.)?/g;function Eu(i,e){i.seq.push(e),i.map[e.id]=e}function S0(i,e,t){let n=i.name,s=n.length;for(nA.lastIndex=0;;){let r=nA.exec(n),o=nA.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Eu(t,c===void 0?new rA(a,i,e):new oA(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new aA(a),Eu(t,u)),t=u}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);S0(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var b0=37297,T0=0;function D0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var yu=new ke;function I0(i){Ze._getMatrix(yu,Ze.workingColorSpace,i);let e=`mat3( ${yu.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case or:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+D0(i.getShaderSource(e),a)}else return r}function R0(i,e){let t=I0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F0={[Dc]:"Linear",[Ic]:"Reinhard",[Rc]:"Cineon",[Fc]:"ACESFilmic",[Uc]:"AgX",[Pc]:"Neutral",[Qc]:"Custom"};function Q0(i,e){let t=F0[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gl=new U;function U0(){Ze.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),e=gl.y.toFixed(4),t=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function L0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function N0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function qr(i){return i!==""}function _u(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Su(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O0=/^[ \t]*#include +<([\w\d./]+)>/gm;function lA(i){return i.replace(O0,G0)}function G0(i,e){let t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lA(t)}var k0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(i){return i.replace(k0,H0)}function H0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var V0={[Yi]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function z0(i){return V0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W0={[Si]:"ENVMAP_MODE_REFRACTION"};function Y0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J0={[Ta]:"ENVMAP_BLENDING_MULTIPLY",[Vh]:"ENVMAP_BLENDING_MIX",[zh]:"ENVMAP_BLENDING_ADD"};function K0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":J0[i.combine]||"ENVMAP_BLENDING_NONE"}function X0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=z0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Y0(t),u=K0(t),A=P0(t),f=L0(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qr).join(`
`),p.length>0&&(p+=`
`)):(v=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),p=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?He.tonemapping_pars_fragment:"",t.toneMapping!==ei?Q0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,R0("linearToOutputTexel",t.outputColorSpace),U0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),o=lA(o),o=_u(o,t),o=Su(o,t),a=lA(a),a=_u(a,t),a=Su(a,t),o=bu(o),a=bu(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+v+o,_=m+p+a,w=vu(s,s.VERTEX_SHADER,x),C=vu(s,s.FRAGMENT_SHADER,_);s.attachShader(g,w),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(b){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(w)||"",R=s.getShaderInfoLog(C)||"",L=F.trim(),V=P.trim(),k=R.trim(),H=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,C);else{let K=Cu(s,w,"vertex"),ee=Cu(s,C,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+K+`
`+ee)}else L!==""?Le("WebGLProgram: Program Info Log:",L):(V===""||k==="")&&(j=!1);j&&(b.diagnostics={runnable:H,programLog:L,vertexShader:{log:V,prefix:v},fragmentShader:{log:k,prefix:p}})}s.deleteShader(w),s.deleteShader(C),d=new Os(s,g),M=N0(s,g)}let d;this.getUniforms=function(){return d===void 0&&E(this),d};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,b0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=C,this}var q0=0,cA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new AA(e),t.set(e,n)),n}},AA=class{constructor(e){this.id=q0++,this.code=e,this.usedTimes=0}};function Z0(i){return i===bi||i===Yr||i===Jr}function j0(i,e,t,n,s,r){let o=new lr,a=new cA,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return l.add(d),d===0?"uv":`uv${d}`}function g(d,M,D,b,F,P){let R=b.fog,L=F.geometry,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?b.environment:null,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,H=e.get(d.envMap||V,k),j=A[d.type],K=n.precision;d.precision!==null&&(K=n.getMaxPrecision(d.precision),K!==d.precision&&Le("WebGLProgram.getParameters:",d.precision,"not supported, using",K,"instead."));let ee=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=ee!==void 0?ee.length:0,re=0;L.morphAttributes.position!==void 0&&(re=1),L.morphAttributes.normal!==void 0&&(re=2),L.morphAttributes.color!==void 0&&(re=3);let de,G,se,Ae;if(j){let Be=ii[j];de=Be.vertexShader,G=Be.fragmentShader}else{de=d.vertexShader,G=d.fragmentShader;let Be=a.getVertexShaderStage(d),We=a.getFragmentShaderStage(d);a.update(d,Be,We),se=Be.id,Ae=We.id}let pe=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Ee=F.isInstancedMesh===!0,De=F.isBatchedMesh===!0,Ce=!!d.map,Ve=!!d.matcap,Xe=!!H,Ne=Xe&&H.isPMREMTexture===!0,ft=!!d.aoMap,tt=!!d.lightMap,yt=!!d.bumpMap&&d.wireframe===!1,nt=!!d.normalMap,Gt=!!d.displacementMap,Tt=!!d.emissiveMap,qt=!!d.metalnessMap,an=!!d.roughnessMap,ln=d.anisotropy>0,N=d.clearcoat>0,cn=d.diffuseRoughness>0,lt=d.dispersion>0,ct=d.retroreflectivity>0,ue=d.iridescence>0,Bt=d.sheen>0,Qe=d.transmission>0,Oe=ln&&!!d.anisotropyMap,S=N&&!!d.clearcoatMap,B=N&&!!d.clearcoatNormalMap,I=N&&!!d.clearcoatRoughnessMap,O=cn&&!!d.diffuseRoughnessMap,z=ue&&!!d.iridescenceMap,ne=ue&&!!d.iridescenceThicknessMap,ie=Bt&&!!d.sheenColorMap,W=Bt&&!!d.sheenRoughnessMap,X=!!d.specularMap,ce=!!d.specularColorMap,xe=!!d.specularIntensityMap,T=Qe&&!!d.transmissionMap,$=Qe&&!!d.thicknessMap,ae=!!d.gradientMap,he=!!d.alphaMap,we=d.alphaTest>0,Me=!!d.alphaHash,Ue=!!d.extensions,le=ei;d.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(le=i.toneMapping);let ze=Ne?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Te={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:de,fragmentShader:G,defines:d.defines,customVertexShaderID:se,customFragmentShaderID:Ae,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:K,batching:De,batchingColor:De&&F._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&F.instanceColor!==null,instancingMorph:Ee&&F.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ce,matcap:Ve,envMap:Xe,envMapMode:Xe&&H.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?ze.length-1:null,envMapSize:Ne?ze[0].width:null,aoMap:ft,lightMap:tt,bumpMap:yt,normalMap:nt,displacementMap:Gt,emissiveMap:Tt,normalMapObjectSpace:nt&&d.normalMapType===Jh,normalMapTangentSpace:nt&&d.normalMapType===Kr,packedNormalMap:nt&&d.normalMapType===Kr&&Z0(d.normalMap.format),metalnessMap:qt,roughnessMap:an,anisotropy:ln,anisotropyMap:Oe,clearcoat:N,clearcoatMap:S,clearcoatNormalMap:B,clearcoatRoughnessMap:I,diffuseRoughness:cn,diffuseRoughnessMap:O,dispersion:lt,retroreflection:ct,iridescence:ue,iridescenceMap:z,iridescenceThicknessMap:ne,sheen:Bt,sheenColorMap:ie,sheenRoughnessMap:W,specularMap:X,specularColorMap:ce,specularIntensityMap:xe,transmission:Qe,transmissionMap:T,thicknessMap:$,gradientMap:ae,opaque:d.transparent===!1&&d.blending===Ps&&d.alphaToCoverage===!1,alphaMap:he,alphaTest:we,alphaHash:Me,combine:d.combine,mapUv:Ce&&f(d.map.channel),aoMapUv:ft&&f(d.aoMap.channel),lightMapUv:tt&&f(d.lightMap.channel),bumpMapUv:yt&&f(d.bumpMap.channel),normalMapUv:nt&&f(d.normalMap.channel),displacementMapUv:Gt&&f(d.displacementMap.channel),emissiveMapUv:Tt&&f(d.emissiveMap.channel),metalnessMapUv:qt&&f(d.metalnessMap.channel),roughnessMapUv:an&&f(d.roughnessMap.channel),anisotropyMapUv:Oe&&f(d.anisotropyMap.channel),clearcoatMapUv:S&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:B&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:O&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:z&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:W&&f(d.sheenRoughnessMap.channel),specularMapUv:X&&f(d.specularMap.channel),specularColorMapUv:ce&&f(d.specularColorMap.channel),specularIntensityMapUv:xe&&f(d.specularIntensityMap.channel),transmissionMapUv:T&&f(d.transmissionMap.channel),thicknessMapUv:$&&f(d.thicknessMap.channel),alphaMapUv:he&&f(d.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(nt||ln),vertexNormals:!!L.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(Ce||he),fog:!!R,useFog:d.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||L.attributes.normal===void 0&&nt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ce&&d.map.isVideoTexture===!0&&Ze.getTransfer(d.map.colorSpace)===rt,decodeVideoTextureEmissive:Tt&&d.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(d.emissiveMap.colorSpace)===rt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===mt,flipSided:d.side===zt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ue&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&d.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function v(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)M.push(D),M.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(p(M,d),m(M,d)),M.push(d.customProgramCacheKey),M.join()}function p(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function m(d,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function x(d){let M=A[d.type],D;if(M){let b=ii[M];D=Au.clone(b.uniforms)}else D=d.uniforms;return D}function _(d,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new X0(i,M,d,s),c.push(D),h.set(M,D)),D}function w(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function C(d){a.remove(d)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:E}}function $0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ew(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Du(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Iu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(A){let f=0;return A.isInstancedMesh&&(f+=2),A.isSkinnedMesh&&(f+=1),f}function a(A,f,g,v,p,m){let x=i[e];return x===void 0?(x={id:A.id,object:A,geometry:f,material:g,materialVariant:o(A),groupOrder:v,renderOrder:A.renderOrder,z:p,group:m},i[e]=x):(x.id=A.id,x.object=A,x.geometry=f,x.material=g,x.materialVariant=o(A),x.groupOrder=v,x.renderOrder=A.renderOrder,x.z=p,x.group=m),e++,x}function l(A,f,g,v,p,m,x){x.reversedDepth===!0&&(p=-p);let _=a(A,f,g,v,p,m);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(A,f,g,v,p,m){let x=a(A,f,g,v,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(A,f){t.length>1&&t.sort(A||ew),n.length>1&&n.sort(f||Du),s.length>1&&s.sort(f||Du)}function u(){for(let A=e,f=i.length;A<f;A++){let g=i[A];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function tw(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Iu,i.set(n,[o])):s>=r.length?(o=new Iu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function nw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Fe};break;case"SpotLight":t={position:new U,direction:new U,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function iw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var sw=0;function rw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ow(i){let e=new nw,t=iw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Ke,o=new Ke;function a(c){let h=0,u=0,A=0,f=0,g=0,v=0,p=0,m=0,x=0,_=0,w=0,C=0,E=0,d=0,M=0,D=0;c.sort(rw);for(let F=0,P=c.length;F<P;F++){let R=c[F],L=R.color,V=R.intensity,k=R.distance,H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===bi?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=L.r*V,u+=L.g*V,A+=L.b*V;else if(R.isSunLight){let j=e.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,ee=t.get(R);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=H;let Z=K.getViewportCount();for(let re=0;re<Z;re++)n.sunShadowMatrix[v+re]=K.getMatrix(re),n.sunShadowCascade[v+re]=K._cascadeData[re];v+=Z,g++}n.sun[f]=j,f++}else if(R.isDirectionalLight){let j=e.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,ee=t.get(R);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=R.shadow.matrix,C++}n.directional[p]=j,p++}else if(R.isSpotLight){let j=e.get(R);j.position.setFromMatrixPosition(R.matrixWorld),j.color.copy(L).multiplyScalar(V),j.distance=k,j.coneCos=Math.cos(R.angle),j.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),j.decay=R.decay,n.spot[x]=j;let K=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,K.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[x]=K.matrix,R.castShadow){let ee=t.get(R);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.spotShadow[x]=ee,n.spotShadowMap[x]=H,d++}x++}else if(R.isRectAreaLight){let j=e.get(R);j.color.copy(L).multiplyScalar(V),j.halfWidth.set(R.width*.5,0,0),j.halfHeight.set(0,R.height*.5,0),n.rectArea[_]=j,_++}else if(R.isPointLight){let j=e.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),j.distance=R.distance,j.decay=R.decay,R.castShadow){let K=R.shadow,ee=t.get(R);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,ee.shadowCameraNear=K.camera.near,ee.shadowCameraFar=K.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,E++}n.point[m]=j,m++}else if(R.isHemisphereLight){let j=e.get(R);j.skyColor.copy(R.color).multiplyScalar(V),j.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[w]=j,w++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=A;let b=n.hash;(b.sunLength!==f||b.directionalLength!==p||b.pointLength!==m||b.spotLength!==x||b.rectAreaLength!==_||b.hemiLength!==w||b.numSunShadows!==g||b.numDirectionalShadows!==C||b.numPointShadows!==E||b.numSpotShadows!==d||b.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=_,n.point.length=m,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,b.sunLength=f,b.directionalLength=p,b.pointLength=m,b.spotLength=x,b.rectAreaLength=_,b.hemiLength=w,b.numSunShadows=g,b.numDirectionalShadows=C,b.numPointShadows=E,b.numSpotShadows=d,b.numSpotMaps=M,n.version=sw++)}function l(c,h){let u=0,A=0,f=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let w=c[x];if(w.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),u++}else if(w.isDirectionalLight){let C=n.directional[A];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),A++}else if(w.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),g++}else if(w.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Ru(i){let e=new ow(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,A)=>u.priority-A.priority||u.id-A.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function aw(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ru(i),e.set(s,[a])):r>=o.length?(a=new Ru(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var lw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cw=`uniform sampler2D shadow_pass;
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
}`,Aw=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],hw=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Fu=new Ke,Xr=new U,iA=new U;function uw(i,e,t){let n=new Ei,s=new fe,r=new fe,o=new ot,a=new da,l=new fa,c={},h=t.maxTextureSize,u={[$n]:zt,[zt]:$n,[mt]:mt},A=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:lw,fragmentShader:cw}),f=A.clone();f.defines.HORIZONTAL_PASS=1;let g=new et;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new st(g,A),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yi;let m=this.type;this.render=function(E,d,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===_h&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yi);let D=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ji),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=m!==this.type;R&&d.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=E.length;L<V;L++){let k=E[L],H=k.shadow;if(H===void 0){Le("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||R===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Us){if(k.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Vt(s.x,s.y,{format:bi,type:nn,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new hi(s.x,s.y,yn),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=zn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Mt,H.map.depthTexture.magFilter=Mt}else k.isPointLight?(H.map=new Zr(s.x),H.map.depthTexture=new wr(s.x,Ln)):(H.map=new Vt(s.x,s.y),H.map.depthTexture=new hi(s.x,s.y,Ln)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=zn,this.type===Yi?(H.map.depthTexture.compareFunction=K?Yc:Wc,H.map.depthTexture.minFilter=Jt,H.map.depthTexture.magFilter=Jt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Mt,H.map.depthTexture.magFilter=Mt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();k.isPointLight!==!0&&H.updateMatrices(k,M);let Z=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let re=0;re<ee;re++){let de=H.getCamera(re);if(k.isPointLight){let G=H.camera,se=H.matrix,Ae=k.distance||G.far;Ae!==G.far&&(G.far=Ae,G.updateProjectionMatrix()),Xr.setFromMatrixPosition(k.matrixWorld),G.position.copy(Xr),iA.copy(G.position),iA.add(Aw[re]),G.up.copy(hw[re]),G.lookAt(iA),G.updateMatrixWorld(),se.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Fu.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Fu,G.coordinateSystem,G.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,re),i.clear();else{re===0&&(i.setRenderTarget(H.map),i.clear());let G=H.getViewport(re);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),P.viewport(o)}n=H.getFrustum(re),w(d,M,de,k,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Us&&x(H,M),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,b,F)};function x(E,d){let M=e.update(v);A.defines.VSM_SAMPLES!==E.blurSamples&&(A.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,A.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Vt(s.x,s.y,{format:bi,type:nn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),A.uniforms.shadow_pass.value=E.map.depthTexture,A.uniforms.resolution.value.set(E.map.width,E.map.height),A.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(d,null,M,A,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(d,null,M,f,v,null)}function _(E,d,M,D){let b=null,F=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)b=F;else if(b=M.isPointLight===!0?l:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let P=b.uuid,R=d.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let V=L[R];V===void 0&&(V=b.clone(),L[R]=V,d.addEventListener("dispose",C)),b=V}if(b.visible=d.visible,b.wireframe=d.wireframe,D===Us?b.side=d.shadowSide!==null?d.shadowSide:d.side:b.side=d.shadowSide!==null?d.shadowSide:u[d.side],b.alphaMap=d.alphaMap,b.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,b.map=d.map,b.clipShadows=d.clipShadows,b.clippingPlanes=d.clippingPlanes,b.clipIntersection=d.clipIntersection,b.displacementMap=d.displacementMap,b.displacementScale=d.displacementScale,b.displacementBias=d.displacementBias,b.wireframeLinewidth=d.wireframeLinewidth,b.linewidth=d.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=i.properties.get(b);P.light=M}return b}function w(E,d,M,D,b,F){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Us)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let L=e.update(E),V=E.material;if(Array.isArray(V)){let k=L.groups;for(let H=0,j=k.length;H<j;H++){let K=k[H],ee=V[K.materialIndex];if(ee&&ee.visible){let Z=_(E,ee,D,F);E.onBeforeShadow(i,E,d,M,L,Z,K),i.renderBufferDirect(M,null,L,Z,E,K),E.onAfterShadow(i,E,d,M,L,Z,K)}}}else if(V.visible){let k=_(E,V,D,F);E.onBeforeShadow(i,E,d,M,L,k,null),i.renderBufferDirect(M,null,L,k,E,null),E.onAfterShadow(i,E,d,M,L,k,null)}}let R=E.children;for(let L=0,V=R.length;L<V;L++)w(R[L],d,M,D,b,F)}function C(E){E.target.removeEventListener("dispose",C);for(let M in c){let D=c[M],b=E.target.uuid;b in D&&(D[b].dispose(),delete D[b])}}}function dw(i,e){function t(){let T=!1,$=new ot,ae=null,he=new ot(0,0,0,0);return{setMask:function(we){ae!==we&&!T&&(i.colorMask(we,we,we,we),ae=we)},setLocked:function(we){T=we},setClear:function(we,Me,Ue,le,ze){ze===!0&&(we*=le,Me*=le,Ue*=le),$.set(we,Me,Ue,le),he.equals($)===!1&&(i.clearColor(we,Me,Ue,le),he.copy($))},reset:function(){T=!1,ae=null,he.set(-1,0,0,0)}}}function n(){let T=!1,$=!1,ae=null,he=null,we=null;return{setReversed:function(Me){if($!==Me){let Ue=e.get("EXT_clip_control");Me?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),$=Me;let le=we;we=null,this.setClear(le)}},getReversed:function(){return $},setTest:function(Me){Me?oe(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(Me){ae!==Me&&!T&&(i.depthMask(Me),ae=Me)},setFunc:function(Me){if($&&(Me=su[Me]),he!==Me){switch(Me){case Jo:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Me}},setLocked:function(Me){T=Me},setClear:function(Me){we!==Me&&(we=Me,$&&(Me=1-Me),i.clearDepth(Me))},reset:function(){T=!1,ae=null,he=null,we=null,$=!1}}}function s(){let T=!1,$=null,ae=null,he=null,we=null,Me=null,Ue=null,le=null,ze=null;return{setTest:function(Te){T||(Te?oe(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Te){$!==Te&&!T&&(i.stencilMask(Te),$=Te)},setFunc:function(Te,Be,We){(ae!==Te||he!==Be||we!==We)&&(i.stencilFunc(Te,Be,We),ae=Te,he=Be,we=We)},setOp:function(Te,Be,We){(Me!==Te||Ue!==Be||le!==We)&&(i.stencilOp(Te,Be,We),Me=Te,Ue=Be,le=We)},setLocked:function(Te){T=Te},setClear:function(Te){ze!==Te&&(i.clearStencil(Te),ze=Te)},reset:function(){T=!1,$=null,ae=null,he=null,we=null,Me=null,Ue=null,le=null,ze=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},A={},f=new WeakMap,g=[],v=null,p=!1,m=null,x=null,_=null,w=null,C=null,E=null,d=null,M=new Fe(0,0,0),D=0,b=!1,F=null,P=null,R=null,L=null,V=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=j>=2);let ee=null,Z={},re=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),G=new ot().fromArray(re),se=new ot().fromArray(de);function Ae(T,$,ae,he){let we=new Uint8Array(4),Me=i.createTexture();i.bindTexture(T,Me),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<ae;Ue++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D($+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Me}let pe={};pe[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(Bs),nt(!1),Gt(_c),oe(i.CULL_FACE),tt(Ji);function oe(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function Ee(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function De(T,$){return T===i.FRAMEBUFFER?A[i.DRAW_FRAMEBUFFER]===$&&A[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),A[i.DRAW_FRAMEBUFFER]=$,A[i.READ_FRAMEBUFFER]=$,!0):A[T]===$?!1:(i.bindFramebuffer(T,$),A[T]=$,!0)}function Ce(T){return T===i.FRAMEBUFFER&&(T=i.DRAW_FRAMEBUFFER),A[T]||null}function Ve(T,$){let ae=g,he=!1;if(T){ae=f.get($),ae===void 0&&(ae=[],f.set($,ae));let we=T.textures;if(ae.length!==we.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Ue=we.length;Me<Ue;Me++)ae[Me]=i.COLOR_ATTACHMENT0+Me;ae.length=we.length,he=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,he=!0);he&&i.drawBuffers(ae)}function Xe(T){return v!==T?(i.useProgram(T),v=T,!0):!1}let Ne={[Ki]:i.FUNC_ADD,[Sh]:i.FUNC_SUBTRACT,[bh]:i.FUNC_REVERSE_SUBTRACT};Ne[Th]=i.MIN,Ne[Dh]=i.MAX;let ft={[Ih]:i.ZERO,[ba]:i.ONE,[Rh]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[Nh]:i.SRC_ALPHA_SATURATE,[Ph]:i.DST_COLOR,[Qh]:i.DST_ALPHA,[Fh]:i.ONE_MINUS_SRC_COLOR,[Or]:i.ONE_MINUS_SRC_ALPHA,[Lh]:i.ONE_MINUS_DST_COLOR,[Uh]:i.ONE_MINUS_DST_ALPHA,[Oh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(T,$,ae,he,we,Me,Ue,le,ze,Te){if(T===Ji){p===!0&&(Ee(i.BLEND),p=!1);return}if(p===!1&&(oe(i.BLEND),p=!0),T!==Sa){if(T!==m||Te!==b){if((x!==Ki||C!==Ki)&&(i.blendEquation(i.FUNC_ADD),x=Ki,C=Ki),Te)switch(T){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",T);break}else switch(T){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sc:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",T);break}_=null,w=null,E=null,d=null,M.set(0,0,0),D=0,m=T,b=Te}return}we=we||$,Me=Me||ae,Ue=Ue||he,($!==x||we!==C)&&(i.blendEquationSeparate(Ne[$],Ne[we]),x=$,C=we),(ae!==_||he!==w||Me!==E||Ue!==d)&&(i.blendFuncSeparate(ft[ae],ft[he],ft[Me],ft[Ue]),_=ae,w=he,E=Me,d=Ue),(le.equals(M)===!1||ze!==D)&&(i.blendColor(le.r,le.g,le.b,ze),M.copy(le),D=ze),m=T,b=!1}function yt(T,$){T.side===mt?Ee(i.CULL_FACE):oe(i.CULL_FACE);let ae=T.side===zt;$&&(ae=!ae),nt(ae),T.blending===Ps&&T.transparent===!1?tt(Ji):tt(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let he=T.stencilWrite;a.setTest(he),he&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),qt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(T){F!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),F=T)}function Gt(T){T!==yh?(oe(i.CULL_FACE),T!==P&&(T===_c?i.cullFace(i.BACK):T===Ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),P=T}function Tt(T){T!==R&&(H&&i.lineWidth(T),R=T)}function qt(T,$,ae){T?(oe(i.POLYGON_OFFSET_FILL),(L!==$||V!==ae)&&(L=$,V=ae,o.getReversed()&&($=-$,ae=-ae),i.polygonOffset($,ae))):Ee(i.POLYGON_OFFSET_FILL)}function an(T){T?oe(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function ln(T){T===void 0&&(T=i.TEXTURE0+k-1),ee!==T&&(i.activeTexture(T),ee=T)}function N(T,$,ae){ae===void 0&&(ee===null?ae=i.TEXTURE0+k-1:ae=ee);let he=Z[ae];he===void 0&&(he={type:void 0,texture:void 0},Z[ae]=he),(he.type!==T||he.texture!==$)&&(ee!==ae&&(i.activeTexture(ae),ee=ae),i.bindTexture(T,$||pe[T]),he.type=T,he.texture=$)}function cn(){let T=Z[ee];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(T){Pe("WebGLState:",T)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(T){Pe("WebGLState:",T)}}function ue(){try{i.texSubImage2D(...arguments)}catch(T){Pe("WebGLState:",T)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(T){Pe("WebGLState:",T)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(T){Pe("WebGLState:",T)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(T){Pe("WebGLState:",T)}}function S(){try{i.texStorage2D(...arguments)}catch(T){Pe("WebGLState:",T)}}function B(){try{i.texStorage3D(...arguments)}catch(T){Pe("WebGLState:",T)}}function I(){try{i.texImage2D(...arguments)}catch(T){Pe("WebGLState:",T)}}function O(){try{i.texImage3D(...arguments)}catch(T){Pe("WebGLState:",T)}}function z(T){return u[T]!==void 0?u[T]:i.getParameter(T)}function ne(T,$){u[T]!==$&&(i.pixelStorei(T,$),u[T]=$)}function ie(T){G.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),G.copy(T))}function W(T){se.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),se.copy(T))}function X(T,$){let ae=c.get($);ae===void 0&&(ae=new WeakMap,c.set($,ae));let he=ae.get(T);he===void 0&&(he=i.getUniformBlockIndex($,T.name),i.uniformBlockBinding($,he,he),ae.set(T,he))}function ce(T,$,ae){let we=c.get($).get(T);l[we]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,ae),l[we]=ae)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,Z={},A={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,x=null,_=null,w=null,C=null,E=null,d=null,M=new Fe(0,0,0),D=0,b=!1,F=null,P=null,R=null,L=null,V=null,G.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Ee,bindFramebuffer:De,getBoundFramebuffer:Ce,drawBuffers:Ve,useProgram:Xe,setBlending:tt,setMaterial:yt,setFlipSided:nt,setCullFace:Gt,setLineWidth:Tt,setPolygonOffset:qt,setScissorTest:an,activeTexture:ln,bindTexture:N,unbindTexture:cn,compressedTexImage2D:lt,compressedTexImage3D:ct,texImage2D:I,texImage3D:O,pixelStorei:ne,getParameter:z,updateUBOMapping:X,uniformBlockBinding:ce,texStorage2D:S,texStorage3D:B,texSubImage2D:ue,texSubImage3D:Bt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:Oe,scissor:ie,viewport:W,reset:xe}}function fw(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u=new Set,A,f=new WeakMap,g=new Set,v=new FinalizationRegistry(S=>g.delete(S)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,B){return p?new OffscreenCanvas(S,B):ys("canvas")}function x(S,B,I){let O=1,z=Oe(S);if((z.width>I||z.height>I)&&(O=I/Math.max(z.width,z.height)),O<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ne=Math.floor(O*z.width),ie=Math.floor(O*z.height);A===void 0&&(A=m(ne,ie));let W=B?m(ne,ie):A;return W.width=ne,W.height=ie,W.getContext("2d").drawImage(S,0,0,ne,ie),Le("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ne+"x"+ie+")."),W}else return"data"in S&&Le("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),S;return S}function _(S){return S.type===yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function w(S){i.generateMipmap(S)}function C(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(S,B,I,O,z,ne=!1){if(S!==null){if(i[S]!==void 0)return i[S];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ie;O&&(ie=e.get("EXT_texture_norm16"),ie||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=B;if(B===i.RED&&(I===i.FLOAT&&(W=i.R32F),I===i.HALF_FLOAT&&(W=i.R16F),I===i.UNSIGNED_BYTE&&(W=i.R8),I===i.UNSIGNED_SHORT&&ie&&(W=ie.R16_EXT),I===i.SHORT&&ie&&(W=ie.R16_SNORM_EXT)),B===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.R8UI),I===i.UNSIGNED_SHORT&&(W=i.R16UI),I===i.UNSIGNED_INT&&(W=i.R32UI),I===i.BYTE&&(W=i.R8I),I===i.SHORT&&(W=i.R16I),I===i.INT&&(W=i.R32I)),B===i.RG&&(I===i.FLOAT&&(W=i.RG32F),I===i.HALF_FLOAT&&(W=i.RG16F),I===i.UNSIGNED_BYTE&&(W=i.RG8),I===i.UNSIGNED_SHORT&&ie&&(W=ie.RG16_EXT),I===i.SHORT&&ie&&(W=ie.RG16_SNORM_EXT)),B===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.RG8UI),I===i.UNSIGNED_SHORT&&(W=i.RG16UI),I===i.UNSIGNED_INT&&(W=i.RG32UI),I===i.BYTE&&(W=i.RG8I),I===i.SHORT&&(W=i.RG16I),I===i.INT&&(W=i.RG32I)),B===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.RGB8UI),I===i.UNSIGNED_SHORT&&(W=i.RGB16UI),I===i.UNSIGNED_INT&&(W=i.RGB32UI),I===i.BYTE&&(W=i.RGB8I),I===i.SHORT&&(W=i.RGB16I),I===i.INT&&(W=i.RGB32I)),B===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),I===i.UNSIGNED_INT&&(W=i.RGBA32UI),I===i.BYTE&&(W=i.RGBA8I),I===i.SHORT&&(W=i.RGBA16I),I===i.INT&&(W=i.RGBA32I)),B===i.RGB&&(I===i.UNSIGNED_SHORT&&ie&&(W=ie.RGB16_EXT),I===i.SHORT&&ie&&(W=ie.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),B===i.RGBA){let X=ne?or:Ze.getTransfer(z);I===i.FLOAT&&(W=i.RGBA32F),I===i.HALF_FLOAT&&(W=i.RGBA16F),I===i.UNSIGNED_BYTE&&(W=X===rt?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&ie&&(W=ie.RGBA16_EXT),I===i.SHORT&&ie&&(W=ie.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function d(S,B){let I;return S?B===null||B===Ln||B===qi?I=i.DEPTH24_STENCIL8:B===yn?I=i.DEPTH32F_STENCIL8:B===Ls&&(I=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===Ln||B===qi?I=i.DEPTH_COMPONENT24:B===yn?I=i.DEPTH_COMPONENT32F:B===Ls&&(I=i.DEPTH_COMPONENT16),I}function M(S,B){return _(S)===!0||S.isFramebufferTexture&&S.minFilter!==Mt&&S.minFilter!==Jt?Math.log2(Math.max(B.width,B.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?B.mipmaps.length:1}function D(S){let B=new WeakRef(S);n.get(S).__ref=B,g.add(B),v.register(S,B,B)}function b(S){let B=n.get(S).__ref;B!==void 0&&(g.delete(B),v.unregister(B))}function F(S){R(S.target)}function P(S){L(S.target)}function R(S){S.removeEventListener("dispose",F),b(S),k(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function L(S){S.removeEventListener("dispose",P),b(S),j(S)}function V(){for(let S of g){let B=S.deref();B!==void 0&&(B.isRenderTarget===!0?L(B):R(B))}g.clear(),u.clear()}function k(S){let B=n.get(S);if(B.__webglInit===void 0)return;let I=S.source,O=f.get(I);if(O){let z=O[B.__cacheKey];z.usedTimes--,z.usedTimes===0&&H(S),Object.keys(O).length===0&&f.delete(I)}n.remove(S)}function H(S){let B=n.get(S);i.deleteTexture(B.__webglTexture);let I=S.source,O=f.get(I);delete O[B.__cacheKey],o.memory.textures--}function j(S){let B=n.get(S);B.__depthDisposeCallback&&B.__depthDisposeCallback();let I=S.depthTexture;if(I&&I.renderTarget===S&&R(I),S.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(B.__webglFramebuffer[z]))for(let ne=0;ne<B.__webglFramebuffer[z].length;ne++)i.deleteFramebuffer(B.__webglFramebuffer[z][ne]);else i.deleteFramebuffer(B.__webglFramebuffer[z]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[z])}else{if(Array.isArray(B.__webglFramebuffer))for(let z=0;z<B.__webglFramebuffer.length;z++)i.deleteFramebuffer(B.__webglFramebuffer[z]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let z=0;z<B.__webglColorRenderbuffer.length;z++)B.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[z]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let O=S.textures;for(let z=0,ne=O.length;z<ne;z++){let ie=n.get(O[z]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(O[z])}n.remove(S)}let K=0;function ee(){K=0}function Z(){return K}function re(S){K=S}function de(){let S=K;return S>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,S}function G(S){let B=[];return B.push(S.wrapS),B.push(S.wrapT),B.push(S.wrapR||0),B.push(S.magFilter),B.push(S.minFilter),B.push(S.anisotropy),B.push(S.internalFormat),B.push(S.format),B.push(S.type),B.push(S.generateMipmaps),B.push(S.mipmapsAutoUpdate),B.push(S.premultiplyAlpha),B.push(S.flipY),B.push(S.unpackAlignment),B.push(S.colorSpace),B.join()}function se(S,B){let I=n.get(S);if(S.isVideoTexture&&Bt(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&I.__version!==S.version){let O=S.image;if(O===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(I,S,B);return}}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+B)}function Ae(S,B){let I=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){tt(I,S,B);return}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+B)}function pe(S,B){let I=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){tt(I,S,B);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+B)}function oe(S,B){let I=n.get(S);if(S.version>0&&I.__version!==S.version){yt(I,S,B);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+B)}let Ee={[Es]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},De={[Mt]:i.NEAREST,[Da]:i.NEAREST_MIPMAP_NEAREST,[Nc]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Wh]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Ce={[Xh]:i.NEVER,[Jc]:i.ALWAYS,[qh]:i.LESS,[Wc]:i.LEQUAL,[Zh]:i.EQUAL,[Yc]:i.GEQUAL,[jh]:i.GREATER,[$h]:i.NOTEQUAL};function Ve(S,B){let I=B.magFilter,O=B.minFilter;if(B.type===yn&&B.format!==zn&&B.format!==ti&&e.has("OES_texture_float_linear")===!1&&((I!==Mt||O!==Mt&&O!==Da)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=Mt,O=O!==Mt&&O!==Jt&&B.mipmaps.length>0?Da:Mt),i.texParameteri(S,i.TEXTURE_WRAP_S,Ee[B.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Ee[B.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Ee[B.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,De[I]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,De[O]),B.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Ce[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===Mt||B.minFilter!==Nc&&B.minFilter!==Xi||B.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function Xe(S,B){let I=!1;S.__webglInit===void 0&&(S.__webglInit=!0,B.addEventListener("dispose",F),D(B));let O=B.source,z=f.get(O);z===void 0&&(z={},f.set(O,z));let ne=G(B);if(ne!==S.__cacheKey){z[ne]===void 0&&(z[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,I=!0),z[ne].usedTimes++;let ie=z[S.__cacheKey];ie!==void 0&&(z[S.__cacheKey].usedTimes--,ie.usedTimes===0&&H(B)),S.__cacheKey=ne,S.__webglTexture=z[ne].texture}return I}function Ne(S,B,I){return Math.floor(Math.floor(S/I)/B)}function ft(S,B,I,O){let ne=S.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,B.width,B.height,I,O,B.data);else{ne.sort((xe,T)=>xe.start-T.start);let ie=0;for(let xe=1;xe<ne.length;xe++){let T=ne[ie],$=ne[xe],ae=T.start+T.count,he=Ne($.start,B.width,4),we=Ne(T.start,B.width,4);$.start<=ae+1&&he===we&&Ne($.start+$.count-1,B.width,4)===he?T.count=Math.max(T.count,$.start+$.count-T.start):(++ie,ne[ie]=$)}ne.length=ie+1;let W=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,B.width);for(let xe=0,T=ne.length;xe<T;xe++){let $=ne[xe],ae=Math.floor($.start/4),he=Math.ceil($.count/4),we=ae%B.width,Me=Math.floor(ae/B.width),Ue=he,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,we,Me,Ue,le,I,O,B.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,W),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function tt(S,B,I){let O=i.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),B.isData3DTexture&&(O=i.TEXTURE_3D);let z=Xe(S,B),ne=B.source;t.bindTexture(O,S.__webglTexture,i.TEXTURE0+I);let ie=n.get(ne);if(ne.version!==ie.__version||z===!0){if(t.activeTexture(i.TEXTURE0+I),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let le=Ze.getPrimaries(Ze.workingColorSpace),ze=B.colorSpace===Cn?null:Ze.getPrimaries(B.colorSpace),Te=B.colorSpace===Cn||le===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment);let X=x(B.image,!1,s.maxTextureSize);X=Qe(B,X);let ce=r.convert(B.format,B.colorSpace),xe=r.convert(B.type),T=E(B.internalFormat,ce,xe,B.normalized,B.colorSpace,B.isVideoTexture);Ve(O,B);let $,ae=B.mipmaps,he=B.isVideoTexture!==!0,we=ie.__version===void 0||z===!0,Me=ne.dataReady,Ue=M(B,X);if(B.isDepthTexture)T=d(B.format===ti,B.type),we&&(he?t.texStorage2D(i.TEXTURE_2D,1,T,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,T,X.width,X.height,0,ce,xe,null));else if(B.isDataTexture)if(ae.length>0){he&&we&&t.texStorage2D(i.TEXTURE_2D,Ue,T,ae[0].width,ae[0].height);for(let le=0,ze=ae.length;le<ze;le++)$=ae[le],he?Me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,$.width,$.height,ce,xe,$.data):t.texImage2D(i.TEXTURE_2D,le,T,$.width,$.height,0,ce,xe,$.data);B.generateMipmaps=!1}else he?(we&&t.texStorage2D(i.TEXTURE_2D,Ue,T,X.width,X.height),Me&&ft(B,X,ce,xe)):t.texImage2D(i.TEXTURE_2D,0,T,X.width,X.height,0,ce,xe,X.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){he&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,T,ae[0].width,ae[0].height,X.depth);for(let le=0,ze=ae.length;le<ze;le++)if($=ae[le],B.format!==Nn)if(ce!==null)if(he){if(Me)if(B.layerUpdates.size>0){let Te=tA($.width,$.height,B.format,B.type);for(let Be of B.layerUpdates){let We=$.data.subarray(Be*Te/$.data.BYTES_PER_ELEMENT,(Be+1)*Te/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Be,$.width,$.height,1,ce,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,$.width,$.height,X.depth,ce,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,T,$.width,$.height,X.depth,0,$.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,$.width,$.height,X.depth,ce,xe,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,T,$.width,$.height,X.depth,0,ce,xe,$.data);B.layerUpdates.size>0&&B.clearLayerUpdates()}else{he&&we&&t.texStorage2D(i.TEXTURE_2D,Ue,T,ae[0].width,ae[0].height);for(let le=0,ze=ae.length;le<ze;le++)$=ae[le],B.format!==Nn?ce!==null?he?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,$.width,$.height,ce,$.data):t.compressedTexImage2D(i.TEXTURE_2D,le,T,$.width,$.height,0,$.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,$.width,$.height,ce,xe,$.data):t.texImage2D(i.TEXTURE_2D,le,T,$.width,$.height,0,ce,xe,$.data)}else if(B.isDataArrayTexture)if(he){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,T,X.width,X.height,X.depth),Me)if(B.layerUpdates.size>0){let le=tA(X.width,X.height,B.format,B.type);for(let ze of B.layerUpdates){let Te=X.data.subarray(ze*le/X.data.BYTES_PER_ELEMENT,(ze+1)*le/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,X.width,X.height,1,ce,xe,Te)}B.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ce,xe,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,T,X.width,X.height,X.depth,0,ce,xe,X.data);else if(B.isData3DTexture)he?(we&&t.texStorage3D(i.TEXTURE_3D,Ue,T,X.width,X.height,X.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ce,xe,X.data)):t.texImage3D(i.TEXTURE_3D,0,T,X.width,X.height,X.depth,0,ce,xe,X.data);else if(B.isFramebufferTexture){if(we)if(he)t.texStorage2D(i.TEXTURE_2D,Ue,T,X.width,X.height);else{let le=X.width,ze=X.height;for(let Te=0;Te<Ue;Te++)t.texImage2D(i.TEXTURE_2D,Te,T,le,ze,0,ce,xe,null),le>>=1,ze>>=1}}else if(B.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==le){le.appendChild(X),u.add(B),le.onpaint=We=>{let Dt=We.changedElements;for(let Dn of u)Dt.includes(Dn.image)&&(Dn.needsUpdate=!0)},le.requestPaint();return}let ze;try{ze=le.getElementImageDefaultSize(X)}catch(We){if(We.name!=="InvalidStateError")throw We;le.requestPaint();return}let Te=Math.ceil(ze.width),Be=Math.ceil(ze.height);if(Te===0||Be===0)return;(we||S.__width!==Te||S.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Te,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=Te,S.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,X,{width:Te,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(he&&we){let le=Oe(ae[0]);t.texStorage2D(i.TEXTURE_2D,Ue,T,le.width,le.height)}for(let le=0,ze=ae.length;le<ze;le++)$=ae[le],he?Me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ce,xe,$):t.texImage2D(i.TEXTURE_2D,le,T,ce,xe,$);B.generateMipmaps=!1}else if(he){if(we){let le=Oe(X);t.texStorage2D(i.TEXTURE_2D,Ue,T,le.width,le.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,xe,X)}else t.texImage2D(i.TEXTURE_2D,0,T,ce,xe,X);_(B)&&B.mipmapsAutoUpdate===!0&&w(O),ie.__version=ne.version,B.onUpdate&&B.onUpdate(B)}S.__version=B.version}function yt(S,B,I){if(B.image.length!==6)return;let O=Xe(S,B),z=B.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+I);let ne=n.get(z);if(z.version!==ne.__version||O===!0){t.activeTexture(i.TEXTURE0+I);let ie=Ze.getPrimaries(Ze.workingColorSpace),W=B.colorSpace===Cn?null:Ze.getPrimaries(B.colorSpace),X=B.colorSpace===Cn||ie===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let ce=B.isCompressedTexture||B.image[0].isCompressedTexture,xe=B.image[0]&&B.image[0].isDataTexture,T=[];for(let Be=0;Be<6;Be++)!ce&&!xe?T[Be]=x(B.image[Be],!0,s.maxCubemapSize):T[Be]=xe?B.image[Be].image:B.image[Be],T[Be]=Qe(B,T[Be]);let $=T[0],ae=r.convert(B.format,B.colorSpace),he=r.convert(B.type),we=E(B.internalFormat,ae,he,B.normalized,B.colorSpace),Me=B.isVideoTexture!==!0,Ue=ne.__version===void 0||O===!0,le=z.dataReady,ze=M(B,$);Ve(i.TEXTURE_CUBE_MAP,B);let Te;if(B.isDepthTexture){if(we=d(B.format===ti,B.type),Ue)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,$.width,$.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,$.width,$.height,0,ae,he,null)}else if(ce){Me&&Ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,we,$.width,$.height);for(let Be=0;Be<6;Be++){Te=T[Be].mipmaps;for(let We=0;We<Te.length;We++){let Dt=Te[We];B.format!==Nn?ae!==null?Me?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,We,0,0,Dt.width,Dt.height,ae,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,We,we,Dt.width,Dt.height,0,Dt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,We,0,0,Dt.width,Dt.height,ae,he,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,We,we,Dt.width,Dt.height,0,ae,he,Dt.data)}}}else{if(Te=B.mipmaps,Me&&Ue){Te.length>0&&ze++;let Be=Oe(T[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,we,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(xe){Me?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,T[Be].width,T[Be].height,ae,he,T[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,T[Be].width,T[Be].height,0,ae,he,T[Be].data);for(let We=0;We<Te.length;We++){let Dn=Te[We].image[Be].image;Me?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,We+1,0,0,Dn.width,Dn.height,ae,he,Dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,We+1,we,Dn.width,Dn.height,0,ae,he,Dn.data)}}else{Me?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ae,he,T[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,ae,he,T[Be]);for(let We=0;We<Te.length;We++){let Dt=Te[We];Me?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,We+1,0,0,ae,he,Dt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,We+1,we,ae,he,Dt.image[Be])}}}_(B)&&B.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ne.__version=z.version,B.onUpdate&&B.onUpdate(B)}S.__version=B.version}function nt(S,B,I,O,z,ne){let ie=r.convert(I.format,I.colorSpace),W=r.convert(I.type),X=E(I.internalFormat,ie,W,I.normalized,I.colorSpace),ce=n.get(B),xe=n.get(I);if(xe.__renderTarget=B,!ce.__hasExternalTextures){let T=Math.max(1,B.width>>ne),$=Math.max(1,B.height>>ne);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,ne,X,T,$,B.depth,0,ie,W,null):t.texImage2D(z,ne,X,T,$,0,ie,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ue(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,z,xe.__webglTexture,0,ct(B)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,z,xe.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(S,B,I){if(i.bindRenderbuffer(i.RENDERBUFFER,S),B.depthBuffer){let O=B.depthTexture,z=O&&O.isDepthTexture?O.type:null,ne=d(B.stencilBuffer,z),ie=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(B),ne,B.width,B.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(B),ne,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,ne,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,S)}else{let O=B.textures;for(let z=0;z<O.length;z++){let ne=O[z],ie=r.convert(ne.format,ne.colorSpace),W=r.convert(ne.type),X=E(ne.internalFormat,ie,W,ne.normalized,ne.colorSpace);ue(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(B),X,B.width,B.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(B),X,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,X,B.width,B.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(S,B,I){let O=B.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(B.depthTexture);z.__renderTarget=B;let ne=O?B.depthTexture.image[0]:B.depthTexture.image;(!z.__webglTexture||ne.width!==B.width||ne.height!==B.height)&&(ne.width=B.width,ne.height=B.height,B.depthTexture.needsUpdate=!0),O?oe(B.depthTexture,0):se(B.depthTexture,0);let ie=z.__webglTexture,W=ct(B),X=O?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,ce=B.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(B.depthTexture.format===zn)ue(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,X,ie,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ce,X,ie,0);else if(B.depthTexture.format===ti)ue(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,X,ie,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ce,X,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(S){let B=n.get(S),I=S.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==S.depthTexture){let O=S.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),O){let z=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,O.removeEventListener("dispose",z)};O.addEventListener("dispose",z),B.__depthDisposeCallback=z}B.__boundDepthTexture=O}if(S.depthTexture&&!B.__autoAllocateDepthBuffer)if(I)for(let O=0;O<6;O++)Tt(B.__webglFramebuffer[O],S,O);else S.texture.mipmaps.length>0?Tt(B.__webglFramebuffer[0],S,0):Tt(B.__webglFramebuffer,S,0);else if(I){B.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[O]),B.__webglDepthbuffer[O]===void 0)B.__webglDepthbuffer[O]=i.createRenderbuffer(),Gt(B.__webglDepthbuffer[O],S,!1);else{let z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=B.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,ne)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=i.createRenderbuffer(),Gt(B.__webglDepthbuffer,S,!1);else{let z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=B.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function an(S,B,I){let O=n.get(S);B!==void 0&&nt(O.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&qt(S)}function ln(S){let B=S.texture,I=n.get(S),O=n.get(B);S.addEventListener("dispose",P),D(S);let z=S.textures,ne=S.isWebGLCubeRenderTarget===!0,ie=z.length>1;if(ie||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=B.version,o.memory.textures++),ne){I.__webglFramebuffer=[];for(let W=0;W<6;W++)if(B.mipmaps.length>0){I.__webglFramebuffer[W]=[];for(let X=0;X<B.mipmaps.length;X++)I.__webglFramebuffer[W][X]=i.createFramebuffer()}else I.__webglFramebuffer[W]=i.createFramebuffer()}else{if(B.mipmaps.length>0){I.__webglFramebuffer=[];for(let W=0;W<B.mipmaps.length;W++)I.__webglFramebuffer[W]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ie)for(let W=0,X=z.length;W<X;W++){let ce=n.get(z[W]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&ue(S)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let W=0;W<z.length;W++){let X=z[W];I.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[W]);let ce=r.convert(X.format,X.colorSpace),xe=r.convert(X.type),T=E(X.internalFormat,ce,xe,X.normalized,X.colorSpace,S.isXRRenderTarget===!0),$=ct(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,T,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,I.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(I.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,B);for(let W=0;W<6;W++)if(B.mipmaps.length>0)for(let X=0;X<B.mipmaps.length;X++)nt(I.__webglFramebuffer[W][X],S,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,X);else nt(I.__webglFramebuffer[W],S,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);_(B)?w(i.TEXTURE_CUBE_MAP):B.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let W=0,X=z.length;W<X;W++){let ce=z[W],xe=n.get(ce),T=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(T=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(T,xe.__webglTexture),Ve(T,ce),nt(I.__webglFramebuffer,S,ce,i.COLOR_ATTACHMENT0+W,T,0),_(ce)&&w(T)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(W=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,O.__webglTexture),Ve(W,B),B.mipmaps.length>0)for(let X=0;X<B.mipmaps.length;X++)nt(I.__webglFramebuffer[X],S,B,i.COLOR_ATTACHMENT0,W,X);else nt(I.__webglFramebuffer,S,B,i.COLOR_ATTACHMENT0,W,0);_(B)?w(W):B.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&qt(S)}function N(S){let B=S.textures;for(let I=0,O=B.length;I<O;I++){let z=B[I];if(_(z)&&z.mipmapsAutoUpdate===!0){let ne=C(S),ie=n.get(z).__webglTexture;t.bindTexture(ne,ie),w(ne),t.unbindTexture()}}}let cn=[];function lt(S){if(S.samples>0){if(ue(S)===!1){let B=S.textures,I=S.width,O=S.height,z=i.COLOR_BUFFER_BIT,ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(S),W=B.length>1;if(W)for(let ce=0;ce<B.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let ce=0;ce<B.length;ce++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ce]);let xe=n.get(B[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,I,O,0,0,I,O,z,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+ce),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&cn.push(ne),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let ce=0;ce<B.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ce]);let xe=n.get(B[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let B=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[B])}}}function ct(S){return Math.min(s.maxSamples,S.samples)}function ue(S){let B=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function Bt(S){let B=o.render.frame;h.get(S)!==B&&(h.set(S,B),S.update())}function Qe(S,B){let I=S.colorSpace,O=S.format,z=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||I!==ki&&I!==Cn&&(Ze.getTransfer(I)===rt?(O!==Nn||z!==gn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",I)),B}function Oe(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=ee,this.getTextureUnits=Z,this.setTextureUnits=re,this.setTexture2D=se,this.setTexture2DArray=Ae,this.setTexture3D=pe,this.setTextureCube=oe,this.rebindTextures=an,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=ue,this.dispose=V}function pw(i,e){function t(n,s=Cn){let r,o=Ze.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Ia)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===Vc)return i.ALPHA;if(n===zc)return i.RGB;if(n===Nn)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===Qa)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===bi)return i.RG;if(n===Pa)return i.RG_INTEGER;if(n===La)return i.RGBA_INTEGER;if(n===Hr||n===Vr||n===zr||n===Wr)if(o===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Oa||n===Ga||n===ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Va||n===za||n===Wa||n===Ya||n===Yr||n===Ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Va)return o===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return r.COMPRESSED_R11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yr)return r.COMPRESSED_RG11_EAC;if(n===Ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ka||n===Xa||n===qa||n===Za||n===ja||n===$a||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===Al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return o===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Jr||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mw=`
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

}`,hA=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:gw,fragmentShader:mw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uA=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,A=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new hA,m={},x=t.getContextAttributes(),_=null,w=null,C=[],E=[],d=new fe,M=null,D=null,b=new Yt;b.viewport=new ot;let F=new Yt;F.viewport=new ot;let P=[b,F],R=new _a,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let se=C[G];return se===void 0&&(se=new Ss,C[G]=se),se.getTargetRaySpace()},this.getControllerGrip=function(G){let se=C[G];return se===void 0&&(se=new Ss,C[G]=se),se.getGripSpace()},this.getHand=function(G){let se=C[G];return se===void 0&&(se=new Ss,C[G]=se),se.getHandSpace()};function k(G){let se=E.indexOf(G.inputSource);if(se===-1)return;let Ae=C[se];Ae!==void 0&&(Ae.update(G.inputSource,G.frame,c||o),Ae.dispatchEvent({type:G.type,data:G.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let G=0;G<C.length;G++){let se=E[G];se!==null&&(E[G]=null,C[G].disconnect(se))}L=null,V=null,p.reset();for(let G in m)delete m[G];if(e.setRenderTarget(_),f=null,A=null,u=null,s=null,w=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(d.width,d.height,!1),D!==null){let G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return A!==null?A:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(d),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,pe=null,oe=null;x.depth&&(oe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=x.stencil?ti:zn,pe=x.stencil?qi:Ln);let Ee={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),A=u.createProjectionLayer(Ee),s.updateRenderState({layers:[A]}),e.setPixelRatio(1),e.setSize(A.textureWidth,A.textureHeight,!1),w=new Vt(A.textureWidth,A.textureHeight,{format:Nn,type:gn,depthTexture:new hi(A.textureWidth,A.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}else{let Ae={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Vt(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(G){for(let se=0;se<G.removed.length;se++){let Ae=G.removed[se],pe=E.indexOf(Ae);pe>=0&&(E[pe]=null,C[pe].disconnect(Ae))}for(let se=0;se<G.added.length;se++){let Ae=G.added[se],pe=E.indexOf(Ae);if(pe===-1){for(let Ee=0;Ee<C.length;Ee++)if(Ee>=E.length){E.push(Ae),pe=Ee;break}else if(E[Ee]===null){E[Ee]=Ae,pe=Ee;break}if(pe===-1)break}let oe=C[pe];oe&&oe.connect(Ae)}}function K(G,se){se===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(se.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let se=G.near,Ae=G.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),R.near=F.near=b.near=se,R.far=F.far=b.far=Ae,(L!==R.near||V!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,V=R.far),R.layers.mask=G.layers.mask|6,b.layers.mask=R.layers.mask&-5,F.layers.mask=R.layers.mask&-3;let pe=G.parent,oe=R.cameras;K(R,pe);for(let Ee=0;Ee<oe.length;Ee++)K(oe[Ee],pe);R.projectionMatrix.copy(b.projectionMatrix),R.projectionMatrixInverse.copy(b.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),ee(G,R,pe)};function ee(G,se,Ae){Ae===null?G.matrix.copy(se.matrixWorld):(G.matrix.copy(Ae.matrixWorld),G.matrix.invert(),G.matrix.multiply(se.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(se.projectionMatrix),G.projectionMatrixInverse.copy(se.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=na*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(A===null&&f===null))return l},this.setFoveation=function(G){l=G,A!==null&&(A.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(G){return m[G]};let Z=null;function re(G,se){if(h=se.getViewerPose(c||o),g=se,h!==null){let Ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let pe=!1;Ae.length!==R.cameras.length&&(R.cameras.length=0,pe=!0);for(let Ce=0;Ce<Ae.length;Ce++){let Ve=Ae[Ce],Xe=null;if(f!==null)Xe=f.getViewport(Ve);else{let ft=u.getViewSubImage(A,Ve);Xe=ft.viewport,Ce===0&&(e.setRenderTargetTextures(w,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(w))}let Ne=P[Ce];Ne===void 0&&(Ne=new Yt,Ne.layers.enable(Ce),Ne.viewport=new ot,P[Ce]=Ne),Ne.matrix.fromArray(Ve.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ve.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ce===0&&(R.matrix.copy(Ne.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),pe===!0&&R.cameras.push(Ne)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ce=u.getDepthInformation(Ae[0]);Ce&&Ce.isValid&&Ce.texture&&p.init(Ce,s.renderState)}if(oe&&oe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ce=0;Ce<Ae.length;Ce++){let Ve=Ae[Ce].camera;if(Ve){let Xe=m[Ve];Xe||(Xe=new xr,m[Ve]=Xe);let Ne=u.getCameraImage(Ve);Xe.sourceTexture=Ne}}}}for(let Ae=0;Ae<C.length;Ae++){let pe=E[Ae],oe=C[Ae];pe!==null&&oe!==void 0&&oe.update(pe,se,c||o)}Z&&Z(G,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let de=new Qu;de.setAnimationLoop(re),this.setAnimationLoop=function(G){Z=G},this.dispose=function(){}}},ww=new Ke,zu=new ke;zu.set(-1,0,0,0,1,0,0,0,1);function xw(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,jc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,_,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),A(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===zt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===zt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),_=x.envMap,w=x.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(ww.makeRotationFromEuler(w)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function A(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===zt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mw(i,e,t,n){let s={},r={};function o(x,_){let w=_.program;n.uniformBlockBinding(x,w,s[x.id])}function a(x,_){let w=s[x.id];w===void 0&&(g(x),w=l(x),s[x.id]=w,x.addEventListener("dispose",p));let C=_.program;n.updateUBOMapping(x,C);let E=e.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let _=i.createBuffer(),w=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],w=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,d=w.length;E<d;E++){let M=w[E];if(Array.isArray(M))for(let D=0,b=M.length;D<b;D++)h(M[D],E,D,C);else h(M,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,_,w,C){if(A(x,_,w,C)===!0){let E=x.__offset,d=x.value;if(Array.isArray(d)){let M=0;for(let D=0;D<d.length;D++){let b=d[D],F=v(b,!0);u(b,x.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(d,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function u(x,_,w){typeof x=="number"||typeof x=="boolean"?_[w]=x:x.isMatrix3?(_[w]=x.elements[0],_[w+1]=x.elements[1],_[w+2]=x.elements[2],_[w+3]=0,_[w+4]=x.elements[3],_[w+5]=x.elements[4],_[w+6]=x.elements[5],_[w+7]=0,_[w+8]=x.elements[6],_[w+9]=x.elements[7],_[w+10]=x.elements[8],_[w+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-w),w):x.toArray(_,w)}function A(x,_,w,C){let E=x.value,d=_+"_"+w;if(Array.isArray(E)){C[d]===void 0&&(C[d]=[]);let M=C[d],D=!1;for(let b=0;b<E.length;b++)f(E[b],M,b)===!0&&(D=!0);return D}return f(E,C,d)}function f(x,_,w){if(_[w]===void 0)return typeof x=="number"||typeof x=="boolean"?_[w]=x:ArrayBuffer.isView(x)?_[w]=x.slice():_[w]=x.clone(),!0;{let C=_[w];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return _[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function g(x){let _=x.uniforms,w=0,C=16;for(let d=0,M=_.length;d<M;d++){let D=Array.isArray(_[d])?_[d]:[_[d]];for(let b=0,F=D.length;b<F;b++){let P=D[b],R=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(_[d])||Array.isArray(P.value),V=w;for(let H=0,j=R.length;H<j;H++){let K=R[H],ee=v(K,L),Z=w%C,re=Z%ee.boundary,de=Z+re;w+=re,de!==0&&C-de<ee.storage&&(w+=C-de),H===0&&(V=w),w+=ee.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((w-V)/Float32Array.BYTES_PER_ELEMENT),P.__offset=V}}let E=w%C;return E>0&&(w+=C-E),x.__size=w,x.__cache={},this}function v(x,_){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(x){let _=x.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var Bw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Ew(){return ni===null&&(ni=new fr(Bw,16,16,bi,nn),ni.name="DFG_LUT",ni.minFilter=Jt,ni.magFilter=Jt,ni.wrapS=Bn,ni.wrapT=Bn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var xl=class{constructor(e={}){let{canvas:t=tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:A=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,p=new Set([La,Pa,Ua]),m=new Set([gn,Ln,Ls,qi,Ra,Fa]),x=new Uint32Array(4),_=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,E=null,d=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,F=!1,P=null,R=null,L=null,V=null;this._outputColorSpace=hn;let k=0,H=0,j=null,K=-1,ee=null,Z=new ot,re=new ot,de=null,G=new Fe(0),se=0,Ae=t.width,pe=t.height,oe=1,Ee=null,De=null,Ce=new ot(0,0,Ae,pe),Ve=new ot(0,0,Ae,pe),Xe=!1,Ne=new Ei,ft=new oa,tt=!1,yt=!1,nt=new Ke,Gt=new U,Tt=new ot,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},an=!1;function ln(){return j===null?oe:1}let N=n;function cn(y,Q){return t.getContext(y,Q)}let lt,ct,ue,Bt,Qe,Oe,S,B,I,O,z,ne,ie,W,X,ce,xe,T,$,ae,he,we,Me;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Be,!1),N===null){let Q="webgl2";if(N=cn(Q,y),N===null)throw cn(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(y){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),Pe("WebGLRenderer: "+y.message),y}function Ue(){lt=new Fm(N),lt.init(),he=new pw(N,lt),ct=new Em(N,lt,e,he),ue=new dw(N,lt),ct.reversedDepthBuffer&&A&&ue.buffers.depth.setReversed(!0),R=N.createFramebuffer(),L=N.createFramebuffer(),V=N.createFramebuffer(),Bt=new Pm(N),Qe=new $0,Oe=new fw(N,lt,ue,Qe,ct,he,Bt),S=new Rm(b),B=new Uf(N),we=new Mm(N,B),I=new Qm(N,B,Bt,we),O=new Nm(N,I,B,we,Bt),T=new Lm(N,ct,Oe),X=new vm(Qe),z=new j0(b,S,lt,ct,we,X),ne=new xw(b,Qe),ie=new tw,W=new aw(lt),xe=new xm(b,S,ue,O,g,l),ce=new uw(b,O,ct),Me=new Mw(N,Bt,ct,ue),$=new Bm(N,lt,Bt),ae=new Um(N,lt,Bt),Bt.programs=z.programs,b.capabilities=ct,b.extensions=lt,b.properties=Qe,b.renderLists=ie,b.shadowMap=ce,b.state=ue,b.info=Bt}v!==gn&&(D=new Gm(v,t.width,t.height,a,s,r));let le=new uA(b,N);this.xr=le,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=lt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=lt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(y){y===void 0||y===oe||(oe=y,this.setSize(Ae,pe,!1))},this.getSize=function(y){return y.set(Ae,pe)},this.setSize=function(y,Q,q=!0){if(le.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=y,pe=Q,t.width=Math.floor(y*oe),t.height=Math.floor(Q*oe),q===!0&&(t.style.width=y+"px",t.style.height=Q+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,Q)},this.getDrawingBufferSize=function(y){return y.set(Ae*oe,pe*oe).floor()},this.setDrawingBufferSize=function(y,Q,q){Ae=y,pe=Q,oe=q,t.width=Math.floor(y*q),t.height=Math.floor(Q*q),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,Q)},this.setEffects=function(y){if(v===gn){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let Q=0;Q<y.length;Q++)if(y[Q].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Z)},this.getViewport=function(y){return y.copy(Ce)},this.setViewport=function(y,Q,q,Y){y.isVector4?Ce.set(y.x,y.y,y.z,y.w):Ce.set(y,Q,q,Y),ue.viewport(Z.copy(Ce).multiplyScalar(ln()).round())},this.getScissor=function(y){return y.copy(Ve)},this.setScissor=function(y,Q,q,Y){y.isVector4?Ve.set(y.x,y.y,y.z,y.w):Ve.set(y,Q,q,Y),ue.scissor(re.copy(Ve).multiplyScalar(ln()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(y){ue.setScissorTest(Xe=y)},this.setOpaqueSort=function(y){Ee=y},this.setTransparentSort=function(y){De=y},this.getClearColor=function(y){return y.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(y=!0,Q=!0,q=!0){let Y=0;if(y){let J=!1;if(j!==null){let ge=j.texture.format;J=p.has(ge)}if(J){let ge=j.texture.type,_e=m.has(ge),me=xe.getClearColor(),ye=xe.getClearAlpha(),Re=me.r,Ge=me.g,qe=me.b;_e?(x[0]=Re,x[1]=Ge,x[2]=qe,x[3]=ye,N.clearBufferuiv(N.COLOR,0,x)):(_[0]=Re,_[1]=Ge,_[2]=qe,_[3]=ye,N.clearBufferiv(N.COLOR,0,_))}else Y|=N.COLOR_BUFFER_BIT}Q&&(Y|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),P=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),D!==null&&D.dispose(),xe.dispose(),ie.dispose(),W.dispose(),Oe.dispose(),Qe.dispose(),S.dispose(),O.dispose(),I.dispose(),we.dispose(),Me.dispose(),z.dispose(),le.dispose(),le.removeEventListener("sessionstart",IA),le.removeEventListener("sessionend",RA),Fi.stop()};function ze(y){y.preventDefault(),Xc("WebGLRenderer: Context Lost."),F=!0}function Te(){Xc("WebGLRenderer: Context Restored."),F=!1;let y=Bt.autoReset,Q=ce.enabled,q=ce.autoUpdate,Y=ce.needsUpdate,J=ce.type;Ue(),Bt.autoReset=y,ce.enabled=Q,ce.autoUpdate=q,ce.needsUpdate=Y,ce.type=J}function Be(y){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function We(y){let Q=y.target;Q.removeEventListener("dispose",We),Dt(Q)}function Dt(y){Dn(y),Qe.remove(y)}function Dn(y){let Q=Qe.get(y).programs;Q!==void 0&&(Q.forEach(function(q){z.releaseProgram(q)}),(y.isShaderMaterial||y.isNodeMaterial)&&z.releaseShaderCache(y))}this.renderBufferDirect=function(y,Q,q,Y,J,ge){Q===null&&(Q=qt);let _e=J.isMesh&&J.matrixWorld.determinantAffine()<0,me=xd(y,Q,q,Y,J);ue.setMaterial(Y,_e);let ye=q.index,Re=1;if(Y.wireframe===!0){if(ye=I.getWireframeAttribute(q),ye===void 0)return;Re=2}let Ge=q.drawRange,qe=q.attributes.position,be=Ge.start*Re,Je=(Ge.start+Ge.count)*Re;ge!==null&&(be=Math.max(be,ge.start*Re),Je=Math.min(Je,(ge.start+ge.count)*Re)),ye!==null?(be=Math.max(be,0),Je=Math.min(Je,ye.count)):qe!=null&&(be=Math.max(be,0),Je=Math.min(Je,qe.count));let Et=Je-be;if(Et<0||Et===1/0)return;we.setup(J,Y,me,q,ye);let dt,At=$;if(ye!==null&&(dt=B.get(ye),At=ae,At.setIndex(dt)),J.isMesh)Y.wireframe===!0?(ue.setLineWidth(Y.wireframeLinewidth*ln()),At.setMode(N.LINES)):At.setMode(N.TRIANGLES);else if(J.isLine){let Zt=Y.linewidth;Zt===void 0&&(Zt=1),ue.setLineWidth(Zt*ln()),J.isLineSegments?At.setMode(N.LINES):J.isLineLoop?At.setMode(N.LINE_LOOP):At.setMode(N.LINE_STRIP)}else J.isPoints?At.setMode(N.POINTS):J.isSprite&&At.setMode(N.TRIANGLES);if(J.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))At.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Zt=J._multiDrawStarts,Se=J._multiDrawCounts,An=J._multiDrawCount,it=ye?B.get(ye).bytesPerElement:1,Qi=Qe.get(Y).currentProgram.getUniforms();for(let jt=0;jt<An;jt++)Qi.setValue(N,"_gl_DrawID",jt),At.render(Zt[jt]/it,Se[jt])}else if(J.isInstancedMesh)At.renderInstances(be,Et,J.count);else if(q.isInstancedBufferGeometry){let Zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,Zt);At.renderInstances(be,Et,Se)}else At.render(be,Et)};function DA(y,Q,q,Y){P!==null&&y.isNodeMaterial&&P.setObject(Y,y),tt===!0&&X.setState(y,q,!1),y.transparent===!0&&y.side===mt&&y.forceSinglePass===!1?(y.side=zt,y.needsUpdate=!0,Xs(y,Q,Y),y.side=$n,y.needsUpdate=!0,Xs(y,Q,Y),y.side=mt):Xs(y,Q,Y)}this.compile=function(y,Q,q=null){q===null&&(q=y),P!==null&&P.renderStart(y,Q,q),E=W.get(q),E.init(Q),M.push(E),q.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),y!==q&&y.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),yt=this.localClippingEnabled,tt=X.init(this.clippingPlanes,yt),tt===!0&&X.setGlobalState(this.clippingPlanes,Q),P!==null&&ce.render(E.state.shadowsArray,q,Q);let Y=new Set;return y.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ge=J.material;if(ge)if(Array.isArray(ge))for(let _e=0;_e<ge.length;_e++){let me=ge[_e];DA(me,q,Q,J),Y.add(me)}else DA(ge,q,Q,J),Y.add(ge)}),E=M.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(y,Q,q=null){let Y=this.compile(y,Q,q);return new Promise(J=>{function ge(){if(Y.forEach(function(_e){let ye=Qe.get(_e).currentProgram;(ye===void 0||ye.isReady())&&Y.delete(_e)}),Y.size===0){J(y);return}setTimeout(ge,10)}lt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ol=null;function md(y){Ol&&Ol(y)}function IA(){Fi.stop()}function RA(){Fi.start()}let Fi=new Qu;Fi.setAnimationLoop(md),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(y){Ol=y,le.setAnimationLoop(y),y===null?Fi.stop():Fi.start()},le.addEventListener("sessionstart",IA),le.addEventListener("sessionend",RA),this.render=function(y,Q){if(Q!==void 0&&Q.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;P!==null&&P.renderStart(y,Q);let q=le.enabled===!0&&le.isPresenting===!0,Y=D!==null&&(j===null||q)&&D.begin(b,j);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(Q),Q=le.getCamera()),y.isScene===!0&&y.onBeforeRender(b,y,Q,j),E=W.get(y,M.length),E.init(Q),E.state.textureUnits=Oe.getTextureUnits(),M.push(E),nt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?ft.setFromArrayCamera(Q):Ne.setFromProjectionMatrix(nt,Tn,Q.reversedDepth),yt=this.localClippingEnabled,tt=X.init(this.clippingPlanes,yt),C=ie.get(y,d.length),C.init(),d.push(C),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let _e=b.xr.getDepthSensingMesh();_e!==null&&Gl(_e,Q,-1/0,b.sortObjects)}Gl(y,Q,0,b.sortObjects),C.finish(),P!==null&&P.updateLights(E.state.lightsArray),b.sortObjects===!0&&C.sort(Ee,De),an=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,an&&xe.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),tt===!0&&X.beginShadows();let J=E.state.shadowsArray;if(ce.render(J,y,Q),tt===!0&&X.endShadows(),(Y&&D.hasRenderPass())===!1){let _e=C.opaque,me=C.transmissive;if(E.setupLights(),Q.isArrayCamera){let ye=Q.cameras;if(me.length>0)for(let Re=0,Ge=ye.length;Re<Ge;Re++){let qe=ye[Re];QA(_e,me,y,qe)}an&&xe.render(y);for(let Re=0,Ge=ye.length;Re<Ge;Re++){let qe=ye[Re];FA(C,y,qe,qe.viewport)}}else me.length>0&&QA(_e,me,y,Q),an&&xe.render(y),FA(C,y,Q)}j!==null&&H===0&&(Oe.updateMultisampleRenderTarget(j),Oe.updateRenderTargetMipmap(j)),Y&&D.end(b),y.isScene===!0&&y.onAfterRender(b,y,Q),we.resetDefaultState(),K=-1,ee=null,M.pop(),M.length>0?(E=M[M.length-1],Oe.setTextureUnits(E.state.textureUnits),tt===!0&&X.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,d.pop(),d.length>0?C=d[d.length-1]:C=null,P!==null&&P.renderEnd()};function Gl(y,Q,q,Y){if(y.visible===!1)return;if(y.layers.test(Q.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(Q);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let _e=Q.isArrayCamera?ft:Ne;if(!y.frustumCulled||y.intersectsFrustum(_e)){Y&&Tt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(nt);let me=O.update(y),ye=y.material;ye.visible&&C.push(y,me,ye,q,Tt.z,null,Q)}}else if(y.isMesh||y.isLine||y.isPoints){let _e=Q.isArrayCamera?ft:Ne;if(!y.frustumCulled||y.intersectsFrustum(_e)){let me=O.update(y),ye=y.material;if(Y&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Tt.copy(y.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Tt.copy(me.boundingSphere.center)),Tt.applyMatrix4(y.matrixWorld).applyMatrix4(nt)),Array.isArray(ye)){let Re=me.groups;for(let Ge=0,qe=Re.length;Ge<qe;Ge++){let be=Re[Ge],Je=ye[be.materialIndex];Je&&Je.visible&&C.push(y,me,Je,q,Tt.z,be,Q)}}else ye.visible&&C.push(y,me,ye,q,Tt.z,null,Q)}}}let ge=y.children;for(let _e=0,me=ge.length;_e<me;_e++)Gl(ge[_e],Q,q,Y)}function FA(y,Q,q,Y){let{opaque:J,transmissive:ge,transparent:_e}=y;E.setupLightsView(q),tt===!0&&X.setGlobalState(b.clippingPlanes,q),Y&&ue.viewport(Z.copy(Y)),J.length>0&&ho(J,Q,q),ge.length>0&&ho(ge,Q,q),_e.length>0&&ho(_e,Q,q),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function QA(y,Q,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let be=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new Vt(1,1,{generateMipmaps:!0,type:be?nn:gn,minFilter:Xi,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ge=E.state.transmissionRenderTarget[Y.id],_e=Y.viewport||Z;ge.setSize(_e.z*b.transmissionResolutionScale,_e.w*b.transmissionResolutionScale);let me=b.getRenderTarget(),ye=b.getActiveCubeFace(),Re=b.getActiveMipmapLevel();b.setRenderTarget(ge),b.getClearColor(G),se=b.getClearAlpha(),se<1&&b.setClearColor(16777215,.5),b.clear(),an&&xe.render(q);let Ge=b.toneMapping;b.toneMapping=ei;let qe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),tt===!0&&X.setGlobalState(b.clippingPlanes,Y),ho(y,q,Y),Oe.updateMultisampleRenderTarget(ge),Oe.updateRenderTargetMipmap(ge),lt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Je=0,Et=Q.length;Je<Et;Je++){let dt=Q[Je],{object:At,geometry:Zt,material:Se,group:An}=dt;if(Se.side===mt&&At.layers.test(Y.layers)){let it=Se.side;Se.side=zt,Se.needsUpdate=!0,UA(At,q,Y,Zt,Se,An),Se.side=it,Se.needsUpdate=!0,be=!0}}be===!0&&(Oe.updateMultisampleRenderTarget(ge),Oe.updateRenderTargetMipmap(ge))}b.setRenderTarget(me,ye,Re),b.setClearColor(G,se),qe!==void 0&&(Y.viewport=qe),b.toneMapping=Ge}function ho(y,Q,q){let Y=Q.isScene===!0?Q.overrideMaterial:null;for(let J=0,ge=y.length;J<ge;J++){let _e=y[J],{object:me,geometry:ye,group:Re}=_e,Ge=_e.material;Ge.allowOverride===!0&&Y!==null&&(Ge=Y),me.layers.test(q.layers)&&UA(me,Q,q,ye,Ge,Re)}}function UA(y,Q,q,Y,J,ge){P!==null&&J.isNodeMaterial&&P.setObject(y,J),y.onBeforeRender(b,Q,q,Y,J,ge),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),J.onBeforeRender(b,Q,q,Y,y,ge),J.transparent===!0&&J.side===mt&&J.forceSinglePass===!1?(J.side=zt,J.needsUpdate=!0,b.renderBufferDirect(q,Q,Y,J,y,ge),J.side=$n,J.needsUpdate=!0,b.renderBufferDirect(q,Q,Y,J,y,ge),J.side=mt):b.renderBufferDirect(q,Q,Y,J,y,ge),y.onAfterRender(b,Q,q,Y,J,ge)}function PA(y){let Q=0;for(let q of y)q.texture!==null&&Q++;return Q}function Xs(y,Q,q){Q.isScene!==!0&&(Q=qt);let Y=Qe.get(y),J=E.state.lights,ge=E.state.shadowsArray,_e=J.state.version,me=z.getParameters(y,J.state,ge,Q,q,E.state.lightProbeGridArray),ye=z.getProgramCacheKey(me),Re=Y.programs;Y.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?Q.environment:null,Y.fog=Q.fog;let Ge=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;Y.envMap=S.get(y.envMap||Y.environment,Ge),Y.envMapRotation=Y.environment!==null&&y.envMap===null?Q.environmentRotation:y.envMapRotation,Re===void 0&&(y.addEventListener("dispose",We),Re=new Map,Y.programs=Re,Y.programVariants=new Map);let qe=Re.get(ye);if(qe!==void 0){if(Y.currentProgram===qe&&Y.lightsStateVersion===_e)return NA(y,me),qe}else me.uniforms=z.getUniforms(y),P!==null&&y.isNodeMaterial&&P.build(y,q,me),y.onBeforeCompile(me,b),qe=z.acquireProgram(me,ye),Re.set(ye,qe),Y.uniforms=me.uniforms;let be=Y.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(be.clippingPlanes=X.uniform),NA(y,me),Y.needsLights=Bd(y),Y.lightsStateVersion=_e,Y.needsLights&&(be.ambientLightColor.value=J.state.ambient,be.sunLights.value=J.state.sun,be.sunLightShadows.value=J.state.sunShadow,be.directionalLights.value=J.state.directional,be.directionalLightShadows.value=J.state.directionalShadow,be.spotLights.value=J.state.spot,be.spotLightShadows.value=J.state.spotShadow,be.rectAreaLights.value=J.state.rectArea,be.ltc_1.value=J.state.rectAreaLTC1,be.ltc_2.value=J.state.rectAreaLTC2,be.pointLights.value=J.state.point,be.pointLightShadows.value=J.state.pointShadow,be.hemisphereLights.value=J.state.hemi,be.sunShadowMatrix.value=J.state.sunShadowMatrix,be.sunShadowCascade.value=J.state.sunShadowCascade,be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,be.spotLightMatrix.value=J.state.spotLightMatrix,be.spotLightMap.value=J.state.spotLightMap,be.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=PA(E.state.lightProbeGridArray),Y.currentProgram=qe,Y.uniformsList=null,qe}function wd(y,Q,q,Y,J){let ge=Qe.get(y),_e=ge.currentProgram.id+","+Y+","+J,me=ge.programVariants.get(_e);return me===void 0?(me=Xs(y,Q,q),ge.programVariants.set(_e,me)):(ge.currentProgram=me,ge.uniformsList=null,ge.outputColorSpace=Y,ge.toneMapping=J),me}function LA(y){if(y.uniformsList===null){let Q=y.currentProgram.getUniforms();y.uniformsList=Os.seqWithValue(Q.seq,y.uniforms)}return y.uniformsList}function NA(y,Q){let q=Qe.get(y);q.outputColorSpace=Q.outputColorSpace,q.batching=Q.batching,q.batchingColor=Q.batchingColor,q.instancing=Q.instancing,q.instancingColor=Q.instancingColor,q.instancingMorph=Q.instancingMorph,q.skinning=Q.skinning,q.morphTargets=Q.morphTargets,q.morphNormals=Q.morphNormals,q.morphColors=Q.morphColors,q.morphTargetsCount=Q.morphTargetsCount,q.numClippingPlanes=Q.numClippingPlanes,q.numIntersection=Q.numClipIntersection,q.vertexAlphas=Q.vertexAlphas,q.vertexTangents=Q.vertexTangents,q.toneMapping=Q.toneMapping}function xd(y,Q,q,Y,J){Q.isScene!==!0&&(Q=qt),Oe.resetTextureUnits();let ge=Q.fog,_e=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?Q.environment:null,me=j===null?b.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ze.workingColorSpace,ye=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Re=S.get(Y.envMap||_e,ye),Ge=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qe=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),be=!!q.morphAttributes.position,Je=!!q.morphAttributes.normal,Et=!!q.morphAttributes.color,dt=ei;Y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=b.toneMapping);let At=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Zt=At!==void 0?At.length:0,Se=Qe.get(Y),An=E.state.lights;if(tt===!0&&(yt===!0||y!==ee)){let pt=y===ee&&Y.id===K;X.setState(Y,y,pt)}let it=!1,Qi=!1;Y.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==An.state.version||J.isBatchedMesh&&Se.batching===!1||!J.isBatchedMesh&&Se.batching===!0||J.isBatchedMesh&&Se.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Se.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Se.instancing===!1||!J.isInstancedMesh&&Se.instancing===!0||J.isSkinnedMesh&&Se.skinning===!1||!J.isSkinnedMesh&&Se.skinning===!0||J.isInstancedMesh&&Se.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Se.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Se.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Se.instancingMorph===!1&&J.morphTexture!==null||Se.envMap!==Re||Y.fog===!0&&Se.fog!==ge||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==X.numPlanes||Se.numIntersection!==X.numIntersection)||Se.vertexAlphas!==Ge||Se.vertexTangents!==qe||Se.morphTargets!==be||Se.morphNormals!==Je||Se.morphColors!==Et||Se.morphTargetsCount!==Zt||Se.numLightProbeGrids!==PA(E.state.lightProbeGridArray)?it=!0:(Se.outputColorSpace!==me||Se.toneMapping!==dt)&&(Qi=!0):(it=!0,Se.__version=Y.version);let jt=Se.currentProgram;(it===!0||Qi===!0)&&(jt=Qi===!0?wd(Y,Q,J,me,dt):Xs(Y,Q,J),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,jt,Se));let uo=!1,gi=!1,Ui=!1,je=jt.getUniforms(),kt=Se.uniforms;if(ue.useProgram(jt.program)&&(uo=!0,gi=!0,Ui=!0),Y.id!==K&&(K=Y.id,gi=!0),uo||ee!==y){ue.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),je.setValue(N,"projectionMatrix",y.projectionMatrix),je.setValue(N,"viewMatrix",y.matrixWorldInverse);let Qt=je.map.cameraPosition;Qt!==void 0&&Qt.setValue(N,Gt.setFromMatrixPosition(y.matrixWorld)),ct.logarithmicDepthBuffer&&je.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&je.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),ee!==y&&(ee=y,gi=!0,Ui=!0)}if(Se.needsLights&&(An.state.sunShadowMap.length>0&&je.setValue(N,"sunShadowMap",An.state.sunShadowMap,Oe),An.state.directionalShadowMap.length>0&&je.setValue(N,"directionalShadowMap",An.state.directionalShadowMap,Oe),An.state.spotShadowMap.length>0&&je.setValue(N,"spotShadowMap",An.state.spotShadowMap,Oe),An.state.pointShadowMap.length>0&&je.setValue(N,"pointShadowMap",An.state.pointShadowMap,Oe)),J.isSkinnedMesh){je.setOptional(N,J,"bindMatrix"),je.setOptional(N,J,"bindMatrixInverse");let pt=J.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),je.setValue(N,"boneTexture",pt.boneTexture,Oe))}J.isBatchedMesh&&(je.setOptional(N,J,"batchingTexture"),je.setValue(N,"batchingTexture",J._matricesTexture,Oe),je.setOptional(N,J,"batchingIdTexture"),je.setValue(N,"batchingIdTexture",J._indirectTexture,Oe),je.setOptional(N,J,"batchingColorTexture"),J._colorsTexture!==null&&je.setValue(N,"batchingColorTexture",J._colorsTexture,Oe));let In=q.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&T.update(J,q,jt),(gi||Se.receiveShadow!==J.receiveShadow)&&(Se.receiveShadow=J.receiveShadow,je.setValue(N,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&Q.environment!==null&&(kt.envMapIntensity.value=Q.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Ew()),gi){if(je.setValue(N,"toneMappingExposure",b.toneMappingExposure),Se.needsLights&&Md(kt,Ui),ge&&Y.fog===!0&&ne.refreshFogUniforms(kt,ge),ne.refreshMaterialUniforms(kt,Y,oe,pe,E.state.transmissionRenderTarget[y.id]),Se.needsLights&&Se.numLightProbeGrids>0){let pt=w,Qt=0;for(let Gn of E.state.lightProbeGridArray)Gn.texture!==null&&(pt.textures[Qt]=Gn.texture,pt.min[Qt]=Gn.boundingBox.min,pt.max[Qt]=Gn.boundingBox.max,pt.resolution[Qt]=Gn.resolution,pt.intensity[Qt]=Gn.intensity,Qt++);for(let Gn in pt)pt[Gn].length=Qt;kt.probesSH.value=pt.textures,kt.probesMin.value=pt.min,kt.probesMax.value=pt.max,kt.probesResolution.value=pt.resolution,kt.probesIntensity.value=pt.intensity}Os.upload(N,LA(Se),kt,Oe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Os.upload(N,LA(Se),kt,Oe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&je.setValue(N,"center",J.center),je.setValue(N,"modelViewMatrix",J.modelViewMatrix),je.setValue(N,"normalMatrix",J.normalMatrix),je.setValue(N,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let pt=Y.uniformsGroups;for(let Qt=0,Gn=pt.length;Qt<Gn;Qt++){let GA=pt[Qt];Me.update(GA,jt),Me.bind(GA,jt)}}return jt}function Md(y,Q){y.ambientLightColor.needsUpdate=Q,y.sunLights.needsUpdate=Q,y.sunLightShadows.needsUpdate=Q,y.directionalLights.needsUpdate=Q,y.directionalLightShadows.needsUpdate=Q,y.pointLights.needsUpdate=Q,y.pointLightShadows.needsUpdate=Q,y.spotLights.needsUpdate=Q,y.spotLightShadows.needsUpdate=Q,y.rectAreaLights.needsUpdate=Q,y.hemisphereLights.needsUpdate=Q}function Bd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(y,Q,q){let Y=Qe.get(y);Y.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Qe.get(y.texture).__webglTexture=Q,Qe.get(y.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,Q){let q=Qe.get(y);q.__webglFramebuffer=Q,q.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(y,Q=0,q=0){j=y,k=Q,H=q;let Y=null,J=!1,ge=!1;if(y){let me=Qe.get(y);if(me.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(N.FRAMEBUFFER,me.__webglFramebuffer),Z.copy(y.viewport),re.copy(y.scissor),de=y.scissorTest,ue.viewport(Z),ue.scissor(re),ue.setScissorTest(de),K=-1;return}else if(me.__webglFramebuffer===void 0)Oe.setupRenderTarget(y);else if(me.__hasExternalTextures)Oe.rebindTextures(y,Qe.get(y.texture).__webglTexture,Qe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ge=y.depthTexture;if(me.__boundDepthTexture!==Ge){if(Ge!==null&&Qe.has(Ge)&&(y.width!==Ge.image.width||y.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(y)}}let ye=y.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ge=!0);let Re=Qe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Re[Q])?Y=Re[Q][q]:Y=Re[Q],J=!0):y.samples>0&&Oe.useMultisampledRTT(y)===!1?Y=Qe.get(y).__webglMultisampledFramebuffer:Array.isArray(Re)?Y=Re[q]:Y=Re,Z.copy(y.viewport),re.copy(y.scissor),de=y.scissorTest}else Z.copy(Ce).multiplyScalar(oe).round(),re.copy(Ve).multiplyScalar(oe).round(),de=Xe;if(q!==0&&(Y=R),ue.bindFramebuffer(N.FRAMEBUFFER,Y)&&ue.drawBuffers(y,Y),ue.viewport(Z),ue.scissor(re),ue.setScissorTest(de),J){let me=Qe.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me.__webglTexture,q)}else if(ge){let me=Q;for(let ye=0;ye<y.textures.length;ye++){let Re=Qe.get(y.textures[ye]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ye,Re.__webglTexture,q,me)}}else if(y!==null&&q!==0){let me=Qe.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,me.__webglTexture,q)}K=-1};function OA(y){let Q=Qe.get(y);return(Q.__readFormat!==y.format||Q.__readType!==y.type)&&(Q.__readFormat=y.format,Q.__readType=y.type,Q.__formatReadable=ct.textureFormatReadable(y.format),Q.__typeReadable=ct.textureTypeReadable(y.type)),Q}this.readRenderTargetPixels=function(y,Q,q,Y,J,ge,_e,me=0){if(!(y&&y.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Qe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&_e!==void 0&&(ye=ye[_e]),Array.isArray(ye)&&(ye=ye[0]),ye){let Re=ue.getBoundFramebuffer(N.READ_FRAMEBUFFER);ue.bindFramebuffer(N.READ_FRAMEBUFFER,ye);try{let Ge=y.textures[me],qe=Ge.format,be=Ge.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+me);let Je=OA(Ge);if(Je.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=y.width-Y&&q>=0&&q<=y.height-J&&N.readPixels(Q,q,Y,J,he.convert(qe),he.convert(be),ge)}finally{ue.bindFramebuffer(N.READ_FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(y,Q,q,Y,J,ge,_e,me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Qe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&_e!==void 0&&(ye=ye[_e]),Array.isArray(ye)&&(ye=ye[0]),ye)if(Q>=0&&Q<=y.width-Y&&q>=0&&q<=y.height-J){let Re=ue.getBoundFramebuffer(N.READ_FRAMEBUFFER);ue.bindFramebuffer(N.READ_FRAMEBUFFER,ye);let Ge=y.textures[me],qe=Ge.format,be=Ge.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+me);let Je=OA(Ge);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.bufferData(N.PIXEL_PACK_BUFFER,ge.byteLength,N.STREAM_READ),N.readPixels(Q,q,Y,J,he.convert(qe),he.convert(be),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(N.READ_FRAMEBUFFER,Re);let dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await iu(N,dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ge),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Et),N.deleteSync(dt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,Q=null,q=0){let Y=Math.pow(2,-q),J=Math.floor(y.image.width*Y),ge=Math.floor(y.image.height*Y),_e=Q!==null?Q.x:0,me=Q!==null?Q.y:0;Oe.setTexture2D(y,0),ue.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,_e,me,J,ge),ue.unbindTexture()},this.copyTextureToTexture=function(y,Q,q=null,Y=null,J=0,ge=0){let _e,me,ye,Re,Ge,qe,be,Je,Et,dt=y.isCompressedTexture?y.mipmaps[ge]:y.image;if(q!==null)_e=q.max.x-q.min.x,me=q.max.y-q.min.y,ye=q.isBox3?q.max.z-q.min.z:1,Re=q.min.x,Ge=q.min.y,qe=q.isBox3?q.min.z:0;else{let je=Math.pow(2,-J);_e=Math.floor(y.width*je),me=Math.floor(y.height*je),y.isDataArrayTexture?ye=dt.depth:y.isData3DTexture?ye=Math.floor(dt.depth*je):ye=1,Re=0,Ge=0,qe=0}Y!==null?(be=Y.x,Je=Y.y,Et=Y.z):(be=0,Je=0,Et=0);let At=he.convert(Q.format),Zt=he.convert(Q.type),Se;Q.isData3DTexture?(Oe.setTexture3D(Q,0),Se=N.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Oe.setTexture2DArray(Q,0),Se=N.TEXTURE_2D_ARRAY):(Oe.setTexture2D(Q,0),Se=N.TEXTURE_2D),ue.activeTexture(N.TEXTURE0),ue.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Q.flipY),ue.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),ue.pixelStorei(N.UNPACK_ALIGNMENT,Q.unpackAlignment);let An=ue.getParameter(N.UNPACK_ROW_LENGTH),it=ue.getParameter(N.UNPACK_IMAGE_HEIGHT),Qi=ue.getParameter(N.UNPACK_SKIP_PIXELS),jt=ue.getParameter(N.UNPACK_SKIP_ROWS),uo=ue.getParameter(N.UNPACK_SKIP_IMAGES);ue.pixelStorei(N.UNPACK_ROW_LENGTH,dt.width),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt.height),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,Re),ue.pixelStorei(N.UNPACK_SKIP_ROWS,Ge),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);let gi=y.isDataArrayTexture||y.isData3DTexture,Ui=Q.isDataArrayTexture||Q.isData3DTexture;if(y.isDepthTexture){let je=Qe.get(y),kt=Qe.get(Q),In=Qe.get(je.__renderTarget),pt=Qe.get(kt.__renderTarget);ue.bindFramebuffer(N.READ_FRAMEBUFFER,In.__webglFramebuffer),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Qt=0;Qt<ye;Qt++)gi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qe.get(y).__webglTexture,J,qe+Qt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qe.get(Q).__webglTexture,ge,Et+Qt)),N.blitFramebuffer(Re,Ge,Re+_e,Ge+me,be,Je,be+_e,Je+me,N.DEPTH_BUFFER_BIT,N.NEAREST);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(J!==0||y.isRenderTargetTexture||Qe.has(y)){let je=Qe.get(y),kt=Qe.get(Q);ue.bindFramebuffer(N.READ_FRAMEBUFFER,L),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let In=0;In<ye;In++)gi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,je.__webglTexture,J,qe+In):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,je.__webglTexture,J),Ui?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.__webglTexture,ge,Et+In):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,kt.__webglTexture,ge),J!==0?N.blitFramebuffer(Re,Ge,Re+_e,Ge+me,be,Je,be+_e,Je+me,N.COLOR_BUFFER_BIT,N.NEAREST):Ui?N.copyTexSubImage3D(Se,ge,be,Je,Et+In,Re,Ge,_e,me):N.copyTexSubImage2D(Se,ge,be,Je,Re,Ge,_e,me);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ui?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(Se,ge,be,Je,Et,_e,me,ye,At,Zt,dt.data):Q.isCompressedArrayTexture?N.compressedTexSubImage3D(Se,ge,be,Je,Et,dt.width,dt.height,ye,At,dt.data):N.texSubImage3D(Se,ge,be,Je,Et,_e,me,ye,At,Zt,dt):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ge,be,Je,_e,me,At,Zt,dt.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ge,be,Je,dt.width,dt.height,At,dt.data):N.texSubImage2D(N.TEXTURE_2D,ge,be,Je,_e,me,At,Zt,dt);ue.pixelStorei(N.UNPACK_ROW_LENGTH,An),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,it),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,Qi),ue.pixelStorei(N.UNPACK_SKIP_ROWS,jt),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,uo),ge===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&N.generateMipmap(Se),ue.unbindTexture()},this.initRenderTarget=function(y){Qe.get(y).__webglFramebuffer===void 0&&Oe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Oe.setTextureCube(y,0):y.isData3DTexture?Oe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Oe.setTexture2DArray(y,0):Oe.setTexture2D(y,0),ue.unbindTexture()},this.resetState=function(){k=0,H=0,j=null,ue.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var rn=960,fA=new U(.62,.74,-.62).normalize(),Wu=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Lt=i=>{let e=(i%rn+rn)%rn;return Wu(430,505,e)*(1-Wu(880,950,e))},ht={uTime:{value:0},uLight:{value:null},uSun:{value:fA},uOpen:{value:0},uAhead:{value:0},uSunCol:{value:new Fe},uSkyCol:{value:new Fe},uNear:{value:62}},Ti=He;Ti.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;varying vec3 vWP;
#endif`;Ti.fog_vertex=`#ifdef USE_FOG
vFogDepth=-mvPosition.z;vec4 wP_=vec4(transformed,1.);
#ifdef USE_INSTANCING
wP_=instanceMatrix*wP_;
#endif
vWP=(modelMatrix*wP_).xyz;
#endif`;var Di=`
uniform float uTime,uOpen,uAhead;uniform sampler2D uLight;uniform vec3 uSun,uSunCol,uSkyCol;
float openAt(float z){float s=mod(-z,${rn}.);return smoothstep(430.,505.,s)*(1.-smoothstep(880.,950.,s));}
// Sunlight falling through a canopy that is never drawn: soft discs slide over everything below it.
float dapple(vec3 p){
  float o=openAt(p.z);if(o>.99)return 1.;
  vec2 q=p.xz-uSun.xz/uSun.y*p.y;q.y=mod(q.y,${rn}.);
  float a=texture2D(uLight,q/40.+vec2(sin(uTime*.31)*.004,uTime*.0011)).g,b=texture2D(uLight,q.yx/24.+vec2(uTime*.0013,sin(uTime*.4)*.005)).g;
  float d=clamp(a*1.05+b*.62,0.,1.25);
  return mix(.05+d*1.15,1.,max(o,smoothstep(15.,26.,p.y)*.8));}
vec3 haze(vec3 c,vec3 p,float dist){
  vec3 v=normalize(p-cameraPosition);float o=.5*(uOpen+openAt(p.z)),k=max(dot(v,uSun),0.);
  float dens=mix(.0118,.00165,smoothstep(0.,.8,o))*mix(1.,exp(-max(p.y,0.)*.03),.6);
  float f=1.-exp(-max(dist-7.,0.)*dens);
  vec3 shade=mix(vec3(.125,.185,.085),vec3(.40,.56,.80),o),lit=mix(vec3(.98,.84,.44),vec3(1.0,.93,.80),o);
  return mix(c,mix(shade,lit,pow(k,3.)*mix(.72,.5,o)),f);}
`;Ti.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogNear,fogFar;varying float vFogDepth;varying vec3 vWP;
${Di}
#endif
vec3 gSun=vec3(0.),gSunDir=vec3(0.,1.,0.);`;Ti.fog_fragment=`#ifdef USE_FOG
gl_FragColor.rgb=haze(gl_FragColor.rgb,vWP,vFogDepth);
#endif`;{let i=`vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif`;if(!Ti.lights_fragment_begin.includes(i))throw new Error("three.js changed its directional light shader");Ti.lights_fragment_begin=Ti.lights_fragment_begin.replace(i,`${i}
		#ifdef USE_FOG
		#ifdef HERO
		directLight.color *= mix( .5, 1., dapple( vWP ) );
		#else
		directLight.color *= dapple( vWP );
		#endif
		#endif
		gSun = directLight.color; gSunDir = directLight.direction;`)}var vw=`
vec4 wA_=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
wA_=instanceMatrix*wA_;
#endif
wA_=modelMatrix*wA_;`;function Nt(i,e={}){return i.customProgramCacheKey=()=>JSON.stringify([e.leaf,e.sway,e.near,e.rect,e.key,e.hero]),e.hero&&((i.defines??={}).HERO=""),i.onBeforeCompile=t=>{Object.assign(t.uniforms,ht,e.uniforms),t.vertexShader=`uniform float uTime,uNear;${e.sway?"attribute float sway;":""}${e.rect?"attribute vec4 aRect;":""}${e.vertPars??""}
`+t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
${e.rect?`vMapUv=aRect.xy+uv*aRect.zw;
#ifdef USE_NORMALMAP
vNormalMapUv=vMapUv;
#endif
`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${e.sway||e.near?vw:""}
${e.sway?`{float g=uTime*1.35+wA_.x*.21+wA_.z*.17+position.y*.35;transformed+=vec3(sin(g)+.45*sin(g*2.7+position.x*3.),.25*sin(g*1.7+position.z*2.),cos(g*.8)*.7+.4*sin(g*3.1+position.x*2.))*sway*${e.sway.toFixed(3)};}`:""}
${e.near?`transformed*=1.-smoothstep(uNear*${(e.near*.78).toFixed(3)},uNear*${e.near.toFixed(3)},distance(wA_.xz,cameraPosition.xz));`:""}${e.vert??""}`);let n=t.fragmentShader;e.fragPars&&(n=n.replace("void main() {",`${e.fragPars}
void main() {`)),e.leaf&&(n=n.replace("#include <map_fragment>",`#include <map_fragment>
{vec2 tx=vMapUv*vec2(2048.,3072.);float l=.5*log2(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx)))+1e-6);diffuseColor.a*=1.+max(l,0.)*.32;}`).replace("#include <normal_fragment_begin>",Ti.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{float b=saturate(dot(-normalize(vViewPosition),gSunDir));reflectedLight.directDiffuse+=gSun*diffuseColor.rgb*mix(.3,1.,step(diffuseColor.r,diffuseColor.g*1.2))*vec3(.98,1.12,.30)*(.07+.50*b*b*b)*(.65+.35*saturate(dot(-normal,gSunDir)));}`)),e.frag&&(n=n.replace("#include <map_fragment>",e.frag)),e.afterNormal&&(n=n.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${e.afterNormal}`)),e.afterLight&&(n=n.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${e.afterLight}`)),t.fragmentShader=n},i}function Yu(i,e){let t=new Gs(i),n=new Bi,s={value:0};n.add(new st(new Zn(10,48,32),new _t({side:zt,uniforms:{k:s,uSun:ht.uSun},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float k;uniform vec3 uSun;
float h(vec3 p){return fract(sin(dot(floor(p),vec3(12.98,78.2,37.7)))*43758.5);}
void main(){vec3 v=normalize(d);float u=v.y,s=max(dot(v,uSun),0.);
vec3 F=mix(vec3(.10,.16,.05),vec3(.34,.46,.17),smoothstep(-.2,.6,u));F*=mix(.45,1.5,h(v*7.+3.));F+=vec3(1.4,1.35,.85)*smoothstep(.45,.95,u)*step(.5,h(v*9.));F=mix(F,vec3(.05,.10,.09),smoothstep(0.,-.35,u));
vec3 O=mix(vec3(.75,.86,1.),vec3(.18,.36,.85),smoothstep(0.,.7,u));O=mix(O,vec3(.95),smoothstep(.55,.62,h(floor(v*5.)+.5))*smoothstep(.15,.4,u)*.7);O=mix(O,vec3(.10,.24,.10),smoothstep(.12,.04,u));O=mix(O,vec3(.05,.26,.28),smoothstep(.02,-.15,u));
vec3 c=mix(F,O,k);c+=vec3(1.,.9,.7)*(pow(s,40.)*mix(7.,16.,k)+pow(s,6.)*.8);gl_FragColor=vec4(c,1.);}`})));let r=[];for(let o=0;o<e;o++)s.value=o/(e-1),r.push(t.fromScene(n,.02,.1,50).texture);return r}function Ju(i){let e=new st(new Zn(900,48,32),new _t({side:zt,depthWrite:!1,depthTest:!1,uniforms:{...ht,sky:{value:i.sky},peaks:{value:i.peaks}},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D sky,peaks;${Di}
void main(){vec3 v=normalize(vD);float az=degrees(atan(v.x,-v.z)),el=degrees(asin(clamp(v.y,-1.,1.)));
vec2 uv=vec2(.425+az/360.,1.-(90.-max(el,.6))/91.4);
vec3 c=texture2D(sky,uv).rgb;float cl=smoothstep(.25,.6,min(c.r,c.g)/max(c.b,.001)*.75+c.r*.4-.1);c*=mix(vec3(1.5,2.35,3.1),vec3(3.0),cl);
c=mix(c,vec3(.62,.76,.98),smoothstep(9.,0.,el)*.55);
vec2 q=vec2((az+84.)/168.,(el+1.6)/26.6);
if(q.x>.001&&q.x<.999&&q.y>0.&&q.y<1.){vec4 p=texture2D(peaks,q);float e=smoothstep(0.,.05,q.x)*smoothstep(1.,.95,q.x);c=mix(c,mix(p.rgb*1.75,vec3(.42,.58,.82),smoothstep(6.,0.,el)*.5),p.a*e);}
else if(el<.1)c=vec3(.30,.44,.46);
float s=max(dot(v,uSun),0.);c+=vec3(1.,.85,.6)*(pow(s,300.)*14.+pow(s,14.)*.35);
float o=uAhead;vec3 wood=mix(vec3(.30,.38,.17),vec3(1.25,1.1,.55),pow(s,3.));c=mix(wood*mix(.8,1.25,smoothstep(0.,30.,el)),c,smoothstep(0.,.55,o)*.9+.1);
gl_FragColor=vec4(c,1.);}`}));return e.renderOrder=-100,e.frustumCulled=!1,e}var pA=new st(new et().setAttribute("position",new Ie([-1,-1,0,3,-1,0,-1,3,0],3)));pA.frustumCulled=!1;var yw=new Wi(-1,1,1,-1,0,1),Cw=new Bi().add(pA),dA=(i,e,t)=>new _t({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 uv_;"+e,...t}),El=class{constructor(e){this.r=e;let t={type:nn,depthBuffer:!1};this.main=new Vt(4,4,{type:nn,samples:4}),this.mips=[0,1,2,3,4].map(()=>new Vt(4,4,t)),this.down=dA({t:{value:null},p:{value:new fe},first:{value:0}},`uniform sampler2D t;uniform vec2 p;uniform float first;
void main(){vec3 c=texture2D(t,uv_).rgb*4.;c+=texture2D(t,uv_+p*vec2(1.,1.)).rgb;c+=texture2D(t,uv_+p*vec2(-1.,1.)).rgb;c+=texture2D(t,uv_+p*vec2(1.,-1.)).rgb;c+=texture2D(t,uv_-p).rgb;c*=.125;
if(first>.5){c=min(c,vec3(9.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(.75,1.7,l);}gl_FragColor=vec4(c,1.);}`),this.up=dA({t:{value:null},p:{value:new fe}},`uniform sampler2D t;uniform vec2 p;
void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(t,uv_+p*vec2(x,y)).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(c/16.,1.);}`,{blending:_i,transparent:!0}),this.end=dA({t:{value:null},b:{value:null},ex:{value:1},rush:{value:0},asp:{value:1},time:ht.uTime,flash:{value:0}},`uniform sampler2D t,b;uniform float ex,rush,asp,time,flash;
vec3 film(vec3 x){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(B*x,0.,1.);}
void main(){vec2 d=uv_-vec2(.5,.52);float r=length(d*vec2(min(asp,1.6),1.)*1.15),k=smoothstep(.42,1.05,r)*rush;
vec3 c;if(k>.002){c=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5);for(int i=0;i<7;i++)c+=texture2D(t,uv_-d*k*((float(i)+j)/7.)).rgb;c/=7.;}else c=texture2D(t,uv_).rgb;
c+=texture2D(b,uv_).rgb*.11;c*=ex*(1.-.26*smoothstep(.45,1.15,r));c=film(c);
float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.16);c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
c+=flash;c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5)-.5)*.014;gl_FragColor=vec4(c,1.);}`)}size(e,t,n){this.main.samples!==n&&(this.main.samples=n,this.main.dispose()),this.main.setSize(e,t),this.end.uniforms.asp.value=e/t,this.mips.forEach((s,r)=>s.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1)))}draw(e,t){pA.material=e,this.r.setRenderTarget(t),this.r.render(Cw,yw)}finish(){let{r:e,down:t,up:n,end:s,mips:r}=this,o=e.autoClear;e.autoClear=!1;let a=this.main;r.forEach((l,c)=>{t.uniforms.t.value=a.texture,t.uniforms.p.value.set(1/a.width,1/a.height),t.uniforms.first.value=c?0:1,this.draw(t,l),a=l});for(let l=r.length-1;l>0;l--)n.uniforms.t.value=r[l].texture,n.uniforms.p.value.set(1/r[l].width,1/r[l].height),this.draw(n,r[l-1]);s.uniforms.t.value=this.main.texture,s.uniforms.b.value=r[0].texture,this.draw(s,null),e.autoClear=o}};var vl={beech:[.00293,.83529,.24707,.99805,1.611,1.861],beech2:[.25293,.83529,.49707,.99805,1.609,1.844],oak:[.50293,.83529,.74707,.99805,1.654,1.836],tiny:[.75293,.83529,.99707,.99805,1.521,1.846],ivy1:[.00293,.50195,.12207,.83138,.82,4],ivy2:[.12793,.50195,.24707,.83138,.627,3.986],weep:[.25293,.50195,.37207,.83138,.623,4],weep2:[.37793,.50195,.49707,.83138,.594,3.977],sorrel:[.50293,.66862,.74707,.83138,1.953,1.156],periwinkle:[.75293,.66862,.99707,.83138,1.641,1.035],fern:[.50293,.50195,.74707,.66471,1.705,.762],celandine:[.75293,.50195,.99707,.66471,1.836,.822],dock:[.00293,.33529,.24707,.49805,2,1.652],grass:[.25293,.33529,.49707,.49805,2,1.545],foxglove:[.50293,.33529,.74707,.49805,1.523,1.715],lupin:[.75293,.33529,.99707,.49805,1.912,1.459],poppy:[.00293,.16862,.24707,.33138,2,1.16],daisy:[.25293,.16862,.49707,.33138,2,1.146],corn:[.50293,.16862,.74707,.33138,2,1.236],gold:[.75293,.16862,.99707,.33138,2,1.158],pinkf:[.00293,.00195,.24707,.16471,2,1.197],weed:[.25293,.00195,.49707,.16471,1.816,1.588],heart:[.50293,.00195,.74707,.16471,1.742,1.748],broad:[.75293,.00195,.99707,.16471,1.986,.811]};var Ku={fernA:{p:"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",i:"AAABAAIAAAACAAMAAwAEAAUAAwAFAAAAAQAGAAcAAQAHAAIACAAJAAYACAAGAAEACgAIAAEACgABAAAACwAMAAkACwAJAAgADQAOAAwADQAMAAsADwANAAsADwALABAAEAALAAgAEAAIAAoACgARABIACgASABAAEAASABMAEAATAA8AEQAUABUAEQAVABIAEgAVABYAEgAWABMADwATABcADwAXABgAEwAWABkAEwAZABcAFwAZABoAFwAaABsAGAAXABsAGAAbABwAHQAeAA0AHQANAA8AHwAgAB4AHwAeAB0AIAAhACIAIAAiAB4AHgAiAA4AHgAOAA0AIwAkACEAIwAhACAAJQAmACQAJQAkACMAJwAlACMAJwAjACgAKAAjACAAKAAgAB8AHAAbACkAHAApACoAKgApACsAKgArACwAGwAaAC0AGwAtACkAKQAtAC4AKQAuACsAKwAuAC8AKwAvADAALAArADAALAAwADEAMAAvADIAMAAyADMAMQAwADMAMQAzADQANQA2ACUANQAlACcANAA3ADYANAA2ADUANwA4ADkANwA5ADYANgA5ACYANgAmACUAOgA7ADgAOgA4ADcAPAA9ADsAPAA7ADoAPgA8ADoAPgA6AD8APwA6ADcAPwA3ADQANAAzAEAANABAAD8APwBAAEEAPwBBAEIAMwAyAEMAMwBDAEAAQABDAEQAQABEAEEAQgBBAEUAQgBFAEYAQQBEAEcAQQBHAEUARQBHAEgARQBIAEkARgBFAEkARgBJAEoARgBLADwARgA8AD4ASgBMAEsASgBLAEYATABNAE4ATABOAEsASwBOAD0ASwA9ADwATwBQAE0ATwBNAEwAUQBSAFAAUQBQAE8AUwBRAE8AUwBPAFQAVABPAEwAVABMAEoASgBJAFUASgBVAFYAVgBVAFcAVgBXAFMASQBIAFgASQBYAFUAVQBYAFkAVQBZAFcAUwBXAFoAUwBaAFsAVwBZAFwAVwBcAFoAWgBcAF0AWgBdAF4AWwBaAF4AWwBeAF8AYABhAFEAYABRAFMAXwBiAGEAXwBhAGAAYgBjAGQAYgBkAGEAYQBkAFIAYQBSAFEABQBlABQABQAUABEABABmAGUABABlAAUAAAAFABEAAAARAAoAZwBoAGkAZwBpAGoAagBrAGwAagBsAGcAawBtAG4AawBuAGwAbwBwAGsAbwBrAGoAcABxAG0AcABtAGsAcgBzAHEAcgBxAHAAdAB1AHMAdABzAHIAdgB0AHIAdgByAHcAdwByAHAAdwBwAG8AeAB5AHoAeAB6AHcAdwB6AHsAdwB7AHYAeQB8AH0AeQB9AHoAegB9AH4AegB+AHsAewB+AH8AewB/AIAAdgB7AIAAdgCAAIEAgAB/AIIAgACCAIMAgQCAAIMAgQCDAIQAgQCFAHQAgQB0AHYAhACGAIUAhACFAIEAhgCHAIgAhgCIAIUAhQCIAHUAhQB1AHQAiQCKAIcAiQCHAIYAiwCMAIoAiwCKAIkAjQCLAIkAjQCJAI4AjgCJAIYAjgCGAIQAhACDAI8AhACPAJAAkACPAJEAkACRAI0AgwCCAJIAgwCSAI8AjwCSAJMAjwCTAJEAjQCRAJQAjQCUAJUAkQCTAJYAkQCWAJQAlACWAJcAlACXAJgAlQCUAJgAlQCYAJkAmgCbAIsAmgCLAI0AmQCcAJsAmQCbAJoAnACdAJsAnQCeAJsAmwCeAIwAmwCMAIsAnwCgAJ0AnwCdAJwAoQCiAKAAoQCgAJ8AowChAJ8AowCfAKQApACfAJwApACcAJkAmQCYAKUAmQClAKQApAClAKYApACmAKMAmACXAKcAmACnAKUApQCnAKgApQCoAKYAaQCpAHwAaQB8AHkAaACqAKkAaACpAGkAagBpAHkAagB5AHgAqwCsAK0AqwCtAK4ArACvALAArACwAK0ArQCwALEArQCxALIArgCtALIArgCyALMAsgCxALQAsgC0ALUAswCyALUAswC1ALYAtQC0ALcAtQC3ALgAtgC1ALgAtgC4ALkAuQC4ALoAuQC6ALsAuwC6ALwAuwC8AL0AuAC3AL4AuAC+ALoAugC+AL8AugC/ALwAvAC/AMAAvADAAMEAvQC8AMEAvQDBAMIAwQDAAMMAwQDDAMQAwgDBAMQAwgDEAMUAxQDEAMYAxQDGAMcAxwDGAMgAxwDIAMkAxADDAMoAxADKAMYAxgDKAMsAxgDLAMgAyADLAMwAyADMAM0AyQDIAM0AyQDNAM4AzQDMAM8AzQDPANAAzgDNANAAzgDQANEA0QDQANIA0QDSANMA0wDSANQA0wDUANUA0ADPANYA0ADWANIA0gDWANcA0gDXANQA1ADXANgA1ADYANkA1QDUANkA1QDZANoA2QDYANsA2QDbANwA2gDZANwA2gDcAN0A2ADeAN8A2ADfANsA3gDgAOEA3gDhAN8A4gDjAOAA4gDgAN4A1wDiAN4A1wDeANgA5ADlAOMA5ADjAOIA5gDnAOUA5gDlAOQAzwDmAOQAzwDkANYA1gDkAOIA1gDiANcA6ADpAOcA6ADnAOYAzADoAOYAzADmAM8A6gDrAOkA6gDpAOgAywDqAOgAywDoAMwA7ADtAOsA7ADrAOoA7gDvAO0A7gDtAOwAwwDuAOwAwwDsAMoAygDsAOoAygDqAMsA8ADxAO8A8ADvAO4AwADwAO4AwADuAMMA8gDzAPEA8gDxAPAAvwDyAPAAvwDwAMAA9AD1APMA9ADzAPIA9gD3APUA9gD1APQAtwD2APQAtwD0AL4AvgD0APIAvgDyAL8A+AD5APcA+AD3APYAtAD4APYAtAD2ALcA+gD7APkA+gD5APgAsQD6APgAsQD4ALQA/AD9APsA/AD7APoA/gD/AP0A/gD9APwArwD+APwArwD8ALAAsAD8APoAsAD6ALEAAAEBAQIBAAECAQMBAQEEAQUBAQEFAQIBAgEFAQYBAgEGAQcBAwECAQcBAwEHAQgBBwEGAQkBBwEJAQoBCAEHAQoBCAEKAQsBCgEJAQwBCgEMAQ0BCwEKAQ0BCwENAQ4BDgENAQ8BDgEPARABEAEPAREBEAERARIBDQEMARMBDQETAQ8BDwETARQBDwEUAREBEQEUARUBEQEVARYBEgERARYBEgEWARcBFgEVARgBFgEYARkBFwEWARkBFwEZARoBGgEZARsBGgEbARwBHAEbAR0BHAEdAR4BGQEYAR8BGQEfARsBGwEfASABGwEgAR0BHQEgASEBHQEhASIBHgEdASIBHgEiASMBIgEhASQBIgEkASUBIwEiASUBIwElASYBJgElAScBJgEnASgBKAEnASkBKAEpASoBJQEkASsBJQErAScBJwErASwBJwEsASkBKQEsAS0BKQEtAS4BKgEpAS4BKgEuAS8BLgEtATABLgEwATEBLwEuATEBLwExATIBLQEzATQBLQE0ATABMwE1ATYBMwE2ATQBNwE4ATUBNwE1ATMBLAE3ATMBLAEzAS0BOQE6ATgBOQE4ATcBOwE8AToBOwE6ATkBJAE7ATkBJAE5ASsBKwE5ATcBKwE3ASwBPQE+ATwBPQE8ATsBIQE9ATsBIQE7ASQBPwFAAT4BPwE+AT0BIAE/AT0BIAE9ASEBQQFCAUABQQFAAT8BQwFEAUIBQwFCAUEBGAFDAUEBGAFBAR8BHwFBAT8BHwE/ASABRQFGAUQBRQFEAUMBFQFFAUMBFQFDARgBRwFIAUYBRwFGAUUBFAFHAUUBFAFFARUBSQFKAUgBSQFIAUcBSwFMAUoBSwFKAUkBDAFLAUkBDAFJARMBEwFJAUcBEwFHARQBTQFOAUwBTQFMAUsBCQFNAUsBCQFLAQwBTwFQAU4BTwFOAU0BBgFPAU0BBgFNAQkBUQFSAVABUQFQAU8BUwFUAVIBUwFSAVEBBAFTAVEBBAFRAQUBBQFRAU8BBQFPAQYBVQFWAVcBVQFXAVgBWAFZAVoBWAFaAVUBVgFbAVwBVgFcAVcBXQFeAVsBXQFbAVYBXwFdAVYBXwFWAVUBYAFhAV4BYAFeAV0BYgFjAWEBYgFhAWABZAFiAWABZAFgAWUBZQFgAV0BZQFdAV8BXwFmAWcBXwFnAWUBZQFnAWgBZQFoAWQBZgFpAWoBZgFqAWcBZwFqAWsBZwFrAWgBZAFoAWwBZAFsAW0BaAFrAW4BaAFuAWwBbAFuAW8BbAFvAXABbQFsAXABbQFwAXEBcgFzAWIBcgFiAWQBdAF1AXMBdAFzAXIBdQF2AXcBdQF3AXMBcwF3AWMBcwFjAWIBeAF5AXYBeAF2AXUBegF7AXkBegF5AXgBfAF6AXgBfAF4AX0BfQF4AXUBfQF1AXQBcQFwAX4BcQF+AX8BfwF+AYABfwGAAYEBcAFvAYIBcAGCAX4BfgGCAYMBfgGDAYABgAGDAYQBgAGEAYUBgQGAAYUBgQGFAYYBhQGEAYcBhQGHAYgBhgGFAYgBhgGIAYkBigGLAXoBigF6AXwBiQGMAYsBiQGLAYoBjAGNAY4BjAGOAYsBiwGOAXsBiwF7AXoBjwGQAY0BjwGNAYwBkQGSAZABkQGQAY8BkwGRAY8BkwGPAZQBlAGPAYwBlAGMAYkBiQGIAZUBiQGVAZQBlAGVAZYBlAGWAZMBiAGHAZcBiAGXAZUBlQGXAZgBlQGYAZYBWgGZAWkBWgFpAWYBWQGaAZkBWQGZAVoBVQFaAWYBVQFmAV8BmwGcAZ0BmwGdAZ4BnAGfAaABnAGgAZ0BnQGgAaEBnQGhAaIBngGdAaIBngGiAaMBogGhAaQBogGkAaUBowGiAaUBowGlAaYBpQGkAacBpQGnAagBpgGlAagBpgGoAakBqQGoAaoBqQGqAasBqwGqAawBqwGsAa0BqAGnAa4BqAGuAaoBqgGuAa8BqgGvAawBrAGvAbABrAGwAbEBrQGsAbEBrQGxAbIBsQGwAbMBsQGzAbQBsgGxAbQBsgG0AbUBtQG0AbYBtQG2AbcBtwG2AbgBtwG4AbkBtAGzAboBtAG6AbYBtgG6AbsBtgG7AbgBuAG7AbwBuAG8Ab0BuQG4Ab0BuQG9Ab4BvQG8Ab8BvQG/AcABvgG9AcABvgHAAcEBwgHDAcQBwgHEAcUBvAHCAcUBvAHFAb8BxgHHAcMBxgHDAcIBuwHGAcIBuwHCAbwByAHJAccByAHHAcYBygHLAckBygHJAcgBswHKAcgBswHIAboBugHIAcYBugHGAbsBzAHNAcsBzAHLAcoBsAHMAcoBsAHKAbMBzgHPAc0BzgHNAcwBrwHOAcwBrwHMAbAB0AHRAc8B0AHPAc4B0gHTAdEB0gHRAdABpwHSAdABpwHQAa4BrgHQAc4BrgHOAa8B1AHVAdMB1AHTAdIBpAHUAdIBpAHSAacB1gHXAdUB1gHVAdQBoQHWAdQBoQHUAaQB2AHZAdcB2AHXAdYB2gHbAdkB2gHZAdgBnwHaAdgBnwHYAaABoAHYAdYBoAHWAaEB3AHdAd4B3AHeAd8B3wHgAeEB3wHhAdwB4AHiAeMB4AHjAeEB5AHlAeAB5AHgAd8B5QHmAeIB5QHiAeAB5wHoAeYB5wHmAeUB6QHqAegB6QHoAecB6wHpAecB6wHnAewB7AHnAeUB7AHlAeQB7QHuAe8B7QHvAewB7AHvAfAB7AHwAesB7gHxAfIB7gHyAe8B7wHyAfMB7wHzAfAB8AHzAfQB8AH0AfUB6wHwAfUB6wH1AfYB9QH0AfcB9QH3AfgB9gH1AfgB9gH4AfkB9gH6AekB9gHpAesB+QH7AfoB+QH6AfYB+wH8Af0B+wH9AfoB+gH9AeoB+gHqAekB/gH/AfwB/gH8AfsBAAIBAv8BAAL/Af4BAgIAAv4BAgL+AQMCAwL+AfsBAwL7AfkB+QH4AQQC+QEEAgUCBQIEAgYCBQIGAgIC+AH3AQcC+AEHAgQCBAIHAggCBAIIAgYCAgIGAgkCAgIJAgoCBgIIAgsCBgILAgkCCQILAgwCCQIMAg0CCgIJAg0CCgINAg4CDwIQAgACDwIAAgICDgIRAhACDgIQAg8CEQISAhMCEQITAhACEAITAgECEAIBAgACFAIVAhICFAISAhECFgIXAhUCFgIVAhQCGAIWAhQCGAIUAhkCGQIUAhECGQIRAg4CDgINAhoCDgIaAhkCGQIaAhsCGQIbAhgCDQIMAhwCDQIcAhoCGgIcAh0CGgIdAhsC3gEeAvEB3gHxAe4B3QEfAh4C3QEeAt4B3wHeAe4B3wHuAe0B",lo:[-.2977,-.0288,-.3113],s:.6134,u:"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"},fernB:{p:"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",i:"AAABAAIAAAACAAMAAwAEAAUAAwAFAAAABAAGAAcABAAHAAUACAAJAAQACAAEAAMACQAKAAYACQAGAAQACwAMAAoACwAKAAkADQAOAAwADQAMAAsADwANAAsADwALABAAEAALAAkAEAAJAAgAEQASABMAEQATABAAEAATABQAEAAUAA8AEgAVABYAEgAWABMAEwAWABcAEwAXABQAFAAXABgAFAAYABkADwAUABkADwAZABoAGQAYABsAGQAbABwAGgAZABwAGgAcAB0AGgAeAA0AGgANAA8AHQAfAB4AHQAeABoAHwAgACEAHwAhAB4AHgAhAA4AHgAOAA0AIgAjACAAIgAgAB8AJAAlACMAJAAjACIAJgAkACIAJgAiACcAJwAiAB8AJwAfAB0AHQAcACgAHQAoACkAKQAoACoAKQAqACYAHAAbACsAHAArACgAKAArACwAKAAsACoAJgAqAC0AJgAtAC4AKgAsAC8AKgAvAC0ALQAvADAALQAwADEALgAtADEALgAxADIAMwA0ACQAMwAkACYAMgA1ADQAMgA0ADMANQA2ADcANQA3ADQANAA3ACUANAAlACQAOAA5ADYAOAA2ADUAOgA7ADkAOgA5ADgAPAA6ADgAPAA4AD0APQA4ADUAPQA1ADIAMgAxAD4AMgA+AD0APQA+AD8APQA/ADwAMQAwAEAAMQBAAD4APgBAAEEAPgBBAD8AAgBCABUAAgAVABIAAQBDAEIAAQBCAAIAAwACABIAAwASABEARABFAEYARABGAEcARwBIAEkARwBJAEQASABKAEsASABLAEkATABNAEgATABIAEcATQBOAEoATQBKAEgATwBQAE4ATwBOAE0AUQBSAFAAUQBQAE8AUwBRAE8AUwBPAFQAVABPAE0AVABNAEwAVQBWAFcAVQBXAFQAVABXAFgAVABYAFMAVgBZAFoAVgBaAFcAVwBaAFsAVwBbAFgAWABbAFwAWABcAF0AUwBYAF0AUwBdAF4AXQBcAF8AXQBfAGAAXgBdAGAAXgBgAGEAXgBiAFEAXgBRAFMAYQBjAGIAYQBiAF4AYwBkAGUAYwBlAGIAYgBlAFIAYgBSAFEAZgBnAGQAZgBkAGMAaABpAGcAaABnAGYAagBoAGYAagBmAGsAawBmAGMAawBjAGEAYQBgAGwAYQBsAG0AbQBsAG4AbQBuAGoAYABfAG8AYABvAGwAbABvAHAAbABwAG4AagBuAHEAagBxAHIAbgBwAHMAbgBzAHEAcQBzAHQAcQB0AHUAcgBxAHUAcgB1AHYAdwB4AGgAdwBoAGoAdgB5AHgAdgB4AHcAeQB6AHsAeQB7AHgAeAB7AGkAeABpAGgAfAB9AHoAfAB6AHkAfgB/AH0AfgB9AHwAgAB+AHwAgAB8AIEAgQB8AHkAgQB5AHYAdgB1AIIAdgCCAIEAgQCCAIMAgQCDAIAAdQB0AIQAdQCEAIIAggCEAIUAggCFAIMARgCGAFkARgBZAFYARQCHAIYARQCGAEYARwBGAFYARwBWAFUAiACJAIoAiACKAIsAjACNAI4AjACOAIgAjQCPAJAAjQCQAI4AkQCSAI0AkQCNAIwAkgCTAI8AkgCPAI0AlACVAJMAlACTAJIAlgCXAJUAlgCVAJQAmACWAJQAmACUAJkAmQCUAJIAmQCSAJEAkQCaAJsAkQCbAJkAmQCbAJwAmQCcAJgAmgCdAJ4AmgCeAJsAmwCeAJ8AmwCfAJwAnACfAKAAnACgAKEAmACcAKEAmAChAKIAoQCgAKMAoQCjAKQAogChAKQAogCkAKUAogCmAJYAogCWAJgApwCoAKYApwCmAKIAqACpAKoAqACqAKYApgCqAJcApgCXAJYAqwCsAKkAqwCpAKgArQCuAKwArQCsAKsArwCtAKsArwCrALAAsACrAKgAsACoAKcApQCkALEApQCxALAAsACxALIAsACyALMApACjALQApAC0ALEAsQC0ALUAsQC1ALIAswCyALYAswC2ALcAsgC1ALgAsgC4ALYAtgC4ALkAtgC5ALoAtwC2ALoAtwC6ALsAtwC8AK0AtwCtAK8AuwC9ALwAuwC8ALcAvQC+AL8AvQC/ALwAvAC/AK4AvACuAK0AwADBAL4AwAC+AL0AwgDDAMEAwgDBAMAAxADCAMAAxADAAMUAxQDAAL0AxQC9ALsAuwC6AMYAuwDGAMcAxwDGAMgAxwDIAMQAugC5AMkAugDJAMYAxgDJAMoAxgDKAMgAxADIAMsAxADLAMwAyADKAM0AyADNAMsAywDNAM4AywDOAM8AzADLAM8AzADPANAA0QDSAMIA0QDCAMQA0ADTANIA0ADSANEA0wDUANUA0wDVANIA0gDVAMMA0gDDAMIA1gDXANQA1gDUANMA2ADZANcA2ADXANYA2gDYANYA2gDWANsA2wDWANMA2wDTANAA0ADPANwA0ADcAN0A3QDcAN4A3QDeAN8AzwDOAOAAzwDgANwA3ADgAOEA3ADhAN4A3wDeAOIA3wDiAOMA3gDhAOQA3gDkAOIA4gDkAOUA4gDlAOYA4wDiAOYA4wDmAOcA4wDoANgA4wDYANoA5wDpAOgA5wDoAOMA6QDqAOsA6QDrAOgA6ADrANkA6ADZANgA7ADtAOoA7ADqAOkA7gDvAO0A7gDtAOwA8ADuAOwA8ADsAPEA8QDsAOkA8QDpAOcA5wDmAPIA5wDyAPEA8QDyAPMA8QDzAPQA5gDlAPUA5gD1APIA8gD1APYA8gD2APMA9ADzAPcA9AD3APgA8wD2APkA8wD5APcA9wD5APoA9wD6APsA+AD3APsA+AD7APwA+AD9AO4A+ADuAPAA/AD+AP0A/AD9APgA/gD/AAAB/gAAAf0A/QAAAe8A/QDvAO4AigABAZ0AigCdAJoAiQACAQEBiQABAYoAiwCKAJoAiwCaAJEAAwEEAQUBAwEFAQYBBAEHAQgBBAEIAQUBBQEIAQkBBQEJAQoBBgEFAQoBBgEKAQsBCgEJAQwBCgEMAQ0BCwEKAQ0BCwENAQ4BDQEMAQ8BDQEPARABDgENARABDgEQAREBEQEQARIBEQESARMBEwESARQBEwEUARUBEAEPARYBEAEWARIBEgEWARcBEgEXARQBFAEXARgBFAEYARkBFQEUARkBFQEZARoBGQEYARsBGQEbARwBGgEZARwBGgEcAR0BHQEcAR4BHQEeAR8BHwEeASABHwEgASEBHAEbASIBHAEiAR4BHgEiASMBHgEjASABIAEjASQBIAEkASUBIQEgASUBIQElASYBJQEkAScBJQEnASgBJgElASgBJgEoASkBKQEoASoBKQEqASsBKwEqASwBKwEsAS0BKAEnAS4BKAEuASoBKgEuAS8BKgEvASwBLAEvATABLAEwATEBLQEsATIBLAExATIBMQEwATMBMQEzATQBMgExATQBMgE0ATUBMAE2ATcBMAE3ATMBNgE4ATkBNgE5ATcBOgE7ATgBOgE4ATYBLwE6ATYBLwE2ATABPAE9ATsBPAE7AToBPgE/AT0BPgE9ATwBJwE+ATwBJwE8AS4BLgE8AToBLgE6AS8BQAFBAT8BQAE/AT4BJAFAAT4BJAE+AScBQgFDAUEBQgFBAUABIwFCAUABIwFAASQBRAFFAUMBRAFDAUIBRgFHAUUBRgFFAUQBGwFGAUQBGwFEASIBIgFEAUIBIgFCASMBSAFJAUcBSAFHAUYBGAFIAUYBGAFGARsBSgFLAUkBSgFJAUgBFwFKAUgBFwFIARgBTAFNAUsBTAFLAUoBTgFPAU0BTgFNAUwBDwFOAUwBDwFMARYBFgFMAUoBFgFKARcBUAFRAU8BUAFPAU4BDAFQAU4BDAFOAQ8BUgFTAVEBUgFRAVABCQFSAVABCQFQAQwBVAFVAVMBVAFTAVIBVgFXAVUBVgFVAVQBBwFWAVQBBwFUAQgBCAFUAVIBCAFSAQkBWAFZAVoBWAFaAVsBWQFcAV0BWQFdAVoBWgFdAV4BWgFeAV8BWwFaAV8BWwFfAWABXwFeAWEBXwFhAWIBYAFfAWIBYAFiAWMBYgFhAWQBYgFkAWUBYwFiAWUBYwFlAWYBZgFlAWcBZgFnAWgBaAFnAWkBaAFpAWoBZQFkAWsBZQFrAWcBZwFrAWwBZwFsAWkBaQFsAW0BaQFtAW4BagFpAW4BagFuAW8BbgFtAXABbgFwAXEBbwFuAXEBbwFxAXIBcgFxAXMBcgFzAXQBdAFzAXUBdAF1AXYBcQFwAXcBcQF3AXMBcwF3AXgBcwF4AXUBdQF4AXkBdQF5AXoBdgF1AXoBdgF6AXsBegF5AXwBegF8AX0BewF6AX0BewF9AX4BfgF9AX8BfgF/AYABgAF/AYEBgAGBAYIBfQF8AYMBfQGDAX8BfwGDAYQBfwGEAYEBgQGEAYUBgQGFAYYBggGBAYYBggGGAYcBhgGFAYgBhgGIAYkBhwGGAYkBhwGJAYoBhQGLAYwBhQGMAYgBiwGNAY4BiwGOAYwBjwGQAY0BjwGNAYsBhAGPAYsBhAGLAYUBkQGSAZABkQGQAY8BkwGUAZIBkwGSAZEBfAGTAZEBfAGRAYMBgwGRAY8BgwGPAYQBlQGWAZQBlQGUAZMBeQGVAZMBeQGTAXwBlwGYAZYBlwGWAZUBeAGXAZUBeAGVAXkBmQGaAZgBmQGYAZcBmwGcAZoBmwGaAZkBcAGbAZkBcAGZAXcBdwGZAZcBdwGXAXgBnQGeAZwBnQGcAZsBbQGdAZsBbQGbAXABnwGgAZ4BnwGeAZ0BbAGfAZ0BbAGdAW0BoQGiAaABoQGgAZ8BowGkAaIBowGiAaEBZAGjAaEBZAGhAWsBawGhAZ8BawGfAWwBpQGmAaQBpQGkAaMBYQGlAaMBYQGjAWQBpwGoAaYBpwGmAaUBXgGnAaUBXgGlAWEBqQGqAagBqQGoAacBqwGsAaoBqwGqAakBXAGrAakBXAGpAV0BXQGpAacBXQGnAV4BrQGuAa8BrQGvAbABsAGxAbIBsAGyAa0BsQGzAbQBsQG0AbIBtQG2AbEBtQGxAbABtgG3AbMBtgGzAbEBuAG5AbcBuAG3AbYBugG7AbkBugG5AbgBvAG6AbgBvAG4Ab0BvQG4AbYBvQG2AbUBvgG/AcABvgHAAb0BvQHAAcEBvQHBAbwBvwHCAcMBvwHDAcABwAHDAcQBwAHEAcEBwQHEAcUBwQHFAcYBvAHBAcYBvAHGAccBxgHFAcgBxgHIAckBxwHGAckBxwHJAcoBxwHLAboBxwG6AbwBygHMAcsBygHLAccBzAHNAc4BzAHOAcsBywHOAbsBywG7AboBzwHQAc0BzwHNAcwB0QHSAdAB0QHQAc8B0wHRAc8B0wHPAdQB1AHPAcwB1AHMAcoBygHJAdUBygHVAdYB1gHVAdcB1gHXAdMByQHIAdgByQHYAdUB1QHYAdkB1QHZAdcB0wHXAdoB0wHaAdsB1wHZAdwB1wHcAdoB2gHcAd0B2gHdAd4B2wHaAd4B2wHeAd8B4AHhAdEB4AHRAdMB3wHiAeEB3wHhAeAB4gHjAeQB4gHkAeEB4QHkAdIB4QHSAdEB5QHmAeMB5QHjAeIB5wHoAeYB5wHmAeUB6QHnAeUB6QHlAeoB6gHlAeIB6gHiAd8B3wHeAesB3wHrAeoB6gHrAewB6gHsAekB3gHdAe0B3gHtAesB6wHtAe4B6wHuAewBrwHvAcIBrwHCAb8BrgHwAe8BrgHvAa8BsAGvAb8BsAG/Ab4B8QHyAfMB8QHzAfQB9AH1AfYB9AH2AfEB9QH3AfgB9QH4AfYB+QH6AfUB+QH1AfQB+gH7AfcB+gH3AfUB/AH9AfsB/AH7AfoB/gH/Af0B/gH9AfwBAAL+AfwBAAL8AQECAQL8AfoBAQL6AfkBAgIDAgQCAgIEAgECAQIEAgUCAQIFAgACAwIGAgcCAwIHAgQCBAIHAggCBAIIAgUCBQIIAgkCBQIJAgoCAAIFAgoCAAIKAgsCCgIJAgwCCgIMAg0CCwIKAg0CCwINAg4CCwIPAv4BCwL+AQACDgIQAg8CDgIPAgsCEAIRAhICEAISAg8CDwISAv8BDwL/Af4BEwIUAhECEwIRAhACFQIWAhQCFQIUAhMCFwIVAhMCFwITAhgCGAITAhACGAIQAg4CDgINAhkCDgIZAhoCGgIZAhsCGgIbAhcCDQIMAhwCDQIcAhkCGQIcAh0CGQIdAhsCFwIbAh4CFwIeAh8CGwIdAiACGwIgAh4CHgIgAiECHgIhAiICHwIeAiICHwIiAiMCJAIlAhUCJAIVAhcCIwImAiUCIwIlAiQCJgInAigCJgIoAiUCJQIoAhYCJQIWAhUCKQIqAicCKQInAiYCKwIsAioCKwIqAikCLQIrAikCLQIpAi4CLgIpAiYCLgImAiMCIwIiAi8CIwIvAi4CLgIvAjACLgIwAi0CIgIhAjECIgIxAi8CLwIxAjICLwIyAjAC8wEzAgYC8wEGAgMC8gE0AjMC8gEzAvMB9AHzAQMC9AEDAgIC",lo:[-.2908,-.0136,-.3521],s:.5933,u:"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"},rock0:{p:"6DE1NWfC4yBHGbLHJTzDHq7X7ldSFnXTpEhbIJnmCoh8OG5guY4JNLhsw3+4IzpqS2W7bVaoJ3DXcSipamcSbTqLUIv5RIiKD5dYTK6zTJ29Oc2XExvkIwC+f3pfNJBFSHrtKFxKzHpHL3o1UB6RH08Ljhi7JOQSbyRGL9oIfRV8GbgYClY3XCmiW1meUmq9e1+DX8CvxXp8cGq3yGpVZxu9TXambFzFOIPKPodI7JClNv//faiSHPz/A6lXKNb0Sm27VuYOemAfYLIl+G3/TIgr43nzTjpjD5KIOPZ2o4sxQwZiboxODErmraUeEs3vNmQvaJFq41rkXihpIlDIWSFrHhRVBqC7ZRgTEaDGPRTyFAnAsGsWJF1InXfkHxRcJIi3P3wvSndXTAQmcoCBR8w0n2D3GmFADBRoIS4dvgiIKWNPqw1SNptNyzpkT9tLm16cYDlZ9VDAXptD9FpNZld2S2DcYRNHgCK0C6/De4vVZLjRtYe/WkXpmo8mS0/1JZaxTS7TUXTfZlHTqXA7YV/aMlTpD9G0iFW3C6uaZmOgBnmVIJrOF33KsYYzC8GtEpQpIZ+9mTZbEAhWozP9HopITUHuHPNBk5IaKROmEZreMpJ8Vo9bH8eZvFeVENtEGGzbDlBbW24DYPlhO31oSQYYroDHPhwf1XgySTgQA27UOjYQFF/mY/6EWVfzZSM+f3VbM3EpcK0PHzXw4Y9kCoLYBJYNEb7XAzsGEHHEAm02Vb3drm5nMfz3Ll3GSS3XfSagETO+EY/PYMHEgJv4RhPAg05hZ3AdrELNWjklxEz0bewp0k3vHUrr5YHzKp78JHxII1z7PXNSDXZxPnW5VP9boa1MKmDh3KEGO3vhE34RW++NuZ6ZNiqsSHTKWSpvUSWaFo1OIW/ZZHl4xHOoSKruMVEUbK81/oP5YeSwoKfhMGPPaQkAAMOZAAB4FhSQEwMnEjmBuX84SlRAZ5D1EaOCeYtMAk2MpYdSWEGmdW63HwP44lCVGOjr8TD/E7u5CjbVDqiMEkNUDhWy73YmT5JCKKW6KXXOwoSCA1yBU3lcSu5WbnM9Uq1JSqgBHM/ZC2A+D7fM03dnDlOhq3ePB0eSVEmpELOGdigkOaQJ7jWtPSwB00gRU/wKNQlYBIGqMljSZv4o221MC6Rm2B2EDy9VsCJZEPBhWBZeD6tngm3QUCE0MATVF9GlRAO+I92luBteEf6DVWKpR/cAyT2LNqUAmkZySQAA2VKwLR4S4XByCUXYEyKfFIHKsUKFN/vTyTH9KyMOwFU4Jp8h40c8I0IkRChKFcklKT0+QgmtGVfaVoqKlX6hO2H4IhFcFi4wtBE3KguqfxAnKcqwhgxwEyFkdActGLRo8DpsH6Yy1ytwGFsbLFI+U5CVPTkaRMN7X0MkSXdzhyOQObunITU2Q5RcmSBmQhFF0ERjXRwUnjvCREId9gksMMKBVCJZPfGYNDu9Rh2hXUsWTUytgh7EPS83PjB/OSgXdDEVPnVxbS9yRi2W8ibjPtiD8xQoOrZnkBVAFG1BOlwiXL4EvQOGJqhzl04eZLAOXjWbD36BoSrcEj6noDbjUGM3OyYhQYh1KCqsQEwxBwDBJFiT8hXqDKKT+lV+HY4zgG2yKOAp9ErlDilk4VvgDjVqPFBpD1hWDwjUGgZTKWrFAxx7BBAuDkGCoFpmEfrg",i:"AAABAAIAAgADAAQABQAGAAcACAAJAAoACwAMAA0AAAAOAAEADwAQABEAEgATABQAEgAVABMAFgAXABgAGQAaABsAHAAFAA8AHQAeAB8AIAAhACIAGQAJABoAIwAkACUAJgAnAB4AKAApACoAKwAsAC0ALgAQAC8ACgAYAAgAMAAxADIALgAzABAANAA1ADYANwA4ADkAKAA6AAoAOwA5ADgAGgAJAAgALAArADwAPQA+AD8APwBAAD0APgBBAEIAQwBEAEUARgBHAEgASQBKAEsATABNAA0ATgBMAEgATwAzAFAAKABRACkAUQA4ACkAUgBTAFQAUwBVAFQAOgBWAAoAOwBXADkAEAAPAAUAEQBYADAAWQAfAB4AJAAjAAsALwAFAAcAWgBHAFsAWwBHAEYAXAADAAIAXQAEAF4ABABdAF8AMQBSACIAAQBgAFwAOABRADsAYQBiAAwAYwBkAGUAZgBeAAQAZwBoAB4AZwAeAB0AaQAvAAcAOwBqAFcAawBsAB8ACwAjAG0ADQAMAG4AIwBvAG0ASQBwAEoATQAkAAsACgBxACgAXQBeAHIAcwA5AFcAdAAKAAkAdABtAAoAPQBiAGEALwAQAAUAYgBuAAwAYgB1AG4AdgB3AHgAQQA9ABsAHQBsAEAAIwAlAHkADAB0AGEATQB6AAYATgB7AHoADQBNAAsADABtAHwACwBtAAwAZgB9AF4AfgB9AGYAbQBxAAoAbwBRAHEAUQBqADsACQAZAHQAGQBhAHQAbwBqAFEAfwCAAIEAIwB5AIIAJQAcAHkAMABYAFMAUQAoAHEAdQBsAGsAgwB1AGsAdQBAAGwAdQBiAEAABQAcACUAaQAHAIQAhQCCAIYAIwBqAG8AcQBtAG8AbQB0AHwAhgBqAIUABQAlAAYAgwBrAFkAWQCHAIMAfAB0AAwATQBMAE4AMwAuAFAABgAlACQAAwBcAIgAiQCKAEcAfwCBAFwAPgA9AEEAhgAhAFcAIwCFAGoAggCFACMATgBHAHsAegAHAAYAhAAHAHoAIgAyADEAggB5ADIAHAAyAHkARACLAEUATQAGACQAjACNABQAjgCNAIwAKwAtAI8AagCGAFcAkABXACEAaQBQAC4AaQAuAC8AkQBQAGkAEQAwABwAHAAwADIAkgCTAJQAhgCCAJUAUgAgACIADwARABwAlgAtAJcALQCWAI8AmACUAIAAmQCaAJsAmQCcAJoAMQAwAFMAVwCQAHMAiABDAJ0AggAyACIAXAACAAEAkABjAGUAYwCQACEAggAiAJUAlQAiACEAZQBzAJAAGgBfAF0ALQAsAJ4AAQAtAJ4AnwAEAF8APQAZABsAPQBhABkAoACcAKEAoAChAKIAaABnAF4AaAB9AB4AowBKAHAAmwCaAI0AjQCOAJsAnwCkAAAApQAWAFYAFgAYAFYAGAAKAFYAVQBTAFgAFACgABIAWQAeACcAQgBBAF0AGgBdAEEAGgBBABsAZwAdAKYApwA1ADQAoAAUAJoAjQCaABQAPwCmAB0APwAdAEAAqACXAKkAVgA6AKUAqgB4AKsAOQBzAGUARwBDAIkArACtAKAArgClAK8AOgAqAKUApQAqALAAKAAqADoAKQA4ACoAngAsADwAAQCeAGAAPABgAJ4AWgAmAJ0AqACxAJcArwClALAAnwBfAKQAHwBsAB0AsgA3ALMAlgB3AHYAdgCPAJYAtACOALUAtQCOAIwAKgA4ADcApwA0ABUANAATABUAsQC2AJcAtwC2ALEAuAC5AK4AuQAWAK4ApQCuABYAJwAmAFsAGgAXAF8ApABfABcAugA0ALMAugC7ADQAsACyALwAXACBAEMAuACvAL0AvgC9AK8AtgC3AL4AvgC/ALYAkgDAAHAAcADAAKMAQwBHAJ0AmwCOAMEAsAA3ALIAKgA3ALAAwACnAKMApwAVAKMAtgC/AMIAqgCUAJgAFQCtAKMAowCtAKwAsQC9ALcApAC9ALEAvQCkALgADgCxAKgAIADDACEAwQDDACAAkwDEAJQAxQCYAIAANwA5AMYAxgA5AGUAxgBlAGQAhgCVACEAFwAWALkAvgDHAL8AvwDHALwAvwC8ALIAAACkALEAAACxAA4AegBNAE4AFwC4AKQAFwC5ALgAxgDIALoAxgC1AMgAuACuAK8AyQCWAJcAyQB4AJYAdwCWAHgANAA2ALMAjAC7ALUAGgAIABgAjwA8ACsAjwB2ADwAPAB2AMoAPADKAMUAugCzAMYAswA3AMYArQAVABIAvwCyALMAvwCzADYAQwCBAEQAoACaAJwAGgAYABcArACgAKIAywCiAKEAoQCcAFUAoQBVAMwAowCsAEoArwDHAL4AxwCvALwAZAC0AMYAtQDGALQAZABjALQAvgC3AL0AgACUAMQAgADEAIsAiQBDAEUAiQBFAIoAxADNAIsAkwDNAMQAzQDOAIsAXABDAIgAlwC2AMkAUgBUACAAMQBTAFIASQDNAJMAzwDNAEkATAANAG4AcgBCAF0AQgByAD4AzQDPAFAATwBQAM8AnwAAAAIATwBLAMsAMwBPAMsAawAfAFkAyAC1ALoAugC1ALsAeADCAKsAgABEAIEAiwBEAIAATgBIAEcAxQBgADwAYADFAH8AfwBcAGAAxQCAAH8ANQDCAL8ANQC/ADYA0ACrADUAwgA1AKsAVQCZAFQA0QB7AEUAewBHAIoA0QCEAHsAzQBQAM4AkQDRAM4AzgBQAJEAygB2ANIAxQDKAJgA0gCYAMoAkwBwAEkAkgBwAJMA0AA1AMAANQCnAMAAPwByAF4APwBeAKYAhAB6AHsAywChADMAMwChAMwArABLAEoArADLAEsArACiAMsASQBPAM8ASQBLAE8APgByAD8A0gB4AKoAeADSAHYA0gCqAJgAtABjAMMAYwAhAMMAwwCOALQAwwDBAI4AmQBVAJwALQCpAJcADgCoAKkAAQAOAC0ADgCpAC0ArwCwALwASABuAHUAPQBAAGIAJgBaAFsAWgCdAEcAXgBnAKYAfQBoAF4AkQBpANEAaQCEANEAgwBIAHUAgwBGAEgASABMAG4AqwDQAMAAwACqAKsAlACqAJIAqgDAAJIARQCLANEAiwDOANEAyQDCAHgAyQC2AMIARQB7AIoANAC7ABMAEwC7ABQAuwCMABQArQASAKAAJwBbAEYAhwBGAIMAfQDTAB4AHgDTACYA0wCdACYAnwACAAQAWADMAFUAEQDMAFgAMwDMABAAzAARABAAwQAgAJkAmQCbAMEAmQAgAFQAWQAnAIcAJwBGAIcA0wB9AH4A0wCIAJ0ABAADAGYAfgBmAAMAAwDTAH4A0wADAIgA",lo:[-1.114,-.655,-1.6793],s:3.2967},rock1:{p:"cM0BQf0pHKWsVDw/PL0bQ7AvsGYednWWZ4PXSA24/ZQnVbStQNJHJDwcgdahMcg27cy6Iq0woaLkgodwBnb2eS90+6jlg599jyoaLkwbRxqxHtcWWxWSJgkcM92BSItGpRnRV1ZGtx+3Y1NPWybFVwY5JMbyE0okV+KuYSFU3e8rcQpsROxHX3hjdH51bbqY+K/la65cZbMaf2hsHdT4dqJrNd/vSllccg/HG50kfRAuBRSy+QKNBtmhfRkpCnqjIa5HVj5KLMNiVD5MN0pxcgSrp+aHft53edH7MI8aLar2dC9qTqAcbu5jjYkscoFc/8ymYZFWTfXsFlXgL/nWH8zfBOg1EyPlpuCJFaHp21ypMkLY/z3DOV7ZDEbsKJLiULSrOYkWggH8MJXgYAnaNrvilgVGQz3c//+8OPzDquM+Ckmvhec3J6uiThsvHAL9TTi6FH33Gy7AKMHoCdd3fZF+6MiuaOCXxetWgFiFqLQpFz0MOcbwKE0VcBubBadT7gPQCSt9uQYVEGlE7A5EBqx8jwK5FF5Reqr1doWHGeV2PWZpMvgxYauoMr9fUjW3c/DtUfywVyByEknotQZcFevzAAAWFEvp1esxDanBP9l4DHbM9XZ7QrImRZiSUFo1VFf4Y1dAa3OQC1whVXnOCBQt+lTsCHEiyWIGEwAAy1+nPwYaDUGNLm8OwUgTR7Amj373Pkgbt5/HOP0SfKLcJJ0KMJDjK6jVUJB5Ebrqw1JaFoDxvFZkW+GwgnNUbiZPAFL3f+F3nPPWfAyDculEeit6TQWfdl6JTg3JeAp9FgbeXGp8/SamWTPLeTyKRgTUaSltdpBmcTowhQuAgDxtEGwSjjatFuELrYfqEr0BsJIdDbYVb4hhB+8nIkoeTWgyPShRQAYj7xzuSXow1RfLOcjlbwGXI3v0qeGADlGQ09HwBa+YXcvdAsxwXk5lDKXGdT4/BrC0klEJCeGZMW/GAH+fEOccOKaJyuXbI6mJ8tykMKRm167UDr4WvpiKCvs7+O8zTmSHd/OXQvqeyx5nDRM2my04Ehsn9DJvDOw38juKgyGY49F3CkmvdTSSDQ/QvRVsDfXUEGzkBP96vkr6Aw15ojZVBAGJlT1tBSFzTrmFFBog9mf+COw6nmIfA1xMpvvVYkmdify1cC6WWc+3BZ7LprLqD/PpersYAE/C8KnqC8rl8Sx7BN1iKc7TIeZK19MmFRBheNQCOo1H5E6lDhrk8D4MDhvoPcZZBshXb8QeF0pGxr4ABZJJA631A5FGGUl2BEFgXXyNCa7AFWQCCnXL3gCiUmPIwwrjc1OlUAEvcSCUhA2CXwjGioM5Cl0+BaRECiBn/IlyCIJP7ar5FEoE6nDOBA5aoZEGAuKSXI4EBbC0SYC4BuKMpI1rCwJ9Z/lrTIWu5PvcPT/E374vAy5lADuSKz0XEq/MA/+VwqXQBrBtf78AAKKPvEscXpg+gYzTEroLksC2AfWixVDwgVSG3hwSgX+WB5hTaXSaJ4YPfj6GLAODPqdsxZt+EyQFfwuGNv5AYhdrZ8K7iPJvV2WRs1nQI4oL5lBMRqDKasdhKwvZFw81Q/JK5Ab0I3tcV8a5DmznXaWmECfpwXThDvvuU3NPeduEjaMDPPDM7C6hPRLXO65MMBgVMvVVafN1kg3GQqdfAhKRQRk20BWkSJ1Hkq7KQJEj",i:"AAABAAIAAwAEAAUABgAHAAgACQAKAAsADAANAA4ADwAAAAIAEAARABIABgAIABMAFAAVABYAFwADAAUAFAAYABkAGQAaABQADwAWABsADQAcAA4AHQAeAB8AAQAgACEAAwAiAAQAIwAVABQAJAAHAAYABwAkAA8AJQAmACcAIQAUACgAIQAYABQAKQAqACsAKwAqACwACwAZAAkAGQAlAAkAFAAaACMAAQAnACYAGAAgACYAAQAmACAALQAuAC8AMAAAACQAJAAAAA8AJQAZABgAJgAlABgAMQAyADMANAA1ADYALwA3ADgALwA5ADcAOgA7ADwABgA9AD4APQAGABMAPwBAAEEAQAA/AEIAQQBAAEMAIwAaADoAOgBEADsAGwAWAEUAQgAeAEAARgBHAEgASQBKAEsATABNADUATgABAE8AAQBOAFAAUQBSAFMAVABRAFMAVQBWAFcAWABZAFoAVQBYAFoAWwAtAFwAXAAtAF0AIgBeAAQAXwBgAAoAYQAjAGIAPABhADoAYwBkAGUAXgBmAGcAXwBoAGkAXwBpAGAAXQAtAC8AagBrAFQAVABTAGoAbABtAFEAbQBuAFEAUQBuAFIAEgARAGgAbwBXABIAEgBwAHEAcgBzADcACQAlACcACQAnAAoAdAB1AHYAdwB4AHkAdwB5AHoAewB8AH0AewA2AHwAZgByAGcAfgB/AG0AgAB7AEUAewCAAIEAUwCCAIMAUwCEAIIAPwCCAIQAIgADAIUANQB1AHQANQCGAHUAhwAfAHgAHQAfAIgAiQB5AIoAiwCMAIoAeQCLAIoAfgCNABMAUwCOAIQAjgCPAIQAkACRAEYAkgCTAJQAlACTAJUAjACLAJYAawBqAA0ADQBqAIMAagBTAIMAlwAHAJgABwCZAJgAeQB4AIsASQA3AEoAdwCHAHgAmgCbAHcAdwCbAIcASQCIAIcAlwCYAJwAnQCXAJwAEwCeAJ8ACACdABMAEwCdAJ4AKwBMACkATAA0ACoATAAqACkAeAAfAEIAHwAeAEIAiwBCAJYAiwB4AEIAhwCIAB8AiABLAB0ASwCIAEkAPAA7AEYAggBBAIMAPwBBAIIAlgBCAD8AKwAsAE0AjwA/AIQAPwCgAJYAfwB+AJ8AoACMAJYAoQCiAHcAogCaAHcAiQB6AHkARgA7AEcAowCkAKUApgCkAKMAMwCmAKMAHgCjAKUAbQB/AG4AfwCnAG4AnwCoAKkAnwCpAH8AfwCpAKcAUgBuAKcApwCOAFIAEwCfAH4AfgCqAD0APQCNAH4AEwCNAD0AjACgAIoAqwCKAKAAqwCJAIoAjgBTAFIAjgCnAKkAjgCpAI8AqQCoAKsAqwCPAKkASwBzAB4AcwAxAB4ANQA0AEwAoQCsAK0AoQB6AKwAegChAHcAjwCrAKAAgwBBAA0AQQAcAA0AfAA2AHQAdAA2ADUArgCsAHoAFAAWAA8ADwAoABQArwCJAKsAsABIADQANABIALEAlQChAK0AnACyAJ4AngCyAKgAngCoAJ8AoAA/AI8ADABWALMAVgAMAHAADQAMAGsAswBrAAwAQAAeAKUArwCuAIkAiQCuAHoAtACsAK8AtACtAKwAMgBzAHIANQCSAIYANQBNAJIAqACvAKsAtQCvAKgAmwBJAIcAmwA4AEkAtQB2ALYAtgC0ALUAtACvALUAlACVALQAlQCtALQAZgCmAHIApgAzAHIAtgB2AHUAdgCoALIAdgC1AKgArwCsAK4AbwC3AFAAbQBsALgAUQBUAGwAkgCUALkAuQCUALQAhgCSALkAtgB1ALkAtgC5ALQAhgC5AHUAugBpAIUAaQC7AIUAMQCjAB4AMQAzAKMAvAA7AEQAcwAyADEAdAB2AHwAdgB9AHwAPgA9AKoAAQBfACcAUABfAAEACwC9AEQARAC9ALwAvAC9ABcAAgAoAA8AQwBAAL4AXwBQAGgABwCdAAgABwCXAJ0AcgAzADIAuACqAG0AfgBtAKoAvwBaAKoAvwC4AGwAvwBsAFoAvwCqALgAHABBAMAAIgDBAF4AhQDBACIAtwBvABIATAArAE0AgADCAIEAgQDCALAAsADCAJAAOAA3AEkABAAtAFsAUAC3AGgAtwASAGgAgQA2AHsASgA3AHMAcwBLAEoAIwA6AGIAYQBiADoAVADDAGwAbADDAFYAVgBVAGwApgDBAKQAZgDBAKYAmgBdADgAmgA4AJsAXQAvADgAOwAFAEcABQA7ALwAmAB9AHYABABeAC0ALQBeAMQAYwBlAKUAxQCxAEgAxQBIAEcAKgA0ALEAsQAsACoAHQBLAB4AWABXAE4AVQBXAFgAUABOAG8AQAClAL4AvgDGAMcAbwBOAFcADwCZAAcAwADHAMYAZABpAGgAyACSAE0AyACTAJIALADIAE0AyQDIACwAyADJAJMALADFAMkAogDKAJoAygBdAJoAvQDLABcAAwDLAAoAywADABcAngCdAJwAWQBOAE8AWABOAFkARwDMAMUAxADNAC4AZwDNAMQAzQBnAHIAuwDBAIUAVQBaAGwAXgDBAGYAGgAZAAsAGgALADoACwBEADoAdgCyAJwAmAB2AJwARQB9ABsARQB7AH0AJAAGAD4APgAwACQAPgDOADAAkABGALAASACwAEYAFgDPAEUARQDPAIAAzwDCAIAAxgC+ANAAvgClANAApQBlANAAXwAKACcAgQA0ADYANACBALAAsQDFACwAyQBcAJUAlQBcAKEAyQBbAFwApAC7AGMApQCkAGMAuwCkAMEAyQDFAMwAWwDJAMwAZAC7AGkAZABjALsADgDRAAwAHADRAA4AwADRABwADADRAHAA0QBxAHAAmAAbAH0AmACZABsAmQAPABsAQQBDAMcAxwDAAEEAvgDHAEMAkwDJAJUAXACiAKEAXADKAKIAXABdAMoACgDLAL0AwADGANEAswBUAGsAswBWAFQAVgDDAFQAOQAvAC4AcgA5AC4AzQByAC4ANwA5AHIAzABHAAUALQDEAC4AxABeAGcAWgBZAM4ABQC8ABcACgBgAAMAugADAGAAxgDQANIA0AAQANIAYABpALoAVgBwAFcAVwBwABIAaAAQAGQAugCFAAMAzAAEAFsAEADQAGUAZQBkABAAEABoABEACwAKAL0APgCqAFoAWgDOAD4AzgBZADAAFQDPABYAzwAVAGEAFQAjAGEAIQAoAAIAAgABACEAIQAgABgAwgCRAJAAwgDPAJEAzwBhAJEAkQBhAEYAYQA8AEYAzAAFAAQAMADTAAAAAADTAAEAMABZANMAWQBPANMAAQDTAE8A0QASAHEA0gDRAMYA0gAQANEAEgDRABAA",lo:[-1.0136,-.4059,-1.0236],s:2.1041},rock2:{p:"cEuEQ///pTz+SEP8iTH2RKv6kFbERgv7ulh8S17zxjNRPJL62z2EIBvrl1jEMQ73dCd+S8Hvhi1AT+jqfRrSR47nqzgiKOLpg2P8IgTkW196NU3zZh33NV/dBRRzM97C7R0rKBG/2Ri4RGcdOBd0OnURzwNfOIgt6nwGOT5OSHddUQlcwnlhNhRxa4coRwQdhHcKRjoPu2pIS8MRtCv4VtPSW1LnJ+cDVUq5JIUGmlB7L+cIoTuDHi7oY1wqH/XjEWANRWLyh2DtR6XunEQBUB7YgSdtGBzMPT60EKnTkE+1DpfNdiJcPw8PYCPEIbcUbxrLNqEPxVdDSrPRrWnZO//Y1BFlUL7VSQ6bTcHGWGN7F2/dkgwjRU2+w3CyKL/H21GIBZe/NSKxVmrCGz6NDwTMmEq7VZ+642I5QRrMhVYrUV7AmmcnKkYF4HhSFd4S51ckG7IGHWwEDtbCgxDvTEa2CiyoUT6wP24lMVbENDVlV++19hr3F/md1DikA1K6EVt4VPGsARP9J2KjuHxxUvpQzl6CQxevkxFxJtAZVRGNIAwuzAkrJG0qIAldRsSm4itjBSmtaWcpKRW/fybRD5WtrmgfLl+8NmbKHEG4EZSoFf4dyY0LCdQ3R3TwAd9JeGVzJFm3WBiGJXyo5W0PHoK4gW3hD1ywUE65XMunk2ovKUemp2xACtiwGkuZAsKwAjlkBHaYIQkMIjBA4QQfJikriA7wIYs6gmoXBX+stAsMSwqPai36U8uRb0YpXr6kLG7bBoupLV1xBduhjQ/DIyuYFmgrVauWznTROsCHi3ErCNaS6RUAGC+TvFHmXL+Snmi8MO2ehQduNV14dFwwA0ee23v2WCMnzIMbVYdBkhHxTqqRohDGJ4CB0y2tBYCVWx9WDCeI9QU1MXsjAACFLg84EHjqIS+Sww2mMPwYzQtgLJwjHR2pT76CuB1oSj54rDr0VnR17n3AE7B9PV9pEgUUxxW3D8WC/l15X6+L9QgfREdypoqXQAYwjoDDV+5OwDO+CQ2D3nZgNEGB3Wg1BqKA4XS8Sxx/4VnZBMd/im0WUfKBHkj2AmiKNVI6ZDVyX2aeZRNlnllaZptfnwwrIZxN0BBIGDFJqQ3+EONcfG+LT3p0lzAxUapqWRw1SB1nCRfoClFwQXptDDR5qGQAAJhj3y8MTZotCifETLtJPHT7WpNvVz+KCCBtE2LkYU51rIAQI7Zu/GwTACRrsXVRXchl+CLQCb5ddINjAixTGzizF2AF3Dl8FFoK8zFQHB8PsgdoQT1dwEv/YtJZppHSFDRNmDOKD3NL5AfFNvBJ8h15GTFBOA6WRD9IMITwJxFc9khnEHkRJ1AMG9wHNUR3FKIrvjhvGOUc302hEjAjVwNgKGNBYEzcYIs2o2IfB8g8eRTqRAM5Zl6gXbg80XJBXw9AHYGvMxdGelG+EHQu7CGNSzwvv5RyDVE50WA4X/on2BC7RGktxo2KKx5BXy00Fg8qOJb/MZAdNJmeLXUj/JpCHQ4baZMNQMUkjD82VjUUGE4eVz4lFJJwM6k3MGkSWp0b+WBTRwINKZrWIjwYUocMHfQPm0+VUroUH37TU5Ic807QS4AOizl5MsYSq4wsQZwY4ktSOdIO9UTYJfkNfIk9JJIPoUeoFd4BzU73M5sHeFqrQFQHXGkfMzQJt0LEFwAAAEdtHrwE",i:"AAABAAIAAAADAAQAAAAEAAEABQAGAAcAAQAIAAIAAwAAAAcABQACAAYABAAJAAEACgACAAgAAQAJAAgAAgALAAYADAANAAcADgAPABAAEQASABMAFAAVABYAFwAYABkACwACAA4ACAAJABoAGwAcAB0AHgAGAAsADAAHAB8AIAADAA0ABAAhACIAIgAJAAQAHgALAAYAIwALAA4AJAAlAAYAJgAnACgAIgAhACkAKgAgAA0ABgALACQAIgAaAAkAEAAjAA4AKwAsAAoALQAfACUADgAKAC4AKgApACEALwANAAwAKgANAC8AMAAtACUALQAvAAwAJAALACMAKwAaADEAJQAkADIAIgAzABoAKQAqADQAMwAiADUANgA3ADgALwAtADkALgAsADoAIgApADUAOwAsADEAJAAjADIAKgAvADwAPQAxABoANQApADQAGgAzAD0AJQAyADAAEAA+ACMAMgAjAD8ABQAHAAAAMQAsACsAMgA/ADAAQAAzADUAEAAPAEEAQgAVABQAQwA0ADwARABFAEYALgA6AEcADwAuAEEAIQAEAAMAPwAjAEgASQA8AC8ASAAjAEoASwBDADwAPABJAEsASQAvAEwATQBOAE8ASQBQAEsAPQA7ADEAIwA+AEoAPgAQAFEAUgBMAC8ALwA5AFMAMwBUAD0ASQBMAFAASwBQAFUAQwBLAFUAMABWADkAVwAwAD8AOQBWAFMAQQAuAEcAVwBIAFgALwBTAFIAWQBaAFsAUgBTAEwAQAA1AEMAXABWADAARwA6AF0AXAAwAFcAPQBeADsAOwBeADoAXgA9AF8APQBUAF8AQABUADMAPgBRAEEAUABMAFMAUwBVAFAAUwBWAGAAYQBXAFgARwBiAEEAYwBAAGQAPgBBAGIAZQBgAFwAZgA+AGIAQABnAFQAIQAgACoAVABnAF8AQwBVAGgARwBpAGIAQABDAGQAYQBqAFwAFwBrAGwAXQA6AG0AbgBiAGkARwBdAGkAWABqAGEAZgBiAG4AbwBIAHAAYwBnAEAAUwBgAGUAcQBaAHIAUwBzAFUAZQBcAGoAcQB0AHUAaABVAHMAXgB2AG0AdwB2AHgAUwB5AHMANwBPAHoAcABmAHsAfABnAGMAUwBlAHkAXQBtAH0AXgBnAHgAfgBsAH8AgABvAHAAgABYAG8AXgB4AHYAQwBoAIEAZABDAIEAbQB2AH0AggBlAGoAbgB7AGYAYwBkAIMAhABqAFgAgwCFAGMAXQB9AGkAcwCBAGgAdgB3AH0AgACGAFgAWACGAIQAhwCIAIkAigCLAIwAewCAAHAAZwB8AIcAZwCHAHgAYwCFAI0AjgB3AHgAfQB3AI8AkAB7AIwAkQB5AGUAkgCGAIAAZACBABYAZQCCAJEAkwCUAI4AYwCNAJUAkgCAAJYAggBqAIQAhwB8AJcAmACBAHMAhACGAJIAmABzAHkAYwCIAJcAhwCXAIgAjQCFAIMAjABuAGkAkQCCAJkAggCEAJkALgAKACwAYwCVAJoAIAAhAAMAiABjAJoAgwBkABYAmQCEAJIAmwCWAJAAZwBeAF8AcABIAGYAjABpAIoAFgCNAIMAkQCZAJwAjgCUAHcAfQCKAGkAjACbAJAAnQCeAJ8AfQCgAIoAoQCHAIkAlQCNAJoAeACHAKEAFQCNABYAogB5AJEAmAB5AKIAmwCjAJYAoACkAIoAowCbAIwAQwA1ADQApQCMAIsAmAAUABYAmgCNABUApgCgAH0AFACYAKcAjAClAKMAOACoAKkABwAGAB8AfQCPAKYAmACiAKcATwCSAJYAoACmAKQAPgBIAEoAmgB/AIgAqgCrAKwApACtAIoAiQCuAKEAWQCLAIoAWQCKAK0ATwCZAJIAjgB4AK4ATwCWAK8ApgCwAKQAlgCjAK8AkwCOAK4AoQCuAHgAiQCxAK4AfwAVAEIArQByAFkAiQCIALIAFACnALMApAByAK0AtACvAKMApgCUALUAfwCyAIgApACwABMAmQBPAJwAtgCiAJwAtQCwAKYAcgBaAFkAiQC3ALEAuAATALAAswCnALkARQCLAFsApQC6AKMAFAB+AEIARQClAIsAtwCJALIAsgB/AGsAuwC8AL0AFACzAH4AtgCcAE4AWwBaAEUAvAC7AL4AqgC0AKMAfwBsAGsATwBOAJwAtQCUAJMAWgBGAEUAEQCwALUAEwBxAHIAuQCnAKIArACeAKgAcgCkABMApQBFALoAvwCTAK4AwACuALEAEQC4ALAAdQBGAFoAYQBcAFcAlwB8AGMAtwDAALEAwQCzALkAkwC/ABEAcQB1AFoAuQCiALYAKwAKAAgAwgAZAMMAEQC1AJMAOwA6ACwAuAARABMArgDAAL8ALQAMAB8AvQDEALsAwQB+ALMAqwCqALoAvgB+AMEAfgAXAGwAGgArAAgAwQC5AL4ArwC0AE8ATgBNALYABgAlAB8AqgCsALQAcQATAHQARABGAHUAvgC5ALwAEgB0ABMARAB1AHQAvQC2AE0ARQBEALoAQgB+AH8AlACPAHcARAAnALoAvgAXAH4ANwDFAE0AKABEAHQAtACsAKgAwADGAL8AqAB6ALQALgAPAA4AvAC5AL0AxwC3ALIAugAnAKsAwwDAALcAJwBEACgAtgC9ALkAAwAHAA0AxwCyAGsAtwDHAMIAAgAFAAAAJwCfAKsAyADGAMAArACrAJ4ANwBNAE8AJgARAL8AdAASACgAyQAnACYATwC0AHoAFwDHAGsAPAA0ACoAbQA6AF4AtwDCAMMAFwC+AMoAnwAnAMkAwwDIAMAAngCrAJ8AygC+ALsAyQAmAMsAJgASABEAFQB/AJoAjwCUAKYAxgDIAL8AnwDJAMwAywAdAMkAxwAZAMIAvwDIACYAJgDIAMsAUQAQAEEAygAYABcAFwAZAMcAHQDMAMkAuwDNAMoAogCRAJwAHQAcAMwAkACAAHsAegCoADgAzgCpAKgAHQDLAM8AXABgAFYAxQC9AE0AwwDQAMgAyADPAMsAHACfAMwAzQC7AMQAqACeAM4AGADDABkAygDRABgAngDSAM4A0wCpAM4AOAA3AHoAHACdAJ8AnQDSAJ4A0ADPAMgAqQDTABwAzQDRAMoAxQA3AM0AHQDPANAASABvAFgAvQDFAM0AzQDEAL0AnQAcANIANgDQANEAHQDQABsA0wDOABwA0QDNADYAOACpABwAGADQAMMA0AAYANEAOAAcABsA0AA2ABsANwA2AM0AzgDSABwANgA4ABsAAgAKAA4AFgCBAJgAugCqAKMAWQBbAIsASAA+AGYASABXAD8AJgAoABIAMAA5AC0AjAB7AG4AkACWAIAA",lo:[-.8577,-.5654,-1.35],s:2.991},rock3:{p:"aiyXA11rRxBaCcBluxy8CH1L7Q0hECxmaBPBDaduPgh9D/FwxxugG2pdXiGyL0JgI1+PCfpHfFXCBgVgTFUfBlRQlnE+EzphMknxCvdNvE2CCZpc9lcDCTpzGmP5Ed9yE1wJCYuDT9VDBptHxehWAd5P3bzQDKVaLM4yD1Vog+l1HLcQuuB1EXMd+9KeGVwNG9+7GT8UQ8a2Ea8Y7b3+GRwNFtEeEbUg/8zlCuIn5+bTH8URDrQPIiUROEghAwKCGUvqCFGc7zMAAGSQLl1FDL6KNFWDCj+U815jCZGUI1aLCVCavjmfEz+bbCWXDdiZEWEUFiabHFmLF9WacUf5EhCfMTYGBoRVVDBXCAdPPf+lECUkou6SEigf//8DCFo+7vplBiw3u/doDa0t8vNkF5wyBXTjUDxlY3O4UrtxtYCzTBZkWmJGT5OHfX9rSuSKIGJxRDuKenVWRA6P/ZzBNX2E+ofRMLGTYnCZOMWQMVbdWJ5/sz6ABp9rWy2ZBf50mSJwBXuSC3RNC5kOt294DBYYmmoyBhIgNH0SE6cbmnb2DS4wN5x/ETI0rKKHFGZJuYaxFLwUuXvVFSBIPGucDDk3eYO/LqIMl30zK1oLgIS6OrYjNWtfMsIY0XjWOFYswUptMWwlAlq3OJUirV2WFbQIkjWIQZBXAi4xUApu6DmuXPZjHTnOTlR2jENfXHx3qUTXUVWE+hvSM2xphRlFQTN+XTUFTSGKWUPxP/M9bFSXV9NdikzpXEtkoEGaXjltcl7uVIRuwogtE1JwAG6qFYZ6yHrYEyhxOohDEZOKSHfoEpORvoGJGwyUJY0tHnSVgH3HICaZB3hRHpGVH2FlIXiZXHfBNl6NRJ3sKLGHhfJpBJQ7oLbzDqJJgvbuEi5AzOEIJyMhwugeKfEnw9feLwRAkfAsIK1EGN/YMEQ7AuaiJjM++dstNVVIQQi9EGJ86BzxCJuLbB0gD9eV5wY6FuKRER2ZCv1121Z5Bc8mSFlfB6EVSFBjDTwVzlDWCUg+jkvlEGYkhEmNEswVgTubD8YZe0ImInAjwD+yNVE1dTohKos5BTwKLMaV90mCTKyJxqIPP8M8l6mrNlwnYJr4OecsnJe1P4E4SoJMPRQy4X76PuU9/2hgSJo7Q3iTQ+c43awlNVs836/IMnUqOolpQ1VHFrDeMnZPaqHoR/lVvofrR8VW7LuvQZRiVaWbRBpxILlmPORn5pQ6RdZ/U7SJFIB11KrzErleOtJBI6Bi/LfLHBd0684NNQ5Z/+IyLe9UolTwT/E4d0peSb8+gluMUKZImo0xEq5Uh56RD6xpWaOaE/V+JYnBD/1jgC2nDXswayNBHGxG2zeiHmIsujVMKBw4sx2MGk+bZqu7ISgK3pEeFgAADW+OBwoBXwQEFzx7WAVZMJWOTw3xNFmDAAAQH4CQvhJ0Jx2XEwrzK3OWfxJTOzOG0iJpQGGMhREqNxiVFPiMAlBNgvkXCSRPzOXpCuxdiiTfNJ6bDlw7SX+NuGi5VbRiz3ElSahg62EuTrtXtFx1UdxcvPFqFLVRt+x+FWtaUr9aL1ExqLBrD0Uzq1SlBpELX1CUEn8KulW4CXoEBERlGAMTDV8wC/wEu5E1F9AIW2eSCdkRjnlKHjIIm2oCBiwKpKRbH2x8Fpy9FQ4MwbDMFwIXsbArEzQgJK93K5YXG5q4JMQN",i:"AAABAAIAAQADAAIAAQAEAAMAAwAEAAUABgADAAUAAwAGAAcACAAJAAoACQAIAAsADAAKAAkADQAMAAkACQAOAA0ACwAOAAkADgAPABAAEQASABMAFAATABIAFQAWABcAFQAYABYAFwAZABoAFgAbABcAHAAbABYAFwAbABkAGwAcABkAHQAVABcAFQAWABgAFwAaAB4AHwAgACEAIgAjACAAIgAgAB8AHwAQACIAJAAlACIAIgAlACMAIAAjACUAJgAhACAAIQAmACcAJQAoACkAKQAgACUAKQAqACAAIAAqACYADQArACwALAAAAAIALAArAAAAHQAtABUAFQAtAC4ALwAwAC0ALQAwADEALQAyAC8AMwA0ADUANAA2ADcANgA4ADkAOgA3ADsAPAA5ADgAOQA3ADYANAA9ADYADQAAACsAAAANAD4ADgA+AA0AAAA/AAEAAAA+AD8APgAfAD8ADgAQAB8ADgAfAD4AIQBAAD8APwAfACEAQQBCAEMARABCAEEAQgBEAEMARABFAEMARgBHAEgARABIAEUASABJAEUASgBDAEUASgBFAEkASwBMAE0ATABOAE8AUABRAFIAUwBUAFUAVABWAFUAVgBXAFUAVgBYAFcAWQBaAFQAVABTAFkAWwBWAFQAVgBbAFgAUwBVAFwAXQBVAF4AVQBfAF4APQBgAF4AVQBXAF8AXwA9AF4AXwBXAD0AYQBiAGMAZABiAGEAZABlAGIAEAAPACIAIgAPAGIAYgBlACIAZQBkAGYAZABnAGYAZwBoAGYAZgBoAGUAZQBoAGkAaABnADsAaQBqACgAOwBrAGgAOwBnAGwAOwA8AGsANwA8ADsAPAA3ADkAaQBoAGsAawBqAGkAawA8AGoAaQAoAGUAbQAWADEALQAxABYAFgAuAC0ALgAWABUAFgBtABwAbQARABwAEQBuABwAbQAxADAALwAyAG8AFwBwAB0AcABxAB0ALQAdADIAMgAdAHEAcAByAHEAbwAyAHMAcQBzADIAcQB0AHUAdQBzAHEAdABxAHIAdgBzAHUAdQB0AHYAcgB2AHQAdwB4AHkAeQB6AHcAPwAEAAEAewB3AAQABAB3AAUAPwB7AAQAdwB7AHgAPwBAAHsAeAB7AEAAeABAAHkAQwB8AH0AfAB+AH0AfAB/AH4AfgB/AIAAQwBKAHwAgQCAAIIAgAB/AAwAfAAIAH8ASQAIAEoACAAMAH8AgAAMACwALAAMAA0AUACDAIQAhQCEAIMAJwAmAIYAJgAqAIYAKABqACkAKQBqACoAagCGACoAagA8AIYAOACGADwAOACHAIYAiACJAIoAigCLAIgAUQBPAE4ATgBSAFEASwBNAIoATABPAE0ATQBPAIwATQCMAIoAigCMAIsAjQCLAIwAUQCOAE8AjgCPAE8AjABPAI8AIgBlACQAZQAlACQAZQAoACUAiACQAJEAkQCJAIgAiwCNAJIAjQCMAI8AkwCIAIsAlACTAIsAlQCUAIsAiwCSAJUAkgCNAJUAlQA1AJQANQCVADMAlgCTAJQAlgCXAJgAlwCWAJQAmQCXAJQAmQCUADUANQA0AJkAOgCXAJkAmQA3ADoANAA3AJkAFACaABMAmwATAJoAmgAUAJwAnACdAJoAdgByAJ4AnwCeAJwAngCTAJYAngCWAJwAlgCdAJwAnQCWAJgAUQCgAI4AoQCgAFEAUQBQAKEAUABcAKEAhQBcAIQAXABQAIQAoACiAI4AVQCgAKEAXACFAFMAXABVAKEACwBJAKMARwCjAEkAowBHAKQAmwCkAEcAmwClAKQAowCkAKYAowCmAAsAYQCmAKQACwAIAEkApwCAACwApwCoAKkAAwAHAKgAqACqAKkAqQCqAIUAqACFAKoAqAAHAIUAhQAHAFMABwBZAFMAqACnAAIApwAsAAIAAgADAKgAJwB5AEAAqwB5ACcAIQAnAEAASwCsAK0ASwCtAK4ABQB3AK8ArwAGAAUAdwB6AK8ArwCwALEAsgB5ALMAswC0ALIArwBZAAYAsQBZAK8ABgBZAAcAsQBaAFkAWgCxALUAtQC2AFoAtQC3ALYAsQCwALUAsAC0ALUAswC3ALQAtwC1ALQArwB6ALIAegB5ALIArwCyALAAsgC0ALAASgAIAHwADAAIAAoAtwBbALYAWgC2AFQAVAC2AFsAbQAwAC8AbQASABEAuABtAC8AuAAvALkAuAC6ABIAbQC4ABIAuAC5ALoAFAASALoAjgCNAI8ACwAPAA4AqQCFAIMASQBIAEcACwBjAGIADwALAGIAYwALAKYApgBhAGMAqwCzAHkAJwCGAKsAqwCGALsAWwC7AIYAuwC3AKsAswCrALcAWwC3ALsAvACHADgANgC8ADgAvAA2AD0AhwC8AD0AhgCHAFsAWABbAIcAWACHAFcAhwA9AFcAvQA0ADMAogCNAI4AjQCiAL4AvgCVAI0AvwC+AKIAvwAzAL4AMwC/AL0AlQC+ADMAoADAAKIAoABVAMAAogDAAL8AVQBdAMAAXQC9AMAAvQBdAF4AvQC/AMAAvQBeAGAAvQBgADQAPQA0AGAAuQAvAG8AuQBvAMEAuQDBALoAbwBzAMEAcwCfAMEAwQDCALoAugDCABQAnAAUAMIAwQCfAMIAwgCfAJwAdgCfAHMAdgCeAJ8AkQCQAMMAHABuAMQAxABuAEYAEwBuABEAbgBHAEYAEwCbAG4AbgCbAEcAcAAXAMMAcADDAHIAwwCTAHIAcgCTAJ4AkACTAMMAiACTAJAAxQDGAMcAfgDFAH0AxgDFAH4AgQB+AIAApwCCAIAApwCpAIIAggCpAMgAUABSAMYAUADGAIMAxgDIAIMAgwDIAKkAfgCBAMYAyADGAIEAgQCCAMgAyQDFAMcAQQCuAEgAygCuAK0ASACuAMoASABEAEEAQQBDAMsAQwB9AMsArgDJAMwArgDMAEsASwDMAEwAzADJAE4AzABOAEwArgBBAM0ArgDNAMUAxQDJAK4AQQDFAM0AQQDLAMUAxQDLAH0AxwDGAFIAxwBSAMkAyQBSAE4AOgCYAJcAmwCaAKUApAClAGEApQBkAGEAmgCdAKUAnQDOAKUApQDOAGwAZwClAGwApQBnAGQAnQA6AM4AzgA6AGwAnQCYADoAbAA6ADsAzwCsANAAzwDKAK0AzwBIAMoAxAAZABwAGQDEANEAGgAZANAA0ADRAEYAGQDRANAARgDPANAAzwBGAEgA0QDEAEYA0gCsANMASwCKANMA0gDDABcArADSAB4AkQDDANIAiQCRANIAigDSANMAiQDSAIoA0ACsAB4ArADPAK0A0wCsAEsAGgDQAB4AFwAeANIA",lo:[-.7752,-.029,-.5251],s:1.6262},rock4:{p:"BWTwYd43CGTRX/hLCofXZQ43CUkuaKdL8lweYyVbTZdmZgs3Uq5CYZ8vkIoiY5sZY3HIZZoes4GNYeYuNqDyZ2NQEoOyZNRWK3frYT5s548PZshrZ421ZV1+nYA0Z2mBs1GsZLhyEdpqVIcYELfLZ0BK39QUZO5ILNdcaJ1UnN2/YjJSzMCKatJnos8eaz1mRcV8b5p1NMulCGKmTdExEeSqVMoFDJKrxrr3EC6t5tsgF7ekf9nRO1OkFuWIG6cJGe/UP3YUM/dvHtcRscrPFhkJV9awNrURw+lJFZwVtsQ8UGynsKH7QECznpuGZ4yvub3KYw6lhbWbaLSnIMAlaXmZrGHfZGEljlCqYt4XBT/kaFNFl2ggYnEeC6ffaI+V5NrXNd+Ip9maN7t38s/oSkx1N9SCRi2C/c1DTEeBZMkBSi+XFt+xOOCZw8h6U9OYXM9AVy5t/sTpWueO98o1Ybt6B8pXbkp/FxOLIyM4PQOMLWVeBxMUS8lUyxEfLaV69BhaTIJayxt9Q2CNaCpqYm5SHTZQXRqQhiIYQ1Wiw4LtK+22GkxlWomtwWtzIv6xWVscXBSuQkPkYxOPLFL0YLibXkbhYYifljyyV+2sczsOYKafHzqlYc6Dhlu3X7iqsNj2E5UU/L1TE/YIEpxaCaQYo53pDpgIloboBkkOMXPDCakHsIKNBUE+NzMHEUcewJt6W3AT4IBBRmYMYmZAJ4AFAIB8VDq1xXlgZ72r25bna7WqiiktY3dBgx6/LmQl0Tr2ZH4mkt72VOJK6NxgTTFOPet5NChD6Oe5WUlAGjmpPCoCa0B2UzoHdCorMpwOWVdNYlINmYI1YFESIT/vWssOaGFZZUUVdPZcGNRMQvuiHJg80/fNHthFoeJ6DrFEffESFRJjQPBzE2ovx/JnHlVb6fd7FUY42c4BBDaOut6nCx2Q8NNHC8SbZ8nYAq99LNhKBVhgCrtrBRmI2ryFA/mUfIteCrd/AoCSCJ9z0qePAx+AcYdJCWlp/3Q1CO1b57VIA/tGLclYAdVPPLMAAApUoeRZDu8xy9ijDD43pcCLDvUckKmeCqg55sqWCIM/xezhE8h6vcHdTcsVp7PZbtWLqZ6eBDCQYYw3EKKc0owVEzCxzpYTDtynyf0+MOoan/taP4IX9OVwSBkTEP+tM4ko1OyZSFAt//jpRuAc8e3HU+AbTOjIVbMxyuoaWKsgc+fpW48yO2r+BsQ4UGI7Cu9MjGm4CsRLF0PoEwVBOk61E+5UJCdOFhgyfSUNE3E7zg4mGVVBGDyYFTZSEwtWGAZUZzadG+xh5lpgFBRohVNSGot6U2aBF1yQq0g3GQJwwwxGHUt6hVnLCTkIbkUCFgAAWkgFCp0HiTtKDIgKlx8IIF4gqTVUJD0AaykpIRAQA0Zoaf5gQjj8Z5ZfHiHgN2iw0OsHHi6BGaYWB+KiO7+5VXcZZSLRH32hfRs6J0apBBmNHgSF3BJAI9iHgTMDHkumEzCwIUewhSIzKMmv5EIRZfl2pZ04G1K16tsPFcScJOQaEH6Kcd8TGieTJuB5JYScoeblDauBSt/3DR2VNtlBDTqd+f5qHW4qYf2PJNQjG/XAFeIgMf0lIwkV//8oIAwf3/3rGtcgAAD8HJRet3edF0+Ud3dBGvKjSGguGx+SNF6fF9WZ9ILTGQOyJlp0GoymcEZKHa2w",i:"AAABAAIAAwABAAAAAwAEAAEABQAGAAcABwAIAAkACQAFAAcACQACAAUABQAKAAYAAgAKAAUAAQALAAIAAQAMAAsACwAMAA0ABAAMAAEADQAMAA4ADAAPAA4ABAAQAAwAEQASABMAEwAUABUAEwASABQAEgAWABQAEgAKABYAFwAVABQAFAAWABcAFwAWABgAGQAaABsAGwAaABwAHQAeABoAHwAgACEAHwAiACMAJAAiAB8AJQAmABoAJQAnACYAKAAnACUAKAApACcAKAAqACkAAAArACwAAAAtAAMACAAuACsACAACAAkACAAAAAIACAArAAAAKgAvACkAMAAxADIAMgAzADAAMgA0ADMAMwA0ADAANQA2ADAANQAlADYANAA1ADAANQA3ACUAMgA4ADQANAA4ACoAOQA0ACoANAA5ADUAOgAqADgAOgA7ACoANQA5ADcAJQA3ACgAKAA3ADkAOQAqACgAPAA9AD4APwBAAD0AQAA+AD0APwBBAEAAQABBAEIAQQBDAEIARABDAEEARQBGAEcARQBIAEYAEABJAAwASgAMAEkASQBLAEoATABDAEQATABNAEMATgBNAEkATgBDAE0ATQBLAEkATwBGAEgASwBGAE8ASgBLAE8ATQBMAEYATQBGAEsAIgAkAFAAUQAiAFAAUQBSAFMAIwAiAFEAVABTAFIAUwBVAFEAVQBTAFQAVgBXAFQAUQBVAFgAWABVAFkAWgBZAFUAJgBbAEUAJgAnAFsASABFAFsAJwBcAFsAXAAnAF0ASABbAFwAPABeAF8AXwBeAGAAYABeAC0APgBCAF4APgBAAEIAOABhADoAYQAXADoAYgAxAGMAYgAyADEAYgA4ADIAYgBhADgAZAAVAGEAFwBhABUAZQBmAFkAXwBgAGcAWQBaAGUAZgBoAFkAaABpAFkAZwBgAGoAagBoAGYAaABqACwALABqAGAALABgAAAACABpAGgAaABrAAgACABrAC4AawArAC4ALABrAGgAawAsACsAZQBqAGYAZQBnAGoAbABtAG4AbwBsAHAAcQBsAG8AYwBsAG4AbABjAHIAcgBjADEAcAByADEAcwBsAHEAcABsAHIAdAB1AHYAdwB4AHQAdAB5AHcAdAB6AHkAdAAZAHoAdgAZAHQAewB8AH0AfgB/AIAAfAB+AH0AgQCCAIAAggCBAHgAeAB3AIIAggB3AH0AggB+AIAAggB9AH4AgwCEAIUAhQCEAFIAUACDAFEAhQBRAIMAhACGAFIAUQCFAFIAhABvAIcAhwCAAIYAhACHAIYAgACHAIEAhgBUAFIAVACGAFYAhgCAAFYAeACBAIcAeACHAG8AcAB4AG8AdAB4AIgAcACIAHgADgAPAF0ADABKAA8ADwBKAFwAXQAPAFwASgBPAFwATwBIAFwAaQAIAAcAIwBRAFgAWACJACMABwBYAGkAWABZAGkAFwAYADsAOwAYAIoANgAlAB4AJQAaAB4ABgAKABIAAgANAAoAAgALAA0ACgAYABYAGAAKAA0AGAANAA4AfQCLAHsAiwCMAHsAjQAZABwAiwCOAIwAjACOAI0AGQCNAI4AjwAgAJAAIAAfACMAkQAgACMAkgCTAGMAkwCSAJQAkQCVACAAlgCTAJcAmACWAJcAYwCTAGIAjwCQAJQAkACVAJQAkAAgAJUAlACSAI8AkwCUAJcAlwCUAJUAkQCXAJUAkwCWAGIAYgCWAGEAZABhAJYAZACWAJgAmAATAGQAEwAVAGQAVgCZAFcAmgCZAJsAmQCcAFcAmgCcAJkAmQBWAJsAfwCbAFYAmgCdAJwAVwCcAJ4AnwCgAJ4AnACfAJ4AnACdAKEAogCfAJwAoQCiAJwAoQCjAKIAgAB/AFYAmgCbAKQApACbAH8ApACdAJoAnQCkAKUAfgB8AH8AfAB7AKYAfwCmAKQApgClAKQApgB/AHwAnQCjAKEApQCnAJ0AnQCnAKMAowCoAKIApQCjAKcAqQCqAFUAqQBVAFQAVwCpAFQAVwCrAKkAVQCqAFoAqgBlAFoAqwCsAKoAqwBXAKwAngCtAFcArQCeAKAArgBlAKoArgBnAGUArQCvAKwAVwCtAKwAPACtAKAAPABfAK0ArQBfAGcAqgCpAKsArgCqAKwArACvAK4ArwCtAK4ArQBnAK4ALwBdACkAXQAnACkAAwCwAAQAsAAtALEAXgCxAC0AXgBCALEAYAAtAAAALQCwAAMALwCKAA4ADgBdAC8AGAAOAIoAOwCKACoAigAvACoATABEALIAiABwALMAeQB9AHcAeQB6AH0AfQB6AIsAiwB6ALQAegAZALQAiwC0AI4AGQCOALQAWAAHAAYABgC1AFgAtgC3ALgAuAC3ALkAugC7ALYAuwC3ALYAtwC7ALwAtwBBALkAsgBBALcAQQCyAEQATAC8ALsAvABMALIAvACyALcAEAAEALAAsQAQALAAsQBCAE4AEACxAL0ATgBJAL0AQgBDAE4AsQBOAL0AGgC+ABwAvgCNABwAGgAmAL4AHAAZABsAkQAjAIkAEQCXAJEAkQCJABEAtQARAIkAtQCJAFgAlwARAJgAmAARABMAEQC1ABIAtQAGABIAvwB1AMAAwADBAL8AMQCzAHAAMACzADEAwQDCAB0AMAA2ALMAwgCzADYAwgAeAB0AwgA2AB4AiADDAHUAdQB0AIgAiACzAMMAdQDDAMAAwwCzAMAAdQDEAMUAdgB1AMUAdQC/AMQAxQAdAHYAdgAaABkAHQAaAHYAxAC/AMUAvwAdAMUAwADCAMEAvwDBAB0AswDCAMAAxgBjAG4AxwCSAGMAyAAkACEAJACDAFAAgwBxAIQAcQBvAIQAyQCPAMoAxwDKAJIAkgDKAI8AJAAfACEAIQAgAI8AxwBjAMYAyACDACQAyABxAIMAyAAhAMsAIQDJAMsAywDGAHEAywDKAMYAcQDIAMsAywDJAMoAIQCPAMkAcwBxAMYAygDHAMYAcwDGAG0AbQBsAHMAbQDGAG4AnwCiAKAAoACiAMwAoADMAD0AoAA9ADwAzACiAKgAqAA/AMwAqACjALgAowC2ALgAuAC5AKgAzAA/AD0AqAC5AD8AuQBBAD8ApgB7AIwAzQDOAM8ApgCMAM0ApgDQAKUAzwCmAM0ApgDPANAAjQDRAIwAzgCMANEAjADOAM0ARwDOANEAzgDQAM8ASQAQAL0A0gDOAEcA0gDQAM4ApQC6AKMAXgA8AD4AugC2AKMApQDQALoA0wDQANIAFwA7ADoAugDQANMA0gBHANMAuwC6ANMARwBGANMA0wBMALsAvgAmAEUA0QBFAEcATADTAEYAvgBFAI0AjQBFANEA",lo:[-1.314,-.4688,-.8974],s:2.492},cliff0:{p:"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",i:"AAABAAIAAwACAAEABAAFAAYABwAIAAkABwAJAAoACwAMAA0ABwAKAA4ADwAQABEADwASABMADwAUABAAEQAQAA0AFQAWABEABAAGABcAGAAZAAUABAAQAAUAFAAFABAABgAFABkADwARABoABAAXAAsADQAQAAQABAALAA0AGAAFABQAGwAUAAgAAAAcABQAAAAUABsAHAAYABQAAAAYABwACQAPABMAFAAPAAkACAAUAAkADAAVABEADAARAA0AAAACAB0AAgADAB4AHwADAAcAAwAIAAcAIAAJABMAAQAbAAgACgAhAA4AIQAKACAACQAgAAoACAADAAEAGwABAAAADAAiABUAIwAkACUAIwAlACYAJwAoACkAKQAkACMAIwAmACoAJgArACoAKgArACwALQArACYALgAvADAAMQAwAC8AMQAyADAAMwAvADQAMQAvADMALgAiAAwAIgAuADUAMgAxACoALAAyACoANgAMAAsANgAuAAwANgA0AC4ANAAvAC4ANAA2ADMALAA3ADgALgAwADUANQA5ADoANQAwADkANQA6ACIAOAAyACwAOwA8AD0APgA/AEAAPQBBADsAQgApACoANwArAEMAKgApACMANwAsACsAQgAxADMAMwA2AEIAMQBCACoAPQA8ACcAQgAXAD0AKQBCAD0AQgA2AAsAQgALABcAFwBBAD0AQAA7AEEAJwApAD0APwA7AEAAFwAGAEAARAAGABgAPgBEAEUARgAAAB0ARwAdAEgARwBJAEoAAABLABgATABNAD4AAABGAEsASgBEABgASQBEAEoAQQAXAEAARABJAE4ARQBMAD4AGQAYAAYARwBLAB0ASgBLAEcARgAdAEsARABAAAYAPgBAAEQAGABLAEoATwBQAFEAFgASABoAIABSAE8AUgBTAE8AVABVACAAVgBSABMAEgAWAFYAEwASAFYAUABPAFMAUwBWAFAAVgAWAFAAVgBTAFIAIABXACEAVwAgAFUAWABUACAAIABPAFgAUQBQAFkAGgARABYAEwBSACAAFgAVAFAAOQBaAFsAWgA5AFwAWgBdAFsAWQBeAF8AIgBbABUAXABeAFoAXgBdAFoAXQBeAFkAFQBbAF0AFQBdAFkAFQBZAFAAOgA5AFsAXAA5ADAAOgBbACIAXwBgAFkAWABPAGEAYQBZAGIAYQBPAFkATwBRAFkAYwBkAGUAZgBnAGgAZwBpAGgAaQBqAGgAagBpAGsAbABtAG4AbgBvAGwAcABxAHIAcwB0AHUAdgB3AHgAeAB5AHYAeQB4AHoAewB6AHwAeQB7AHYAeQB6AHsAewB8AH0AfgB3AHYAdwB+AGYAfgB/AGYAdgB/AH4AbAB/AHYAcgB/AGwAgAB0AHMAbgCBAG8AgQByAG8AggBtAGwAgwB0AIQAdACDAHUAcwCFAIAAaAB3AGYAdwBoAGQAZAB4AHcAYwB4AGQAeABjAHoAhgB6AGMAfQB8AIcAewBsAHYAhwCIAH0AggBsAHsAZwCJAGkAagBrAIoAgQCAAIUAcACFAIsAiwCMAHAAjACLAI0AjgCPAHUAjgCQAI8AkQBxAHAAiQBxAJEAkQBwAIwAiQCRAGkAkgBpAJEAawBpAJIAfAB6AIYAkwCGAGMAkwBjAGUAkwBlAJQAlQCUAGUAZgB/AHIAhQByAIEAcgCFAHAAbABvAHIAdQCDAI4AlgCXAJgAmQB7AJoAmACbAJYAnACdAJ4AnwCdAKAAnwCeAJ0AmAChAKAAoACiAJ8AowCkAKUApgCkAKMApwCoAKQAqQCqAKsAqgCsAK0AqwCqAK0AoAChAKIArgCvALAAsACiAKEAsQCyALMAsAC0ALUAsAC1AK4AlwC2ALcAmQCCAHsAuAC5ALoAugC5ALsAvAC5ALgAuQC9ALsAvgC/AMAAwAC/AMEAwACBAG4AgACBAMAAowDBAKYAwgCfAKgAqACmAMIApwCkAKYApgCoAKcAwADBAKMAtwDDAKEAwABuAL4AqwCWAJsAmwCpAKsAqQCbAJoAmACaAJsAmgCYAMQAqQCaAMUAxgCqAKkAnACeAMcAyACmAMEAmgB7AH0ArwCuALkAsAChAMMAtgDDALcAwwC2ALQAnACZAMQAtwChAJcAoQCYAJcAnADEAJ0AhACAAMAAhADAAMkAugDKAKQApADKAKUAqAC8AKQAqADLALwAywCvALwAyQDAAKUAwACjAKUAgACEAHQArwCiALAApgDIAMIAyADHAMIAxwCeAMIAwQC/AMgAsADDALQAfQCyAMUAsQDMALIAmQBtAIIAfQCzALIAbQC+AG4AvgBtAL8AmQC/AG0AvACvALkAuACkALwArgC9ALkAuAC6AKQAmACgAMQAxACgAJ0AnwDCAJ4ArwCoAJ8AogCvAJ8AvwCZAMcAxwDIAL8AmQCcAMcAmgDEAJkArACqAMYAsgDMAMYAqQDFALIAxgCpALIAxQCaAH0ArADGAM0AzgDPANAAjgDRANIAzwDTANAA1ADVANYA1wDVANQA0QDYAM4A1ADWANkA2ADPAM4A2gDQANsA1QDXANoA1wDQANoA2gDWANUA3AC9AK4A3QC9AN4A3wDgAN0A3QDhAN8A4ADiAOMA4wDkAOAAhADJAIMA3QDlAOEA4ADmAN0AuwC9AOYA3QDeAOUA5wDWAOUAgwDoAI4A1gDaAOUAzwDpANMA2ADpAM8A6QDYAOgA3wDpAOgA3wDoAOIA4gCDAMkA6ADYANEA6ADRAI4A4gDoAIMA4gDJAOMA2wDpAOEA6QDfAOEA2wDhANoA6QDbANMA2gDhAOUAyQClAMoAyQDKAOQAvQDdAOYA3wDiAOAA6gB8AOsAhgDrAHwA7ADtAO4A7wDwAPEA8gDxAPAA8wD0APUA9gDzAPcA+AD5APoA+QD4AOwA+wD8AP0A/gD7AP8A/AAAAf0A+wD+AAEBAAHsAAIB+wADAfwA+AACAewABAEFAQYB/wACAfIAhwDqAAcBBAEHAQUB6gAFAQcB8AAIAf8A/wAIAf4A7wAIAfAA8AD/APIACQH6AAoBCwEKAfoA+QALAfoA6gDrAAUB/gAIAQwBCAHrAAwB7ADuAA0BDAHrAA4B8QDyAA8B8QAQAREBDwEQAfEAEgEGAe8AEgHvABMBsQCIABQBBwEUAYgAFQEQAQ8BDwEWARUBFwEWAQ8B8gAXAQ8BEAEYARkBGgEYARABGgEQARUBGwEBAf4AHAH7AAEB7QD7ABwBBgEUAQQBFAEHAQQBHQH4APcAHgEfASABBgEIASEBBgEFAQgBDQEiAQsBDQELAfkA7AANAfkA9gAfAfQA+wDtAAMBAAEDAewAIwELASIBCwEjAQoB/wD7AP0A8gAdARcBAwHtAOwA9QD3APMA9wD1ABUBFQEWAfcAHgH1AB8BJAEeASABJAH1AB4B9QAkARUBCQEKAfYAAgH4AB0BJQEmARsBJwEOASUBCQH3APgAGwEnASUBDAEOAScBJwEbAf4A/gAMAScBFwEdAfcAFgEXAfcA7wDxABEBEQETAe8AHQHyAAIBBQHrAAgB7wAGASEB9wAJAfYA+AD6AAkBBwGIAIcAkwDrAIYA/wD9AAIBEQEZARMBsQCzAIgAGQERARABhwB8AOoACAHvACEBAAECAf0A8wD2APQA9QD0AB8B6wCTAA4BAAH8AAMBKAEpASoBKwFeAFwALAEtAVwALgEtASwBLgEsASgBLAFcACgBKAFcACkBLwEuASoBKAEqAS4BMAEvASoBMQEwASoBHwEwATEB9gAwAR8BMgEvATABCgEjATMBMgEKATMBMAH2ADIBCgEyAfYAKgEpATcANAFeACsBXgA0AV8ANAE1AV8AMQEgAR8BNgEzASIBIwEiATMBNgE3ATIBOAEyATcBNgEyATMBMQEqASABOQEgASoBMgApATAAKQFcADAAMgA4ACkBOgE7ATwBPQE6AT4BLQA3AEMAPwEmACUAQAFBAUIBPgFDAUQBRQFDAT4BrQBCAUYBRgFCAUcBSAE8ATsBOwFJAUgBSgFLAUwBRQE+ATwBRAFNAT0BPgFEAT0BTgFPAUMBTwEtACYAKwAtAEMASwEmAD8BTQFQAT0BTwEmAEsBTwFKAUQBSgFPAUsBRwFRAVIBTQFKAUwBTQFEAUoBSQFTAUIBUwFJATsBOQFUASQBIAE5ASQBVQFNAUwBrQCsAEABRAFDAU8BLQBUATkBTwFUAS0AVgFRAUcBVgFXAVABUAFXAT0BUQFWAVABKQE4ADcAQgGtAEABNwA5ASoBQgFTAUcBPAE+AToBOwFWAVMBRwFTAVYBOgFWATsBVgE6AVcBVwE6AT0BNwAtADkBWAFLAT8BzQASAVkBEgHNAMYATgFaAVsBzACxABQBzQBcAawArABcAUABFAESAcYAxgDMABQBXQFUAU4BFQEkAVQBFQFUAV0BFQFdARoBTwFOAVQBWwEaAU4BXQFOARoBXgESARMBXwFgAWEBBgESARQBWgFDAUUBXgFhAVkBYQFeAV8BTgFDAVoBSAFhAWABRQFiAWMBYAFjAUgBXgFZARIBWQFhAUIBQQFZAUIBQQHNAFkBQAHNAEEBXAHNAEABRQE8AWIBYwFiATwBYwE8AUgBYQFIAUIBSQFCAUgBWwEYARoBWwFkARgBRQFjAVoBGQEYARMBGAFeARMBGAFkAV4BYwFkAVoBXwFeAWQBXwFkAWMBXwFjAWABWwFaAWQBZQFmAWcBaAFlAWcBZwFpAWgBZwFmAWoBagFmAWsBbAFtAW4BbgFvAWwBbwFwAWwBcQFtAXIBcQFuAW0BcQFvAW4BcwFxAXQBcQFyAXQBdAF1AXMBcAF2AXcBeAF3AXkBcwFvAXEBcAFvAXMBdgFzAXoBcwF2AXABewF8AX0BfgF1AX8BdQF+AXMBegFzAX4BcgGAAYEBgQGAAYIBdgF6AXkBdgF5AXcBbQGDAYIBgwFtAQ0BbQEiAQ0BDQHuAIMB7QCDAe4AeAF5AS4BZgGEAWsBhQFoAWkBgwHtAIIBbQGGAXIBgAFyAYYBhgGCAYABbQGCAYYBggGFAYEB7QCFAYIBhwF/AXQBdAF/AXUBhwF0AXIBeAE4AXcBcAF3AWwBiAFsAXcBOAGIAXcBbAE2AW0BeAEvATIBNgEiAW0BiAE4AWwBMgE4AXgBNgFsATcBNwFsATgBeQF6AYkBhQHtAGgBigFlAWgBJgFmAWUBigEmAWUBaAEcAYoBHAFoAe0AGwEmAYoBGwEcAQEBigEcARsBagFrAYQBYAA1AYsBNQErAYsBNAErATUBiwGMAWAAjAGLAY0BiwErAY0BjgGPAZABkQGSAZMBlAGSAZEBlAGVAZIBkAGSAZYBlQGWAZIBYgCVAZQBlgGNAZABlgGMAY0BjAGWAZUBNQFgAF8AWQBgAJUBLgGOAZABlQFiAFkAlwFhAJgBmAFhAGIALQEuAZABlQFgAIwBLQGQAVwAKwFcAI0BXACQAY0BkQFiAJQBYgCRAZgBjgEuAXkBLwF4AS4BkwGZAZEBmQGTAZoBmwGcAZ0BnQGcAZMBkwGcAZoBngGXAZ8BmQGYAZEBmAGZAZcBnwGXAZkBkgGgAZ0BkwGSAZ0BiQGOAXkBiQF9AY4BiQF7AX0BfAGPAX0BjgF9AY8BjwGgAZIBjwGSAZABoQGiAaMBpAGlAaEBogGhAaYBpwGkAagBpAGnAakBpgGqAaIBqQGrAaQBrAGiAaoBqgGtAa4BqgGuAawBrQGvAa4BowGiAa8BrgGvAaIBrgGiAawBsAGqAaYBhAGqAbABhAFmASYBsQGvAa0BlQCxAa0BlQCtAZQAlACtAZMAsgGjAbMBswGjAZUAlQCjAa8BJgG0AYQBZACzAZUAlQBlAGQAqgGEAbQBqgG0Aa0BkQCnAZIAtAEOAa0BtAElAQ4BJQG0ASYBrQEOAZMApAGhAaMBpwGoAaQBowGyAbUBigCkAaMBtgGKAKMBtQG2AaMBswG2AbUBsgGzAbUBswFkALYBtgFkAGoAigC2AWoApAGKAGsAawCSAKcBpwGkAWsAagBkAGgAtwG4AbkBugG7AbwBuAG9Ab4BvwHAAcEBwgHDAcQBwgHFAcMBxgHHAcgByQHCAcoBywHCAckBzAHNAcsBywHNAb8BzgHHAcMBzgHDAcUBxQHLAc8BvwHPAcsBuAG+AdABuAHQAbkBtwHRAbwB0gHTAc0BvgG9AdIB1AHSAc0BywHFAcIBtwG8AbsBzQHTAcABvQG7AdIB0wHSAbsBwAG/Ac0BwwHHAcQBywHUAcwBvQG4AbcBvQG3AbsBvwHBAc8BywHVAdQB1gHXAdgB1gHZAdcB2gHbAbcB3AHdAd4B3gHfAeAB4QHgAd8B4gHhAeMB3wHeAeMB4QHfAeMB5AHjAd4B5QHiAeMB5gG3AbkB2gG3AeYB5wHaAeYB6AHbAdoB5wHoAdoB6QHbAeAB4AHbAegB5gHcAecB3AHmAeoB6AHnAeAB4AHhAekB3gHnAdwB4AHnAd4B6wHsAe0B7QHuAeQB6wHvAewB8AHxAfIB8wHxAfAB8wHpAfEB9AHyAfEB9QHyAfQB4gH2AeEB4QH2AfcB9wH2AfgB5QH2AeIB9gHlAfkB2AH6AfgB9gH5AfsB+wH4AfYB5QH8AfkB+QH9AfsB+AH7Af4B+AHWAdgB1gH4Af4B/QH+AfsB6QHzAdsB6QH3AfEB/wHxAfcB9AHxAf8B4QH3AekB+AH6AfcBAAIBAusBAgIAAtwB7QHeAesB3QHcAQAC3QEAAusB6wHeAd0B7wHrAQMCAQIDAusB5AHeAe0B3AHqAQICtwHbAdEBBALRAdsB2wEFAgQCBgIFAtsB8AEHAvMBBwLbAfMBCAL0AQkC9AEIAvUB9wH0Af8BCgILAgwC1QENAg4CDQIPAg4CEALGARECEgITAhQCDQISAg8CFQIOAg8CDQIWAhICDgIVAhcCxwHGAcQBxAHKAcIBxgEYAhECEwIZAsYBGQLEAcYBxAEZAsoBEgIWAhMCEAITAsYBFwIaAg4CFgLKARkCFgINAsoBFgIZAhMCEQIbAhACFQIPAhICHAIDAgECHQIBAgACDgIaAtQB0gEeAr4B1AEaAh4CAwIcAh8C1QEOAtQBHAIBAh0CHAIdAh8CHQIaAh8C0gHUAR4CHwIXAiAC0AG+AeYBFwIfAhoCvgHqAeYBAgIdAgAC5gG5AdABvgEhAgICIQIdAgIC6gG+AQICGgIdAh4CHgIhAr4BHgIdAiECyQHKAQ0CDQLVAckBywHJAdUB1AHNAcwBIgIjAiQCSQAlAkwASQBIACUCJgJMACUCJwIjAiYCJQInAiYCKAIlAkgATABFAE4AKQIkAiMCKgInAiUCKwIsAioCIgI8ADsAJAItAiICLgItAiQCKgIlAisCKwIvAiwCKwIlAigCSQBMAE4AMAIjAiICTQAmAiMCTQBMACYCIgI7AD8AMAJNACMCPgBNAD8AMAI/AE0AIgI/ADACKwIxAi8CRQBEAE4AIwInAikCJwIyAsEBMwInAsEBMgI0AsEBzwE0AsUBxwE0AjUCKgIyAicCzwHBATQCMwIpAicCNAIyAjYCLAI2AioCNwI2AjgCNgI5AioCOgI5AjYCNQI0AjYCxwE1AjsCxQE0AscBxwHOAcUBOgIyAjkCMgIqAjkCOgI2AjICOwI2AjcCugE8Aj0CugG8AT4CPgK8AdEBwQE9AjMCPQIpAjMCJAIpAjwC0wG6AT0CKQI9AjwCwQHAAT0C0wE9AsABugHTAbsBPgIuAjwCugE+AjwCPwJAAkECQgJDAkQCQgJFAkYCQwJHAkQCRQJIAkYCRQJCAkQCRwJDAkkCQwJKAksCRwJFAkQCSwJMAk0CSAJFAk4CSQJPAkcCRwJPAkUCTwJQAkUCRQJQAk4CUQJAAj8CPwJBAlICSQJTAlQCQwJLAk0CVAJBAlUCVgJUAlUCVwJUAlYCVgJYAlcCWQJXAlgCQwJNAkkCWgJJAk0CWgJTAkkCVAJTAkECWwJDAkICRgJIAlwCSQJUAk8CXQJQAk8CXgJQAl0CVAJXAk8CXgJdAk8CTwJXAlkCWQJeAk8CWwJKAkMCQQJTAloCWgJSAkECXwJaAk0CTAJfAk0CYAJhAmICYwJhAmACtgBgAmQCYgJkAmACWQJlAl4CQQJAAlUCVQJAAmYCWAJWAlUCWQJYAmUCWAJVAmUCYQJmAkACYAK2AJcAZgJhAlUCZQJVAmcCYQJnAlUCZQJnAmECYgJhAkACaAJpAmoCawJpAmgCbAJoAmoCbQJuAm8CcAJxAnICbwJxAnMCcwJ0Am8CcQJwAnMCdQJzAnACdgJ3AngCeAJ5AnoCewJ8AncCeQJ4An0CeQJ+AnoCfwJ6An4CfgJ5AoACfAKBAncCewJ2AoICdgKDAncChAKFAoYChwKFAoQChwKIAoUCiQKKAosCiwKKAowCiwKMAmgCaAKMAooCjQKKAokCigKNAmgCjgKGAo8ChQKQAoYCkQKPAosCjwKGApACiwKPAokCkAKFAogCiQKPApACkgKTAo0CiQKQApQClQKWApcClwKYApUClgKZAo0ClwKaApMClwKbApwClwKdApsCkwKbAp0CkwKdApcCmgKXApYCkwKeAp8CoAKhAp4CoQKbAp8CkwKSAp4CkwKfApsCnAKbAqECoQKfAp4CngKSAqICjQKaApYCnAKYApcCnAKjApgCWwJCAkoCQgKOAkoCSAKkAlwCXAKkAqUCpQKkAqYCpQKnAqgCeAJ3An0CgQJ9AncCqQKAAn0CqgKrAqwCgAKpAq0CgAJ5An0CbgKBAnwCqwKqAq4CfQKtAqkCrQJ9AoECgQJuAq0CbwJ8AnECfAJyAnECqgKsAogCbgJ8Am8CrwKUAogCiAKsAq8CpAKwAqYCRgJcArECRgKxAkICpgKnAqUCjgJCArECXAKyArECsAKzAqYCqAKyAqUCpgKoAqcCswKoAqYCsgJcAqUCtAKxArICjgKxAoYCsQK0AoYCswKyAqgCtQK2AmgCaAKNArUCkwKaAo0CtQKNApkCtQKZArcClgK3ApkCggK4ArkCrgJyAnwClAKQAogCbgJtAq0CjwKRAkoCSwKRAosCjgKPAkoCSwJKApECogK6AokCugKNAokCuQK7ArwCvQKgAr4CuAK7ArkCvAK9Ar4CvgK5ArwCvgK/ArkCggK5AqsCqwKuAsACrgLBAsACqwK5Ar8CqwK/AqwCjQKiApICggLAAnsCggKrAsACwgLDArACoAKeAqICvwK+AqICjQK6AqICaALEAosCxQKgAr0CrgKqAnICxQLGAscCcgKqAnACdQKqAogCdQJwAqoCdgJ7AoMCyAJ2AngCgwJ7AncCwAJ8AnsCfALAAsECwQKuAnwCvQLJAsUCyQLGAsUCswKwAsMCygKEArIChAK0ArICswLKArICwwLLAswChgK0AoQCzAKzAsMChALKAocCzQLLAs4CzgJ0As0CywLNAswCzALKArMCzwKHAsoCzwLKAswCcwJ1AnQCzQJ0AnUCzALNAnUCzwKIAocCdQLPAswCawJoArYCxQKhAqACiALPAnUCoQLFApwCxwKjApwCxwKcAsUC0AKjAscCxgLQAscCvAK7Ar0C0QLcAK4A0gLTAtQC1QLSAtQCXwJMAtYCSwKLAsQC1wLSAtgC2QLXAtgC2gLXAtkC3gDTAtIC2wLTAtwC0wLcANwC2wLUAtMC3ADRAtwCPwJSAlEC3QLcAt4C3gLcAtEC3wLdArQA3ALdAt8C3gK1AN0C3wLbAtwC4AJSAl8C2QLgAtYC4AJfAtYC0QKuALUA3wK2AGQCZALhAt8C4QJkAuIC4wLEAmwC3gDcANMC4ALZAuQC3ADeAL0A4AJRAlIC5ALiAlECUQLgAuQC5QLZAtYC2ALSAtUCTAJLAuUCYgJAAuICUQLiAkACZAJiAuIC1QLbAuEC3QK1ALQA4gLVAuECxAJoAmwC4wLZAuUC5QLWAkwC0QK1AN4C2gLZAuMCtgDfArQA4QLbAt8C4wLlAsQC4gLkAtUC5ALYAtUC2ALkAtkC2wLVAtQCWgJfAlIC5QJLAsQC5gLnAlUB6AJVAecC6QLmAlUB5gLpAuoCWAFMAUsB6wIuAuwC7QLuAusC6wLvAi4CLgLvAvACUAFNAVUBJQDxAj8BJADxAiUA8gLzAvQCTAFYAekC8wLxAiQA9QLmAuoC6QJYAfMCJwA8ACICLQInACICKAAnAC0C9AIoAC0C9AItAvACJAI8Ai4C8AItAi4C8wIpACgAJAApAPMCKAD0AvMC8gL0AvAC9gLsAi4C9QLqAvYC6gL3AvYC9gL4AuwC9gL3AvgC6gLpAu0C7QLpAu4C7QL3AuoC7QL4AvcC8QLzAlgB7wLrAu4CVQFMAekC7wLyAvACWAE/AfEC+ALrAuwC7QLrAvgC8wLuAukC7wLuAvMC8wLyAu8C+QL6AvsC+gL5AvwC6AL6AvwCYwJeAmUC/QJjAv4C/wKtAAADAQMCAwMDBAMDAwIDBAMCA6sABQMCAwEDUgEBA0cBAQNGAUcBAQNSAQYDrQBGAQADAANGAQcDCAMBAwYDAwMHAwEDBQMBAwgD+wIFAwgD6AL8AgkDVQHoAgkDYQJjAmUCCAP5AvsCCAP8AvkC+gIKA/sCYwIKA/4CCgMLA/sCBQMKAwIDCwMKAwUDCgNjAgIDCwMFA/sC6AIMA/oCDQMMA+cCAgOWAKsAXgJjAv0CDgMPA1ABUQFQAQ8DUAFVAQ4DUQEPA1IB5wIMA+gC/QL+AhAD+gIRAxADAwMEA/8CVQH8Ag4D/AJVAQkDlgBjAmACAgNjApYA/gIKA/oCEAP+AvoCAQMHA0YBUgEPAw4DBgNSAQ4DCAMGAw4DBwMDAwADDgP8AggDBAOrABIDAwP/AgADrQASA6sA/wIEA60ABAMSA60AlgBgApcAEwMUAxUDFgMQAxcDFQMXAxgDFAMXAxUDFwMUAxkDDQMaAxgD5wIaAw0DGgMbAxgD/QIWAxkDFgMXAxkDHAP9AhkDHQMTAx4DHwMVAxgDIAMeAx8DEwMfAx4DFQMfAxMDGwMfAxgDIAMbAyEDHwMbAyADGQMiAxwDIgMjAxwDJAMZAxQDJAMiAxkDJQMmAycDEwMdAxQDJgMlAyIDJgMiAx0DIwMiAyUDEAMRAxcD+gIXAxED/QIQAxYDHAMoA/0CSAIpA7ACKgMrAycDJwMrAywDLQNIAk4CHAMjAygDLQNOAiMDGAMMAw0DKAMjA04CKANOAl4CUAJeAk4CpAJIArACIwMpA0gC/QIoA14CKQMjAywDKgMnAyYDGAMXA/oCGAP6AgwDIgMkAx0DJAMUAx0DIwNIAi0DIwMnAywDJwMjAyUDJgMdAyoDLgP2Aj4CLwMbAy4DLgM+Ai8DIAMhAwYCBgIHAiADGgPnAhsD5wLmAhsD9QIuA+YC9gIuA/UCGwPmAi4D0QEvAz4CPgL2Ai4CGwMGAiEDBgIbAy8DDAJ/AjADMQOAAm0CMgN/AgwCMAMxAzMD9QEIAjQDNQP1ATQDKwM2A8MC9QE1AzcDOAM5AzoDOwM0AwgCOwM8AzQDOgM2AysDsAIrA8ICOQM4Az0D8AEeAwcCHgMgAwcC2wEHAgYCKwOwAikDOAMqAx0DKgM4AysDLAMrAykDOAM6AysD9QE3Az0DHQP1AT0DHgP1AR0DPQM4Ax0D8gEeA/AB8gH1AR4DbQJvAj4DbQI+Az8DPgNvAnQCPwM+A0ADPgN0AkEDQQNAAz4DQQM8A0ADNAM8A0IDNANCAzUDQQNDAzwDQwNBA84CdALOAkEDBgIEAgUCLwPRAQQCQwNCAzwDBgIvAwQCQwM3A0IDNQNCAzcDrQJtAoACNwNDAz0DQwM5Az0DQwPOAjkDNgPLAsMCzgI2AzoDzgI6AzkDPwM8AzsDOwMIAkQDPAM/A0ADCQJFAwgCPwM7A0YDRgM7A0QDRgNEAwgCRwMIAkgDMgNJA38CMAN/AjEDfwJ+AoACfwKAAjEDywI2A84CRQNIAwgCRwNGAwgCRQNHA0gDMwM/A0YDMwNGAzADbQIzAzEDMwNtAj8DCQJKA0UDMANGA0cDRwNFAzADSgMwA0UDKwPDAsICfwJJA3oC4wJsAksDbAJqAksD4wJMA9oCTQNMA+MCSwNOA08DTQNQA0wDUAPaAkwD2QDnAFED0gJSA1MDVAPlAN4A1wJSA9IC1wLaAlIDUwNSA1UD4wJWA00DVgPjAk8D4wJLA08DVwNTA1UD2gJQA1gDVwNUA94A3gBTA1cD2gJYA1IDVANXA1IDWAPnAFID5wBYA1ED5wBUA1ID5QBUA+cA3gDSAlMD1gDnANkAyQK9AlkDuAJaA1sDuwJZA70CWwO7ArgCXAMyA10DMgMMAl0DXANeAzIDegIyA18DeAJ6AsgCyAJ6Al8DdgLIAmADMgNeA18DegJJAzIDyAJfA2ADdgK4AoICuAJ2AmEDYQNaA7gCXQMMAgsC/QH5AfwBYgNjA/0B/QH8AWQD/QFkA2ID/QFjA/4B2QHWAWMD1gH+AWMD/AHlAWUDZgMLAgoCZgMKAgsCZwNdAwsCaANpA2oDagMVAhICEgJoA2oDEgIUAmgD7AEfAmsDHwJsA2sDHwLsAQMC7wEDAuwB7QHsAe4B7gHsAW0D7gFuA+QB7gFtA24DEwJvAxQCIAIXAmoDIAJqA3ADIAJsAx8CagNpA3ADcANsAyACZQPjAeQBcQNyAxMCcQMTAhACcwNxAxACagMXAhUCdAN1A3YDdwN1A3QDeAN5A3oDegN7A3gDfAN0A3YDdgN9A34DfwN6A3kDfwNXAHoDeQN4A4ADgQOCA30DgwOCA4QDdgOBA30DVwB/AyEAgwOEA4UDhgN0A3wDhwOIA3wDiQOKA4cDfAOJA4cDiwN8A34DfgN8A3YDdQOBA3YDgwN+A4IDggN+A30DgQN7A4IDggN7A4QDegOEA3sDgQN1A3sDhQNVAIwDjQNUAGEAhQOEA1cAjgOMA40DjQOMA1UAVQCFA1cAjgOFA4wDVQBUAI0DYQBUAFgAVwCEA3oDjwOQA4oDkQOQA48DkgORA48DfAOLA48DjwOKA3wDiQN8A4oDjwOOA5IDkwOLA34DhQOOA5MDkwOOA4sDiwOOA48DfgODA4UDhQOTA34DeAOUA5UDlQOWA3gDlwMfAAcADgCXAwcAlwOAAx8AlgOYA5kDeAN7A5QDAwAfAB4AHwCAAx4AgAOXAw4AmgMeAIADeQOAA38DlQOUA5sDmwOUA3UDmgN4A5YDmgOAA3gDnAOaA5YDnAMeAJoDdwObA3UDewN1A5QDgAMOAH8DIQB/Aw4AnQOeA58DngOdA6ADoAOhA54DogOjA6EDpAOlA54DpgOhA6ADpgOgA6cDqAOkA6IDpAOjA6IDpAOeA6EDpwOgA6kDHgClAwIAmAOfA5kDowOkA6EDpAMdAKUDHgCcA5kDnwOlA5kDmQOlAx4ApQOfA54DAgClAx0AnAOWA5kDqgOrA5gDhgOsA60DqgOtA64DmwOvA5UDsAOtA6oDdAOGA7ADrwOqA5gDhgOtA7ADsQOqA64DsAOqA68DdwN0A7ADmwN3A7ADrwObA7ADsgOzA7QDtQO2A7cDswOyA7YDtAO4A7IDtgO0A7MDjgO5A7UDtgOyA7cDsgO6A7cDtQOSA44DuwO8A7gDuAO9A7sDvAO6A7gDugOyA7gDvAO+A78DvgO8A7sDwAPBA8IDwwPAA8IDxAPFA78DvwO+A8QDwwPGA8ADxwPBA8ADwQPIA8IDvgPCA8kDwgPIA8kDyQPIA8cDyAPBA8cDygPLA54BygPMA8sDzQPKA54BzgOeAZ8BzwOeAc4DzwPNA54BxgPQA8ADygPRA9ADygPQA8wDzAPQA8YDzAPGA8sDywONA54BngGNA2EAlwGeAWEAvQPDA9ID0gPCA70DwgPSA8MDxgO9A9MDxgO5A8sDuQPGA9MDuQPTA7QD0wO4A7QDuQOOA40DuAPTA70DtgO1A7kDuQONA8sDvQPGA8MDuwPCA74DuwO9A8IDuQO0A7YD1APVA9YD1wO3A9gDkgO1A9kD1wPaA7cDtQO3A9oDtQPbA9wD1wPbA9oD3QPeA98D4APfA+ED3APgA+ED4QPiA9wD4wPUA90D4wPgA9QD4APjA98D5APlA+YD5QPkA+cD1gPVA+gD1QPXA+gD5QPWA9gD6QPgA9sD1gPoA9gD6APXA9gD6QPVA9QD2wPXA+kD1gPnA+oD4APcA9sD1APgA+kD5QPnA9YDtQPcA9kDtQPaA9sD1wPVA+kD1APqA90D1APWA+oD4wPdA98D6wPsA+0D6wPuA+wD7wPrA/AD8QPyA/MD8wP0A/ED8wPtA/QD9QPyA/YD8wPyA/UD6wPtA/MD8APzA/UD8wPwA+sD8AP3A+8D9wPwA/UD+AP5A+4D+gPrA+8D7gPrA/gD+APrA/oD+gP7A/gD+gPvA/wD/QP+A/kD9APsA/8D9APtA+wD/gP/A+4D7gP5A/4D7APuA/8D+QMABP0DAQT5A/gDAQQCBPkD5gMCBAEEAQT7A+YD+wMDBAQE+wMBBPgDBQTmAwQE5gP7AwQE/APvA/cD/AMGBAcECAQJBAoEBQQDBOQDCwQDBAwEDAQDBA0EBAQDBAUEDgQMBA0EDwQMBBAEDgQQBAwEEQQSBA8EEwQMBBIEEQQPBBQEEgQRBBMEFATeAxEEFAQIBN4DDwQSBAwEFQQUBA8ECAQVBAkECAQUBBUE3wMIBOED3QMRBN4DCwQMBBME5wMLBBMEAwQLBOQDEAQVBA8EEwTqA+cDCQQVBBAECATfA94D5APmAwUEEQTdAxME3QPqAxMECwTnA+QDDgQJBBAEFgQXBAIE5QMYBBYEFgTmA+UD5gMWBAIEugPYA7cDGQQYBOUD5QO/AxkEGgQABPkDxQMbBL8DvwPYA7wDvAPYA7oDvwPlA9gDvwMbBBkEFgQYBBwEGAQdBBwEHQQYBBkEHAQaBBcEFwQWBBwE+QMCBBcEGgT5AxcEHAQdBBoEHgT8AwcEDgQfBAkEHwQNBCAEIQQJBCIEIwQiBAkEAwT7Aw0EDgQNBB8EIwQJBCAEJAQgBPwDHgQkBPwDDQT7A/oDIAQlBCMEIAQJBB8EJQQkBCMEJAQlBCAEDQT8AyAE+gP8Aw0EGQQbBB0E/wP+A/QDHgQHBAYEJAQeBCYEIgQjBCcEJwQmBB4EKAQiBCcEIwQmBCcEBgT8AykEJAQmBCME/AP3AykE9wP1AykE9gMpBPUDKgQrBCwELQQuBC8ELAQtBC8EMAQxBDIEMwQxBDAENAQxBDMENQQ2BDcELAQrBC0EMgQtBDgEOAQwBDIEOQQ2BDoELgQ2BC8ELQQyBC4ELgQyBDEEOwQtBCsELQQ7BDgEKgQsBDUELwQ2BDUENQQsBC8EsQOuAzwEPQQ3BD4EPwRABEEEQgRABD8EQwQ+BDwERAQ8BEIEPAREBEMEPARABEIEQQRABKwDQASuA6wDPASuA0AEPgQ5BDwENgQ5BDcEOQSxAzwEsQM5BKoDNwQ5BD4EPgRDBEUEqgM5BDoERQQ9BD4EqwM6BDYEOgSrA6oDMQRGBKsDLgSrAzYEMQSrAy4ERwRFBEgERwQ9BEUESARJBEoESwRMBE0ESQRIBE4EQwROBEUEQwRPBE4EPQRNBDUERwRNBD0ESARKBEcERQROBEgENQQ3BD0EQwREBEIEQwRCBFAEnwOYA50DUQRSBFMEqwNGBFMEUQRTBKkDoAOdA6kDmANSBKkDmAOpA50DqwNTBFIEqQNSBFEEqwNSBJgDrQOsA64DmAOWA5UDrwOYA5UDrANUBEEEVQSQA1YE2QORA5IDkQNXBJADVwTZA1gE2QNXBJED2QPcA1gEVgRZBFUEigOQA1UEiAOHA1oEhwOKA4gDiANaBIcDiAOKA1UEVQRbBFwEWwRdBFwEWwReBF8EWwRfBF0EYARhBGIEYQRgBGMEYAThAwgEYATiA+EDCARjBGAEWATiA2AEVwRYBGIEVwRiBGQEZQRiBGEE4gNYBNwDZgRWBGQEWQRbBFUEVgRmBFkEkANkBFYEZARnBGYEYgRnBGQEYgRYBGAEWQRmBGcEZASQA1cEYgRlBGcEaARpBIgDaARPBFAEaQQ/BFQEQgRoBFAEXQRqBFwEaARcBGoEaQRoBEIEQgQ/BGkEiANVBFwEQQRUBD8EaASIA1wEfANrBIYDVARrBGkEiANrBHwDawSIA2kEVASsA4YDhgNrBFQEbARMBG0EbgQrBEwEbwRuBHAEcARMBGwEcQRuBG8EcgRvBHMEcwR0BHIEbwRsBHMEbwRwBGwEcQRvBHUEdQQ7BHEEcQQrBG4EcQQ7BCsEdgRyBHQEbgRMBHAETQRMBDUEdwR4BEwEeQR6BHsEKwQqBEwERwRLBE0EfAR6BHkEdwR9BH4EdwR+BH8EdwRLBH0EdwRMBEsENQRMBCoEeASABIEEfQRLBEoERwRKBEsEdwSCBIAEdwR/BIIEgAR4BHcEeASBBEwEgQRtBEwEggSDBIQEggSEBIUEgASCBIUEfASGBHoEhwSIBIkEigSLBIwEjQSOBI8EjgSQBI8EkQSPBJIEiwRZBIkEWQSLBF4EkwSQBJIEhwSJBJQEkASVBJYEjwSTBJIEjwSQBJMEXgSXBF8EhwSNBI8EXgSLBJcElwSLBJgEmASLBIoEkQSHBI8EkQSIBIcEkQSZBIgEiwSJBIgEjASLBIgEmQSRBJIEXgRbBFkEkASOBJUEmgR9BEoEagSbBJwESQRPBGoEmgSdBH0EagRPBGgESQScBEoESQROBE8EQwRQBE8EnQR+BH0EmgSeBJ0EngSfBKAEoQSdBJ4EngSgBKEEagScBEkEogSeBJoEnASjBKIESgScBKIEmgRKBKIEagRfBJcEnASbBKMEpASiBKMEjASlBKQEjASkBIoEogSkBKUEogSlBJ4EngSlBJ8EXQRfBGoElwSKBJsElwSYBIoEowSKBKQEigSjBJsEpgSfBKUEmwRqBJcEjASIBKUEpwRjBKgECgSoBGMECgRjBAgECgSpBKgEYQSqBGUEpwSqBGEEYwSnBGEEqwRlBKoEqQQKBAkECQQhBKkEpwSoBKoEqQQhBKwEjgSWBJUElAStBIcEjgStBKwErASuBKoErwSUBGcErASqBKgEqwSqBK8ErgSsBK0ErAQhBI4EIgQoBCEEqgStBJQEqwSvBGcEqgSUBK8ErgStBKoEjgQhBCgEWQRnBIkElgSOBCgEjQSHBK0ElASJBGcEjQStBI4EZwRlBKsEqQSsBKgEfAR5BLAEpgSlBIgEpgSIBLEEkgSyBJkEfASzBIYEsASgBLEEoASmBLEEnwSmBKAEggR/BIMEsAShBKAEgwSwBHkEgwR5BHsEmQSyBIgEswSxBIgEswSIBLIEgwShBLAEgwR/BKEEnQShBH8EfgSdBH8EswR8BLEEfASwBLEEtAS1BLYEtwS4BLYEuQS1BLQEugS1BLkEuQS0BLsEvAS9BL4EvwTABMEEvwS+BMAEvgS9BMAEwgTDBLcEtwS2BLUEwwTEBMUEtAS/BMYEtAS2BLwExwTDBMIEvwTBBMYEwgS3BMgEtQTIBLcEtAS8BL8ExgS7BLQEuAS3BMMEvwS8BL4ExATJBMUEtgS9BLwEvQS2BLgEuATDBMUEygTLBMwEzQTLBMoEzgTKBMwEzgTFBMoEvQS4BM4EzgTPBL0ExQTOBLgEzgTMBM8E0ATIATsCNQI2AjsCOwLRBNAE0QQ7AtIE0ATSBNME1ATTBNIE0gQ7AtUE0ATRBNIE1QTWBNIE1QQ7AjcCogOhA9cE2ASiA9kE2gTZBKID2ATZBNsE2wTZBNwE1wShA6YD0gTbBNwEpwPdBKYD2ATbBNYE0gTWBNsEpgPdBNoE3ATUBNIEpgPaBNcEogPXBNoE2gTdBNkEMQLeBN8EogPYBN4E2ATWBN8E4ARIAN4E1QQ4AiwCSADgBCgC3gTYBN8EOALVBDcCLAIvAuEEOAI2AiwC3gRIAKIDpAOoAx0AqAOiAx0AHQCiA0gA4QTfBNUEKALgBDECMQLgBN4E3wThBC8CMQLfBC8C1gTVBN8ERwBIAEkA4QTVBCwCKwIoAjEC4gTjBOQE4gTlBOME5gTnBOgE5gTjBOcEzwTpBOoE4gTrBOUE7ATlBOsE7QTnBO4E7gTnBOME7gTjBO8E4wTlBOwEywTwBPEE8QTsBOkE8QTpBM8EzwTLBPEEzATLBM8E6wTpBOwE5gTkBOME8gTzBPQE9QT2BPcE9QT4BPYE8wTyBPQE+QTyBPME+gTBBPsE/AT9BP4E+gT8BP8EAAX1BP4E/gQBBf8E/AQCBf0EAwUEBegE9gT4BPME9QT3BAEFBQXoBAQFBgUHBQgFCQUKBQQFCQUEBQsFCQUMBQ0FCQUNBQoFCQULBQwFBgUKBQ0FDgX5BA0F/wT8BP4E/gT9BAcF8gQMBQsFBQUPBegEBgUIBQoFBQUIBQcFBAUKBQgFCAUFBQQF+gT/BBAFzwQRBcAEEgXABBEFwAQSBcEEEwUBBfcEDQX5BAYF+QQABQYF8wQUBfkE8wT4BBQF+AQABRQF+AT1BAAF+wQSBRUFFQX8BPsE+wTBBBIF+QQUBQAF+gT7BPwE9QQBBf4E8gQLBfME8gT5BA4FBQUHBf0EBwUGBQAFBwUABf4EBAUWBQsFzwTABL0EBQUXBQ8F7QToBOcE7QQYBQMFAgXiBP0EAwXoBO0E6AQPBRcF5AT9BOIEFwXmBOgEBAUDBRYFBQX9BBcF5gQXBf0E/AQVBesE6wQCBfwE6wTiBAIFFQURBesE6wQRBekEEQXqBOkEEgURBRUFEQXPBOoE5gT9BOQEyQTEBBkFGQUaBckEygTFBMkEGwUaBRwFGQUdBRoFGgXKBMkEygQaBRsF0AQcBcgBHAUaBcgBxgEdBRgCyAEdBcYByAEaBR0FyAHHATsCEQIYAhsCGwIYAh4FHQUZBRgCGALEBB4FGQXEBBgCHgXDBMcEHgXEBMMEHwUgBSEFIgUjBSQFJQUiBSYFJQXvBCIFIQUgBScFKAUpBSIFIwUfBSQFKgUgBSMFIgUrBSMFIAUqBScFJAUoBSIFIAUfBSMFIgUsBSYFLQUuBcsEywQuBfAE8AQvBfEELQUwBS4FLwXwBC4FzQQxBcsELQXLBDEFLgUhBS8FMgUzBRgFMgU0BTMFNQXIBLoE7gQYBe0ENgUDBRgF7wQlBTcFGAUzBTYF4wTsBDgF4wQ4Be8EJQUmBTcFNwUmBTIFOQU4BewEJgUsBTIFNwUyBRgFNwUYBe4E7wQ3Be4EOAUrBe8EJwUqBS8F8QQqBToF7AQ6BTkFKgU7BToFKgUjBTsFKwU7BSMFIgXvBCsFKwU4BTsF8QQvBSoFOgU7BTkFOAU5BTsFOgXsBPEEJwUvBSEFIgUpBTwFIgU8BT0FKQUoBT4FLAU9BT8FKQU+BTwFQAV1BHIEQQVABXIEQgVABUEFQgVDBUAFQwU/BUAFdQRvBHIEdQQ8BUQFRAU8BT4FPAV1BD0FPQV1BEAFQAU/BT0FQQVyBHYEIgU9BSwFNAVFBUYFRwVFBUgFRwVGBUUFLAU/BUgFSAUyBSwFQwVIBT8FMgVIBUUFNAUyBUUFSAVDBUcFUwRJBakD3QTUBNwESgVLBUwFTAVNBUoFTgVPBd0ETwVOBUsFSQVTBEsFSwVTBEwFSwVOBacDpwOpA0kFTAVTBEYETQVMBUYE3QSnA04F3QRQBdQESwWnA0kF2QTdBNwESwVKBVEFUgUfBSEFUwUoBVQFVQUoBVMFSgVNBVYFUgUwBVcFVgVUBR8FVAUoBSQFTQU0BFYFWAVXBS0FVgU0BFkFUgVKBVYFUgVWBR8FUwVWBVkFUwVUBVYFMAUtBVcFVAUkBR8FVwVKBVIFMAVSBS4FVwVRBUoFVQVZBTAEKAVVBT4FUwVZBVUFWQU0BDMEPgVVBUQFOAQ7BDAERAVVBXUEVQUwBHUEMAQ7BHUEMARZBTME1ARQBTEFLQUxBVAFWAVPBUsFWAUtBVAFWAVLBVEF3QRPBVAFUQVXBVgFWAVQBU8FTQVGBDQEMQQ0BEYE1AQbBdME1AQxBRsF0wQbBRwF0ATTBBwFMQXNBBsFygQbBc0EUgUhBS4FWgXBBBAF+gQQBcEExgTBBFoFwgTIBFsFwgRbBccEXAXIBDUFGwIeBV0FXAVeBcgEugTIBLUEuwQ1BbkExgRfBbsExgRaBV8FNQW6BLkEXQVgBWEFYgVgBV0FHgXHBF0FYQVjBV0FYwUbAl0FGwJjBWQFZAUQAhsCEAJkBXMDxwRiBV0FyAReBVsFWwVeBWUFYgVbBWYFxwRbBWIFZgVbBWUFEAX/BBMF/wQBBRMFGgASAA8AjACNAJEAZwBxAIkAcgBxAGcAZwBmAHIAswB9AIgArwDLAKgAugDkAMoA4ADkALoA5gDgALoAugC7AOYApAGrAaUBjwBzAHUADgUMBfIEDgUNBQwF0wDbANAAjwCQANIAvgKgAqICiQKUAq8CiQKvAqICrwKsAqICogKsAr8CZQPlAeMBZQNkA/wBZQPkAW4D9AH3AfoBCQL0AfoBMANKAwkC+gEwAwkCMAP6AdgBDAIwA9gB2AHXAQoCDALYAQoC2QELAtcBCwIKAtcB2QFjA2cDZwMLAtkBlQCvAbEBVQNSA1cDHQQABBoEcwCLAIUAjgDSAJAA0QDOAGcFyQDkAOMA",lo:[-2.1336,-.0344,-3.4596],s:4.9431},cliff1:{p:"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wMAJkG5tRq3El4RnWMXXnhFjka5+lXFpDsdOpMNaxMirqC5YsqjaoERc4IxARU+GTZxTS8mDMYvdSGh8qZJvUO90vpv0ThF8/6AYUPyDVZX6USV8s6BZSl6C8JjZVOF77qPlUVSEvptxVmZ2/6LWUTV4oqqoV+Z36qtnTFyCPb3tUumIgaAaTyp5eYxFUmVxMJF1VJh4OJejRq2JsJkxQsKNk5RLO76N/5jvXXNrmqeqX1luDbG/XspxvJytYt1qRJZLZrBjPIzdXo5quZ7ragNmDZ8UbuZnvpyKavtnbJi1X99v/4vyXApuHo+gZJhpZ5wZYDRq/J+nZMVmXZf5ZjhnkZZVacZqMpDDZxpn36XracxmV6H/Xrppd52gbn1siJt9bRFw1pf6anNuYJmkb6FtAq+Gb2NqBItgaZpqe6LHbxtlXLT3YBdtA6RFj6lo7Z93jqZpUZjdiW1lIacolhVmH58cihVjK6UdjAhoEZkziCljHqY5hhhnnqRQkkloaKWmnsdbwqcqjsNoXp3Um/BYEqFgl0tlzKBSlRJh9pyyfvtl05W8gfNeQJS9fyJbeoymb5tnf5LreAZk75mSerVjtpLWe11dG5WFe0hik5pYdpNn0qVHe3NlFZdihgVlXpOhhXlgDI6UgrddNp24hZBivIhugP1X/J9kdTFm96A1fcpl943diKVhoozOhJhiQJVCkudfgJHijIZjYI0ekWNfwYv+iWFi5rcYbiJnQaIedphiQbW1ZvJwqLmtTq+BybRvTvKHdcPeS+iREMDRR3+Qlr7VUFeATsNZWzRtmMTgVs16iMVAXrpwTcVyWZt7XL00VZqIU8NTUq+Be8QEVIOGNcQLVuaH/MdJVb2A/b8xXNl4zrWvaS5rDpvqnb9WF5kgn0pPfo6nnEZM8JYgoeBRBnZpdGJYxmwrdQdTsmnicK9WrHIUgi1VSmYTgPhOBW7BfahWmWTEg5dN0G5qb7dbv2YoZupcGnNwYhRnBWpIeNJRomlBdllVcmDCcqdVe2VPcOZXj1sRc4VSSVbiZ51UFXapgFFXVXC4fT9ULGefesVRd3TkfNxX5XFBe7JTkWYwfktTemJMf8JPFlyxg/JJFXj5evFVHmBKeUdTulZ6e8FNkId9gmVigIh6gBJg0ofRaQZpYIVRbhRrWX3DZ5Rra4Z+co5jeYJjf8xafIMYfsVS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",i:"AAABAAIAAwAEAAUABgAHAAgACQAKAAsABgAMAA0ACAAHAA4ADwAQAAYABgAIABEAEgATABQACQAVAAoAFgAXABgAGQAJAA4ADAAQABoACQAZAAcABgANABsACAAOABwADgAHABkAHQAeAB8AIAAhACIAEQAiAB4AHgAjACQAHQAjAB4AJQAkACYAEQAIACAAJwAmACQAHgAkABEACAAcACAADgAoABwAIgARACAAKQAqABEAEQAkACkAKwAsAC0ALgAtACwALwAwADEALQAwAC8AJwAyADMAJAAyACcAIwA0ADIANQAwAC0ALwArAC0AMgAkACMAJgA0ADYAJgA2ADcANAA1AC0AIwAwADUAIwA1ADQALQAuADYAMgA0ADMAIwAdADAAMwAmACcAMQAdAC8AMwA0ACYANgA0AC0AHQAxADAAOAAmADcAOQAvAB0AIQAeACIAIAAcACEAOgAhABwAIQA6AB4AHgA6ADsAOgAcADwAHgA7AD0APgA9ADsAOgA8ADsAPwBAAEEAQgBDAEQAQgA/AEMAPwBFAEAAPwBCAEUAOQBDAD8APwAvADkARABGAEIAOQAdAEcAQwBIAEQALAArAD8APwArAC8AHwBEAEgAQwBHAEgALAA/AEEAOQBHAEMASABHAB8ARwAdAB8ARAAeAD0AHwAeAEQASQBKAEsATABJAE0ATgBPAE0ATQBPAEwASgBQAEsASwBNAEkATQBLAFEATQBRAE4AJABRAFIAUgBRAEsAKgApAFMADwAqAFQAUABSAEsADwBUABoAUwBUACoAUgBQAFUAVQBUAFIAEQAPAAYADwARACoAUgBTACkAJABSACkAUgBUAFMAJQBWAFEAVwBRAFYAJAAlAFEACQBYABUACQALAA4ACQAHABsAWQBaAFsAXABdAF4AGwBYAAkAXwBgAGEASgBiAFAAYQBjAF8AZABZAFsAWwBiAEoAYQBlAGYAYgBbAFUAZwBkAGgAZQBnAGYAWwBaAFUAaQBqAF8AYQBnAGUAZgBrAGEAagBsAF8AXABeAGAAaABmAGcAXwBtAGAAYABZAGQAZABbAEoAYABnAGEAYQBrAGMAXwBsAG0AaQBfAGMAVQBQAGIAbgBqAGkAbwBwAHEAcQBwAHIAcwB0AHAAdQBcAGAAdgBgAG0AdwB4AHkAdAB3AHIAegB3AHsAfAB9AHoAeQByAHcAeAB+AHkAfwCAAHsAgQCCAIMAhAB6AHsAhQB6AIQAewCAAIQAXAB1AF0AaQCAAG4AhgCHAGMAiACJAIoAbABvAIsAjAB/AHMAjQCOAFkAiwB2AGwAYABkAGcAfwB7AHQAegB9AHcAgwCPAIEAkACPAIMAkQCBAJIAjwCTAIEAgwB+AJAAkACTAI8AkwCSAIEAdgB1AGAAYwCAAGkAlACQAH4AfgCVAJQAlQCQAJQAlQB+AJYAkACVAJMAgAB/AG4AegCXAJYAlQCWAJgAcAB0AHIAfQB4AHcAfgB4AH0AgABjAIcAbABwAG8AjQBZAGAAewB3AHQAfAB+AH0AfAB6AH4AlgCXAJgAhQCXAHoAfgB6AJYAjQCZAI4AbQBsAHYAmQCNAF4AcwBwAGwAawCGAGMAfwCMAG4AmACTAJUAXgBdAJkAcwBsAGoAYABeAI0ADwAaABAAGABdABYAmgCZABgAXQAYAJkAVQBaAFQAGgBUAFoAGgBaAJkAcwBqAIwAGgCZAJoAWQCZAFoAiwB1AHYAWQCOAJkAjABqAG4AmwCcAJ0AngCdAJ8AoAChAJ4AnQCeAKEAoACiAKEAnACfAJ0AowCLAKQApQCbAJ0AfwB0AHMApgCjAKQAbwBxAIsApQCnAJsApwClAKgApACoAKUApACpAKIApACiAKYAoQCpAJ0ApQCpAKQApgCLAKMAdQAWAF0ApQCdAKkAcQCkAIsAqQChAKIAcQCoAKQAmwCqAJwAqgCbAKsAiwCmABYArACtAIIArgCvALAAsQCuALAArwCyALMAtACyAJEAgQCuAIIAqAByALUAfgCDAHkArQB5AIMAgwCCAK0AkQCyAK8AcgCoAHEAkQCuAIEAggCuALEAqAB5AK0AcgB5ALUAeQCoALUArACCALEAqAC2AKcArgCRAK8AtgCoAK0AtwC4ALkAtwC6ALgApwC7AJsAvAC9AL4ArQCsAL8ApwC2AL8AvwC7AKcAwADBALAAwgC5ALgAtgCtAL8AqwCbAMMAwQDEAKsAhwCEAIAAxQDGAMcAwQC/AKwAvQCwAK8AvAC+ALoAswC+AL0AvAC3AL0AyADJAMoAvQC5AIgAyQDLAMoAyADKAIkAuQC9ALcAyQDIAIgAiADIAMwAiQCIAMwArwCzAL0AwwCbAL8AvwCrAMMAuwC/AJsAvQCIALAAsQCwAMEAugDNALgAyACJAMwAwgCIALkAzgC6AL4AwADEAMEAvwDBAKsAigDPAMAAwACwAIgA0ADEAMAAsQDBAKwAugDOANEAugC3ALwA0gCrAMQAyQCIAMIAGAAMAJoAdQCLABYAFwDTABgAmgAMABoA1ADVABYA1gAVANUA1wDYAJ4A2QAWAKYApgCiANkA2gCgANgA2gDYANkAogCgANoA2gDZAKIA2wDWANwAxQDdAMYA3gDfAN0A1gDVANQA2QDYANYA1gDUANkA2QDUABYAFQBYANMA2ADXANwA2wAKANYA4ADHAMYAGwAMANMAGADTAAwA2ADcANYAGwAHAAYACgDbANwAxQDhAN0AGwDTAFgADQAMABsAFgDTABcAFgDVANMA0wDVABUA2ACgAJ4ADAAGABAAFADiAOMA5ACYAJcA5QDmAOcA6ADpAOoA6wDpAOgA6QDlAOcA6QDnAOoA3QDrAN4A7ADmAOUA6wDtAOkA7gDvAOsA8ADtAOsA3gDrAOgA4QDFAPEA6wDdAPIA6wDyAO4A5gDzAPQA9QDhAPYA9QDyAOEA4QDyAN0A6wDvAPAA9wD4AO8A+QD6APcA+wD5APYA9wDvAO4A+QD3APUA8gD1APcA9wDuAPIA9gD5APUA/AD9AP4A/wAAAQEBAQEAAQIBAwH+AP0A+wD2AOEABAEFAQYBBwEIAfEA8QAIAQQB/wABAQkBBgEAAfsAAAH/APsAAAEKAQIBCgEAAQUB+wDxAAYBCwEMAQgBCgENAQIBBQEMAQoBBQEAAQYB+QD7AP8A8QD7AOEAAwH9AAEBAwEBAQIBCQH5AP8ABQEIAQwBBQEEAQgBDgELAQgBBAEGAfEABwHFAMcAxQAHAfEADgEIAccACAEHAccAxwAPARABxwAQAQ4B8wARAfQAEgETARQBFAEVARIBFgEXARMB7AAUAREBEwEXAREBEwERARQB7QAUAeUAFAHsAOUAGAEXARYBFAEZARUBGQEUARUBGgEYARYBEwEbARYBEQHzAOwA7ADzAOYA7QAVARQB6QDtAOUAHAERARcBFQHtAPAAGAEdARcBFgEeARoBGAEfASABIQEiASMB7wAiASEB8AASARUB7wD4ACIBJAHwACEBJQH4APcAJgEjASIB7wAhAfAAIwEkASEBIwEnASQBJAEbARIBJAEnASgBGwETARIBKQEqASgBKwEWARsBKQEoAScB8AAkARIBGwEkASgBLAEtAS4BLgEvASwBLQEsATABLwEuATEBLAEvATIBLAEzATABNAE1ATYBNgH9APwAMgE2ATcBOAE2ATIB/AA0ATYBNgE4ATkBMgEvATgBNAEyATUBNwE2ATIB/gA0AfwAOgE7ATkBOgE5ATgBAQH9ADYBNAEsATIBMgE2ATUBOAExAToBOAEvATEBPAE9AT4BPAE/AT0BQAE9AUEBQgFDATwBPQFAAUQBPgE9AUQBQAFBAUUBKQFGASoBKQFAAUUBJwEjAUcBRwFEAUABJwFHAUABJwFAASkBIwEmAUcBRwE+AUQBJgFIAT4BPAE+AUgBKQFFAUYBSAEmASIBRwEmAT4BSAH4ACUBIgH4AEgBSAElAUIB9wD6ACUBJQE6AUIBOgElAfoAQgE8AUgBOwH5AAkBOwE6AfkA+gD5ADoBCQEBATYBCQE2ATkBCQE5ATsBSQFKAUsBTAFKAUkBTQELAAoATgFPAVABTwFRAVABSQFSAVMBAwFQAf4AUAEDAVQBVQEKAVQBVgFUAQoBVwFYAVkBVwFZAVoBCgFMAVYBCgFKAUwBDAFKAQoBTgFbAVwBXQFbAU4BVgFdAU4BUAFUAVYBXgFfAWABTgFcAWEBXAFbAWABYgFeAWABYAFbAWIBYwFKAQwBSgFjAUsBWQFkAV0BWQFdAVYBZQFmAWcBUwFlAWcBZwFaAVMBWQFYAWQBDgFoAQsBSQFZAUwBYwEMAQsBaQFiAVsBTgFQAVYBCwFoAWMBWgFJAVMBSQFLAVIBWgFZAUkBDQEKAQIBagFrAWUBVQECAQoBAwFVAVQBVgFMAVkBWwFYAWkBWAFbAWQBWgFnAVcBVQEDAQIBYwFsAUsBYwFoAWwBUgFqAWUBagFSAWwBZAFbAV0BUgFLAWwBUgFlAVMBYQFcAV8BbQFuAW8BbwFuAXABcQFyAW4BXgFzAV8BXAFgAV8BMwF0AVEBdAEzASwBdQFwATMBUQF1ATMBXwFzAW0BbQFzAW4BbwFfAW0BdQFfAW8BbwFwAXUBdgF3AXMBdwF2AXgBYQFPAU4BeAFxAW4BdwF4AXMBcwF4AW4BdgFzAV4BTwF1AVEBdAH+AFEBUAFRAf4AdQFPAV8BXwFPAWEBeQF6AXsBfAF9AXsBcQF+AXkBbgFyAXABfwF7AYABewF/AXwBfgFxAXgBcgFxAXABcQF/AXABMwGBATABfwGAAXABcAGBATMBgQFwAYIBgwF9AXwBcQF5AXsBcQF8AX8BewGEAYABcQF7AXwBggFwAYQBgAGEAXABewF6AXwBgwF6AYUBgwF8AXoBfQGDAYYBLAE0AXQB/gB0ATQBhwGIAYkBiAGKAYkBiwHSAIwBjQETABIAjgGJAY8BiQGOAZABjgGRAZIBjQGTAZQBkwGVAZQBjQGUARMAlgGXAY0BmAGVAZMBmAGTAZkBjgGPAZgBjwGJAYoBmgGVAZgBlwGbAY0BkwGNAZkBmwGcAZkBmQGNAZsBnQGXAdcAmQGeAZEBnwHSAJIBngHSAJ8BqwDSAJ4BngGqAKsAnACqAJ4BngGfAZIBoAGWARIAlgGNARIAoQGiAaABlgGgAaIBmwGdAZwBnQHXAJ4AnQGcAJwBnwCdAZ4AnQGfAJwAnAGeAZkBlwGdAZsBnACeAZwBiwGHAYkBowGkAaUBpgGnAagBpwHcAKgBpgGpAaoBjAHSAMQAlwGiAaEBlgGiAZcBqwGsAa0BTQGnAa4BrwGwAbEB1wChAdwAsgGhAbMBkQGOAZkBjgGYAZkBkAGOAZIBkgGRAZ4B0gCJAZAB0gCLAYkB0gCQAZIBiwHPAIcBjAHQAIsBjAHEANAAtAG1AbYBIAG2AbcBuAHLALYBywC3AbYBywC4AbkBugG5AQQAugEEAAMAugHLALkBAwC7AYkAvAG9Ab4BvwG+Ab0BwAHBAb4BvwG9AYgBhwG/AYgBwAG+Ab8BBADAAb8BvwEFAAQAvAG+AcEBwgEFAL8BvwGHAc8AwgG/Ac8AzwCLAdAAAwAFALsBIAG0AbYBtQG5AbgBuQG1AcMBygC6AQMAiQDKAAMAiQDPAIoABQCJALsBwgHPAIkAiQAFAMIBxAHLAMkAugHKAMsAywDEAbcBuQHAAQQAtQG4AbYBuQHFAcABxgHCALgAwACIAIoA0ADAAM8AIAEfAbQBHwEaAbQByQDGAcQBIAG3AccBxgHJAMIAxAHGAccBGgHIAbQBuQHDAcUBxwG3AcQByQHKAcsBzAHKAc0BzQHOAc8BygHQAc0B0QHOAdIB0gHTAdEBzgHUAdIB1QHSAdQB1gHXAdgB2QHMAdoBpQHVAdQB0AHbAdwBygHbAdABygHMAdkBzgHNAdQB0AHYAc0BzQHYAdQB1gHYAdAB3QHbAckByQHbAcoBowGlAdQBzQHPAcwB0QHPAc4BzwHRAdoBzwHaAcwB0QHeAdoBqwHfAeAB4QHiAeMB5AHlAeYB5wHoAd4B6AHnAeMB4wHiAekB4QHqAesB5wHqAeEB7AHtAe4B6wGtAe8B6gHwAesB3gHwAeoB8AGtAesB8QHyAfMB9AHzAfIB7AHiAeQB5gHxAe0B8AHSAdUB0QHTAfAB3gHqAecB7wH1AeQB8wHtAfEB4wHnAeEB7wHhAesB7AHuAeIB7QH2Ae4B8wH0AfYB8wH2Ae0B7gHpAeIB9wHlAeQB7wHkAeIB7wHiAeEB3wHwAeAB5gHtAewB5gHlAfEB7AHkAeYB+AGvAbEB0QHwAd4B+QH6AfsBwwH8AcUB/QH+Af8B/gH5Af8BiAEAAooB+gH5AQECtQG0AQICAQLBAcABAQLAAcUBAQLFAfwBvQG8Af4BwQEDArwBwQEBAvkBvAH5Af4B+QEDAsEB+QG8AQMCKwHIAR4BtAHIAQICyAEEAgICBALIASsBFgErAR4BAgIEAgUCBgIBAvwBBgL8AQUCAgL8AcMBwwG1AQICBQL8AQICiAG9Af0B/gH9Ab0BAAKIAf0BGgEeAcgBBwIIAgkCCgL0AQsCDAINAgsC9gH0AQoCDQIMAg4CDwLiABACDAILAg8CCQINAg4C/wERAhIC/wETAhQCFAITAhUCCAIUAhUCEgITAv8BFgLiAA8C8QH0AfIBBwIOAhcCDAIXAg4CCwL0AQ8CBwIJAg4CFQIJAggCDwLxARYC8QEPAvQBCAIHAgACFgLxAeUBAAIUAggCEQIYAhkCEQIZAhICBgIFAhoC+gEBAhsCGwL7AfoBAQIaAhsC+QH7Af8BHAIFAgQC/QH/ARQCBQIcAhoC/wH7ARECGwIYAvsBEQL7ARgCGwIdAhgCGgIcAhsCBgIaAgECoAEeArMBEwCUAZUBHwIUAOMA/QEUAgACHwLlAfcB5QEfAhYCFwIQAo8BEgAUAPcBAAIHAo8B4gAfAuMAjwEHAhcClQGaARACEAIXAgwCmAGPAZoBmgGPARACEwCVARQA4gAUAJUBEALiAJUB4gAWAh8CDAIPAhACqgGpASACigEAAo8BIQLXASIC1wHWASICIwIiAtYBIQIkAiUCIgIjAiECJgInAigAHAAoACcCJwIoAikCCwAoAA4ACwAmAigAKgKjAdgB2AGjAdQB1QGlAaQB8AHVAaQB1wElAisCLAItAtcBLQIqAtcB1wErAiwCLQIpAioC8AHTAdIBJwIsAi4CKQIsAicCKQItAiwCLgIsAisCKwI+ADwAPAA+ADsAKQIvAioC1wEhAiUCPQA+ACUCHAAuAjwAHAAnAi4CKgLYAdcBPAAuAisCPgArAiUC+AGqASACqgGnAaYB3wGtAfABqwEgAqwBswEeArIBrwGkAaMB4AGvAfgB9wHkAfUBoAGsAR4C1wCXAaEB4AH4AasBCwAoAiYC4AHwAaQBsAGvASgCrwEvAigCsgGpAagBqgH4AbEBsgEeAqkBMAKpAR4C9wEUAB8CpAGvAeABKAIvAikCKAInAiYC7wGsAfUBrQHfAasBMAIgAqkBTQEKAKcBqgGxAacBqAGpAaYB9QESAPcBoAGzAaEB7wGtAawBrwGjAS8CoAH1AawB3AChAbIBsAEoAgsAsAGnAbEBIAIwAqwBCgAVANYALwKjASoCHgKsATAC3ACnAQoAqwH4ASAC3ACyAagBrgGnAbABsAELAE0BsAFNAa4B9QGgARIAMQIEAisBMQIyAgQCHAIEAjMCNAIbASgBGwE0AjECGwExAisBMQI0AjICBAIyAjMCMgIqATMCNAIqATICKAEqATQCuADNAMYBNQI2AjcCOAI5AjoCOAI7AjkCPAI9Aj4CPwJAAjYCNgJAAjcCQQJCAjcCQQJDAkQCQQJEAkICQgJEAjwCRQI4AkYCRgI4AjoCRwJBAkACSAJGAkkCOgI5AkoCOQJLAkoCTAI5AjsCOQJMAksCSQJGAj8CSQJNAkgCNgJJAj8CPwJGAkcCRwJGAjoCOgJKAkcCQAI/AkcCTgJLAk8CTwJDAk4CTgJDAkECPAI3AkICQAJBAjcCSwJOAkoCRwJOAkECSgJOAkcCRAI9AjwCUAITAhICUAJRAhMCUgIKAgEAUgL2AQoCAQBTAlQCVAJTAj4CCgILAlUCNwI8AjUCFQJRAlYCEwJRAhUCUwIBAAoCUwIKAlUCUwI8Aj4CNQI8AlUCUwJVAjwCUAJFAlECCQJXAg0CVwJYAlkCWgI1AlUCCwJaAlUCWwI4AkUCRQJGAlwCRQJQAlsCXAJIAk0CWgJdAjUCXAJGAkgCXAJRAkUCVgJRAlwCXQJNAjYCSQI2Ak0CXQI2AjUCVwJeAg0CVwIVAlgCTQJdAlkCDQJeAgsCVgJfAlgCXgJXAlkCVgJYAhUCXwJZAlgCWQJdAloCWQJaAl4CWgILAl4CWQJfAk0CVgJNAl8CXAJNAlYCVwIJAhUCYAJhAmICYwJkAmICYAJiAmUC3QFhAmACYwJiAmECZgJjAskByQFjAmECyQHLAWYCywFnAmYCYQLdAckBywHKAWgCZwJpAmYCZgJpAmMCYAJlAmoCawJsAm0CbgJvAnACcQJsAnACcgJzAm0CdAJ1AnYCdAJxAnUCdQJxAm8CcQJwAm8CcwJyAncCbAJ4AnkCcwJ6Am0CbAJ0Am0CewJ6AnwCdAJ2Am0CeAJrAnoCAQBUAgIAAAACAH0CVAI+Am4CdAJsAnEC7gF9AukBcgJtAn4CegLeAegBegJ7At4BfQJ5AngC9gFSAn0C6AF9AngCbgI+Am8CbQJ2An4C4wF9AugBegLoAXgCawJtAnoCbAJ5AnACawJ4AmwCfQLuAfYBbgICAFQCfAJzAn8CgAKBAnkCcAJ5AoECcAKBAm4CfQLjAekBewJ8At4B2gHeAXwCfQKAAnkCfQKBAoACfQIAAIECAQB9AlICAQAAAH0CggJ1Am8CfQICAAAAgwKCAm8CgQIAAG4CAAACAG4CfAJ6AnMCfgKEAnICaAKFAmcCfwJzAncCdwKFAn8CcgKGAncCdwJnAoUCaAJ8An8CfAJoAtkBywFoAmcCaALKAdkBaAJ/AoUChgJpAmcChgKHAmkCfALZAdoBiAKJAooCiwI7AowCiQKIAo0CiwKOAjsCiwKMAo8CkAKRAogCigKQAogCjwKJAosCjQKLAokCjQKOAosCOwKOAkwCOAJbAjsCOwJbAowCkgKPAhwCkwIdAowCjAIdAhwCHAIdAhsCkwIYAh0CGAKTAhkCGQKTAlACWwKTAowCUAKTAlsCHAKPAowCGQJQAhICMwKSAhwCkgKJAo8ClAJFAZUCRQFBAZUClgKJApcCmAKVAkEBRgGZAioBlAKVApcCiQKSApcCRgFFAZQClwIqAZQCmQJGAZQClwKSAioBlAIqAZkCKgGSAjMClgKXApUCmgKRApACmgKQApsCnAKdApsCngKfAqACmAJBAZ8CnwJBAT0BoAKfApsCmwKQAqACngKQAooCngKgApACnwKeApUCngKKApUClQKKApYClgKKAokCnwKcApsCmAKfApUCoQKDAqICggKDAqECowI9AkQCpAKjAkQCpQKmAqECpwKoAqkCqgKoAqsCpgKlAqwCqQKtAqcCogKsAqUCpwKtAqYCrQJ1AqYChAJ2AqkCqQKoAoQChAJ+AnYCrAKiAq4CPQKDAj4ChAKvAnICgwKuAqICowKkArACoQKmAoICgwI9AqMCrgKDAqMCsAKkArECpgJ1AoICowKwAq4CogKlAqECrgKxAqwCsAKxAq4CqQJ2Aq0CdgJ1Aq0CrAKnAqYCqAKnAqsCPgKDAm8CqAKyAq8CswJkArQCaQKHArQCtAJkAmkCZAJjAmkChgJyAq8CdwKGAmcCtQKHAoYChgKvArYCqgKyAqgCtgK1AoYCrwKyArYChAKoAq8CtwK4ArkCtwK5AroCugK5ArgCuwK8Ar0CvgK/AhABvgIQAQ8BwALBAsICwAK4AsECwwK/AsQCwALFAr8CvAK7AsYCxwLIAskCxwLJAsoCxQLIAscCwwLLAswCxALLAsMCzQLOAs8CzQLMAs4CzALNAsMC0ALRAsYC0QLQAtIC0wK7Ar0C0gLNAtEC0QLUAsYC0QLNAs8CxgLUAtUC0QLWAtQC0QLPAtYCzQK6AsMCawHXAmUBZgFlAdcC1wJrAdgCygJrAccCygLYAmsB2QJsAWgBbAHHAmoBawFqAccC2QLFAmwBxwJsAcUC2QJoAcUC0gLQAroCtwLQAtoCwALDAroCtwK6AtACugK4AsACDgEQAb8CvwJoAQ4ByALCAskCwgLIAsACxgLbAtAC2wLaAtAC3ALdAt4CuwLbAsYCxQLAAsgCaAG/AsUC1ALWAt8CxAK/AssCywK/Ar4CywK+As4CywLOAswCzwLOAtYCvALGAtUCzgLfAtYC0gK6As0CwAK/AsMC1ALfAtUC4ALhAuIC4wLiAuEC5ALlAuYC5ALnAuUC6ALpAuoC6wLsAu0C7gLvAvAC4QLuAvAC7wLuAvEC6gLhAugC4QLyAu4C1QLzAr0C0wK9AvQCvQK8AtUC6ALhAvUC6wL1AvAC7wL2AvAC5QK9AuYC4wLqAukC9wLyAvgC+ALyAuEC4QLgAvgC5gL5AvoC6wLtAvUC4wLhAuoCvQLzAuYC8gL3Au4C9AK9AuUC9ALlAucC8AL1AuEC7gLkAvEC9QLpAugC+wLiAuMC8QLkAvoC5gL6AuQC4wL8AvsC4gL7Av0C/gL9AvwC/AL9AvsC9gLvAv8CAAP/Au8C8QL6AgED3QICAwMD8QIBAwADAQMDAwAD3QIBA/kC4ADGAAQDxwDgAAUDAAPvAvECBgMHA9wC8AL2AusC+gL5AgEDvgIPAQgD8wLVAgkD3QLcAgID3QLmAt4C3QL5AuYCAwMBA90C5gIJA94CCQPfAggD3wIJA9UC8wIJA+YCxwAFAw8BvgIIA84CzgIIA98CAAMDAwoDCgMDA/QA6wL2AuwCCwP+AvwCDAMNAw4DDQMLAw4D/ALjAukC/ALpAgsDDwMQAxEDDQP+AgsDDQMSA/4CDAMOAxMDFAMMAxMDDAMUAxUDEgMMAxUDDAMSAw0DDwMWAxAD9QIXAxgDswAZA74AGgMbAxwDHQMeAx8DHAMbAxkDIAMhAyIDIgMhAyADGQMaAxwDGgMZA7MAGwMjAwsDHAEKAxEBCgMcAf8CHQEkAyUDJgMnAyADJgMgAx0D/wIcASgDHQMlAyQDJwMmA9EAIgMgAycDHwMoAxwBJQMfAxwBGQMnA9EAHwMlAx0DKAMfA/8CHwPtAuwCHgPtAh8DGAMXAxsDJwMZAyID9QLtAhcDHgMiAxcDAAMKA/8CFwMiAxsDCgP0ABEBHQMkAyYDCwMYAxsDCwP1AhgDGQMbAyIDGgMjAxsDIAMeAx0DGQPOAL4AzgAZA9EAHgMgAyID9gL/AuwC/wIfA+wCJQMcASkDHQElAykDFwEpAxwBKQMXAR0BCwPpAvUC7QIeAxcDJAPRACYDDgMqAxMDDgMLAyoDEwMqAysDLAMtA5gAEAMuAy0DKwMqAy8DswCyABoDKwMaA7IALwMaAysDLwMqAyMDsgAwAysDGgMvAyMDMAOyALQAMAO0AJEAkgAwA5EAMQMwA5IAMgMwAzEDLQMwAzIDMgMxAzMDLQMyAzMDEwMrAzADEwMwAzQDNAMwAy0DLQMuAzQDCwMjAyoDFAMTAzQDLQM1AxADLgMQAxYDLgMWAxQDLgMUAzQDLAM1Ay0DmAAtAzMDMwOSADYDkwA2A5IAkgAzAzEDMwM2A5MANwPmAAMD3ALeAOgAAwMCAzgDBAPGAN8ABQMEAwYDAwPmAPQAOAPnADcD5gA3A+cABwPeANwCOAMCA9wC3wDGAN0AOAPcAugAOAPoAOcA5wDoAOoAHQE5AyABOQMdARgBHQEgAccBxwEkAx0BzQDHAcYBJAPHAdEA0QDHAc0AOQMYASAB0QDNALoAEAM1AxEDLAM6AzUDmAA6AywDmADkADoDOwM8Az0DPgM7Az8DQANBA0IDQwM8A0ADRAM/AzsDOwM9A0QDRAM9A0UDPQNGA0UDQwNFA0YDPQM8A0YDRwNIA0UDPANJA0ADRANFA0gDQwNHA0UDPANDA0YDQANCA0MDhgFKA0sDSgOGAUsDMAGBAUwDTQOEAXsBhQFLA4YBhAFNA4IBTANOA08DegFQA4UBSwNRA00DfQFNA3sBfQFLA00DfQGGAUsDSwOFAVIDUwNNA1EDUgNUA0sDUgNVA1QDSwNUA1EDUANVA4UBVgNXA1gDUwNXA1YDTQNTA1YDUgOFAVUDWQNaA1cDhgGDAYUBggFWA4EBTQNWA4IBTAOBAVYDWANbA04DTANWA1gDTgNMA1gDUQM8A1wDUQNJAzwDWQNXA1MDUQNcA1kDWANXA10DWwNYA10DVwNaA10DXQNeA1sDWQM8A18DXgNgA2EDPAM7A18DYQNgAz4DWgNZA18DXAM8A1kDWgM+A10DWgM7Az4DYANdAz4DYANeA10DSQNRA1QDWgNfAzsDUQNZA1MDYgNjA2QDZQNmA2QDZQNhAz8DZANnA2EDPgM/A2EDYwNoA2QDaANiA2kDaANqA2sDZQNEA2YDZgNEA0gDZQM/A0QDZANhA2UDaQNsA20DaANjA2IDagNoA2kDbgNmA0gDaANrA28DZgNiA2QDbwNPA2gDZANPA2cDTwNkA2gDcANrA3EDagNxA2sDcgNwA3EDcwN0A3UDcANzA3YDdgNzA3UDcANyA3MDdgN1A3cDcQNtA3IDbQNqA2kDcQNqA20DMAF4Ay0BLgF5AzEBeAN5Ay4BMQF6AzoBQgE6AXoDeQN4A28DLgEtAXgDTwN4AzABbwN6A3kDTANPAzABMQF5A3oDbwN4A08DewNnA08DewNhA2cDewNeA2EDewNbA14DWwN7A04DTgN7A08DbwNrA3wDbwN8A3oDegNDAUIBPwF9A5wCPwFDAX0DQwE/ATwBfANwA3YDfQNDAXYDfQN+A50CQwF8A3YDnQKcAn0DegN8A0MBfANrA3ADfQN2A34DRwNCA38DgAOBA4IDgwOBA4ADgAOEA4MDQQOFA0IDhAOAA4YDhwNHA38DQwNCA0cDhwNIA0cDgwOEA4gDiAOEA4cDhgOHA4QDgwOIA38DiAOHA38DggOBA4kDQgOFA38DggOKA4ADhwOGA4sDiwOMA4cDjQOOA48DkAOOA5EDkgORA44DkgOTA5EDlAOTA5IDYgNmA48DbgOMA5UDbgOVA40DlgOXA5gDkQOXA5YDmQOUA5UDmgOKA5kDiwOaA5kDigObA5kDmQObA5QDigOcA5sDnQOeA5cDggOfA4oDjwNuA40DaQNiA2wDoAOhA5QDYgOQA2wDnQOTA6EDkwOdA5cDlAOhA5MDkwOXA5EDjANuA0gDZgNuA48DgAOKA5oDlgOYA6IDkAORA5YDjgOQA48DlQOUA5IDnwOcA4oDlAOcA6MDlAObA5wDjAOZA5UDjQOVA44DSAOHA4wDiwOGA5oDmQOMA4sDYgOPA5ADhgOAA5oDdAOkA6UDpgOnA3UDdQN0A6UDqAOpA6cDqQOqA6cDpQOrA6gDqAOnA6UDrAOtA6IDogOuA5YDrgOiA60DkAOWA64DbAOuA60DkAOuA2wDrwOwA6UDrwOtA7ADrQNyA2wDngOxA5gDlwOeA5gDsgOzA7EDqwO0A7MDpQOwA6sDtAOxA7MDqwOwA7QDsAOtA7QDngOyA7EDrQOxA7QDcgNtA2wDrwNyA60DrwOkA3MDcwNyA68DpwOmA6UDrQOsA7EDogOYA7EDsQOsA6IDsgO1A7MDswO1A6sDpQOkA68DtQOpA6sDpAN0A3MDqAOrA6kDdQOlA6YDPQGcAp8CPQE/AZwCtgO3A7gDtwO2A7kDugO7A7wDtwO9A74DvAO/A7oDvAO4A74DvwO8A74DvwO+A8ADwQO3A7kDwQO9A7cDtwO+A7gDwgPDA8QDxAPDA8UDvAO7A8UDxAPFA7sDxgPHA2oCyAPHA8QDwgPEA8cDyAPJA8cDagJlAsYDxwPJA2oCxgNiAsoDwwO4A7wDwwO8A8UDxwPGA8IDwgPGA8oDwwPCA7gDZQJiAsYDywPMA80DzgPPA9ADzwPOA9ED0gPTA7YDuAPUA7YD1QPRA8wD0gPWA9MDywPVA8wD1wPYA9kDzQO5A9MD2APaA9UD2QPLA9YD0gPbA9YD1gPLA9MD2QPVA8sDzAPcA80DzQPcA7kD0QPVA88D2wPdA9YD0gPUA9sD3gPbA9QD3wPRA84D2APVA9kD2gPgA88DzwPVA9oDuQPhA8ED0wPLA80DuQO2A9MD2QPWA90D0gO2A9QD1wPZA90DwgPKA+ID4gPjA94D3gPdA9sD4gPKA+QD4wPiA+QDswLkA8oD2APXA9oD3gPjA90D3QPkA+UD1wPlA9oDYgJkAsoD5QPkA7MC5QPXA90DuAPeA9QD4gPeA7gD4gO4A8IDZAKzAsoD5APdA+MD5gPnA+gD3APmA+ED6QPqA+sD7APnA+YD7QPuA+8D4QPoA/AD4QPmA+gD8QPsA98D8QPnA+wD8gPzA/QD4QP1A/YD9wPhA/YD9gP1A/cD9QPqA/cD6wPuA+0D6APnA/QD9APxA/gD5wPxA/QD3wP5A/EDwQPhA/cDvQPBA/oD6QPrA+0D6AP0A/AD+wPtA+8D/AP9A/ID8gPuA/MD9APzA/AD9QPwA/MD7gP1A/MD9QPuA+sD4QPwA/UD6gP1A+sDwQP3A/oD+gP3A+oD+gPqA70D/gP/AwAE5gPcA+wD7gPyA/0DvQPqA74D9AMBBAIEuQPcA+EDAwTAAwQEvgPqA8ADBATAA+kDwAPqA+kDvwPAAwUE8QP5AwYE0QPfA9wD0QPcA8wDzgP5A98DzgPQA/kD3wPsA9wDBwQIBAkECgTtA/sDCwQMBA0EDgQPBAwEBAQQBBEE+wMHBAoEEgQTBA8EFAQNBBUECgQWBO0DFwQNBBgEEgQPBBkECgQHBAkEFgTpA+0DCAQaBAkEGwQcBB0EHgQfBLsDIAQhBB4EIgQjBCQEJQQcBBsEHAQmBB0EIQQdBB4EIAQiBCcEHgQiBCAEJgQfBB4EJgQeBB0EuwMiBB4EKAQnBCIEIgQkBCgEvwMFBLoDugMiBLsDugMjBCIEugMFBCMEuwMfBCkEKAQqBCsEAwQRBCwELQQkBCMELgQkBC0EKwQqBC8EKAQkBCoEKgQkBC4ECwQwBAwELwQqBC4ELwQuBDEEMQQuBC0EEAQyBBEEMwQ0BDUELQQFBDEEIwQFBC0ENgQvBDEEMQQFBDcELwQZBCsEOAQDBCwEOQQ6BAsEFQQXBDsEyAMlBMkDJgTIAykEHwQmBCkEuwMpBMQDPATJAyUEJQTIAxwEJgQcBMgDPARqAskDyAPEAykEIAQ9BCEEHQQhBD4EPgQhBD8EQAQlBBsEHQQ+BBsEIQRBBD8EIQQ9BEIEQwQ+BEQEGwQ+BEMERQRGBEcEPQRGBEUEGAQMBA8EOAQsBDUESARFBEkEPQQgBCcEQgRIBEoEOwQXBEsEKwRGBCcEPQQnBEYETARIBEkEKwRNBEYERQRIBEIERQRCBD0ESARMBE4ETwRIBE4ESARPBEoEJwQoBCsERQBCAEAEQwRFAEAERQBQBEAARAQ/BFAEQQRAAFAERQBDBFAEQQQhBEIEPgQ/BEQEUARDBEQEPwRBBFAEUQQzBDUERwRGBE0EGgRSBFEEUwQzBFEEOgRMBEkESQRHBDoESQRFBEcECwQNBDkEVARVBFYEVARWBFcEVQRUBFgEWQRaBFsEXAQ7BF0EBwPfAN4A3wAHAwQDOwReBF0EXwQ5BA0ELwQSBBkEDwQ0BBgENARaBBgEGgQ1BGAERwQPBA4EVARLBFkESwRaBFkEXwQUBFwEYQRcBF0EXwRcBGEEBQQ4BDcECQRgBAoEGQQPBE0EXAQVBDsEYgQ3BBIEFgQQBAQERwQwBDoEGgRgBAkENgQSBC8EFwQYBFoESwQXBFoEFARfBA0EYgQ2BDEEFgQEBOkDWgQ0BDMEYwQ0BA8EMARHBA4EYwQTBBIENgRiBBIEDQQMBBgESwRUBFcEXgRLBFcEXgQ7BEsELAQRBDIENwRiBDEEVgRVBFgEGgRRBDUEUwRYBGQEWARTBGUEWwRaBDMEVARZBFsEVARbBGQEEAQWBDIETQQPBEcEAwQFBMADCARlBFIEYwQ1BDQEEgQ3BGMEWARlBFYEZARYBFQECARSBBoEMAQLBDoEOAQFBAMENwQ4BDUEDAQwBA4EFAQVBFwEAwQEBBEEEwRjBA8EZQRTBFEEMgRgBDUEFgQKBDIEMwRkBFsEZAQzBFMELAQyBDUEYwQ3BDUETQQrBBkEFQQNBBcEUgRlBFEEYAQyBAoEZgRnBGgEaARpBGYEagRpBGgEaQRrBGwEawRtBGwEbQRrBG4EbQRvBHAEbgRrBGoEagRrBGkEcQQ2AHIEcwRvBG0EcQRvBDgANwBxBDgAOABvBHQEJgB0BHUEcQQ3ADYAdgRuBHUEdAR2BHUEJgA4AHQEcQRwBG8EcwR2BG8EbgRzBG0EdARvBHYEcwRuBHYEkwCYADMDdwQlACYAdwQmAHUEdwR1BHgE/QPvA+4DdQRuBHgEeARuBGoEbAR5BGYENwMDAzgDbARmBGkEeQRsBHoEewR8BH0EfQR+BHsEfQR8BH8EeQSABHsEfQRmBH4EZwRmBH0EfgR5BHsEegSABHkEZgR5BH4EgQSCBIMEggSEBIUEhgSHBIQEhQSEBIcEggSGBIQEgwSIBIEEgAR6BIkEigSFBIsEggSFBIMEgwSMBIkEgASJBIwEgwSFBIoEgwSKBIwEjQSFBIcEiwSFBI0EBQMGAw8BjgSABIwEewSABI4EewSOBHwEfwR8BGcEZwR9BH8EjwRnBHwEfASOBJAEiQSIBIMEbARtBHoEbQRwBHoEiQRwBIgEcASJBHoEfASQBI8EjgSLBJAEjASLBI4EkASRBJIEkQSTBJIEkgSPBJAEiwSMBIoEkASLBJEEjQSRBIsESgRBAEEEQQRCBEoElARBAEoETwROBEwEQQBAAEEElAQsAEEALACUBJUElARPBJYElgRPBJcESgRPBJQEmASZBIgEiASZBIEElwSBBJkElASWBJUEmgQuAJUElwSaBJYEmQSaBJcElgSaBJUEmgSZBJgELgCaBJgEcgSIBHEEcQSIBHAELgCYBIgEcgQ2AC4ALgCIBHIELACVBC4AmwSXBJwEggSBBJ0EmwSdBJcElwSdBIEElwRPBJwEngSbBJ8EngSfBIYEnQSbBJ4EggSeBIYEnQSeBIIEmwQ6BKAETAScBE8EOgScBEwEOgSbBJwEmwSgBJ8EhgSfBIcEoQSNBIcEoQSiBKMEogShBIcEpASlBKIEkQSmBJMEowSnBKYEqASiBKUEowSiBKgEqQSqBKUEqwSjBKgEqQSlBKwErASlBKQEjQShBKMEqwSnBKMEpgSRBI0EpgSNBKMEpQSqBKgEpwSTBKYEhwSfBKIErQSkBKIEOgQ5BKAEnwSgBDkErQRfBGEErQQ5BF8EnwQ5BK0ErgStBK8EogSfBK0EpASuBKwEYQSvBK0EpAStBK4EYQRdBK8EkwSrBKgEpwSrBJME9AP4AwEEsASxBLIE4APlA7EEswS0BLUEtASzBNADtgS3BLgEsAS1BLQEtwSxBLgEsAS0BLEEtATgA7EEuQS6BLsEuwS1BLkEBgT5A9ADvATyA70EuwS6BL4EuwS+BL8EvwS+BMAEsATBBLUEuQS1BMIEBgTQA7MEtQQGBLMEvgS6BMMExAS8BMUExQTGBMQExQTDBMYExwTDBMUExwS+BMMExQS9BMgEvQTFBLwEvgTHBMkEvAT8A/IDygTIBL0EvgTJBMAExQTIBMcEyATLBMcEygTLBMgEywTJBMcEygQCBMsEyQTLBAEEvQTyA8oEAQTABMkE8gMCBMoEAQTLBAIEtwS2BMwEuATlA7MCtQS7BAYEuwTxAwYEwAT4A78EwAQBBPgDAgTyA/QDwQSyBM0EzQSyBM4EzgSyBLcEtwTMBM4EsgTBBLAEtwSyBLEE4AO0BM8DtATQA88DuwT4A/ED+AO7BL8EwQTPBLUEtQTPBMIE5QPgA9oDsQTlA7gE0AQjAtwB0ATRBNIE0wQlBEAE0wTUBCUE0gQlBNQE3QElBNUE0QTQBNwB1QTRBNwB1QTcAd0B0gTRBNUEJQTSBNUE0AHcASMCIwLWAdAB1gTXBNgE1wQjAtgEQgBGANkE2gRABNkEQgDZBEAE2gTTBEAE2wTQBNQE2wTUBNoEQAQbBEME2gTUBNME2ATQBNsE2AQjAtAE0gTUBNAE1gTbBNoERADWBNkERADZBEYA2wTWBNgERAA9ANYE2gTZBNYEPQAlAiQCIwIkAiECIwLcBCQC1gTcBNcEIwLXBNwE1gQ9ANwEPQAkAtwE2wHdAdwBJQTdATwE3QFgAjwEPARgAmoC3QTeBN8E4ATMBLYEtgThBOAE4gTjBOQEpAJEAuQE5QTmBOMEBAMHAwYD5gTlBOcE6ATgBOEE6QToBOoE6wSHArUC4AToBOkE7ATtBO4EsQLmBO8E4QS2BOsEuATrBLYE3gIIA9wC3AIIAwYDBQPgAAQDsgLwBOsE6wS1ArIC6wS0AocC8QTyBPME4wT0BOUE8gTxBPUEqwL2BO8EqgKrAu4EsQLvBPYE7gSrAu8E7ATuBO8E9wT4BPEE8QT4BPkE4gT0BOME8QT5BPUE9wT6BN4E8gT1BOoE3wTmBN0E+wTsBO8E7wTmBPsE7QTsBPwE/ATsBPsEqwKnAvYE8wT8BPsEpwKsAvYE6wS4BLQCsgK1ArYC+wTmBP0E/gP+BP8D/QTzBPsE9wTxBPME8AThBOsE8wT9BPcE6gTzBPIE6ATzBOoE8wToBO0E8wTtBPwEsQL2BKwCsQKkAuYE5gSkAuME3wT6BP0E+gT3BP0E+gTfBN4E7QToBOEEsgLtBOEE4QTwBLIC7QSqAu4EsgKqAu0EpALkBOME3wT9BOYE/wT+AwAFtAK4BLMCRAJDAuQEAQUCBUMCQwJPAgEFTAJPAksCAwUEBQUFBgXiBEMC5ARDAuIEBQUHBQgFCAVPAkwCCAUHBQEFAwUIBUwCCAUBBU8CCQUHBQUFBQUIBQMFQwICBQYFAQUHBQIFBgUCBeUEBgXlBPQE4gQGBfQECgUJBQUFjQKIAgQFiAILBQQFCwWIApECkQIMBQsFCwUFBQQFjgKNAgQFBQULBQwFjgIEBUwCTAIEBQMFDAUNBQUFBQUNBQ4FDwUQBd0E3QQQBd4EEQUPBRIFEQUSBRMFDwXdBOYECgUUBQkFDwUUBRIFFAUPBecEDwEGAwgDFAXnBAIF5wTlBAIFCgUSBRQFEgUKBRMFFQUWBRcFDgUTBQoFBwUJBRQF5gTnBA8FCQMIA94CDgUKBQUFGAUZBRoFAgUHBRQFGwX4BPcEHAUdBfcEHAX3BB4FHwUgBd4EIQUbBSIFGwUjBSIFIAUeBd4E3gQeBfcEGwUkBSUF/gMmBScFGwUlBSMF+QQbBSEF+QT4BBsFHQUbBfcEHQUkBRsFKAUpBSoFKwUsBS0FHAUkBR0F/gMABC4FKQUuBS8FMAUxBTIFLQUxBTAFKQUABDMFNAU1BTYF/wP+BDcFKQUyBSYFGgUzBTgFGQUqBRoFEwUYBREFNwU5BRYFDgUZBRgFGQUOBQ0FOgU0Bf4EFgU5BSAFKgUZBTsFOQU3BTUF/wMVBQAELgU8Bf4DPQU4BRcFFQUzBQAEGgU9BT4FKQUuBQAEMQU/BaoDQAUrBSgFPQUXBRYFGQUNBTsFEQUQBQ8FOQVBBUIFKgU7BSgFNwU0BTYFQwUcBR4FQQU5BTUFRAUoBTsFRQUmBUYFGAUaBT4FRwWqA0gFqQNIBaoDNgU1BTcFAAX+AycFSQUYBT4FNwUWBf8DMAUrBS0FOQVCBR4FHwXeBBAFRgUmBTIFNAU3Bf4EKwUwBTIFHgUgBTkF/gNKBToF/wRKBf4D/wMWBRUFOgX+BP4DFgVLBTcFKQUoBSsFKgUzBRoFFgU3BUsFTAU4BT0FLgUpBS8FdQOnAy0FSgX/BE0FKQUrBTIFEwUOBRgFQQU1BU4FKgUpBTMFRAVABSgFdQMsBUAFTwUkBRwFMwUVBRcFSQUQBREFHwUQBUkFTwUlBSQF/gM8BSYFMQUtBT8FpwM/BS0FPwWnA6oDLAV1Ay0FPQUgBUkFLgUmBTwFEQUYBUkFSAVGBTIFRwVIBTIFMgUxBUcFJgUuBSkFMQWqA0cFQAUsBSsFIAUfBUkFHAVDBU8FJwUmBUUFUAVRBUAFRAUMBVAFRAVQBUAFUgVRBVAFPQU4BUwFQwUeBUIFFgUgBT0FQgVBBUMFUwVUBVUFUAUMBVQFUAVUBVYFPQUaBTgFVgVSBVAFTQX/BAAFRAU7BQwFVQVUBQwFFwU4BTMFPgU9BUkFVAVXBVYFUwVXBVQFVwVYBVYFUgVZBVEFUQV1A0AFWQVSBVYFDQUMBTsFWQV1A1EFdwN1A1kFWAV3A1kFVgVYBVkFDAWRAlUFdgN3A34DWAWdAloFWgV+A3cDkQKdAlgFdwNYBVoFVQWRAlMFVwVTBVgFUwWRAlgFfgNaBZ0CkQKaAp0CmwKdApoClQOSA44DGAEaAR8B",lo:[-2.2606,-.1396,-1.1882],s:2.7102}};var{seeded:wA,lerp:Rt,clamp:bw,TAU:St}=kit,_n=40,Tw=rn/_n,at=(i=0,e=0,t=0)=>new U(i,e,t),$i=(i,e,t)=>{let n=bw((t-i)/(e-i),0,1);return n*n*(3-2*n)},es=(i,e,t=0)=>Math.sin(St*i*e/rn+t),Ft=i=>8.5*es(3,i)+2.6*es(8,i,1.3),yl=i=>(Ft(i+1)-Ft(i-1))/2,on=i=>Ft(i)+Rt(2.6*es(7,i,.6),0,Lt(i)),Ii=i=>Rt(4.6+1.1*es(11,i,2),44+13*es(5,i,1),Lt(i)),ji=i=>Rt(4.4+1.2*es(13,i),Math.max(5.5,25+21*es(9,i,2.2)),Lt(i)),Dw=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},fi=(i,e,t)=>{let n=Math.round(rn/t),s=i/t,r=(e%rn+rn)%rn/t,o=Math.floor(s),a=Math.floor(r),l=s-o,c=r-a,h=l*l*(3-2*l),u=c*c*(3-2*c),A=(f,g)=>Dw(f,(a+g)%n);return Rt(Rt(A(o,0),A(o+1,0),h),Rt(A(o,1),A(o+1,1),h),u)},Cl=(i,e)=>{let t=i-on(e);return t>0?t-ji(e):-t-Ii(e)};function mn(i,e){let t=Cl(i,e),n=Lt(e);if(t<0)return-Rt(1.5,5.5,n)*(1-Math.exp(t/Rt(1.7,8,n)))+.04+(fi(i,e,4)-.5)*.5*$i(0,-3,t);let s=fi(i,e,8)*.7+fi(i,e,4)*.3,r=i<on(e),o=1.15*(1-Math.exp(-t/1.9))+t*.045+s*1.3*$i(0,6,t)+$i(26,95,t)*20*(.6+fi(i,e,48)),a=.7*(1-Math.exp(-t/3))+t*.028+s*1.1*$i(0,8,t)+$i(r?26:60,170,t)*(r?26:17)*(.45+fi(i,e,60));return Rt(o,a,n)+.04}var gA=(i,e)=>{let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)};function $r(i){let e=Ku[i],t=gA(e.p,Uint16Array),n=new Float32Array(t.length),s=new et;for(let r=0;r<t.length;r++)n[r]=e.lo[r%3]+t[r]/65535*e.s;return s.setAttribute("position",new Ht(n,3)),e.u&&s.setAttribute("uv",new Ht(Float32Array.from(gA(e.u,Uint16Array),r=>r/65535),2)),s.setIndex(new Ht(gA(e.i,Uint16Array),1)),s.computeVertexNormals(),s}var eo=class{p=[];n=[];uv=[];c=[];w=[];i=[];constructor(e){this.flat=e}strip(e,t,n,s,r,o=()=>1){let a=vl[n],l=this.p.length/3,c=e.length-1;e.forEach((h,u)=>{let A=u/c,f=typeof t=="function"?t(A,u):t,g=s(A,h),v=typeof r=="function"?r(A):r;for(let p of[-1,1])this.p.push(h.x+f.x*p,h.y+f.y*p,h.z+f.z*p),this.n.push(g.x,g.y,g.z),this.uv.push(p<0?a[0]:a[2],Rt(a[1],a[3],A)),this.c.push(v,v,v),this.w.push(o(A));if(u<c){let p=l+u*2;this.i.push(p,p+1,p+2,p+2,p+1,p+3)}})}branch(e,t,n,s,r,o,a,l=this.flat?0:.12){let c=vl[r],h=t.clone().normalize(),u=at(-h.z,0,h.x);u.lengthSq()<.01&&u.set(1,0,0),u.normalize().applyAxisAngle(h,s);let A=at().crossVectors(u,h),f=n,g=n*c[4]/c[5]/2,v=e.clone().addScaledVector(h,f/2).addScaledVector(A,f*l),p=e.clone().addScaledVector(h,f);this.strip(this.flat?[e,p]:[e,v,p],u.multiplyScalar(g),r,o,a,m=>m)}geometry(){let e=new et,t=(n,s,r)=>e.setAttribute(n,new Ie(s,r));return t("position",this.p,3),t("normal",this.n,3),t("uv",this.uv,2),t("color",this.c,3),t("sway",this.w,1),e.setIndex(this.i),e}};function Iw(i,e,t,n){let s=n?8:24,r=n?9:30,o=n?2:7,a=n?3:7,l=[],c=[],h=[],u=[],A=i()*St,f=i()*St,g=1.1+i()*1.6,v=5+Math.floor(i()*3),p=i()*St,m=[0,1,2,3].map(()=>[i()*St,1+Math.floor(i()*4),.25+i()*.7]),x=d=>at(Math.sin(d*.19+A)*g-Math.sin(A)*g,d,Math.sin(d*.15+f)*g*.7-Math.sin(f)*g*.7),_=(d,M)=>{let D=d/e,b=Math.exp(-Math.max(d,0)/1.5),F=Math.pow(.5+.5*Math.cos(M*v+p+d*.12),1.6),P=t*(1-D*.42)*(1+b*(.35+F*1.25)+F*.13);for(let[R,L,V]of m)P*=1+.045*Math.sin(M*L+d*V+R);return x(d).add(at(Math.cos(M)*P,0,Math.sin(M)*P))};for(let d=0;d<=r;d++){let M=-1.4+(e+1.4)*Math.pow(d/r,1.35);for(let D=0;D<=s;D++){let b=_(M,D/s*St);l.push(b.x,b.y,b.z),c.push(D/s*2,M/5.2);let F=Rt(.42,1,$i(-.6,2.4,M));h.push(F,F,F)}if(d<r)for(let D=0;D<s;D++){let b=d*(s+1)+D,F=b+s+1;u.push(b,F,b+1,b+1,F,F+1)}}let w=[];for(let d=0;d<6;d++){let M=e*(.5+.09*d),D=d/6*St*1.9+i(),b=7+i()*5,F=_(M,D),P=at(Math.cos(D),.55+i()*.4,Math.sin(D)),R=new qn([x(M),F.clone().addScaledVector(P,b*.25),F.clone().addScaledVector(P,b*.6).add(at(0,-.7,0)),F.clone().addScaledVector(P,b)]);w.push(R);let L=l.length/3;for(let V=0;V<=o;V++){let k=V/o,H=R.getPoint(k),j=R.getTangent(k),K=at(-j.z,0,j.x).normalize(),ee=at().crossVectors(j,K),Z=t*.34*(1-k*.85);for(let re=0;re<=a;re++){let de=re/a*St,G=H.clone().addScaledVector(K,Math.cos(de)*Z).addScaledVector(ee,Math.sin(de)*Z);l.push(G.x,G.y,G.z),c.push(re/a,k*b/5),h.push(.8,.8,.8)}if(V<o)for(let re=0;re<a;re++){let de=L+V*(a+1)+re,G=de+a+1;u.push(de,de+1,G,de+1,G+1,G)}}}let C=new et;C.setAttribute("position",new Ie(l,3)),C.setAttribute("uv",new Ie(c,2)),C.setAttribute("color",new Ie(h,3)),C.setIndex(u),C.computeVertexNormals();let E=C.attributes.normal;for(let d=0;d<=r;d++){let M=d*(s+1),D=M+s,b=at().fromBufferAttribute(E,M).add(at().fromBufferAttribute(E,D)).normalize();E.setXYZ(M,b.x,b.y,b.z),E.setXYZ(D,b.x,b.y,b.z)}return{g:C,at:_,centre:x,limbs:w}}function Xu(i,e,t){let n=wA(i),s=25,r=1.25+n()*.45,o=Iw(n,s,r,t),a=wA(i+500),l=new eo(t),c=[["beech","oak"],["oak","beech2"],["tiny","beech"],["beech2","tiny"]][e%4];for(let h of o.limbs)for(let u=0;u<(t?7:15);u++){let A=.35+a()*.75,f=h.getPoint(Math.min(1,A)),g=a()*St,v=at(Math.cos(g),a()*1.1-.35,Math.sin(g)),p=f.clone().add(at(0,-1.2,0));l.branch(f,v,(3.6+a()*2.2)*(t?1.35:1),a()*St,c[u%2],(m,x)=>x.clone().sub(p).normalize(),.62+a()*.5)}for(let h=0;h<13;h++){let u=o.limbs[h%6],A=u.getPoint(.18+a()*.8),f=4.5+a()*6,g=a()*St,v=.42+a()*.3,p=["weep","ivy2","weep2","ivy1"][Math.floor(a()*4)],m=(t?[0,4]:[0,1,2,3,4]).map(x=>A.clone().add(at(Math.sin(x+g)*.18,-f*(1-x/4),Math.cos(x*1.3+g)*.18)));for(let x of t?[0]:[0,1])l.strip(m,at(Math.cos(g+x*1.57)*v,0,Math.sin(g+x*1.57)*v),p,()=>at(Math.cos(g),.6,Math.sin(g)).normalize(),.85+a()*.3,_=>(1-_)*1.6)}for(let h=0;h<(t?4:11);h++){let u=h/11*St+a()*.5,A=-.4+a()*3*(h%2),f=5+a()*9,g=(a()-.5)*.09,v=.55+a()*.45,p=[],m=[];for(let x=0,_=t?3:9;x<=_;x++){let w=x*9/_,C=A+f*w/9,E=u+g*C+Math.sin(w*1.1+h)*.09,d=o.centre(C),M=o.at(C,E),D=M.clone().sub(d).setY(0).normalize();p.push(M.addScaledVector(D,.1+.07*(w%2))),m.push(at(-D.z,0,D.x).multiplyScalar(v*(1-w/9*.5)))}l.strip(p,(x,_)=>m[_],h%4===3?"weep":"ivy1",(x,_)=>_.clone().sub(o.centre(_.y)).setY(.35).normalize(),x=>Rt(.62,1.15,x),()=>.05)}if(!t)for(let h=0;h<26;h++){let u=.2+Math.pow(a(),1.4)*12,A=a()*St,f=o.centre(u),g=o.at(u,A),v=g.clone().sub(f).setY(0).normalize();l.branch(g,v.clone().multiplyScalar(.8).add(at(a()-.5,a()*1.2-.5,a()-.5)),.7+a()*.85,a()*St,["beech2","beech","oak"][h%3],()=>v.clone().setY(.5).normalize(),.85+a()*.45)}return{trunk:o.g,leaves:l.geometry()}}function qu(i,e,t,n,s,r,o,a,l=.45){for(let c=0;c<r;c++){let h=1-2*(c+.5)/r,u=c*2.39996,A=Math.sqrt(1-h*h),f=at(Math.cos(u)*A,h,Math.sin(u)*A),g=l+i()*(.82-l),v=t.clone().add(at(f.x*n*g,f.y*s*g,f.z*n*g)),p=f.clone().add(at(i()-.5,i()*.7-.1,i()-.5).multiplyScalar(.9));e.branch(v,p,o*(.75+i()*.5),i()*St,a[c%a.length],(m,x)=>at((x.x-t.x)/n,(x.y-t.y)/s+.15,(x.z-t.z)/n).normalize(),Rt(.5,1.1,$i(-.7,.8,f.y))*(.85+i()*.3))}}function mA(i,e,t,n,s){let r=new eo(s);for(let[o,a,l,c,h]of[[0,4.3,0,2.7,.44],[1.7,3.7,.5,1.9,.2],[-1.6,3.8,-.6,2,.2],[.2,5.8,-.2,1.8,.16]])qu(i,r,at(o,a,l),c,c*.88,Math.round(t*h),n,e);return r.geometry()}function Rw(){let i=new Hi(.16,.34,4.4,9,5);i.translate(0,1.9,0);let e=i.attributes.position;for(let t=0;t<e.count;t++)e.setX(t,e.getX(t)+Math.sin(e.getY(t)*1.1)*.16);return i.setAttribute("color",new Ie(new Array(e.count*3).fill(.75),3)),i}function Zu(i,e){let t=wA(41),n=Nt(new jn({map:i.leaves,normalMap:i.leavesN,normalScale:new fe(.85,.85),vertexColors:!0,alphaTest:.42,alphaToCoverage:!0,side:mt}),{leaf:!0,sway:.075}),s=Nt(new jn({map:i.leaves,normalMap:i.leavesN,normalScale:new fe(.7,.7),vertexColors:!0,alphaTest:.42,alphaToCoverage:!0,side:mt}),{leaf:!0,sway:.05,near:1,rect:!0}),r=Nt(new jn({map:i.fern,color:15007668,alphaTest:.4,alphaToCoverage:!0,side:mt}),{leaf:!0,near:1,key:"fern"}),o=Nt(new Kt({map:i.bark,normalMap:i.barkN,normalScale:new fe(1.5,1.5),roughness:.93,vertexColors:!0,envMapIntensity:.6}),{key:"bark",uniforms:{uMoss:{value:i.moss}},fragPars:"uniform sampler2D uMoss;",frag:`#include <map_fragment>
{float h=texture2D(uMoss,vWP.xz*.07+vWP.y*.05).g,m=smoothstep(.30,.62,h+.32*exp(-max(vWP.y-1.,0.)*.22)-.08);diffuseColor.rgb*=1.25;
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.185,.028)*(.45+1.9*dot(diffuseColor.rgb,vec3(1.1))),m*.86);}`}),a=Z=>Nt(new Kt({roughness:.86,envMapIntensity:.7,side:Z.side??$n}),{key:`rock${Z.scale}${Z.moss}`,uniforms:{uRock:{value:i.rock},uRockN:{value:i.rockN},uMoss:{value:i.moss}},fragPars:"uniform sampler2D uRock,uRockN,uMoss;",frag:`vec3 wn_=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz),bw_=pow(abs(wn_),vec3(5.));bw_/=bw_.x+bw_.y+bw_.z;vec3 rp_=vWP*${Z.scale};
{vec3 r=texture2D(uRock,rp_.zy).rgb*bw_.x+texture2D(uRock,rp_.xz).rgb*bw_.y+texture2D(uRock,rp_.xy).rgb*bw_.z;float g=dot(r,vec3(.33));r=mix(vec3(g),r,.55)*${(Z.tone??1).toFixed(2)};
vec3 ms=texture2D(uMoss,vWP.xz*.31).rgb;float m=smoothstep(.35,.8,wn_.y+(ms.g-.3)*1.1)*${Z.moss.toFixed(2)};r=mix(r,vec3(.12,.20,.03)*(.4+2.4*ms.g),m);r*=mix(.38,1.,smoothstep(.0,.35,vWP.y));diffuseColor.rgb*=r;}`,afterNormal:"{vec3 a=texture2D(uRockN,rp_.zy).xyz*2.-1.,b=texture2D(uRockN,rp_.xz).xyz*2.-1.,c=texture2D(uRockN,rp_.xy).xyz*2.-1.;vec3 n=normalize(wn_+1.1*(vec3(0.,a.y,a.x)*bw_.x+vec3(b.x,0.,b.y)*bw_.y+vec3(c.x,c.y,0.)*bw_.z));normal=normalize((viewMatrix*vec4(n,0.)).xyz)*(gl_FrontFacing?1.:-1.);}"}),l=a({scale:.42,moss:.85}),c=a({scale:.085,moss:.8,side:mt,tone:1.15}),h=Nt(new Kt({map:i.moss,normalMap:i.mossN,roughness:.95,envMapIntensity:.5}),{key:"soil",uniforms:{uPeb:{value:i.pebbles}},fragPars:"uniform sampler2D uPeb;",frag:`{vec2 q=vWP.xz;vec3 a=texture2D(map,q*.16).rgb,b=texture2D(map,q*.037+.3).rgb,p=texture2D(uPeb,q*.21).rgb*texture2D(uPeb,q*.047+.2).g*2.3;
float o=openAt(vWP.z),n=b.g;vec3 wood=mix(vec3(.050,.052,.022),vec3(.085,.135,.026),smoothstep(.22,.5,n))*(.35+2.2*a.g),mead=mix(vec3(.060,.125,.018),vec3(.115,.165,.030),smoothstep(.25,.55,n))*(.5+1.7*a.g);
vec3 hill=vec3(.026,.052,.014)*(.3+2.4*n*a.g*2.);float fa=smoothstep(28.,75.,vFogDepth)*o,f1=texture2D(uLight,q/64.).b,f2=texture2D(uLight,q.yx/47.+.4).b,sp=.35+1.3*a.g;
mead=mix(mead,vec3(.62,.055,.03)*sp,fa*smoothstep(.55,.64,f1)*.6);mead=mix(mead,vec3(.17,.15,.62)*sp,fa*smoothstep(.56,.66,f2)*.55);mead=mix(mead,vec3(.72,.46,.05)*sp,fa*smoothstep(.45,.36,f1)*smoothstep(.45,.5,f2)*.5);
mead=mix(mead,hill,smoothstep(3.,8.,vWP.y));vec3 g=mix(wood,mead,o);
float e=smoothstep(.62,.16,vWP.y+(a.g-.3)*.9);vec3 c=mix(g,mix(p,p*vec3(1.35,1.22,.98)+.05,o*.8),e);c*=mix(.52,1.,smoothstep(.02,.4,vWP.y));diffuseColor.rgb=c;}`,afterLight:"if(vWP.y<.1){vec2 q=vWP.xz*.115;float c=texture2D(uLight,q+uTime*vec2(.021,.013)).r*.6+texture2D(uLight,q.yx*1.27-uTime*vec2(.017,.02)).r;c=c*c;reflectedLight.directDiffuse+=gSun*diffuseColor.rgb*c*1.9*smoothstep(.05,-.35,vWP.y);}"}),u=[0,1,2,3].map(Z=>Xu(90+Z,Z)),A=[0,1,2,3].map(Z=>Xu(90+Z,Z,!0)),f=[["beech","tiny"],["oak","beech2"],["tiny","tiny"]].map(Z=>mA(t,Z,120,1.75)),g=[["beech","tiny"],["oak","beech2"],["tiny","tiny"]].map(Z=>mA(t,Z,38,2.9,!0)),v=[["beech","oak"],["oak","beech2"]].map(Z=>mA(t,Z,17,3.9,!0)),p=[["beech","tiny"],["tiny","tiny"],["heart","beech2"],["weed","oak"]],m=(Z,re,de)=>p.map(G=>{let se=new eo(de);return qu(t,se,at(0,.62,0),.95,.72,Z,re,G,.3),se.geometry()}),x=m(46,.72),_=m(15,1.15,!0),w=Rw(),C=[0,1,2,3,4].map(Z=>$r("rock"+Z)),E=[$r("fernA"),$r("fernB")],d=[$r("cliff0"),$r("cliff1")];for(let Z of E){let re=Z.attributes.normal,de=Z.attributes.position;for(let G=0;G<re.count;G++){let se=at(de.getX(G),.28,de.getZ(G)).normalize();re.setXYZ(G,se.x,se.y,se.z)}}let M=(()=>{let Z=[],re=[],de=[],G=[],se=[],Ae=[];for(let oe=0;oe<3;oe++){let Ee=oe/3*Math.PI+.3,De=Math.cos(Ee),Ce=Math.sin(Ee),Ve=Z.length/3;for(let[Xe,Ne]of[[-.5,0],[.5,0],[-.5,1],[.5,1]]){let ft=(oe-1)*.16*Ne;Z.push(De*Xe-Ce*ft,Ne-.06,Ce*Xe+De*ft);let tt=at(De*Xe*.8-Ce*ft*2,.75,Ce*Xe*.8+De*ft*2).normalize();re.push(tt.x,tt.y,tt.z),de.push(Xe+.5,Ne);let yt=Rt(.7,1.4,Ne);G.push(yt,yt,yt),se.push(Ne)}Ae.push(Ve,Ve+1,Ve+2,Ve+2,Ve+1,Ve+3)}let pe=new et;for(let[oe,Ee,De]of[["position",Z,3],["normal",re,3],["uv",de,2],["color",G,3],["sway",se,1]])pe.setAttribute(oe,new Ie(Ee,De));return pe.setIndex(Ae),pe})(),D=(()=>{let Z=new Mr(.5,14,.25,St-.5);return Z.rotateX(-Math.PI/2),Z})(),b=Nt(new Kt({color:6067238,roughness:.42,side:mt}),{near:1.6,key:"pad"}),F=(()=>{let Z=[],re=[];for(let G=0;G<3;G++)for(let se=0;se<8;se++){let Ae=se/8*St+G*.4,pe=.35+G*.42,oe=.26-G*.05,Ee=at(Math.cos(Ae)*Math.cos(pe),Math.sin(pe),Math.sin(Ae)*Math.cos(pe)),De=at(-Math.sin(Ae),0,Math.cos(Ae)).multiplyScalar(.05),Ce=Ee.clone().multiplyScalar(oe*.55),Ve=Ee.clone().multiplyScalar(oe);for(let Xe of[at(),Ce.clone().add(De),Ce.clone().sub(De),Ce.clone().add(De),Ve,Ce.clone().sub(De)])Z.push(Xe.x,Xe.y+.04,Xe.z),re.push(Ee.x*.3,1,Ee.z*.3)}let de=new et;return de.setAttribute("position",new Ie(Z,3)),de.setAttribute("normal",new Ie(re,3)),de})(),P=Nt(new jn({color:16772852,side:mt}),{near:1.6,key:"bloom"}),R=new _t({transparent:!0,depthWrite:!1,side:mt,uniforms:{...ht,r:{value:i.ripple}},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec2 u;varying vec3 w;uniform sampler2D r;${Di}void main(){float a=texture2D(r,vec2(u.x*1.3,u.y*.5+uTime*.42)).b,b=texture2D(r,vec2(u.x*2.7+.3,u.y*.9+uTime*.7)).r;float e=smoothstep(0.,.18,u.x)*smoothstep(1.,.82,u.x);float k=smoothstep(.12,.62,a*.7+b*.5)*e;gl_FragColor=vec4(haze(vec3(.72,.84,.92)*(.7+.7*b),w,distance(w,cameraPosition)),k*.9*smoothstep(1.,.93,u.y));}`}),L=new un,V=[],k=new Ct,H=new Ke,j=(Z,re,de,G,{layer:se=0,cast:Ae=!1,receive:pe=!0,rect:oe}={})=>{if(!G.length)return;oe&&(re=re.clone().setAttribute("aRect",new pn(new Float32Array(oe),4)));let Ee=new Pn(re,de,G.length);return G.forEach((De,Ce)=>{k.position.set(De.x,De.y,De.z),k.rotation.set(De.tx??0,De.r??0,De.tz??0),k.scale.set(De.sx??De.s,De.sy??De.s,De.sz??De.s),k.updateMatrix(),Ee.setMatrixAt(Ce,k.matrix),De.c&&Ee.setColorAt(Ce,De.c)}),Ee.layers.set(se),Ee.castShadow=Ae,Ee.receiveShadow=pe,Ee.computeBoundingSphere(),Ee.matrixAutoUpdate=!1,Z.add(Ee),Ee},K=(Z,re,de,G,se,Ae,pe)=>{let oe=j(re,de,se,Ae),Ee=j(re,G,se,Ae,{cast:pe});oe&&Z.lod.push(De=>{oe.layers.mask=De?2:0,Ee.layers.mask=(De?4:6)|(pe?8:0)})},ee=Z=>{let re=new un,de=new un,G={g:re,detail:de,k:Z,lod:[],near:null},se=Z*_n,Ae=96,pe=20;re.add(de);let oe=[],Ee=[],De=[],Ce=[],Ve=[],Xe=[];for(let I=0;I<=pe;I++){let O=se+_n*I/pe,z=Ft(O);for(let ne=0;ne<=Ae;ne++){let ie=ne/Ae*2-1,W=z+Math.sign(ie)*(Math.pow(Math.abs(ie),2.35)*262+Math.abs(ie)*14),X=mn(W,O),ce=.35;oe.push(W,X,-(O-se));let xe=mn(W-ce,O)-mn(W+ce,O),T=mn(W,O+ce)-mn(W,O-ce),$=Math.hypot(xe,2*ce,T);Ee.push(xe/$,2*ce/$,T/$),Ce.push(W,0,-(O-se)),Xe.push(-X,(W-on(O))/10,O/10)}}for(let I=0;I<pe;I++)for(let O=0;O<Ae;O++){let z=I*(Ae+1)+O,ne=z+Ae+1,ie=[z,z+1,ne,ne,z+1,ne+1];De.push(...ie),Math.min(oe[z*3+1],oe[z*3+4],oe[ne*3+1],oe[ne*3+4])<.12&&Ve.push(...ie)}let Ne=new et;Ne.setAttribute("position",new Ie(oe,3)),Ne.setAttribute("normal",new Ie(Ee,3)),Ne.setAttribute("uv",new Ie(oe.filter((I,O)=>O%3!==1).map(I=>I*.16),2)),Ne.setIndex(De);let ft=new st(Ne,h);ft.receiveShadow=!0,re.add(ft);let tt=new et;tt.setAttribute("position",new Ie(Ce,3)),tt.setAttribute("flow",new Ie(Xe,3)),tt.setIndex(Ve);let yt=new st(tt,i.waterMaterial);yt.renderOrder=5,yt.layers.set(1),L.add(yt);let nt=(I,O,z)=>({x:I,y:mn(I,O),z:-(O-se),r:t()*St,...z}),Gt=(I=.18)=>new Fe().setRGB(1+(t()-.5)*I*1.6,1+(t()-.5)*I,1+(t()-.5)*I),Tt=u.map(()=>[]);for(let I of[-1,1])for(let O=0;O<5;O++)for(let z=0;z<3;z++){let ne=se+(z+.15+t()*.7)/3*_n;if(Lt(ne)>.3||O>2&&t()<.25)continue;let ie=I<0?on(ne)-Ii(ne):on(ne)+ji(ne),W=ie+I*(3+O*9.5+t()*6),X=.82+t()*.42;Math.abs(W-Ft(ne))<6.6+1.9*X||Tt[Math.floor(t()*4)].push(nt(W,ne,{s:X,c:Gt(.2)}))}Tt.forEach((I,O)=>{let z=I.map(ne=>({...ne,c:void 0}));K(G,re,u[O].trunk,A[O].trunk,o,z,!0),K(G,re,u[O].leaves,A[O].leaves,n,I)});let qt=f.map(()=>[]),an=[],ln=v.map(()=>[]);for(let I=0;I<34;I++){let O=se+t()*_n;if(Lt(O)<.35)continue;let z=I%2?1:-1,ne=3+Math.pow(t(),1.3)*52,ie=z<0?on(O)-Ii(O)-ne:on(O)+ji(O)+ne+(t()<.7?9:0);if(Math.abs(ie-Ft(O))<13||fi(ie,O,20)<.44)continue;let W=nt(ie,O,{s:.85+t()*.75,c:Gt(.35)});qt[I%3].push(W),an.push({...W,c:void 0})}for(let I=0,O=Lt(se+20)>.4?430:90;I<O;I++){let z=se+t()*_n,ne=Lt(z),ie=I%2?1:-1,W=Rt(44,50,ne)+Math.pow(t(),1.15)*150,X=ie<0?on(z)-Ii(z)-W:on(z)+ji(z)+W,ce=mn(X,z);fi(X,z,24)<Rt(.1,.2,ne)||ln[I%2].push({x:X,y:ce-.9,z:-(z-se),r:t()*St,s:1.3+t()*1.1,c:Gt(.4)})}qt.forEach((I,O)=>K(G,re,f[O],g[O],n,I,!0)),j(re,w,o,an),ln.forEach((I,O)=>j(re,v[O],n,I,{receive:!1}));let N=x.map(()=>[]);for(let I=0;I<74;I++){let O=se+t()*_n,z=Lt(O),ne=I%2?1:-1,ie=1.2+Math.pow(t(),1.5)*Rt(34,46,z),W=ne<0?on(O)-Ii(O)-ie:on(O)+ji(O)+ie;Math.abs(W-Ft(O))<5.4||t()<z*.62||N[Math.floor(t()*4)].push(nt(W,O,{s:Rt(1.1,1.5,t())*(.8+ie*.022),sy:(.9+t()*.7)*(1+ie*.012),c:Gt(.45)}))}N.forEach((I,O)=>K(G,re,x[O],_[O],n,I,!0));let cn=C.map(()=>[]);for(let I=0;I<34;I++){let O=se+t()*_n,z=Lt(O);if(t()<z*.55)continue;let ne=I%2?1:-1,ie=(t()-.42)*3.4,W=ne<0?on(O)-Ii(O)-ie:on(O)+ji(O)+ie,X=.22+Math.pow(t(),2.2)*.85;cn[I%5].push(nt(W,O,{y:Math.max(mn(W,O),-.25)+.04,s:X,tx:t()*.6,tz:t()*.6}))}cn.forEach((I,O)=>j(de,C[O],l,I,{layer:1}));let lt=[[],[]],ct=[],ue=[],Bt=(I,O,z,ne)=>{let ie=vl[I];ct.push(nt(O,z,{sx:ie[4]*ne,sz:ie[4]*ne,sy:ie[5]*ne*(.85+t()*.35),c:Gt(.26)})),ue.push(ie[0],ie[1],ie[2]-ie[0],ie[3]-ie[1])};for(let I=0,O=Lt(se+20)>.5?2300:1600;I<O;I++){let z=se+t()*_n,ne=Lt(z),ie=I%2?1:-1,W=.25+Math.pow(t(),1.45)*Rt(22,34,ne),X=ie<0?on(z)-Ii(z)-W:on(z)+ji(z)+W,ce=fi(X,z,8),xe=fi(X+90,z,12),T=t();if(ne<.5){let $=ce<.3?T<.6?"periwinkle":"sorrel":ce<.46?T<.35?"foxglove":T<.7?"broad":"sorrel":ce<.62?T<.45?"fern":T<.8?"dock":"celandine":ce<.75?T<.6?"broad":"weed":T<.3?"grass":T<.65?"celandine":T<.85?"heart":"fern";I%21===0?lt[I%2].push(nt(X,z,{s:3+t()*2.2})):Bt($,X,z,.62+t()*.42)}else{let $=T<.16?"grass":xe<.27?"corn":xe<.4?T<.6?"corn":"daisy":xe<.52?T<.7?"poppy":"gold":xe<.66?T<.6?"poppy":"pinkf":xe<.78?"gold":T<.55?"lupin":"daisy";Bt($,X,z,.52+t()*.3)}}let Qe=j(de,M,s,ct,{layer:1,rect:ue});Qe&&(Qe.frustumCulled=!0),lt.forEach((I,O)=>j(de,E[O],r,I,{layer:1}));let Oe=[],S=[];for(let I=0;I<26;I++){let O=se+t()*_n;if(Lt(O)<.7)continue;let z=t()<.5?1:-1,ne=3.4+t()*13,ie=Ft(O)+z*ne;if(!(Cl(ie,O)>-1.2))for(let W=0;W<13;W++){let X=t()*St,ce=Math.sqrt(t())*3.2,xe=ie+Math.cos(X)*ce,T=-(O-se)+Math.sin(X)*ce;Oe.push({x:xe,y:.035+W*.0012,z:T,r:t()*St,s:.45+t()*.75,c:Gt(.5)}),t()<.17&&S.push({x:xe+.2,y:.05,z:T,r:t(),s:.9+t()*.7,c:t()<.4?new Fe(1,.62,.78):void 0})}}j(de,D,b,Oe,{layer:1}),S.length&&(S.forEach(I=>{I.c??=new Fe(1,1,1)}),j(de,F,P,S,{layer:1}));let B=d.map(()=>[]);if(Lt(se)>.75&&Lt(se+_n)>.7)for(let I=0;I<4;I++){let O=se+(I+t()*.5)*10,z=on(O)-Ii(O)-27-t()*6,ne=I%2,ie=5.2+t()*1.6;if(B[ne].push({x:z,y:mn(z,O)-3.5,z:-(O-se),r:(ne?Math.PI/2:0)+.35+(t()-.5)*.5,s:ie,sy:ie*.95}),Z%3===0&&I===1){let W=new st(new ui(4.4,17,1,1),R);W.position.set(z+11,mn(z,O)+5.5,-(O-se)+2),W.rotation.y=1.05,W.layers.set(0),W.renderOrder=4,re.add(W)}}B.forEach((I,O)=>j(re,d[O],c,I)),re.traverse(I=>{I!==re&&(I.updateMatrix(),I.matrixAutoUpdate=!1)}),e.add(re),G.w=yt,V.push(G)};return e.add(L),{steps:Tw,buildSlice:ee,slices:V,leaf:n,stone:l,rocks:C,bushes:x,update(Z,re=0){let de=Rt(230,560,ht.uOpen.value);for(let G of V){let se=Math.ceil((Z-16-re-(G.k+1)*_n)/rn),Ae=G.k*_n+se*rn,pe=Ae-Z,oe=pe<de;if(G.g.visible=G.w.visible=oe,!oe)continue;G.g.position.z=G.w.position.z=-Ae,G.detail.visible=pe<ht.uNear.value*1.6;let Ee=pe<ht.uNear.value*1.15;if(Ee!==G.near){G.near=Ee;for(let De of G.lod)De(Ee)}}}}}function ju(i){let e=new Vt(4,4,{type:nn,samples:0}),t={...ht,uMirror:{value:e.texture},uRip:{value:i},uTM:{value:new Ke},uSplash:{value:new ot(0,0,-100,0)}},n=new _t({transparent:!0,depthWrite:!1,blending:Sa,blendSrc:ba,blendDst:Or,uniforms:t,vertexShader:"attribute vec3 flow;varying vec3 vF,vWP;varying vec4 vM;uniform mat4 uTM;void main(){vF=flow;vec4 w=modelMatrix*vec4(position,1.);vWP=w.xyz;vM=uTM*w;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vF,vWP;varying vec4 vM;uniform sampler2D uMirror,uRip;uniform vec4 uSplash;${Di}
void main(){
  float depth=vF.x;if(depth<-.03)discard;
  float o=openAt(vWP.z),dist=distance(vWP,cameraPosition);vec3 V=(cameraPosition-vWP)/dist;
  // Ripples ride the current: along the river's own bends in the forest, drifting on the lake
  vec2 r=vF.yz*vec2(1.7,1.);float t=uTime;
  vec3 a=texture2D(uRip,r*.62+vec2(0.,t*.10)).xyz,b=texture2D(uRip,r*1.45+vec2(.013*t,t*.19)).xyz;
  vec3 c=texture2D(uRip,vWP.xz*.031+t*vec2(.011,.008)).xyz,d=texture2D(uRip,vWP.zx*.083-t*vec2(.014,.02)).xyz;
  vec2 fast=(a.xy+b.xy-1.),slow=(c.xy*.75+d.xy*.5-.625);
  vec2 g=mix(fast*.34,slow*.125,o)*mix(1.,.35,smoothstep(20.,170.,dist));
  float sd=distance(vWP.xz,uSplash.xy),st=uTime-uSplash.z;if(st<4.&&st>0.){float w=sin(sd*7.-st*13.)*exp(-pow(sd-st*2.6,2.)*1.1)*exp(-st*.9)*.5;g+=normalize(vWP.xz-uSplash.xy+.001)*w;}
  vec3 n=normalize(vec3(g.x,1.,g.y));
  float fr=.025+.975*pow(1.-max(dot(n,V),0.),5.);fr=min(fr*1.12,1.);
  vec2 uv=vM.xy/vM.w;vec3 refl=texture2D(uMirror,clamp(uv+n.xz*vec2(.55,.9)*mix(.30,.24,o),.002,.998)).rgb;
  float sunny=dapple(vWP);
  // Clear shallows, turquoise shelves, deep green-blue middle
  float murk=1.-exp(-max(depth,0.)*mix(.62,.36,o));
  vec3 body=mix(mix(vec3(.16,.34,.27),vec3(.035,.125,.12),smoothstep(.1,1.4,depth)),mix(vec3(.20,.86,.74),vec3(.012,.30,.36),smoothstep(.2,4.8,depth)),o);
  body*=mix(.30+.85*sunny,1.,o);body*=1.+slow.x*.6;
  float edge=smoothstep(-.03,.10,depth);
  float foam=smoothstep(.46,.86,a.z*.55+b.z*.55)*mix(.62*smoothstep(1.5,.3,depth)+.16,.55*smoothstep(.45,.05,depth),o);
  foam=max(foam,smoothstep(.62,.95,b.z*.6+a.z*.5)*(1.-o)*.55)*edge;
  vec3 hv=normalize(V+uSun);float spec=pow(max(dot(normalize(vec3(g.x*1.5,1.,g.y*1.5)),hv),0.),mix(420.,620.,o))*sunny*mix(9.,15.,o)*smoothstep(260.,40.,dist);
  float al=max(murk,foam);al=al+(1.-al)*fr;
  vec3 col=body*murk*(1.-foam)*(1.-fr)+vec3(.80,.92,.95)*foam*(.30+.75*sunny)*(1.-fr)+refl*fr+vec3(1.,.93,.76)*spec;
  col=haze(col,vWP,dist)*1.;al=mix(al,1.,1.-exp(-dist*.012));
  gl_FragColor=vec4(col*edge,al*edge);}`}),s=new Yt,r=new Mn,o=new ot,a=new ot,l=new U,c=new U;return{material:n,mirror:e,uniforms:t,render(h,u,A){s.layers.set(0),s.layers.enable(2),s.position.copy(A.position),s.position.y*=-1,A.getWorldDirection(l),l.y*=-1,l.add(s.position),c.set(0,1,0).applyQuaternion(A.quaternion),c.y*=-1,s.up.copy(c),s.lookAt(l),s.projectionMatrix.copy(A.projectionMatrix),s.near=A.near,s.far=A.far,s.updateMatrixWorld(),t.uTM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),r.setFromNormalAndCoplanarPoint(c.set(0,1,0),l.set(0,-.06,0)).applyMatrix4(s.matrixWorldInverse),o.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let f=s.projectionMatrix.elements;a.set((Math.sign(o.x)+f[8])/f[0],(Math.sign(o.y)+f[9])/f[5],-1,(1+f[10])/f[14]),o.multiplyScalar(2/o.dot(a)),f[2]=o.x,f[6]=o.y,f[10]=o.z+1,f[14]=o.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),h.setRenderTarget(e),h.clear(),h.render(u,s)}}}var{seeded:$u,lerp:bt,clamp:zs,TAU:xA}=kit,wt=(i=0,e=0,t=0)=>new U(i,e,t),$e=i=>new Fe(i),On=(i,e,t)=>{let n=zs((t-i)/(e-i),0,1);return n*n*(3-2*n)},_l=[[.7,-.045,.045,.035],[.58,-.03,.125,.09],[.42,-.01,.205,.17],[.2,0,.275,.25],[-.04,0,.318,.305],[-.26,.012,.315,.31],[-.45,.045,.255,.255],[-.59,.09,.2,.2],[-.71,.125,.193,.188],[-.83,.135,.19,.18],[-.94,.115,.15,.135],[-1.02,.09,.085,.075],[-1.06,.078,.02,.02]],Dl=i=>{let e=zs(i,0,1)*(_l.length-1),t=Math.min(_l.length-2,Math.floor(e)),n=e-t,s=r=>_l[zs(r,0,_l.length-1)];return[0,1,2,3].map(r=>{let o=s(t-1)[r],a=s(t)[r],l=s(t+1)[r],c=s(t+2)[r];return .5*(2*a+(l-o)*n+(2*o-5*a+4*l-c)*n*n+(3*a-o-3*l+c)*n*n*n)})},Vs=(i,e)=>{let[t,n,s,r]=Dl(i);return wt(Math.sin(e)*s,n+Math.cos(e)*r,t)};function Fw(){let i=Object.assign(document.createElement("canvas"),{width:512,height:1024}),e=i.getContext("2d"),t=$u(9),n=(o,a,l,c,h)=>{let u=h?900:420;for(let A=0;A<u;A++){let f=A/u,g=bt(l,c,f),v=h?Math.min(1,Math.pow(f/.1,.6))*Math.sqrt(Math.max(0,1-Math.pow(zs((f-.72)/.28,0,1),2.2))):Math.pow(Math.max(0,1-Math.pow(Math.abs(f-.42)/.58,2.1)),.62)*(.86+.14*Math.sin(f*90)*f);for(let p of[-1,1]){let m=a*v*(h&&p<0?.62:1)*(h?.97+t()*.05:.72+t()*.34),x=168+t()*70+16*Math.sin(f*70+p),_=m*(h?.75:.62);e.strokeStyle=`rgba(${x},${x},${x},1)`,e.lineWidth=h?1.7:2.6,e.beginPath(),e.moveTo(o,g),e.quadraticCurveTo(o+p*m*.55,g+_*.35,o+p*m,g+_),e.stroke()}}if(h){let A=e.createLinearGradient(0,l,0,c);A.addColorStop(0,"#fff"),A.addColorStop(1,"#9a9a9a"),e.strokeStyle=A,e.lineWidth=5,e.beginPath(),e.moveTo(o,l-10),e.lineTo(o,c+6),e.stroke()}};n(118,118,40,940,!0),n(384,104,40,420,!1),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,30,0,460);s.addColorStop(0,"rgba(0,0,0,.6)"),s.addColorStop(.5,"rgba(0,0,0,.34)"),s.addColorStop(.8,"rgba(0,0,0,.04)"),s.addColorStop(.93,"rgba(255,255,255,.2)"),s.addColorStop(1,"rgba(0,0,0,.05)"),e.fillStyle=s,e.fillRect(256,0,256,512);let r=new mr(i);return r.flipY=!1,r.anisotropy=8,r.colorSpace=Cn,r}var Sl=[0,.03,.462,.955],bl=[.54,.03,.96,.49],Tl=(i,e={})=>Nt(new Kt({map:i,alphaTest:e.ghost?.02:.4,alphaToCoverage:!e.ghost,side:mt,metalness:.7,roughness:.38,envMapIntensity:1.1,transparent:!!e.ghost,opacity:e.ghost??1,depthWrite:!e.ghost}),{hero:!0,key:`plume${e.ghost?"g":""}${e.bend?"b":""}`,uniforms:{uBend:e.bend??{value:0}},vertPars:"attribute vec3 aA,aB;attribute float aM;varying vec3 vA,vB;varying float vM_;uniform float uBend;",vert:`vA=aA;vB=aB;vM_=aM;${e.bend?"transformed.y+=uBend*position.x*position.x*.42;transformed.z+=abs(uBend)*position.x*position.x*.06;":""}`,fragPars:"varying vec3 vA,vB;varying float vM_;",afterNormal:"float nv_=abs(dot(normal,normalize(vViewPosition)));vec3 ir_=mix(vB,vA,smoothstep(.04,.72,nv_));metalnessFactor*=vM_;roughnessFactor=mix(.72,.42,vM_);float lum_=diffuseColor.r;diffuseColor.rgb=ir_*(.05+1.25*lum_*lum_);totalEmissiveRadiance+=ir_*lum_*lum_*.02*vM_;",afterLight:"{float b_=saturate(dot(-normalize(vViewPosition),gSunDir));reflectedLight.directDiffuse+=gSun*diffuseColor.rgb*(.05+.35*b_*b_)*(1.-vM_*.6);}"}),to=class{p=[];n=[];uv=[];a=[];b=[];m=[];i=[];add(e,t,n,s,{sweep:r=0,camber:o=.05,lift:a=0,A:l,B:c,metal:h=.6,segs:u=9,tipA:A,droop:f=0}){let g=this.p.length/3,v=wt(-t.z,0,t.x);for(let p=0;p<=u;p++){let m=p/u,x=e.clone().addScaledVector(t,n*m).addScaledVector(v,r*m*m);x.y+=a-f*m*m;let _=t.clone().multiplyScalar(n).addScaledVector(v,2*r*m).normalize(),w=wt(-_.z,0,_.x),C=A?l.clone().lerp(A,On(.25,1,m)):l;for(let E=0;E<=2;E++){let d=E/2-.5,M=x.clone().addScaledVector(w,d*s);M.y+=o*s*(1-4*d*d)*1.2+d*s*.1,this.p.push(M.x,M.y,M.z);let D=wt(w.x*d*.9,1,w.z*d*.9).normalize();this.n.push(D.x,D.y,D.z),this.uv.push(bt(Sl[0],Sl[2],E/2),bt(Sl[1],Sl[3],m)),this.a.push(C.r,C.g,C.b),this.b.push(c.r,c.g,c.b),this.m.push(h)}if(p<u)for(let E=0;E<2;E++){let d=g+p*3+E;this.i.push(d,d+1,d+3,d+3,d+1,d+4)}}}geometry(){let e=new et,t=(n,s,r)=>e.setAttribute(n,new Ie(s,r));return t("position",this.p,3),t("normal",this.n,3),t("uv",this.uv,2),t("aA",this.a,3),t("aB",this.b,3),t("aM",this.m,1),e.setIndex(this.i),e}};function ed(){let i=$u(77),e=Fw(),t=new un,n=new un;t.add(n);let s=Nt(new Kt({color:468508,roughness:.7,metalness:.2}),{hero:!0,key:"skin"}),r=Nt(new Kt({color:723468,roughness:.28}),{hero:!0,key:"skin"});{let w=[],C=[];for(let b=0;b<=40;b++)for(let F=0;F<=28;F++){let P=Vs(b/40,F/28*xA),[R,L]=Dl(b/40);w.push(P.x*.95,L+(P.y-L)*.95,R)}for(let b=0;b<40;b++)for(let F=0;F<28;F++){let P=b*29+F,R=P+28+1;C.push(P,P+1,R,R,P+1,R+1)}let M=new et;M.setAttribute("position",new Ie(w,3)),M.setIndex(C),M.computeVertexNormals();let D=new st(M,s);D.castShadow=!0,s.side=mt,n.add(D)}let o=(()=>{let w=.7;for(;w<.96&&Dl(w)[0]>-.855;)w+=.002;return w})(),a=Vs(o,1.42),l=wt(.97,.15,-.13).normalize();{let w=[],C=(k,H)=>{let j=Math.cos(H),K=()=>(i()-.5)*.1,ee,Z,re=1;k>.66?(ee=$e(1239178),Z=$e(425904),k>.78&&(ee=$e(2424760),Z=$e(683263))):k>.34?(ee=$e(2084946).lerp($e(1038480),On(.4,.66,k)),Z=$e(364668)):(ee=$e(3135568).lerp($e(1351920),On(.28,.1,k)),Z=$e(690832).lerp($e(2768104),On(.3,.1,k)));let de=On(.15,-.55,j);if(k>.52){let G=On(-.05,-.4,j)*On(.52,.6,k);ee.lerp($e(16719740),G),Z.lerp($e(7999743),G)}else ee.lerp($e(10467488),de*.72),Z.lerp($e(13161156),de*.6),re=bt(1,.25,de);return ee.offsetHSL(K()*.4,K()*.8,K()*.9),Z.offsetHSL(K()*.4,0,K()*.8),[ee,Z,re]},E=0;for(let k=.05;k<.965;E++){let[H,,j,K]=Dl(k),ee=On(.58,.72,k),Z=bt(.078,.042,ee)*bt(.75,1,On(.02,.2,k)),re=xA*Math.sqrt((j*j+K*K)/2),de=Math.max(6,Math.round(re/(Z*.6)));for(let G=0;G<de;G++){let se=(G+E%2*.5)/de*xA,Ae=Vs(k,se),pe=Ae.z-a.z,oe=Math.hypot(Math.abs(Ae.x)-a.x,Ae.y-a.y);ee>.5&&Math.hypot(oe,pe<0?pe*.7:pe)<.038||w.push([k+(i()-.5)*.004,se+(i()-.5)*.09,Z*(.88+i()*.36)])}k+=Z*.31/1.76}let d=new ui(1,1,2,3),M=d.attributes.position,D=d.attributes.uv;for(let k=0;k<M.count;k++){let H=M.getX(k),j=.5-M.getY(k);D.setXY(k,bt(bl[0],bl[2],H+.5),bt(bl[1],bl[3],j)),M.setXYZ(k,H*.92,-H*H*.8-j*j*.1,j*1.75)}d.computeVertexNormals();{let k=d.attributes.normal;if(k.getY(4)<0)for(let H=0;H<k.count;H++)k.setXYZ(H,-k.getX(H),-k.getY(H),-k.getZ(H))}let b=w.length,F=new Float32Array(b*3),P=new Float32Array(b*3),R=new Float32Array(b),L=new Pn(d,Tl(e),b),V=new Ke;w.forEach(([k,H,j],K)=>{let ee=Vs(k,H),Z=Vs(Math.max(0,k-.03),H).sub(ee).normalize(),re=Vs(k,H+.05).sub(ee).normalize(),de=wt().crossVectors(Z,re).normalize();de.dot(wt(Math.sin(H),Math.cos(H),0))<0&&de.negate(),Z.addScaledVector(de,.1+i()*.07).normalize();let G=wt().crossVectors(de,Z).normalize(),se=wt().crossVectors(Z,G);V.makeBasis(G.multiplyScalar(j),se.multiplyScalar(j),Z.multiplyScalar(j)).setPosition(ee),L.setMatrixAt(K,V);let[Ae,pe,oe]=C(k,H),Ee=Math.hypot(Math.abs(ee.x)-a.x,ee.y-a.y,ee.z-a.z);if(Ee<.085){let De=bt(.12,1,On(.05,.085,Ee));Ae.multiplyScalar(De),pe.multiplyScalar(De)}F.set([Ae.r,Ae.g,Ae.b],K*3),P.set([pe.r,pe.g,pe.b],K*3),R[K]=oe}),d.setAttribute("aA",new pn(F,3)),d.setAttribute("aB",new pn(P,3)),d.setAttribute("aM",new pn(R,1)),L.frustumCulled=!1,n.add(L)}{let w=new qn([wt(0,.092,-.98),wt(0,.082,-1.2),wt(0,.062,-1.44),wt(0,.035,-1.64)]),C=new zi(w,14,.026,8),E=C.attributes.position;for(let b=0;b<=14;b++){let F=w.getPoint(b/14),P=bt(1.25,.32,Math.pow(b/14,.75));for(let R=0;R<=8;R++){let L=b*9+R;E.setXYZ(L,F.x+(E.getX(L)-F.x)*P,F.y+(E.getY(L)-F.y)*P,F.z+(E.getZ(L)-F.z)*P)}}n.add(new st(C,r));let d=Nt(new Kt({color:262916,roughness:.04,envMapIntensity:2.2}),{hero:!0,key:"skin"}),M=new bs({color:16777215}),D=Nt(new Kt({color:16777215,roughness:.9}),{hero:!0,key:"skin"});for(let b of[-1,1]){let F=(k,H=1)=>wt(b*k.x*H,k.y*H,k.z*H),P=F(a).addScaledVector(F(l),-.02),R=new st(new Zn(.046,24,18),d);R.position.copy(P),n.add(R);let L=new st(new Zn(.0095,10,8),M);L.position.copy(P).addScaledVector(wt(b*.8,.5,-.34).normalize(),.0425),n.add(L);let V=new st(new Zn(.014,10,8),D);V.scale.set(.55,.9,1.5),V.position.copy(P).add(wt(b*.03,.014,.062)),n.add(V)}}let c=new to;{let w=C=>wt(C,0,-.03-Math.sin(Math.min(1,C/.42)*Math.PI)*.055);for(let C=0;C<7;C++){let E=.05+C*.052,d=1.62-C*.045;c.add(w(E),wt(Math.cos(d),0,Math.sin(d)),.4+C*.022,.16,{sweep:-.03,lift:.004*C,A:$e(1540208),tipA:$e(3354714),B:$e(3811968),metal:.45})}for(let C=0;C<10;C++){let E=C/9,d=bt(1.27,.1,Math.pow(E,.82)),M=bt(.52,1.42,Math.pow(E,.8))*(C===9?.965:1);c.add(w(.4+E*.055),wt(Math.cos(d),0,Math.sin(d)),M,bt(.2,.165,E),{sweep:bt(.02,.24,E),lift:.03+.0045*C,A:$e(1542784).lerp($e(2381992),E),tipA:$e(3811922),B:$e(4860570),metal:.45,segs:12})}for(let C=0;C<4;C++){let E=17+C*3;for(let d=0;d<E;d++){let M=d/(E-1),D=.02+M*.5,b=bt(1.6,.42,Math.pow(M,1.7)),F=[.33,.235,.155,.095][C]*bt(1,1.35,M),P=w(Math.min(D,.47));P.x=D,P.z-=On(.42,.52,D)*.012,c.add(P,wt(Math.cos(b),0,Math.sin(b)),F,.085-C*.011,{lift:.078+C*.012+d%2*.004,droop:0,A:$e([879218,887412,1222760,1885282][C]),B:$e([2050256,1401032,688312,694440][C]),metal:.8,segs:4})}}}let h=c.geometry(),u=[],A=3;for(let w=0;w<=A;w++){let C={value:0},E=Tl(e,w?{bend:C,ghost:.2-w*.035}:{bend:C});for(let d of[-1,1]){let M=new un,D=new st(h,E);M.position.set(d*.21,.13,-.3),M.scale.x=d,M.add(D),D.castShadow=!w,D.frustumCulled=!1,D.renderOrder=w?8:0,M.rotation.order="ZYX",n.add(M),u.push({hold:M,m:D,s:d,g:w,bend:C})}}let f=[];{let w=[.42,.56,.76,1.02,1.42];for(let d=4;d>=0;d--)for(let M of[-1,1]){let D=new to;D.add(wt(),wt(0,0,1),w[d],.205-d*.006,{sweep:-M*w[d]*.1*d*.42,A:$e(1021096).lerp($e(1721540),d/5),tipA:$e(4987052),B:$e(1716408).lerp($e(4855992),d/5),metal:.95,camber:.09,segs:14,droop:.05*d*.5});let b=new st(D.geometry(),Tl(e));b.position.set(M*.012*(d+1),-.035-d*.006,.52),b.castShadow=!0,b.frustumCulled=!1,b.rotation.order="YXZ",n.add(b),f.push({m:b,i:d,s:M})}let C=new to;for(let d=0;d<3;d++)for(let M=0;M<7;M++){let D=Math.PI/2+(M-3)*.13;C.add(wt((M-3)*-.022,.035+d*.012-Math.abs(M-3)*.008,.36-d*.075),wt(Math.cos(D),0,Math.sin(D)),.42-d*.05,.11,{A:$e(2158784).lerp($e(2138367),.6-d*.3),tipA:$e(2780415),B:$e(1855712),metal:1,segs:5,droop:.05})}let E=new st(C.geometry(),Tl(e));E.frustumCulled=!1,n.add(E)}n.scale.setScalar(1.22);let g=0,v=0,p=.25,m=0,x=.4,_=(w,C,E)=>{let d=Math.cos(C),M=-Math.sin(C);return w.hold.rotation.z=w.s*(.26+d*E),w.hold.rotation.y=w.s*(.1-M*.16),w.hold.rotation.x=M*.42,-M*.55-d*.12};return{group:t,body:n,map:e,flap(){v=1,g=.15},update(w,{vy:C=0,turn:E=0,dead:d=!1,hover:M=!1}){v=Math.max(0,v-w*3.1);let D=d?5:M?40:bt(44,62,v),b=d?.35:M?.84:bt(.62,1.02,v);g+=D*w;for(let L of u){let V=_(L,g-L.g*D*.0042,b);L.s>0&&(L.bend.value=V),L.hold.visible=!(L.g&&d)}let F=d?-.9:M?.46:zs(.36+C*.03,-.1,.7);x=bt(x,F,1-Math.exp(-w*9)),n.rotation.x=x,m=bt(m,E,1-Math.exp(-w*5)),n.rotation.z=-m*1.5+Math.sin(g*.05)*.015,p=bt(p,M?.42:.17+v*.26,1-Math.exp(-w*10));let P=zs(-C*.022,-.22,.26),R=performance.now()/1e3;for(let{m:L,i:V,s:k}of f)L.rotation.y=k*(.06+p*(.42+V*.4))-m*.35,L.rotation.x=.24-x*.12+P*(.5+V*.16)+Math.sin(R*5.3+V*.9+k)*.02*V,L.rotation.z=-k*(.1+V*.05)}}}var{rand:ut,clamp:Ll,lerp:vt,TAU:Qw}=kit,Ao=i=>document.getElementById(i),Ad=Ao("hud"),oo=Ao("score"),td=Ao("loading"),Uw=Ao("bar"),Ul=matchMedia("(prefers-reduced-motion: reduce)").matches,EA=matchMedia("(pointer: coarse)").matches,is=(i,e,t)=>{let n=Ll((t-i)/(e-i),0,1);return n*n*(3-2*n)},no=(i,e,t,n)=>vt(i,e,1-Math.exp(-t*n)),Pl=205,nd=27,hd=9.7,id=.36,Pw=36,io=11,MA=37,Lw=i=>9.4+Math.min(i,60)*.045,Nw=i=>Math.max(3.75,4.75-i*.022),Ow=i=>13.2+Math.min(i,60)*.035,Ot=new xl({antialias:!1,powerPreference:"high-performance",stencil:!1});Ot.outputColorSpace=ki;Ot.shadowMap.enabled=!0;Ot.shadowMap.type=Yi;Ot.shadowMap.autoUpdate=!1;Ot.domElement.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none";document.body.prepend(Ot.domElement);var fn=new Bi;fn.fog=new cr(0,1,2);var Wt=new Yt(55,1,.15,1400);Wt.layers.enable(1);var Ri=new El(Ot),dn=new Lr(16770744,5);dn.castShadow=!0;dn.shadow.mapSize.set(2048,2048);dn.shadow.bias=-6e-4;dn.shadow.normalBias=.05;dn.shadow.radius=2.2;Object.assign(dn.shadow.camera,{left:-26,right:26,top:30,bottom:-24,near:1,far:110});dn.shadow.camera.layers.set(3);var Fl=new Ur(16777215,2241297,1);fn.add(dn,dn.target,Fl);var Xt={px:EA?175e4:23e5,mirror:EA?.42:.5,samples:4},lo,Ys=!1,co=()=>{let i=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,2,Math.sqrt(Xt.px/(i*e||1)));Ot.setPixelRatio(1),Ot.setSize(Math.max(2,Math.round(i*t)),Math.max(2,Math.round(e*t)),!1);let n=Ot.domElement.width,s=Ot.domElement.height;Ri.size(n,s,Xt.samples),lo?.mirror.setSize(Math.max(2,Math.round(n*Xt.mirror)),Math.max(2,Math.round(s*Xt.mirror))),Wt.aspect=i/e,Ys=Wt.aspect<1,Wt.fov=vt(66,50,is(.6,1.5,Wt.aspect)),Wt.updateProjectionMatrix()};addEventListener("resize",co);var sd={leaves:1,leavesN:0,bark:1,barkN:0,moss:1,mossN:0,pebbles:1,rock:1,rockN:0,fern:1,sky:1,peaks:1,ripple:0,light:0},so=()=>new Promise(i=>setTimeout(i)),ao=i=>{Uw.style.transform=`scaleX(${i})`};async function Gw(){let i={},e=new Fr,t=Object.keys(sd),n=0;return await Promise.all(t.map(async s=>{let r=s.replace(/N$/,"-n"),o=()=>e.loadAsync(`art/${r}.webp`),a=i[s]=await o().catch(o);a.colorSpace=sd[s]?hn:Cn,a.wrapS=a.wrapT=Es,a.anisotropy=4,s==="sky"&&(a.generateMipmaps=!1,a.minFilter=Jt,a.wrapT=Bn),s==="peaks"&&(a.wrapS=a.wrapT=Bn),ao(++n/t.length*.55)})),i}var te={on:!1,over:0,s:Pl,y:5.6,vy:0,score:0,best:kit.load("hummingbird-best",0),t:0,cam:null,intro:1,roll:0,dead:!1,shake:0},ns,Sn,vA,yA,Ks,ud,dd,fd,Nl,rd=-1;function kw(i,e){let t=Nt(new Kt({color:821804,roughness:.23,vertexColors:!0,envMapIntensity:1.15}),{key:"pipe",uniforms:{uMossT:{value:null}},frag:`#include <map_fragment>
{vec3 p=vWP;vec3 w=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz);float a=atan(w.x,w.z);
float n=texture2D(uLight,vec2(a*.32,p.y*.035)).b,m=texture2D(uLight,vec2(a*.95+.4,p.y*.19)).b;
float grime=smoothstep(.56,.80,n*.7+m*.35);diffuseColor.rgb*=mix(1.,.62,grime)*(.9+.2*m);
float wet=smoothstep(1.7,.0,p.y+(m-.5)*2.2);vec3 algae=vec3(.05,.085,.018)*(.5+m);diffuseColor.rgb=mix(diffuseColor.rgb,algae,wet*.85);
float top=smoothstep(.75,.98,w.y+(m-.5)*.7)*.55;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.17,.03)*(.5+m),top*step(p.y,TOPY));grimeOut=max(max(grime*.5,wet),top);}`,fragPars:`float grimeOut=0.;
#define TOPY 14.`,afterNormal:"roughnessFactor=mix(roughnessFactor,.85,grimeOut);"}),n=(x,_)=>{let w=x.attributes.position,C=[];for(let E=0;E<w.count;E++){let d=_(w.getX(E),w.getY(E),w.getZ(E),E);C.push(d,d,d)}return x.setAttribute("color",new Ie(C,3)),x},s=n(new Hi(.98,.98,1,40,1,!0).translate(0,-.5,0),()=>1),r=[[.98,-.98],[1,-.96],[1.18,-.95],[1.225,-.91],[1.24,-.84],[1.24,-.14],[1.225,-.06],[1.17,-.015],[1.1,0],[1,-.005],[.93,-.03],[.885,-.09],[.87,-.18],[.865,-.9],[.86,-3.6]],o=n(new Dr(r.map(([x,_])=>new fe(x,_)),48),(x,_,w)=>{let C=Math.hypot(x,w);return C<.9?vt(.55,.015,is(-.1,-1.7,_)):C>1&&_<-.94?.5:1}),a=[-1,1].map(x=>{let w=[];for(let C=0;C<=10;C++){let E=C/10*Math.PI/2;w.push(new U(x*13*(1-Math.cos(E)),13*Math.sin(E),0))}for(let[C,E]of[[30,13.4],[50,11],[68,3],[78,-12],[80,-44]])w.push(new U(x*C,E,-C*.12));return n(new zi(new qn(w),48,.98,20),()=>1)}),l=(x,_,w=t)=>{let C=new Pn(x,w,_);return C.castShadow=C.receiveShadow=!0,C.layers.enable(3),C.frustumCulled=!1,fn.add(C),C},c={shaft:l(s,io*2),rim:l(o,io*2),arcs:a.map(x=>l(x,io)),rocks:e.slice(0,3).map(x=>l(x,io*2,i))},h=Array.from({length:io},()=>({s:0,y:6,gap:4.5,side:1,seed:0})),u=new Ct,A=new Ke().makeScale(0,0,0),f=0,g=0,v=6,p=x=>{let _=h[x],w=g++;_.s=f,_.gap=Nw(w),_.n=w,f+=Ow(w);let C=2+_.gap/2,E=11.2-_.gap/2,d=Math.min(3.5,2+w*.09);_.y=Ll(v+ut(-d,d)+(6.2-v)*.15,C,E),v=_.y,_.side=_.n%4<2?1:-1,_.passed=!1,_.seed=Math.random()*9,m(x)},m=x=>{let _=h[x],w=Ft(_.s),C=-_.s,E=Math.atan(yl(_.s)),d=_.y-_.gap/2,M=_.y+_.gap/2,D=(F,P,R,L,V=0)=>{u.position.set(w,R,C),u.rotation.set(V,V?E:-E,0),u.scale.set(1,L,1),u.updateMatrix(),F.setMatrixAt(P,u.matrix),F.instanceMatrix.needsUpdate=!0};D(c.shaft,x*2,d-.96,d+6),D(c.rim,x*2,d,1),D(c.shaft,x*2+1,MA,MA-M-.96),D(c.rim,x*2+1,M,1,Math.PI),c.arcs.forEach((F,P)=>{(P?1:-1)===_.side?D(F,x,MA,1):(F.setMatrixAt(x,A),F.instanceMatrix.needsUpdate=!0)});let b=mn(w,_.s);c.rocks.forEach((F,P)=>{for(let R of[0,1]){let L=_.seed+P*2.1+R*1.05,V=1.12+(P+R)%2*.32;u.position.set(w+Math.cos(L)*V,Math.max(b,-.12)+.02,C+Math.sin(L)*V),u.rotation.set(L,L*2,0),u.scale.setScalar(.34+.1*((P+R)%3)),u.updateMatrix(),F.setMatrixAt(x*2+R,u.matrix)}F.instanceMatrix.needsUpdate=!0})};return{list:h,reset(x){f=x+Pw,g=0,v=6,h.forEach((_,w)=>p(w))},update(x){h.forEach((_,w)=>{_.s<x-9&&p(w)})}}}function Hw(){let e=new Nr,t=new pn(new Float32Array(88),4);e.setAttribute("position",new Ie([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),e.setIndex([0,1,2,2,1,3]),e.setAttribute("at",t),e.instanceCount=22;let n=new st(e,new _t({transparent:!0,depthWrite:!1,blending:_i,side:mt,uniforms:ht,vertexShader:"attribute vec4 at;varying vec2 u;varying float k,sd;uniform vec3 uSun;void main(){u=vec2(position.x+.5,position.y);sd=at.w;vec3 v=normalize(cameraPosition-at.xyz),side=normalize(cross(uSun,v));vec3 p=at.xyz+uSun*(position.y*34.-3.)+side*position.x*(1.6+3.4*fract(at.w*7.3));float d=distance(at.xyz,cameraPosition);k=smoothstep(5.,17.,d)*smoothstep(88.,45.,d);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 u;varying float k,sd;${Di}void main(){float e=pow(max(1.-abs(u.x*2.-1.),0.),1.6);float n=texture2D(uLight,vec2(u.x*.22+sd+uTime*.006,sd*3.+uTime*.004)).b,b=texture2D(uLight,vec2(u.x*.6+sd*5.,.3)).b;gl_FragColor=vec4(vec3(1.,.90,.52)*e*smoothstep(0.,.12,u.y)*smoothstep(1.,.45,u.y)*k*(.35+1.1*smoothstep(.3,.7,n*.6+b*.4))*(1.-uOpen)*.20,1.);}`}));n.frustumCulled=!1,n.renderOrder=9,n.layers.set(1),fn.add(n);let s=kit.seeded(5),r=Array.from({length:22},(o,a)=>[(a+s())/22*96,(s()-.5)*34,s()]);return{update(o){r.forEach(([a,l,c],h)=>{let u=Math.floor((o+6-a)/96)*96+96+a;t.setXYZW(h,Ft(u)+l,.4,-u,c)}),t.needsUpdate=!0}}}function Vw(){let e=new Float32Array(1020),t=new Float32Array(340),n=new et;for(let r=0;r<340;r++)e.set([Math.random()*34,Math.random()*13,Math.random()*44],r*3),t[r]=Math.random();n.setAttribute("position",new Ht(e,3)),n.setAttribute("q",new Ht(t,1));let s=new pr(n,new _t({transparent:!0,depthWrite:!1,blending:_i,uniforms:{...ht,H:{value:800}},vertexShader:"attribute float q;varying float a,k;uniform float uTime,H;void main(){vec3 b=vec3(34.,13.,44.),w=position+vec3(sin(uTime*.5+q*40.)*.8,sin(uTime*.37+q*70.)*.5-uTime*.05*q,cos(uTime*.43+q*20.)*.8);vec3 c=cameraPosition-vec3(17.,0.,40.);w.xz=mod(w.xz-c.xz,b.xz)+c.xz;w.y=mod(w.y,13.)+.2;vec4 v=viewMatrix*vec4(w,1.);k=q;a=smoothstep(1.2,3.5,-v.z)*smoothstep(42.,22.,-v.z)*(.5+.5*sin(uTime*(1.+q*2.)+q*50.));gl_PointSize=clamp(H*(.022+.03*q*q)/-v.z,1.2,14.);gl_Position=projectionMatrix*v;}",fragmentShader:"varying float a,k;uniform float uOpen;void main(){vec2 d=gl_PointCoord*2.-1.;float r=1.-dot(d,d);if(r<0.)discard;gl_FragColor=vec4(vec3(1.5,1.35,.75)*r*r*a*mix(1.,.35,uOpen),1.);}"}));return s.frustumCulled=!1,s.renderOrder=10,s.layers.set(1),fn.add(s),s}function zw(){let e=[[0,0,0],[.32,0,-.3],[.46,0,-.16],[.36,0,.02],[.3,0,.24],[.12,0,.26],[0,0,.06]],t=[],n=[];for(let h of[-1,1])for(let u=1;u<e.length-1;u++)for(let A of[0,u,u+1]){t.push(e[A][0]*h,0,e[A][2]);let f=A&&A!==6?.18:1;n.push(f,f,f)}let s=new et;s.setAttribute("position",new Ie(t,3)),s.setAttribute("color",new Ie(n,3)),s.setAttribute("normal",new Ie(t.map((h,u)=>u%3===1?1:0),3));let r=new pn(new Float32Array(52),2);s.setAttribute("ph",r);let o=new Pn(s,Nt(new jn({vertexColors:!0,side:mt,emissive:0}),{key:"fly",vertPars:"attribute vec2 ph;",vert:"{float a=sin(uTime*ph.y+ph.x)*1.05+.25,r=abs(position.x);transformed.x=sign(position.x)*r*cos(a);transformed.y=r*sin(a);}"}),26);o.frustumCulled=!1,fn.add(o);let a=[2784255,16747036,16765498,16053503,4633855,16734794],l=Array.from({length:26},(h,u)=>{let A=u>=14;return r.setXY(u,Math.random()*9,A?ut(5,8):ut(17,26)),o.setColorAt(u,new Fe(A?16185599:a[u%6])),{far:A,o:ut(0,60),x:ut(-1,1),y:ut(0,1),p:ut(0,9),v:ut(.5,1.4)}}),c=new Ct;return{update(h,u){l.forEach((A,f)=>{if(A.far){let g=h+95+A.o%40,v=u*.05*A.v+A.p;c.position.set(Ft(g)+Math.sin(v)*60+A.x*12,21+A.y*9+Math.sin(u*.3+A.p)*1.5,-g),c.rotation.set(0,-Math.sign(Math.cos(v))*1.4,0),c.scale.setScalar(2.1*is(.3,.8,ht.uOpen.value)+.001)}else{let g=Math.floor((h-A.o)/60)*60+60+A.o,v=A.x<0?-1:1;c.position.set(Ft(g)+v*(2.6+Math.abs(A.x)*5)+Math.sin(u*A.v+A.p)*1.1,1.6+A.y*4.5+Math.sin(u*2.3*A.v+A.p)*.45,-g+Math.cos(u*A.v*.8)*1.2),c.rotation.set(.35,u*.7*A.v+A.p,Math.sin(u*3+A.p)*.3),c.scale.setScalar(.62)}c.updateMatrix(),o.setMatrixAt(f,c.matrix)}),o.instanceMatrix.needsUpdate=!0}}}function Ww(){let e=new Is([[0,-.6],[.22,-.3],[.42,.02],[.4,.3],[.2,.5],[0,.56],[-.26,.44],[-.44,.16],[-.36,-.12],[-.15,-.38]].map(l=>new fe(...l))),t=new Pn(new Ir(e),Nt(new Kt({side:mt,roughness:.3,metalness:.3}),{key:"bit",hero:!0}),90),n=[],s=new Ct,r=new Ke().makeScale(0,0,0);for(let l=0;l<90;l++)t.setMatrixAt(l,r),t.setColorAt(l,new Fe(1,1,1));t.frustumCulled=!1,fn.add(t);let o=0,a=new Fe;return{feathers(l){for(let c=0;c<26;c++){let h=o++%90;n[h]={p:l.clone(),v:new U(ut(-3.5,3.5),ut(0,5),ut(-2,5)),l:ut(1.4,2.6),w:ut(.055,.1),h:ut(.12,.24),r:ut(-6,6),drop:!1},t.setColorAt(h,a.set(kit.pick([1634464,1755391,8010751,2949004,16722832])))}t.instanceColor.needsUpdate=!0},drops(l){for(let c=0;c<54;c++){let h=o++%90,u=ut(0,Qw),A=ut(.6,3.2);n[h]={p:l.clone(),v:new U(Math.cos(u)*A,ut(3,8.5),Math.sin(u)*A),l:ut(.7,1.3),w:ut(.03,.08),h:ut(.05,.16),r:0,drop:!0},t.setColorAt(h,a.set(14677759))}t.instanceColor.needsUpdate=!0},update(l,c){let h=!1;for(let u=0;u<90;u++){let A=n[u];if(A){if(h=!0,A.l-=l,A.l<=0){n[u]=null,t.setMatrixAt(u,r);continue}A.v.y-=(A.drop?17:4.2)*l,A.drop||A.v.multiplyScalar(1-1.7*l),A.p.addScaledVector(A.v,l),s.position.copy(A.p),A.drop?s.quaternion.copy(c.quaternion):s.rotation.set(A.r*A.l,A.r*A.l*.7,A.l*3),s.scale.set(A.w,A.h,1).multiplyScalar(Math.min(1,A.l*3)),s.updateMatrix(),t.setMatrixAt(u,s.matrix)}}h&&(t.instanceMatrix.needsUpdate=!0)}}}var ts=null,od=3;function Yw(i){let e=kit.audio();if(!e)return;let{ac:t,out:n}=e,s=t.currentTime;if(!ts){let o=t.createBuffer(2,t.sampleRate*3,t.sampleRate);for(let g=0;g<2;g++){let v=o.getChannelData(g),p=0;for(let m=0;m<v.length;m++)p=p*.97+(Math.random()*2-1)*.12,v[m]=p+(Math.random()*2-1)*.05;for(let m=0;m<4e3;m++)v[m]=vt(v[v.length-4e3+m],v[m],m/4e3)}let a=t.createBufferSource(),l=t.createBiquadFilter(),c=t.createGain();a.buffer=o,a.loop=!0,a.loopStart=4e3/t.sampleRate,l.type="bandpass",l.frequency.value=700,l.Q.value=.35,c.gain.value=0,a.connect(l).connect(c).connect(n),a.start();let h=t.createOscillator(),u=t.createOscillator(),A=t.createBiquadFilter(),f=t.createGain();h.type="triangle",u.type="sawtooth",A.type="lowpass",A.frequency.value=420,f.gain.value=0,h.connect(A),u.connect(A),A.connect(f).connect(n),h.start(),u.start(),ts={f:l,g:c,o:h,o2:u,hg:f}}ts.g.gain.setTargetAtTime(vt(.62,.2,ht.uOpen.value),s,.5),ts.f.frequency.setTargetAtTime(vt(760,380,ht.uOpen.value),s,.5);let r=62+Ll(te.vy,-4,9)*2.4;if(ts.o.frequency.setTargetAtTime(r,s,.05),ts.o2.frequency.setTargetAtTime(r*2.01,s,.05),ts.hg.gain.setTargetAtTime(te.dead?0:.055,s,.08),(od-=i)<0){od=ut(2.2,6.5);let o=ut(2300,4300),a=2+Math.floor(Math.random()*5),l=ut(.012,.035),c=Math.random()<.5?1.22:.84;for(let h=0;h<a;h++)kit.tone({f:o*(1+.09*Math.sin(h*2.1)),to:o*c,d:ut(.06,.13),v:l,at:h*.13,soft:.02})}}function CA(){Object.assign(te,{on:!0,over:0,dead:!1,s:te.fresh===!1?Pl:te.s,y:5.8,vy:hd*.75,score:0,roll:0,shake:0}),te.fresh=!1,Ks.reset(te.s),Sn.group.visible=!0,Sn.body.rotation.y=0,oo.textContent="0",Ad.hidden=!1,te.intro||(te.cam=null)}function TA(){!te.on||te.dead||kit.open()||(te.vy=hd,Sn.flap(),kit.noise({d:.13,v:.2,f:900,to:260,q:.8,type:"bandpass"}),kit.tone({f:190,to:330,d:.09,type:"triangle",v:.07}))}function ad(i){if(te.dead)return;te.dead=!0,te.shake=Ul?0:1,Ri.end.uniforms.flash.value=Ul?0:.28;let e=Sn.group.position;i?pd():(Nl.feathers(e),te.vy=4.2,kit.tone({f:170,to:60,d:.28,type:"triangle",v:.5}),kit.noise({d:.18,v:.45,f:1800,to:300})),te.score>te.best?(te.best=te.score,te.record=!0,kit.store("hummingbird-best",te.best)):te.record=!1}function pd(){let i=Sn.group.position;te.wet=!0,Cl(i.x,-i.z)<0?(Nl.drops(i.clone().setY(.1)),lo.uniforms.uSplash.value.set(i.x,i.z,ht.uTime.value,0),kit.noise({d:.7,v:.55,f:2600,to:240})):kit.noise({d:.2,v:.4,f:500,to:120})}function Jw(){te.on=!1,Ad.hidden=!0,kit.screen({big:te.score,lines:[te.record?"Your best flight yet":te.best?`Best: ${te.best}`:"Tap in a steady rhythm, just before you sink"],button:"Fly again",go:()=>{te.wet=!1,te.cam=null,CA()}}),document.querySelector(".scr")?.classList.add("end")}var Kw=new U(0,1,0),Ws=new U,BA=new U,Il=new U,ld=new U,pi=new U;function _A(i){te.t+=i,ht.uTime.value+=i;let e=te.on&&!te.dead;if(e){te.s+=Lw(te.score)*i,te.vy=Math.max(-15,te.vy-nd*i),te.y+=te.vy*i,te.y>12.2&&(te.y=12.2,te.vy=Math.min(te.vy,0));for(let f of Ks.list){let g=te.s-f.s;if(!f.passed&&g>0&&(f.passed=!0,te.score++,oo.textContent=te.score,oo.classList.remove("pop"),oo.offsetWidth,oo.classList.add("pop"),kit.tone({f:kit.note(te.score%15,523),d:.22,type:"sine",v:.16}),kit.tone({f:kit.note(te.score%15,523)*2,d:.3,type:"sine",v:.05,at:.05})),Math.abs(g)<1.45&&(te.y-id<f.y-f.gap/2||te.y+id>f.y+f.gap/2)){ad(!1);break}}let A=Math.max(.1,mn(Ft(te.s),te.s)+.25);!te.dead&&te.y<A+.25&&(te.y=A+.2,ad(!0)),Ks.update(te.s)}else if(te.on&&te.dead){te.over+=i,te.vy-=nd*.8*i;let A=Math.max(-.4,mn(Ft(te.s),te.s)+.2);te.wet?te.y=Math.max(A-.6,te.y-i*1.2):(te.y+=te.vy*i,te.y<Math.max(.12,A)&&pd()),te.wet&&te.y<-.35&&(Sn.group.visible=!1),te.over>1.25&&Jw()}else!te.wet&&!kit.open()&&(te.y=5.6);let t=!te.on&&!te.wet;t&&(te.y=no(te.y,5.4+Math.sin(te.t*1.7)*.16,4,i));let n=yl(te.s),s=yl(te.s+9)-n,r=Sn.group;r.position.set(Ft(te.s),te.y,-te.s),r.rotation.y=-Math.atan(n)-s*.5,Sn.update(i,{vy:te.vy,turn:s*1.4,dead:te.dead,hover:t}),te.dead&&!te.wet&&(Sn.body.rotation.y+=i*5),t||(te.intro=Math.max(0,te.intro-i/1.5));let o=Ys?7.6:6.1,a=te.s-o,l=vt(6.1,te.y,.72)+(Ys?1.35:1.15);if(te.cam??={y:l,a:l},te.cam.y=no(te.cam.y,l,7,i),te.cam.a=no(te.cam.a,vt(6,te.y,.66)+.45,8,i),Ws.set(Ft(a)*.75+Ft(te.s)*.25,Math.max(1.1,te.cam.y),-a),BA.set(Ft(te.s+10),te.cam.a,-(te.s+10)),te.intro>0){let A=is(0,1,te.intro),f=-.62+Math.sin(te.t*.16)*.34,g=Ys?6.3:4.5;if(pi.copy(r.position),Il.set(pi.x+Math.sin(f)*g,pi.y+.55+Math.sin(te.t*.21)*.25,pi.z-Math.cos(f)*g),ld.set(pi.x+(Ys?0:.1),pi.y-(Ys?.15:.12),pi.z+.35),A<1){let v=f*A+(f>0?1:-1)*Math.PI*(1-A),p=vt(o,g,A);Il.set(pi.x+Math.sin(v)*p,vt(Ws.y,Il.y,A),pi.z-Math.cos(v)*p)}Ws.lerp(Il,is(0,.35,A)),BA.lerp(ld,is(0,.6,A))}if(te.shake>0){te.shake=Math.max(0,te.shake-i*2.6);let A=te.shake*te.shake*.22;Ws.x+=ut(-A,A),Ws.y+=ut(-A,A)}te.roll=no(te.roll,te.intro>.5||Ul?0:-s*.34,3,i),Wt.position.copy(Ws),Wt.up.copy(Kw),Wt.lookAt(BA),Wt.rotateZ(te.roll),Wt.updateMatrixWorld(),Ri.end.uniforms.rush.value=Ul?0:no(Ri.end.uniforms.rush.value,e&&!te.intro?.021:0,3,i),Ri.end.uniforms.flash.value*=Math.exp(-i*9);let c=Lt(te.s+8);ht.uOpen.value=c,ht.uAhead.value=Lt(te.s+62)*(1-is(840,900,te.s%rn))||c,dn.color.setRGB(1,vt(.86,.92,c),vt(.56,.76,c)),dn.intensity=vt(6.8,4.9,c),Fl.intensity=vt(1.45,1.75,c),Fl.color.setRGB(vt(.6,.66,c),vt(.76,.8,c),vt(.46,1,c)),Fl.groundColor.setRGB(vt(.13,.22,c),vt(.17,.27,c),vt(.07,.14,c)),Ri.end.uniforms.ex.value=vt(1.1,.92,c);let h=Math.round(c*(vA.length-1));h!==rd&&(rd=h,fn.environment=vA[h]),fn.environmentIntensity=vt(.85,.72,c);let u=te.s+(te.intro>.5?-4:13);dn.target.position.set(Math.round(Ft(u)*2)/2,3,-Math.round(u*2)/2),dn.position.copy(dn.target.position).addScaledVector(fA,60),dn.target.updateMatrixWorld(),yA.position.copy(Wt.position),ns.update(-Wt.position.z,te.intro>0?130:0),ud.update(-Wt.position.z),fd.update(te.s,te.t),Nl.update(i,Wt),dd.material.uniforms.H.value=Ot.domElement.height,Yw(i)}function SA(){lo.render(Ot,fn,Wt),Ot.shadowMap.needsUpdate=!0,Ot.setRenderTarget(Ri.main),Ot.clear(),Ot.render(fn,Wt),Ri.finish()}addEventListener("keydown",i=>{["Space","ArrowUp","KeyW"].includes(i.code)&&!i.repeat&&!kit.open()&&(i.preventDefault(),TA())});addEventListener("pointerdown",i=>{i.target.closest?.(".scr,.snd")||(i.preventDefault(),TA())},{passive:!1});var ro=0,bA=0,Js=1/60,Ql=0,cd=0,Rl={px:Xt.px,mirror:Xt.mirror,near:0};function Xw(){if(!Ql++)cd=Js,Rl.near=ht.uNear.value;else if(Ql===3&&Js>cd*.93&&Js>.031&&Js<.036){Xt.px=Rl.px,Xt.mirror=Rl.mirror,ht.uNear.value=Rl.near,Ql=1e3,co();return}if(Xt.px>55e4)Xt.px*=.74;else if(Xt.samples)Xt.samples=0;else if(Xt.mirror>.2)Xt.mirror=.18;else return;Xt.mirror=Math.max(.18,Xt.mirror*.88),ht.uNear.value=Math.max(40,ht.uNear.value*.92),co()}function gd(i){let e=(i-bA)/1e3;bA=i,e>1/44&&e<.5?ro++:ro=Math.max(0,ro-.7),e<.5&&(Js+=(e-Js)*.06),ro>40&&Ql<1e3&&!window.keepQuality&&(ro=0,Xw()),_A(Ll(e,0,.034)),SA(),requestAnimationFrame(gd)}async function qw(){let i=await Gw();ht.uLight.value=i.light,await so(),vA=Yu(Ot,5),yA=Ju(i),fn.add(yA),lo=ju(i.ripple),i.waterMaterial=lo.material,ns=Zu(i,fn),ao(.66),await so();for(let e=0;e<ns.steps;e++)ns.buildSlice(e),e%2&&(ao(.66+.24*e/ns.steps),await so());Sn=ed(),fn.add(Sn.group),Sn.group.traverse(e=>e.castShadow&&e.layers.enable(3)),Ks=kw(ns.stone,ns.rocks),ud=Hw(),dd=Vw(),fd=zw(),Nl=Ww(),Ks.reset(Pl+1e4),co(),ao(.94),await so();for(let e of[640,Pl])te.s=e,te.cam=null,_A(.001),SA(),await so();ao(1),te.cam=null,bA=performance.now(),requestAnimationFrame(gd),td.classList.add("gone"),setTimeout(()=>td.remove(),700),kit.screen({title:"Hummingbird Hollow",lines:[EA?"Tap to beat your wings. Slip through the pipes.":"Click or press Space to beat your wings. Slip through the pipes."],button:"Fly",go:CA}),window.game={begin:e=>{te.fresh=!0,te.s=e,CA()},G:te,U:ht,step:_A,render:SA,flap:TA,pipes:Ks,Q:Xt,resize:co,camera:Wt,renderer:Ot,bird:Sn,scene:fn}}qw().catch(i=>{console.error(i),Ao("loadtext").textContent="This game needs WebGL 2 and could not start here. Try reloading, or another browser."});

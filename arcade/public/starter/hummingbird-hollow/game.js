/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zu=0,ih=1,ju=2;var ds=1,$u=2,ar=3,Ai=0,$t=1,St=2,fs=0,lr=1,di=2,sh=3,rh=4,ll=5;var ps=100,eA=101,tA=102,nA=103,iA=104,sA=200,cl=201,rA=202,oA=203,oh=204,Mo=205,aA=206,lA=207,cA=208,hA=209,uA=210,AA=211,dA=212,fA=213,pA=214,Da=0,Ia=1,Ra=2,Ys=3,Fa=4,Pa=5,Ua=6,La=7,hl=0,mA=1,gA=2,fi=0,ah=1,lh=2,ch=3,hh=4,uh=5,Ah=6,dh=7;var fh=300,Ri=301,Xi=302,vo=303,yo=304,Js=1e3,Un=1001,Na=1002,Qt=1003,ul=1004;var ph=1005;var An=1006,xA=1007;var ms=1008;var Tn=1009,mh=1010,gh=1011,cr=1012,Al=1013,Zn=1014,Qn=1015,jn=1016,dl=1017,fl=1018,gs=1020,xh=35902,wh=35899,Mh=1021,vh=1022,$n=1023,oi=1026,pi=1027,pl=1028,ml=1029,qi=1030,gl=1031;var xl=1033,_o=33776,Eo=33777,So=33778,Co=33779,wl=35840,Ml=35841,vl=35842,yl=35843,_l=36196,El=37492,Sl=37496,Cl=37488,Bl=37489,Bo=37490,bl=37491,Tl=37808,Dl=37809,Il=37810,Rl=37811,Fl=37812,Pl=37813,Ul=37814,Ll=37815,Nl=37816,Ql=37817,Ol=37818,kl=37819,Gl=37820,Hl=37821,zl=36492,Vl=36494,Wl=36495,Yl=36283,Jl=36284,bo=36285,Kl=36286;var kr=2300,Qa=2301,Ba=2302,Wc=2303,Yc=2400,Jc=2401,Kc=2402;var wA=3200,yh=3201;var To=0,MA=1,On="",En="srgb",as="srgb-linear",Gr="linear",vt="srgb";var ba=7680;var vA=519,yA=512,_A=513,EA=514,_h=515,SA=516,CA=517,Eh=518,Sh=519,BA=35044;var Ch="300 es",Hn=2e3,Ks=2001;function df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ff={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ff.Float16Array=Float16Array);function pf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bA(){let i=Xs("canvas");return i.style.display="block",i}var fu={},qs=null;function Bh(...i){let e="THREE."+i.shift();qs?qs("log",e,...i):console.log(e,...i)}function TA(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=TA(i);let e="THREE."+i.shift();if(qs)qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=TA(i);let e="THREE."+i.shift();if(qs)qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ri(...i){let e=i.join(" ");e in fu||(fu[e]=!0,qe(...i))}function DA(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var IA={[Da]:Da,[Ra]:Ua,[Fa]:Fa,[Ys]:Pa,[Ia]:Ia,[Ua]:Ra,[La]:La,[Pa]:Ys},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xc=Math.PI/180,Oa=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function mf(i,e){return(i%e+e)%e}function wc(i,e,t){return(1-t)*i+t*e}function Xl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},li=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],A=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],w=r[o+3];if(A!==w||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+A*w;p<0&&(u=-u,f=-f,g=-g,w=-w,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);m=Math.sin(m*v)/E,a=Math.sin(a*v)/E,l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,A=A*m+w*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,A=A*m+w*a;let v=1/Math.sqrt(l*l+c*c+h*h+A*A);l*=v,c*=v,h*=v,A*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=A}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],A=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*A+l*f-c*u,e[t+1]=l*g+h*u+c*A-a*f,e[t+2]=c*g+h*f+a*u-l*A,e[t+3]=h*g-a*A-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),A=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*A+c*f*g,this._y=c*f*A-u*h*g,this._z=c*h*g+u*f*A,this._w=c*h*A-u*f*g;break;case"YXZ":this._x=u*h*A+c*f*g,this._y=c*f*A-u*h*g,this._z=c*h*g-u*f*A,this._w=c*h*A+u*f*g;break;case"ZXY":this._x=u*h*A-c*f*g,this._y=c*f*A+u*h*g,this._z=c*h*g+u*f*A,this._w=c*h*A-u*f*g;break;case"ZYX":this._x=u*h*A-c*f*g,this._y=c*f*A+u*h*g,this._z=c*h*g-u*f*A,this._w=c*h*A+u*f*g;break;case"YZX":this._x=u*h*A+c*f*g,this._y=c*f*A+u*h*g,this._z=c*h*g-u*f*A,this._w=c*h*A-u*f*g;break;case"XZY":this._x=u*h*A-c*f*g,this._y=c*f*A-u*h*g,this._z=c*h*g+u*f*A,this._w=c*h*A+u*f*g;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],A=t[10],u=n+a+A;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>A){let f=2*Math.sqrt(1+n-a-A);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>A){let f=2*Math.sqrt(1+a-n-A);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+A-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),A=2*(r*n-o*t);return this.x=t+l*c+o*A-a*h,this.y=n+l*h+a*c-r*A,this.z=s+l*A+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mc=new L,pu=new li,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],A=n[7],u=n[2],f=n[5],g=n[8],w=s[0],p=s[3],m=s[6],v=s[1],E=s[4],x=s[7],_=s[2],M=s[5],d=s[8];return r[0]=o*w+a*v+l*_,r[3]=o*p+a*E+l*M,r[6]=o*m+a*x+l*d,r[1]=c*w+h*v+A*_,r[4]=c*p+h*E+A*M,r[7]=c*m+h*x+A*d,r[2]=u*w+f*v+g*_,r[5]=u*p+f*E+g*M,r[8]=u*m+f*x+g*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],A=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*A+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=A*w,e[1]=(s*c-h*n)*w,e[2]=(a*n-s*o)*w,e[3]=u*w,e[4]=(h*t-s*l)*w,e[5]=(s*r-a*t)*w,e[6]=f*w,e[7]=(n*l-c*t)*w,e[8]=(o*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new je,mu=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wf(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var ut=wf();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Xs("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mf=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yc(s[o].image)):r.push(yc(s[o]))}else r=yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var vf=0,_c=new L,wn=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=An,o=ms,a=$n,l=Tn,c=i.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=hr(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Js:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Js:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=fh;wn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],A=l[8],u=l[1],f=l[5],g=l[9],w=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(A-w)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(A+w)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(f+1)/2,_=(m+1)/2,M=(h+u)/4,d=(A+w)/4,y=(g+p)/4;return E>x&&E>_?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=d/n):x>_?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=y/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=d/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(A-w)*(A-w)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(A-w)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,A,u,f,g,w,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,A,u,f,g,w,p)}set(e,t,n,s,r,o,a,l,c,h,A,u,f,g,w,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=A,m[14]=u,m[3]=f,m[7]=g,m[11]=w,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ds.setFromMatrixColumn(e,0).length(),r=1/Ds.setFromMatrixColumn(e,1).length(),o=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),A=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*A,g=a*h,w=a*A;t[0]=l*h,t[4]=-l*A,t[8]=c,t[1]=f+g*c,t[5]=u-w*c,t[9]=-a*l,t[2]=w-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*A,g=c*h,w=c*A;t[0]=u+w*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*A,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=w+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*A,g=c*h,w=c*A;t[0]=u-w*a,t[4]=-o*A,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=w-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*A,g=a*h,w=a*A;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+w,t[1]=l*A,t[5]=w*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,w=a*c;t[0]=l*h,t[4]=w-u*A,t[8]=g*A+f,t[1]=A,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*A+g,t[10]=u-w*A}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,w=a*c;t[0]=l*h,t[4]=-A,t[8]=c*h,t[1]=u*A+w,t[5]=o*h,t[9]=f*A-g,t[2]=g*A-f,t[6]=a*h,t[10]=w*A+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yf,e,_f)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Qi.crossVectors(n,Rn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Qi.crossVectors(n,Rn)),Qi.normalize(),Zo.crossVectors(Rn,Qi),s[0]=Qi.x,s[4]=Zo.x,s[8]=Rn.x,s[1]=Qi.y,s[5]=Zo.y,s[9]=Rn.y,s[2]=Qi.z,s[6]=Zo.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],A=n[5],u=n[9],f=n[13],g=n[2],w=n[6],p=n[10],m=n[14],v=n[3],E=n[7],x=n[11],_=n[15],M=s[0],d=s[4],y=s[8],T=s[12],B=s[1],P=s[5],N=s[9],D=s[13],F=s[2],k=s[6],H=s[10],G=s[14],Y=s[3],V=s[7],q=s[11],se=s[15];return r[0]=o*M+a*B+l*F+c*Y,r[4]=o*d+a*P+l*k+c*V,r[8]=o*y+a*N+l*H+c*q,r[12]=o*T+a*D+l*G+c*se,r[1]=h*M+A*B+u*F+f*Y,r[5]=h*d+A*P+u*k+f*V,r[9]=h*y+A*N+u*H+f*q,r[13]=h*T+A*D+u*G+f*se,r[2]=g*M+w*B+p*F+m*Y,r[6]=g*d+w*P+p*k+m*V,r[10]=g*y+w*N+p*H+m*q,r[14]=g*T+w*D+p*G+m*se,r[3]=v*M+E*B+x*F+_*Y,r[7]=v*d+E*P+x*k+_*V,r[11]=v*y+E*N+x*H+_*q,r[15]=v*T+E*D+x*G+_*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],A=e[6],u=e[10],f=e[14],g=e[3],w=e[7],p=e[11],m=e[15],v=l*f-c*u,E=a*f-c*A,x=a*u-l*A,_=o*f-c*h,M=o*u-l*h,d=o*A-a*h;return t*(w*v-p*E+m*x)-n*(g*v-p*_+m*M)+s*(g*E-w*_+m*d)-r*(g*x-w*M+p*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],A=e[9],u=e[10],f=e[11],g=e[12],w=e[13],p=e[14],m=e[15],v=t*a-n*o,E=t*l-s*o,x=t*c-r*o,_=n*l-s*a,M=n*c-r*a,d=s*c-r*l,y=h*w-A*g,T=h*p-u*g,B=h*m-f*g,P=A*p-u*w,N=A*m-f*w,D=u*m-f*p,F=v*D-E*N+x*P+_*B-M*T+d*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return e[0]=(a*D-l*N+c*P)*k,e[1]=(s*N-n*D-r*P)*k,e[2]=(w*d-p*M+m*_)*k,e[3]=(u*M-A*d-f*_)*k,e[4]=(l*B-o*D-c*T)*k,e[5]=(t*D-s*B+r*T)*k,e[6]=(p*x-g*d-m*E)*k,e[7]=(h*d-u*x+f*E)*k,e[8]=(o*N-a*B+c*y)*k,e[9]=(n*B-t*N-r*y)*k,e[10]=(g*M-w*x+m*v)*k,e[11]=(A*x-h*M-f*v)*k,e[12]=(a*T-o*P-l*y)*k,e[13]=(t*P-n*T+s*y)*k,e[14]=(w*E-g*_-p*v)*k,e[15]=(h*_-A*E+u*v)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,A=a+a,u=r*c,f=r*h,g=r*A,w=o*h,p=o*A,m=a*A,v=l*c,E=l*h,x=l*A,_=n.x,M=n.y,d=n.z;return s[0]=(1-(w+m))*_,s[1]=(f+x)*_,s[2]=(g-E)*_,s[3]=0,s[4]=(f-x)*M,s[5]=(1-(u+m))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(g+E)*d,s[9]=(p-v)*d,s[10]=(1-(u+w))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ds.set(s[0],s[1],s[2]).length(),a=Ds.set(s[4],s[5],s[6]).length(),l=Ds.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let c=1/o,h=1/a,A=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=A,Yn.elements[9]*=A,Yn.elements[10]*=A,t.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Hn,l=!1){let c=this.elements,h=2*r/(t-e),A=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,w;if(l)g=r/(o-r),w=o*r/(o-r);else if(a===Hn)g=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===Ks)g=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=A,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hn,l=!1){let c=this.elements,h=2/(t-e),A=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,w;if(l)g=1/(o-r),w=o/(o-r);else if(a===Hn)g=-2/(o-r),w=-(o+r)/(o-r);else if(a===Ks)g=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=A,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ds=new L,Yn=new st,yf=new L(0,0,0),_f=new L(1,1,1),Qi=new L,Zo=new L,Rn=new L,xu=new st,wu=new li,ci=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],A=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-A,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-A,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-A,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wu.setFromEuler(this),this.setFromQuaternion(wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ef=0,Mu=new L,Is=new li,_i=new st,jo=new L,Ir=new L,Sf=new L,Cf=new li,vu=new L(1,0,0),yu=new L(0,1,0),_u=new L(0,0,1),Eu={type:"added"},Bf={type:"removed"},Rs={type:"childadded",child:null},Ec={type:"childremoved",child:null},Sc=!0,Cc=!0,Ot=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new ci,n=new li,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new je}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Sc,this.matrixWorldAutoUpdate=Cc,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jo.copy(e):jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ir,jo,this.up):_i.lookAt(jo,Ir,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(_i),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eu),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bf),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eu),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,Sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Cf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let A=l[c];r(e.shapes,A)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),A=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),A.length>0&&(n.shapes=A),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc=e}};Ot.DEFAULT_UP=new L(0,1,0);var Sn=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},bf={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let w of e.hand.values()){let p=t.getJointPose(w,n),m=this._getHandJoint(c,w);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],A=c.joints["thumb-tip"],u=h.position.distanceTo(A.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},RA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=mf(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bc(o,r,e+1/3),this.g=Bc(o,r,e),this.b=Bc(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=RA[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return ut.workingToColorSpace(xn.copy(this),e),Math.round(nt(xn.r*255,0,255))*65536+Math.round(nt(xn.g*255,0,255))*256+Math.round(nt(xn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let A=o-a;switch(c=h<=.5?A/(o+a):A/(2-o-a),o){case n:l=(s-r)/A+(s<r?6:0);break;case s:l=(r-n)/A+2;break;case r:l=(n-s)/A+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=En){ut.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(ns),Jn.s===0&&(Jn.h=ns.h),ns.s===0&&(ns.h=Jn.h);let n=wc(Jn.h,ns.h,t),s=wc(Jn.s,ns.s,t),r=wc(Jn.l,ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Pe;Pe.NAMES=RA;var Vr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hi=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new L,Ei=new L,bc=new L,Si=new L,Fs=new L,Ps=new L,Su=new L,Tc=new L,Dc=new L,Ic=new L,Rc=new yt,Fc=new yt,Pc=new yt,Wr=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),Ei.subVectors(n,t),bc.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(Ei),l=Kn.dot(bc),c=Ei.dot(Ei),h=Ei.dot(bc),A=o*c-a*a;if(A===0)return r.set(0,0,0),null;let u=1/A,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Rc.setScalar(0),Fc.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,n),Pc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rc,r.x),o.addScaledVector(Fc,r.y),o.addScaledVector(Pc,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),Ei.subVectors(e,t),Kn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Kn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Fs.subVectors(s,n),Ps.subVectors(r,n),Tc.subVectors(e,n);let l=Fs.dot(Tc),c=Ps.dot(Tc);if(l<=0&&c<=0)return t.copy(n);Dc.subVectors(e,s);let h=Fs.dot(Dc),A=Ps.dot(Dc);if(h>=0&&A<=h)return t.copy(s);let u=l*A-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Fs,o);Ic.subVectors(e,r);let f=Fs.dot(Ic),g=Ps.dot(Ic);if(g>=0&&f<=g)return t.copy(r);let w=f*c-l*g;if(w<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ps,a);let p=h*g-f*A;if(p<=0&&A-h>=0&&f-g>=0)return Su.subVectors(r,s),a=(A-h)/(A-h+(f-g)),t.copy(s).addScaledVector(Su,a);let m=1/(p+w+u);return o=w*m,a=u*m,t.copy(n).addScaledVector(Fs,o).addScaledVector(Ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Rr),ea.subVectors(this.max,Rr),Us.subVectors(e.a,Rr),Ls.subVectors(e.b,Rr),Ns.subVectors(e.c,Rr),!Uc(Tf,Us,Ls,Ns,ea)))return!1;Oi.subVectors(Ls,Us),ki.subVectors(Ns,Ls),is.subVectors(Us,Ns);let t=[0,-Oi.z,Oi.y,0,-ki.z,ki.y,0,-is.z,is.y,Oi.z,0,-Oi.x,ki.z,0,-ki.x,is.z,0,-is.x,-Oi.y,Oi.x,0,-ki.y,ki.x,0,-is.y,is.x,0];return Uc(t,Us,Ls,Ns,ea)?(ta.crossVectors(Oi,ki),t=[ta.x,ta.y,ta.z],Uc(t,Us,Ls,Ns,ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new L,new L,new L,new L,new L,new L,new L,new L],Xn=new L,$o=new hi,Us=new L,Ls=new L,Ns=new L,Oi=new L,ki=new L,is=new L,Rr=new L,ea=new L,ta=new L,ss=new L,Tf=[1,0,0,0,1,0,0,0,1];function Uc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Kt=new L,na=new pe,Df=0,rn=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=BA,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xf(e,this.array)}};var Yr=class extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Jr=class extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Oe=class extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},If=new hi,Fr=new L,Lc=new L,Ti=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):If.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(Lc)),this.expandByPoint(Fr.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rf=0,Gn=new st,Nc=new Ot,Qs=new L,Fn=new hi,Pr=new hi,ii=new L,ia=new L,sa=new L,dt=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(df(e)?Jr:Yr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ia.addVectors(this.boundingBox.min,Fn.min),sa.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(ia),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(ia.addVectors(Fn.min,Pr.min),sa.addVectors(Fn.max,Pr.max),Fn.expandByPoint(ia),Fn.expandByPoint(sa)):(Fn.expandByPoint(Pr.min),Fn.expandByPoint(Pr.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ii));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ii.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),ii.add(Qs)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new L,l[T]=new L;let h=new L,A=new L,u=new L,f=new pe,g=new pe,w=new pe,p=new L,m=new L;function v(T,B,P){c[T]=c[B]=c[P]=1,h.fromBufferAttribute(n,T),A.fromBufferAttribute(n,B),u.fromBufferAttribute(n,P),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,B),w.fromBufferAttribute(r,P),A.sub(h),u.sub(h),g.sub(f),w.sub(f);let N=1/(g.x*w.y-w.x*g.y);isFinite(N)&&(p.copy(A).multiplyScalar(w.y).addScaledVector(u,-g.y).multiplyScalar(N),m.copy(u).multiplyScalar(g.x).addScaledVector(A,-w.x).multiplyScalar(N),a[T].add(p),a[B].add(p),a[P].add(p),l[T].add(m),l[B].add(m),l[P].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let T=0,B=E.length;T<B;++T){let P=E[T],N=P.start,D=P.count;for(let F=N,k=Math.min(e.count,N+D);F<k;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let x=new L,_=new L,M=new L,d=new L;function y(T){M.fromBufferAttribute(s,T),d.copy(M);let B=a[T];x.copy(B),x.sub(M.multiplyScalar(M.dot(B))).normalize(),x.lengthSq()===0&&(Math.abs(d.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(d,x).normalize()),_.crossVectors(d,B);let N=_.dot(l[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,N)}for(let T=0,B=n.count;T<B;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,A=new L;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),w=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,w),o.fromBufferAttribute(t,p),h.subVectors(o,r),A.subVectors(s,r),h.cross(A),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),A.subVectors(s,r),h.cross(A),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,A=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let w=0,p=l.length;w<p;w++){a.isInterleavedBufferAttribute?f=l[w]*a.data.stride+a.offset:f=l[w]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new rn(u,h,A)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,A=c.length;h<A;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let A=0,u=c.length;A<u;A++){let f=c[A];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],A=r[c];for(let u=0,f=A.length;u<f;u++)h.push(A[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let A=o[c];this.addGroup(A.start,A.count,A.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qc=new L,Ff=new L,Pf=new je,Pn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qc.subVectors(n,t).cross(Ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pf.getNormalMatrix(e),s=this.coplanarPoint(Qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Uf=0,ui=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=lr,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=Mo,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bi=new L,Oc=new L,ra=new L,oa=new L,Kr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oc.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(Oc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ra),a=oa.dot(this.direction),l=-oa.dot(ra),c=oa.lengthSq(),h=Math.abs(1-o*o),A,u,f,g;if(h>0)if(A=o*l-a,u=o*a-l,g=r*h,A>=0)if(u>=-g)if(u<=g){let w=1/h;A*=w,u*=w,f=A*(A+o*u+2*a)+u*(o*A+u+2*l)+c}else u=r,A=Math.max(0,-(o*u+a)),f=-A*A+u*(u+2*l)+c;else u=-r,A=Math.max(0,-(o*u+a)),f=-A*A+u*(u+2*l)+c;else u<=-g?(A=Math.max(0,-(-o*r+a)),u=A>0?-r:Math.min(Math.max(-r,-l),r),f=-A*A+u*(u+2*l)+c):u<=g?(A=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(A=Math.max(0,-(o*r+a)),u=A>0?r:Math.min(Math.max(-r,-l),r),f=-A*A+u*(u+2*l)+c);else u=o>0?-r:r,A=Math.max(0,-(o*u+a)),f=-A*A+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,A),s&&s.copy(Oc).addScaledVector(ra,u),f}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,A=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),A>=0?(a=(e.min.z-u.z)*A,l=(e.max.z-u.z)*A):(a=(e.max.z-u.z)*A,l=(e.min.z-u.z)*A),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,A=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,w=t.y-o.y,p=t.z-o.z,m=n.x-o.x,v=n.y-o.y,E=n.z-o.z,x=Math.abs(l),_=Math.abs(c),M=Math.abs(h),d,y,T,B,P,N,D,F,k,H,G,Y;if(x>=_&&x>=M?(T=l,N=A,k=g,Y=m,l>=0?(d=c,y=h,B=u,P=f,D=w,F=p,H=v,G=E):(d=h,y=c,B=f,P=u,D=p,F=w,H=E,G=v)):_>=M?(T=c,N=u,k=w,Y=v,c>=0?(d=h,y=l,B=f,P=A,D=p,F=g,H=E,G=m):(d=l,y=h,B=A,P=f,D=g,F=p,H=m,G=E)):(T=h,N=f,k=p,Y=E,h>=0?(d=l,y=c,B=A,P=u,D=g,F=w,H=m,G=v):(d=c,y=l,B=u,P=A,D=w,F=g,H=v,G=m)),T===0)return null;let V=d/T,q=y/T,se=1/T,we=B-V*N,ke=P-q*N,Z=D-V*k,me=F-q*k,ye=H-V*Y,Te=G-q*Y,de=ye*me-Te*Z,Ve=we*Te-ke*ye,at=Z*ke-me*we;if(s){if(de<0||Ve<0||at<0)return null}else if((de<0||Ve<0||at<0)&&(de>0||Ve>0||at>0))return null;let Ye=de+Ve+at;if(Ye===0)return null;let lt=se*(de*N+Ve*k+at*Y);return(Ye>0?lt<0:lt>0)?null:this.at(lt/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$s=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cu=new st,rs=new Kr,aa=new Ti,Bu=new L,la=new L,ca=new L,ha=new L,bu=new L,Tu=new L,Du=new L,ua=new pe,Aa=new pe,da=new pe,kc=new yt,fa=new yt,Iu=new L,pa=new L,pt=class extends Ot{constructor(e=new dt,t=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){fa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let A=l[c];A!==0&&(kc.fromBufferAttribute(o[c],t),a?fa.addScaledVector(kc,A):fa.addScaledVector(kc.sub(n),A))}n.add(fa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(aa.containsPoint(rs.origin)===!1&&(rs.intersectSphere(aa,Bu)===null||rs.origin.distanceToSquared(Bu)>(e.far-e.near)**2))&&(Cu.copy(r).invert(),rs.copy(e.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,A=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,w=u.length;g<w;g++){let p=u[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,_=E;x<_;x+=3){let M=a.getX(x),d=a.getX(x+1),y=a.getX(x+2);s=ma(this,m,e,n,c,h,A,M,d,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),w=Math.min(a.count,f.start+f.count);for(let p=g,m=w;p<m;p+=3){let v=a.getX(p),E=a.getX(p+1),x=a.getX(p+2);s=ma(this,o,e,n,c,h,A,v,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,w=u.length;g<w;g++){let p=u[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,_=E;x<_;x+=3){let M=x,d=x+1,y=x+2;s=ma(this,m,e,n,c,h,A,M,d,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),w=Math.min(l.count,f.start+f.count);for(let p=g,m=w;p<m;p+=3){let v=p,E=p+1,x=p+2;s=ma(this,o,e,n,c,h,A,v,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Lf(i,e,t,n,s,r,o,a){let l;if(e.side===$t?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ai,a),l===null)return null;pa.copy(a),pa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(pa);return c<t.near||c>t.far?null:{distance:c,point:pa.clone(),object:i}}function ma(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,la),i.getVertexAttribute("position",l,ca),i.getVertexAttribute("position",c,ha);let h=Lf(i,e,t,n,la,ca,ha,Iu);if(h){let A=new L;Wr.getBarycoord(Iu,la,ca,ha,A),s&&(i.getVertexAttribute("uv",a,ua),i.getVertexAttribute("uv",l,Aa),i.getVertexAttribute("uv",c,da),h.uv=new pe().addScaledVector(ua,A.x).addScaledVector(Aa,A.y).addScaledVector(da,A.z)),r&&(i.getVertexAttribute("uv1",a,ua),i.getVertexAttribute("uv1",l,Aa),i.getVertexAttribute("uv1",c,da),h.uv1=new pe().addScaledVector(ua,A.x).addScaledVector(Aa,A.y).addScaledVector(da,A.z)),o&&(i.getVertexAttribute("normal",a,bu),i.getVertexAttribute("normal",l,Tu),i.getVertexAttribute("normal",c,Du),h.normal=new L().addScaledVector(bu,A.x).addScaledVector(Tu,A.y).addScaledVector(Du,A.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};Wr.getNormal(la,ca,ha,u.normal),h.face=u,h.barycoord=A}return h}var Xr=class extends wn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Qt,h=Qt,A,u){super(null,o,a,l,c,h,s,r,A,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class extends rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new st,Ru=new st,ga=[],Fu=new hi,Nf=new st,Ur=new pt,Lr=new Ti,bn=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Fu.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Lr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),e.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),Ru.multiplyMatrices(n,Os),Ur.matrixWorld=Ru,Ur.raycast(e,ga);for(let o=0,a=ga.length;o<a;o++){let l=ga[o];l.instanceId=r,l.object=this,t.push(l)}ga.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,pl,Qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new Ti,Qf=new pe(.5,.5),xa=new L,zi=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],A=r[5],u=r[6],f=r[7],g=r[8],w=r[9],p=r[10],m=r[11],v=r[12],E=r[13],x=r[14],_=r[15];if(s[0].setComponents(c-o,f-h,m-g,_-v).normalize(),s[1].setComponents(c+o,f+h,m+g,_+v).normalize(),s[2].setComponents(c+a,f+A,m+w,_+E).normalize(),s[3].setComponents(c-a,f-A,m-w,_-E).normalize(),n)s[4].setComponents(l,u,p,x).normalize(),s[5].setComponents(c-l,f-u,m-p,_-x).normalize();else if(s[4].setComponents(c-l,f-u,m-p,_-x).normalize(),t===Hn)s[5].setComponents(c+l,f+u,m+p,_+x).normalize();else if(t===Ks)s[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=Qf.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new st,za=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zi),n[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Va=class extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uu=new st,Xc=new Kr,wa=new Ti,Ma=new L,ls=class extends Ot{constructor(e=new dt,t=new Va){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;Uu.copy(s).invert(),Xc.copy(e.ray).applyMatrix4(Uu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,A=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,w=f;g<w;g++){let p=c.getX(g);Ma.fromBufferAttribute(A,p),Lu(Ma,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(A.count,o.start+o.count);for(let g=u,w=f;g<w;g++)Ma.fromBufferAttribute(A,g),Lu(Ma,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lu(i,e,t,n,s,r,o){let a=Xc.distanceSqToPoint(i);if(a<t){let l=new L;Xc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qr=class extends wn{constructor(e=[],t=Ri,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zr=class extends wn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends wn{constructor(e,t,n=Zn,s,r,o,a=Qt,l=Qt,c,h=oi,A=1){if(h!==oi&&h!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:A};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},jr=class extends Di{constructor(e,t=Zn,n=Ri,s,r,o=Qt,a=Qt,l,c=oi){let h={width:e,height:e,depth:1},A=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=A,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$r=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vi=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],A=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(A,2));function g(w,p,m,v,E,x,_,M,d,y,T){let B=x/d,P=_/y,N=x/2,D=_/2,F=M/2,k=d+1,H=y+1,G=0,Y=0,V=new L;for(let q=0;q<H;q++){let se=q*P-D;for(let we=0;we<k;we++){let ke=we*B-N;V[w]=ke*v,V[p]=se*E,V[m]=F,c.push(V.x,V.y,V.z),V[w]=0,V[p]=0,V[m]=M>0?1:-1,h.push(V.x,V.y,V.z),A.push(we/d),A.push(1-q/y),G+=1}}for(let q=0;q<y;q++)for(let se=0;se<d;se++){let we=u+se+k*q,ke=u+se+k*(q+1),Z=u+(se+1)+k*(q+1),me=u+(se+1)+k*q;l.push(we,ke,me),l.push(ke,Z,me),Y+=6}a.addGroup(f,Y,T),f+=Y,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var eo=class i extends dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let A=0,u=3;A<=t;A++,u+=3){let f=n+A/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let A=1;A<=t;A++)r.push(A,A+1,0);this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cs=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],A=[],u=[],f=[],g=0,w=[],p=n/2,m=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Oe(A,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(f,2));function v(){let x=new L,_=new L,M=0,d=(t-e)/n;for(let y=0;y<=r;y++){let T=[],B=y/r,P=B*(t-e)+e;for(let N=0;N<=s;N++){let D=N/s,F=D*l+a,k=Math.sin(F),H=Math.cos(F);_.x=P*k,_.y=-B*n+p,_.z=P*H,A.push(_.x,_.y,_.z),x.set(k,d,H).normalize(),u.push(x.x,x.y,x.z),f.push(D,1-B),T.push(g++)}w.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let B=w[T][y],P=w[T+1][y],N=w[T+1][y+1],D=w[T][y+1];(e>0||T!==0)&&(h.push(B,P,D),M+=3),(t>0||T!==r-1)&&(h.push(P,N,D),M+=3)}c.addGroup(m,M,0),m+=M}function E(x){let _=g,M=new pe,d=new L,y=0,T=x===!0?e:t,B=x===!0?1:-1;for(let N=1;N<=s;N++)A.push(0,p*B,0),u.push(0,B,0),f.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let F=N/s*l+a,k=Math.cos(F),H=Math.sin(F);d.x=T*H,d.y=p*B,d.z=T*k,A.push(d.x,d.y,d.z),u.push(0,B,0),M.x=k*.5+.5,M.y=H*.5*B+.5,f.push(M.x,M.y),g++}for(let N=0;N<s;N++){let D=_+N,F=P+N;x===!0?h.push(F,F+1,D):h.push(F+1,F,D),y+=3}c.addGroup(m,y,x===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new pe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new st;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),A=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),A<=c&&(c=A,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),A=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*A+this.aX,c=u*A+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wa=class extends er{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,A){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+A)+(l-a)/A;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Nu=new L,Qu=new L,Gc=new Th,Hc=new Th,zc=new Th,zn=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Qu.subVectors(s[0],s[1]).add(s[0]),c=Qu);let A=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(A),f),w=Math.pow(A.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);w<1e-4&&(w=1),g<1e-4&&(g=w),p<1e-4&&(p=w),Gc.initNonuniformCatmullRom(c.x,A.x,u.x,h.x,g,w,p),Hc.initNonuniformCatmullRom(c.y,A.y,u.y,h.y,g,w,p),zc.initNonuniformCatmullRom(c.z,A.z,u.z,h.z,g,w,p)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,A.x,u.x,h.x,this.tension),Hc.initCatmullRom(c.y,A.y,u.y,h.y,this.tension),zc.initCatmullRom(c.z,A.z,u.z,h.z,this.tension));return n.set(Gc.calc(l),Hc.calc(l),zc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ou(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Of(i,e){let t=1-i;return t*t*e}function kf(i,e){return 2*(1-i)*i*e}function Gf(i,e){return i*i*e}function Qr(i,e,t,n){return Of(i,e)+kf(i,t)+Gf(i,n)}function Hf(i,e){let t=1-i;return t*t*t*e}function zf(i,e){let t=1-i;return 3*t*t*i*e}function Vf(i,e){return 3*(1-i)*i*i*e}function Wf(i,e){return i*i*i*e}function Or(i,e,t,n,s){return Hf(i,e)+zf(i,t)+Vf(i,n)+Wf(i,s)}var to=class extends Ln{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,o.x,a.x),Or(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends Ln{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,o.x,a.x),Or(e,s.y,r.y,o.y,a.y),Or(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends Ln{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tr=class extends Ln{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends Ln{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends Ln{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y),Qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],A=s[o>s.length-3?s.length-1:o+2];return n.set(Ou(a,l.x,c.x,h.x,A.x),Ou(a,l.y,c.y,h.y,A.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},qc=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:zn,CubicBezierCurve:to,CubicBezierCurve3:Ya,EllipseCurve:er,LineCurve:no,LineCurve3:tr,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:ro}),Ja=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new qc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oo=class extends Ja{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new no(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new io(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new to(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ro(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new er(e,t,n,s,r,o,a,l);if(this.curves.length>0){let A=c.getPoint(0);A.equals(this.currentPoint)||this.lineTo(A.x,A.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nr=class extends oo{constructor(e){super(e),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new oo().fromJSON(s))}return this}};function Yf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=FA(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Zf(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,A=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>A&&(A=g)}c=Math.max(h-a,A-l),c=c!==0?32767/c:0}return ao(r,o,t,a,l,c,0),o}function FA(i,e,t,n,s){let r;if(s===lp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ku(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ku(o/n|0,i[o],i[o+1],r);return r&&ir(r,r.next)&&(co(r),r=r.next),r}function hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ir(t,t.next)||Nt(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ao(i,e,t,n,s,r,o){if(!i)return;!o&&r&&np(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kf(i,n,s,r):Jf(i)){e.push(l.i,i.i,c.i),co(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Xf(hs(i),e),ao(i,e,t,n,s,r,2)):o===2&&qf(i,e,t,n,s,r):ao(hs(i),e,t,n,s,r,1);break}}}function Jf(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),A=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=A&&g.y<=f&&Nr(s,a,r,l,o,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,A=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,A,u),w=Math.max(a,l,c),p=Math.max(h,A,u),m=Zc(f,g,e,t,n),v=Zc(w,p,e,t,n),E=i.prevZ,x=i.nextZ;for(;E&&E.z>=m&&x&&x.z<=v;){if(E.x>=f&&E.x<=w&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Nr(a,h,l,A,c,u,E.x,E.y)&&Nt(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=f&&x.x<=w&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Nr(a,h,l,A,c,u,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=w&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Nr(a,h,l,A,c,u,E.x,E.y)&&Nt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=w&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Nr(a,h,l,A,c,u,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Xf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ir(n,s)&&UA(n,t,t.next,s)&&lo(n,s)&&lo(s,n)&&(e.push(n.i,t.i,s.i),co(t),co(t.next),t=i=s),t=t.next}while(t!==i);return hs(t)}function qf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rp(o,a)){let l=LA(o,a);o=hs(o,o.next),l=hs(l,l.next),ao(o,e,t,n,s,r,0),ao(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=FA(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(sp(c))}s.sort(jf);for(let r=0;r<s.length;r++)t=$f(s[r],t);return t}function jf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $f(i,e){let t=ep(i,e);if(!t)return e;let n=LA(t,i);return hs(n,n.next),hs(t,t.next)}function ep(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ir(i,t))return t;do{if(ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let A=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(A<=n&&A>r&&(r=A,o=t.x<t.next.x?t:t.next,A===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&PA(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let A=Math.abs(s-t.y)/(n-t.x);lo(t,i)&&(A<h||A===h&&(t.x>o.x||t.x===o.x&&tp(o,t)))&&(o=t,h=A)}t=t.next}while(t!==a);return o}function tp(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function np(i,e,t,n){let s=i;do s.z===0&&(s.z=Zc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ip(s)}function ip(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Zc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function PA(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Nr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&PA(i,e,t,n,s,r,o,a)}function rp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!op(i,e)&&(lo(i,e)&&lo(e,i)&&ap(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||ir(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ir(i,e){return i.x===e.x&&i.y===e.y}function UA(i,e,t,n){let s=ya(Nt(i,e,t)),r=ya(Nt(i,e,n)),o=ya(Nt(t,n,i)),a=ya(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&va(i,t,e)||r===0&&va(i,n,e)||o===0&&va(t,i,n)||a===0&&va(t,e,n))}function va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ya(i){return i>0?1:i<0?-1:0}function op(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&UA(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function lo(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function ap(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function LA(i,e){let t=jc(i.i,i.x,i.y),n=jc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ku(i,e,t,n){let s=jc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $c=class{static triangulate(e,t,n=2){return Yf(e,t,n)}},Ws=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gu(e),Hu(n,e);let o=e.length;t.forEach(Gu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Hu(n,t[l]);let a=$c.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Gu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ho=class i extends dt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,A=new L,u=new pe,f=new L,g=new L,w=new L,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,w.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:w.normalize(),l.push(w.x,w.y,w.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=w.x,f.y+=w.y,f.z+=w.z,f.normalize(),l.push(f.x,f.y,f.z),w.copy(g)}for(let v=0;v<=t;v++){let E=n+v*h*s,x=Math.sin(E),_=Math.cos(E);for(let M=0;M<=e.length-1;M++){A.x=e[M].x*x,A.y=e[M].y,A.z=e[M].x*_,o.push(A.x,A.y,A.z),u.x=v/t,u.y=M/(e.length-1),a.push(u.x,u.y);let d=l[3*M+0]*x,y=l[3*M+1],T=l[3*M+0]*_;c.push(d,y,T)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let x=E+v*e.length,_=x,M=x+e.length,d=x+e.length+1,y=x+1;r.push(_,M,y),r.push(d,y,M)}this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ii=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,A=e/a,u=t/l,f=[],g=[],w=[],p=[];for(let m=0;m<h;m++){let v=m*u-o;for(let E=0;E<c;E++){let x=E*A-r;g.push(x,-v,0),w.push(0,0,1),p.push(E/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let E=v+c*m,x=v+c*(m+1),_=v+1+c*(m+1),M=v+1+c*m;f.push(E,x,M),f.push(x,_,M)}this.setIndex(f),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(w,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var uo=class i extends dt{constructor(e=new nr([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(r,3)),this.setAttribute("uv",new Oe(o,2));function c(h){let A=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;Ws.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Ws.isClockWise(v)===!0&&(g[p]=v.reverse())}let w=Ws.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=w.length;p<m;p++){let v=w[p],E=v[0]+A,x=v[1]+A,_=v[2]+A;n.push(E,x,_),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return cp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function cp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var qn=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],A=new L,u=new L,f=[],g=[],w=[],p=[];for(let m=0;m<=n;m++){let v=[],E=m/n,x=o+E*a,_=e*Math.cos(x),M=Math.sqrt(e*e-_*_),d=0;m===0&&o===0?d=.5/t:m===n&&l===Math.PI&&(d=-.5/t);for(let y=0;y<=t;y++){let T=y/t,B=s+T*r;A.x=-M*Math.cos(B),A.y=_,A.z=M*Math.sin(B),g.push(A.x,A.y,A.z),u.copy(A).normalize(),w.push(u.x,u.y,u.z),p.push(T+d,1-E),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let E=h[m][v+1],x=h[m][v],_=h[m+1][v],M=h[m+1][v+1];(m!==0||o>0)&&f.push(E,x,M),(m!==n-1||l<Math.PI)&&f.push(x,_,M)}this.setIndex(f),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(w,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var us=class i extends dt{constructor(e=new so(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new pe,h=new L,A=[],u=[],f=[],g=[];w(),this.setIndex(g),this.setAttribute("position",new Oe(A,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(f,2));function w(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),v(),m()}function p(E){h=e.getPointAt(E/t,h);let x=o.normals[E],_=o.binormals[E];for(let M=0;M<=s;M++){let d=M/s*Math.PI*2,y=Math.sin(d),T=-Math.cos(d);l.x=T*x.x+y*_.x,l.y=T*x.y+y*_.y,l.z=T*x.z+y*_.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,A.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=t;E++)for(let x=1;x<=s;x++){let _=(s+1)*(E-1)+(x-1),M=(s+1)*E+(x-1),d=(s+1)*E+x,y=(s+1)*(E-1)+x;g.push(_,M,y),g.push(M,d,y)}}function v(){for(let E=0;E<=t;E++)for(let x=0;x<=s;x++)c.x=E/t,c.y=x/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new qc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zu(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let s in n)e[s]=n[s]}return e}function zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var NA={clone:xs,merge:Mn},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ka=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zt=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wi=class extends ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sr=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jc:r=e,a=2*t-n;break;case Kc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:o=e,l=2*n-t;break;case Kc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,A=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),w=g*g,p=w*g,m=-u*p+2*u*w-u*g,v=(1+u)*p+(-1.5-2*u)*w+(-.5+u)*g+1,E=(-1-f)*p+(1.5+f)*w+.5*g,x=f*p-f*w;for(let _=0;_!==a;++_)r[_]=m*o[h+_]+v*o[c+_]+E*o[l+_]+x*o[A+_];return r}},Za=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),A=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*A+o[l+u]*h;return r}},ja=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$a=class extends Yi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,A=this.outTangents;if(!h||!A){let g=(n-t)/(s-t),w=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*w+o[l+p]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let w=o[c+g],p=o[l+g],m=f*u+g*2,v=A[m],E=A[m+1],x=e*u+g*2,_=h[x],M=h[x+1],d=fp(n,t,v,_,s);r[g]=QA(d,w,E,M,p)}return r}};function QA(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function dp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function fp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=QA(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=dp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ks(t,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ks(e.times,Array),values:ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_a(e.settings)&&(n.settings={inTangents:ks(e.settings.inTangents,Array),outTangents:ks(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $a(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth;break;case Wc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_a(this.settings)&&(Vu(this.settings.inTangents,e),Vu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_a(this.settings)&&(Wu(this.settings.inTangents,e),Wu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&pf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let A=a*n,u=A-n,f=A+n;for(let g=0;g!==n;++g){let w=t[A+g];if(w!==t[u+g]||w!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let A=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[A+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Qa;var Ji=class extends Nn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=kr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="color";var tl=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="number";var nl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)li.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ao=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Nn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=kr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="vector";var Ta={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var sl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,A){return c.push(h,A),this},this.removeHandler=function(h){let A=c.indexOf(h);return A!==-1&&c.splice(A,2),this},this.getHandler=function(h){for(let A=0,u=c.length;A<u;A+=2){let f=c[A],g=c[A+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},OA=new sl,rr=class{constructor(e){this.manager=e!==void 0?e:OA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=new WeakMap,rl=class extends rr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ta.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let A=Gs.get(o);A===void 0&&(A=[],Gs.set(o,A)),A.push({onLoad:t,onError:s})}return o}let a=Xs("img");function l(){h(),t&&t(this);let A=Gs.get(this)||[];for(let u=0;u<A.length;u++){let f=A[u];f.onLoad&&f.onLoad(this)}Gs.delete(this),r.manager.itemEnd(e)}function c(A){h(),s&&s(A),Ta.remove(`image:${e}`);let u=Gs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(A)}Gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ta.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var fo=class extends rr{constructor(e){super(e)}load(e,t,n,s){let r=new wn,o=new rl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},po=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mo=class extends po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vc=new st,Ju=new L,Ku=new L,ol=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),Ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ku),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ks||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ea=new L,Sa=new li,si=new L,go=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ea,Sa,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Sa,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ea,Sa,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Sa,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gi=new L,Xu=new pe,qu=new pe,un=class extends go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Xu,qu),t.subVectors(qu,Xu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var As=class extends go{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends ol{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wo=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Hs=-90,zs=1,or=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Hs,zs,e,t);s.layers=this.layers,this.add(s);let r=new un(Hs,zs,e,t);r.layers=this.layers,this.add(r);let o=new un(Hs,zs,e,t);o.layers=this.layers,this.add(o);let a=new un(Hs,zs,e,t);a.layers=this.layers,this.add(a);let l=new un(Hs,zs,e,t);l.layers=this.layers,this.add(l);let c=new un(Hs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,A=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(A,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},al=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ih="\\[\\]\\.:\\/",pp=new RegExp("["+Ih+"]","g"),Rh="[^"+Ih+"]",mp="[^"+Ih.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",Rh),xp=/(WCOD+)?/.source.replace("WCOD",mp),wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),Mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),vp=new RegExp("^"+gp+xp+wp+Mp+"$"),yp=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"],th=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(e){let t=vp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(n)||Ca.includes(t.objectIndex)||Ca.includes(s)||Ca.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=th;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yw=new Float32Array(1);var nh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Fh(i,e,t,n){let s=_p(n);switch(t){case Mh:return i*e;case pl:return i*e/s.components*s.byteLength;case ml:return i*e/s.components*s.byteLength;case qi:return i*e*2/s.components*s.byteLength;case gl:return i*e*2/s.components*s.byteLength;case vh:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case xl:return i*e*4/s.components*s.byteLength;case _o:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case yl:return Math.max(i,16)*Math.max(e,8)/4;case wl:case vl:return Math.max(i,8)*Math.max(e,8)/2;case _l:case El:case Cl:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Bo:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bo:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _p(i){switch(i){case Tn:case mh:return{byteLength:1,components:1};case cr:case gh:case jn:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case Zn:case Al:case Qn:return{byteLength:4,components:1};case xh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ad(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sp(i){let e=new WeakMap;function t(l,c){let h=l.array,A=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,A),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let A=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,A);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let w=u[f],p=u[g];p.start<=w.start+w.count+1?w.count=Math.max(w.count,p.start+p.count-w.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,w=u.length;g<w;g++){let p=u[g];i.bufferSubData(h,p.start*A.BYTES_PER_ELEMENT,A,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let A=e.get(l);(!A||A.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xp=`#define PI 3.141592653589793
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
} // validated`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Am=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gm=`#ifdef USE_ANISOTROPY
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,_m=`uniform sampler2D dfgLUT;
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
}`,Em=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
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
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Km=`#ifdef USE_NORMALMAP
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
#endif`,Xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,zg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,Kg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,jg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,e0=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,n0=`uniform vec3 color;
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
}`,i0=`uniform float rotation;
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
}`,s0=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Cp,alphahash_pars_fragment:Bp,alphamap_fragment:bp,alphamap_pars_fragment:Tp,alphatest_fragment:Dp,alphatest_pars_fragment:Ip,aomap_fragment:Rp,aomap_pars_fragment:Fp,batching_pars_vertex:Pp,batching_vertex:Up,begin_vertex:Lp,beginnormal_vertex:Np,bsdfs:Qp,iridescence_fragment:Op,bumpmap_pars_fragment:kp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Vp,color_fragment:Wp,color_pars_fragment:Yp,color_pars_vertex:Jp,color_vertex:Kp,common:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Zp,displacementmap_vertex:jp,emissivemap_fragment:$p,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:om,envmap_physical_pars_fragment:gm,envmap_vertex:am,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:Am,lightmap_pars_fragment:dm,lights_lambert_fragment:fm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:xm,lights_toon_pars_fragment:wm,lights_phong_fragment:Mm,lights_phong_pars_fragment:vm,lights_physical_fragment:ym,lights_physical_pars_fragment:_m,lights_fragment_begin:Em,lights_fragment_maps:Sm,lights_fragment_end:Cm,lightprobes_pars_fragment:Bm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Dm,logdepthbuf_vertex:Im,map_fragment:Rm,map_pars_fragment:Fm,map_particle_fragment:Pm,map_particle_pars_fragment:Um,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Qm,morphcolor_vertex:Om,morphnormal_vertex:km,morphtarget_pars_vertex:Gm,morphtarget_vertex:Hm,normal_fragment_begin:zm,normal_fragment_maps:Vm,normal_pars_fragment:Wm,normal_pars_vertex:Ym,normal_vertex:Jm,normalmap_pars_fragment:Km,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:jm,opaque_fragment:$m,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:Ag,skinning_vertex:dg,skinnormal_vertex:fg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:wg,transmission_pars_fragment:Mg,uv_pars_fragment:vg,uv_pars_vertex:yg,uv_vertex:_g,worldpos_vertex:Eg,background_vert:Sg,background_frag:Cg,backgroundCube_vert:Bg,backgroundCube_frag:bg,cube_vert:Tg,cube_frag:Dg,depth_vert:Ig,depth_frag:Rg,distance_vert:Fg,distance_frag:Pg,equirect_vert:Ug,equirect_frag:Lg,linedashed_vert:Ng,linedashed_frag:Qg,meshbasic_vert:Og,meshbasic_frag:kg,meshlambert_vert:Gg,meshlambert_frag:Hg,meshmatcap_vert:zg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Yg,meshphong_vert:Jg,meshphong_frag:Kg,meshphysical_vert:Xg,meshphysical_frag:qg,meshtoon_vert:Zg,meshtoon_frag:jg,points_vert:$g,points_frag:e0,shadow_vert:t0,shadow_frag:n0,sprite_vert:i0,sprite_frag:s0},Ro=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:fs});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===ms&&(t.minFilter=An),new or(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},jl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new or(1,10,null),this._boxMesh=new pt(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ri||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=GA(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kA(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=GA(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kA(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $l(i,e,t){return new Ro(i,{minFilter:ms,generateMipmaps:e,type:jn,colorSpace:as,depthBuffer:t})}function dr(i,e,t){return new Ft({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:$t,blending:fs,depthTest:!1,depthWrite:!1})}function kA(i){return dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function GA(i){return dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r0=256,HA=256,o0=512,Lh=class{constructor(e){this._cubeMapGenerator=new jl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Xl(6/r),16),r0),a=Math.min(2*o,HA),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=$l(o,!1,!1),n.texture.minFilter=An);let A=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=a0());let u=this._blurMaterial.uniforms;return u.envMap.value=A.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(A.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ri||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xl(s),HA),o0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function a0(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ve={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},gi={basic:{uniforms:Mn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Mn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Mn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Mn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Mn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Mn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Mn([ve.points,ve.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Mn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Mn([ve.common,ve.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Mn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Mn([ve.sprite,ve.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Mn([ve.common,ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Mn([ve.lights,ve.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};gi.physical={uniforms:Mn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var ql={r:0,b:0,g:0},l0=new st,ld=new je;ld.set(-1,0,0,0,1,0,0,0,1);function c0(i,e,t,n,s,r){let o=new Pe(0),a=s===!0?0:1,l,c,h=null,A=0,u=null,f=new WeakMap,g=null;function w(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let d=M.mapping;(d===Ri||d===Xi||d===vo||d===yo)&&_.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(_):M=e.get(M)}return M}function p(_){let M=_.background,d=f.get(_);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},f.set(_,d));let y=_.backgroundBlurriness;if(d.texture!==M||d.version!==M.pmremVersion||d.blurriness!==y){let T=M.image;if(!(T&&(M.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;g===null&&(g=new Lh(i)),d.renderTarget=g.fromTexture(M,y,d.renderTarget),d.texture!==M&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),M.addEventListener("dispose",d.onTextureDispose),d.texture=M),d.version=M.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function m(_){let M=!1,d=w(_);d===null?E(o,a):d&&d.isColor&&(E(d,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,M){let d=w(M);d&&d.isCubeTexture?(c===void 0&&(c=new pt(new Vi(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:xs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l0.makeRotationFromEuler(M.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ld),c.material.toneMapped=ut.getTransfer(d.colorSpace)!==vt,(h!==d||A!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,A=d.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new pt(new Ii(2,2),new Ft({name:"BackgroundMaterial",uniforms:xs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ut.getTransfer(d.colorSpace)!==vt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||A!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,A=d.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function E(_,M){_.getRGB(ql,Dh(i)),t.buffers.color.setClear(ql.r,ql.g,ql.b,M,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,E(o,a)},render:m,addToRenderList:v,dispose:x}}function h0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(P,N,D,F,k){let H=!1,G=A(P,F,D,N);r!==G&&(r=G,c(r.object)),H=f(P,F,D,k),H&&g(P,F,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(P,N,D,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function A(P,N,D,F){let k=F.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let G=P.isInstancedMesh===!0?P.id:0,Y=H[G];Y===void 0&&(Y={},H[G]=Y);let V=Y[D.id];V===void 0&&(V={},Y[D.id]=V);let q=V[k];return q===void 0&&(q=u(l()),V[k]=q),q}function u(P){let N=[],D=[],F=[];for(let k=0;k<t;k++)N[k]=0,D[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:F,object:P,attributes:{},index:null}}function f(P,N,D,F){let k=r.attributes,H=N.attributes,G=0,Y=D.getAttributes();for(let V in Y)if(Y[V].location>=0){let se=k[V],we=H[V];if(we===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(we=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(we=P.instanceColor)),se===void 0||se.attribute!==we||we&&se.data!==we.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(P,N,D,F){let k={},H=N.attributes,G=0,Y=D.getAttributes();for(let V in Y)if(Y[V].location>=0){let se=H[V];se===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(se=P.instanceColor));let we={};we.attribute=se,se&&se.data&&(we.data=se.data),k[V]=we,G++}r.attributes=k,r.attributesNum=G,r.index=F}function w(){let P=r.newAttributes;for(let N=0,D=P.length;N<D;N++)P[N]=0}function p(P){m(P,0)}function m(P,N){let D=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;D[P]=1,F[P]===0&&(i.enableVertexAttribArray(P),F[P]=1),k[P]!==N&&(i.vertexAttribDivisor(P,N),k[P]=N)}function v(){let P=r.newAttributes,N=r.enabledAttributes;for(let D=0,F=N.length;D<F;D++)N[D]!==P[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function E(P,N,D,F,k,H,G){G===!0?i.vertexAttribIPointer(P,N,D,k,H):i.vertexAttribPointer(P,N,D,F,k,H)}function x(P,N,D,F){w();let k=F.attributes,H=D.getAttributes(),G=N.defaultAttributeValues;for(let Y in H){let V=H[Y];if(V.location>=0){let q=k[Y];if(q===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let se=q.normalized,we=q.itemSize,ke=e.get(q);if(ke===void 0)continue;let Z=ke.buffer,me=ke.type,ye=ke.bytesPerElement,Te=me===i.INT||me===i.UNSIGNED_INT||q.gpuType===Al;if(q.isInterleavedBufferAttribute){let de=q.data,Ve=de.isInterleavedBuffer===!0?de.stride:de.itemSize,at=q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ye=0;Ye<V.locationSize;Ye++)m(V.location+Ye,de.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ye=0;Ye<V.locationSize;Ye++)p(V.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ye=0;Ye<V.locationSize;Ye++)E(V.location+Ye,we/V.locationSize,me,se,Ve*ye,(at+we/V.locationSize*Ye)*ye,Te)}else{if(q.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)m(V.location+de,q.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let de=0;de<V.locationSize;de++)p(V.location+de);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let de=0;de<V.locationSize;de++)E(V.location+de,we/V.locationSize,me,se,we*ye,we/V.locationSize*de*ye,Te)}}else if(G!==void 0){let se=G[Y];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(V.location,se);break;case 3:i.vertexAttrib3fv(V.location,se);break;case 4:i.vertexAttrib4fv(V.location,se);break;default:i.vertexAttrib1fv(V.location,se)}}}}v()}function _(){T();for(let P in n){let N=n[P];for(let D in N){let F=N[D];for(let k in F){let H=F[k];for(let G in H)h(H[G].object),delete H[G];delete F[k]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let D in N){let F=N[D];for(let k in F){let H=F[k];for(let G in H)h(H[G].object),delete H[G];delete F[k]}}delete n[P.id]}function d(P){for(let N in n){let D=n[N];for(let F in D){let k=D[F];if(k[P.id]===void 0)continue;let H=k[P.id];for(let G in H)h(H[G].object),delete H[G];delete k[P.id]}}}function y(P){for(let N in n){let D=n[N],F=P.isInstancedMesh===!0?P.id:0,k=D[F];if(k!==void 0){for(let H in k){let G=k[H];for(let Y in G)h(G[Y].object),delete G[Y];delete k[H]}delete D[F],Object.keys(D).length===0&&delete n[N]}}}function T(){B(),o=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:B,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:w,enableAttribute:p,disableUnusedAttributes:v}}function u0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function A0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==$n&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let y=d===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Tn&&d!==Qn&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let A=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&A===!1;t.reversedDepthBuffer===!0&&A===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&A===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:A,maxTextures:f,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:x,maxSamples:_,samples:M}}function d0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Pn,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(A,u){let f=A.length!==0||u||n!==0||s;return s=u,n=A.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(A,u){t=h(A,u,0)},this.setState=function(A,u,f){let g=A.clippingPlanes,w=A.clipIntersection,p=A.clipShadows,m=i.get(A);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,E=v*4,x=m.clippingState||null;l.value=x,x=h(g,u,E,f);for(let _=0;_!==E;++_)x[_]=t[_];m.clippingState=x,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(A,u,f,g){let w=A!==null?A.length:0,p=null;if(w!==0){if(p=l.value,g!==!0||p===null){let m=f+w*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,x=f;E!==w;++E,x+=4)o.copy(A[E]).applyMatrix4(v,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,p}}var zA=256,f0=3,p0=20,cd=256,hd=16,m0=3,g0=new L,x0=new Pe,Ar=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=g0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let A=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(x0));let p=new or(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=A,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=w,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zA,Xl(e))}_fromTexture(e,t){e.mapping===Ri||e.mapping===Xi?this._setSize(e.image.length===0?zA:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$l(e,!1,!1),n=Math.log2(e)-f0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$l(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=w0(),this._integrationMaterial=M0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-m0)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(cd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=v0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function w0(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cd}u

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
	`)}function M0(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function v0(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p0}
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
	`)}function y0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===vo||f===yo)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let w=new Ro(g.height);return w.fromEquirectangularTexture(i,u),e.set(u,w),u.addEventListener("dispose",c),a(w.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===vo||f===yo,w=f===Ri||f===Xi;if(g||w){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ar(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||w&&v&&l(v)?(n===null&&(n=new Ar(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===vo?u.mapping=Ri:f===yo&&(u.mapping=Xi),u}function l(u){let f=0,g=6;for(let w=0;w<g;w++)u[w]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function A(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:A}}function _0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function E0(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let w=r.get(g);w&&(e.remove(w),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,w){return s[w.id]!==void 0||(w.addEventListener("dispose",a),s[w.id]=new WeakRef(w),o.register(w,w.id,w),t.memory.geometries++),w}function h(g){let w=g.attributes;for(let p in w)e.update(w[p],i.ARRAY_BUFFER)}function A(g){let w=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=w!==null?w.count:p.count-1,E=p.count>=65535?Jr:Yr,x=new E(Math.ceil(v/3)*6,1),_=x.array;if(w!==null){let d=w.array;m=w.version;for(let y=0,T=0;y<v;y+=3){let B=d[y+0],P=d[y+1],N=d[y+2];_[T++]=B,_[T++]=P,_[T++]=P,_[T++]=N,_[T++]=N,_[T++]=B}}else{m=p.version;for(let d=0,y=0;d<v;d+=3){let T=d+0,B=d+1,P=d+2;_[y++]=T,_[y++]=B,_[y++]=B,_[y++]=P,_[y++]=P,_[y++]=T}}x.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,x)}function u(g){let w=r.get(g);if(w){let p=g.index;p!==null&&w.version<p.version&&A(g)}else A(g);return r.get(g)}function f(){for(let g in s){let w=s[g].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function S0(i,e,t){let n;function s(A){n=A}let r,o;function a(A){r=A.type,o=A.bytesPerElement}function l(A,u){i.drawElements(n,u,r,A*o),t.update(u,n,1)}function c(A,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,A*o,f),t.update(u,n,f))}function h(A,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,A,0,f);let w=0;for(let p=0;p<f;p++)w+=u[p];t.update(w,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function C0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function B0(i,e,t){let n=new WeakMap,s=new yt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,A=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==A){let T=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),w===!0&&(E=3);let x=a.attributes.position.count*E,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*_*4*A),d=new Hr(M,x,_,A);d.type=Qn,d.needsUpdate=!0;let y=E*4;for(let B=0;B<A;B++){let P=p[B],N=m[B],D=v[B],F=x*_*4*B;for(let k=0;k<P.count;k++){let H=k*y;f===!0&&(s.fromBufferAttribute(P,k),M[F+H+0]=s.x,M[F+H+1]=s.y,M[F+H+2]=s.z,M[F+H+3]=0),g===!0&&(s.fromBufferAttribute(N,k),M[F+H+4]=s.x,M[F+H+5]=s.y,M[F+H+6]=s.z,M[F+H+7]=0),w===!0&&(s.fromBufferAttribute(D,k),M[F+H+8]=s.x,M[F+H+9]=s.y,M[F+H+10]=s.z,M[F+H+11]=D.itemSize===4?s.w:1)}}u={count:A,texture:d,size:new pe(x,_)},n.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let w=0;w<c.length;w++)f+=c[w];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function b0(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,A=c.geometry,u=e.get(c,A);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var T0={[ah]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[dh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function D0(i,e,t,n,s,r){let o=new on(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dt;h.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let A=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pt(h,A),f=new As(-1,1,1,-1,0,1),g=null,w=null,p=!1,m,v=null,E=[],x=!1,_=performance.now();this.setSize=function(M,d){o.setSize(M,d),a!==null&&a.setSize(M,d),l!==null&&l.setSize(M,d);for(let y=0;y<E.length;y++){let T=E[y];T.setSize&&T.setSize(M,d)}},this.setEffects=function(M){E=M,x=E.length>0&&E[0].isRenderPass===!0;let d=o.width,y=o.height;E.length>0&&a===null&&(a=new on(d,y,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new on(d,y,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&E.some(B=>B.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Di(d,y),r===!0&&(c.format=pi,c.type=gs)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let B=0;B<E.length;B++){let P=E[B];P.setSize&&P.setSize(d,y),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,d){if(p||M.toneMapping===fi&&E.length===0)return!1;if(v=d,d!==null){let y=d.width,T=d.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return x===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=fi,!0},this.hasRenderPass=function(){return x},this.end=function(M){M.toneMapping=m,p=!0;let d=performance.now(),y=(d-_)/1e3;_=d;let T=o,B=a;for(let P=0;P<E.length;P++){let N=E[P];N.enabled!==!1&&(N.render(M,B,T,y),N.needsSwap!==!1&&(T=B,B=B===a?l:a))}if(g!==M.outputColorSpace||w!==M.toneMapping){g=M.outputColorSpace,w=M.toneMapping,A.defines={},ut.getTransfer(g)===vt&&(A.defines.SRGB_TRANSFER="");let P=T0[w];P&&(A.defines[P]=""),A.needsUpdate=!0}A.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(v),M.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),A.dispose()}}var ud=new wn,Ad=new Di(1,1),dd=new jr(1),fd=new Hr,pd=new Ha,md=new qr,VA=[],WA=[],YA=new Float32Array(16),JA=new Float32Array(9),KA=new Float32Array(4);function fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=VA[s];if(r===void 0&&(r=new Float32Array(s),VA[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=WA[e];t===void 0&&(t=new Int32Array(e),WA[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function R0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function U0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;KA.set(n),i.uniformMatrix2fv(this.addr,!1,KA),tn(t,n)}}function L0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;JA.set(n),i.uniformMatrix3fv(this.addr,!1,JA),tn(t,n)}}function N0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;YA.set(n),i.uniformMatrix4fv(this.addr,!1,YA),tn(t,n)}}function Q0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function H0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function nc(i){return i.version===0&&(i.compareFunction=Sh,i.needsUpdate=!0),i}function Y0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nc(Ad):r=ud,t.setTexture2D(e||r,s)}function J0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pd,s)}function K0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nc(dd):r=md,t.setTextureCube(e||r,s)}function X0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fd,s)}function q0(i){switch(i){case 5126:return I0;case 35664:return R0;case 35665:return F0;case 35666:return P0;case 35674:return U0;case 35675:return L0;case 35676:return N0;case 5124:case 35670:return Q0;case 35667:case 35671:return O0;case 35668:case 35672:return k0;case 35669:case 35673:return G0;case 5125:return H0;case 36294:return z0;case 36295:return V0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return X0}}function Z0(i,e){i.uniform1fv(this.addr,e)}function j0(i,e){let t=fr(e,this.size,2);i.uniform2fv(this.addr,t)}function $0(i,e){let t=fr(e,this.size,3);i.uniform3fv(this.addr,t)}function ex(i,e){let t=fr(e,this.size,4);i.uniform4fv(this.addr,t)}function tx(i,e){let t=fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nx(i,e){let t=fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ix(i,e){let t=fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sx(i,e){i.uniform1iv(this.addr,e)}function rx(i,e){i.uniform2iv(this.addr,e)}function ox(i,e){i.uniform3iv(this.addr,e)}function ax(i,e){i.uniform4iv(this.addr,e)}function lx(i,e){i.uniform1uiv(this.addr,e)}function cx(i,e){i.uniform2uiv(this.addr,e)}function hx(i,e){i.uniform3uiv(this.addr,e)}function ux(i,e){i.uniform4uiv(this.addr,e)}function Ax(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nc(Ad):o=ud;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function dx(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pd,r[o])}function fx(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nc(dd):o=md;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function px(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fd,r[o])}function mx(i){switch(i){case 5126:return Z0;case 35664:return j0;case 35665:return $0;case 35666:return ex;case 35674:return tx;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return px}}var Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=q0(t.type)}},Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mx(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function XA(i,e){i.seq.push(e),i.map[e.id]=e}function gx(i,e,t){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),o=Ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){XA(t,c===void 0?new Nh(a,i,e):new Qh(a,i,e));break}else{let A=t.map[a];A===void 0&&(A=new Oh(a),XA(t,A)),t=A}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);gx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function qA(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xx=37297,wx=0;function Mx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ZA=new je;function vx(i){ut._getMatrix(ZA,ut.workingColorSpace,i);let e=`mat3( ${ZA.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jA(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Mx(i.getShaderSource(e),a)}else return r}function yx(i,e){let t=vx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _x={[ah]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[hh]:"ACESFilmic",[Ah]:"AgX",[dh]:"Neutral",[uh]:"Custom"};function Ex(i,e){let t=_x[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zl=new L;function Sx(){ut.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),e=Zl.y.toFixed(4),t=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function Bx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Io(i){return i!==""}function $A(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ed(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(Tx,Dx)}function Dx(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kh(t)}var Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(Ix,Rx)}function Rx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Fx={[ds]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function Px(i){return Fx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ux={[Xi]:"ENVMAP_MODE_REFRACTION"};function Lx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ux[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nx={[hl]:"ENVMAP_BLENDING_MULTIPLY",[mA]:"ENVMAP_BLENDING_MIX",[gA]:"ENVMAP_BLENDING_ADD"};function Qx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ox(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Px(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lx(t),A=Qx(t),u=Cx(t),f=Bx(r),g=s.createProgram(),w,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),w.length>0&&(w+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),p.length>0&&(p+=`
`)):(w=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),p=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+A:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?et.tonemapping_pars_fragment:"",t.toneMapping!==fi?Ex("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,yx("linearToOutputTexel",t.outputColorSpace),Sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),o=kh(o),o=$A(o,t),o=ed(o,t),a=kh(a),a=$A(a,t),a=ed(a,t),o=td(o),a=td(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,p=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+w+o,E=m+p+a,x=qA(s,s.VERTEX_SHADER,v),_=qA(s,s.FRAGMENT_SHADER,E);s.attachShader(g,x),s.attachShader(g,_),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(B){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(_)||"",F=P.trim(),k=N.trim(),H=D.trim(),G=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,_);else{let V=jA(s,x,"vertex"),q=jA(s,_,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+F+`
`+V+`
`+q)}else F!==""?qe("WebGLProgram: Program Info Log:",F):(k===""||H==="")&&(Y=!1);Y&&(B.diagnostics={runnable:G,programLog:F,vertexShader:{log:k,prefix:w},fragmentShader:{log:H,prefix:p}})}s.deleteShader(x),s.deleteShader(_),d=new ur(s,g),y=bx(s,g)}let d;this.getUniforms=function(){return d===void 0&&M(this),d};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,xx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=_,this}var kx=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function Gx(i){return i===qi||i===Bo||i===bo}function Hx(i,e,t,n,s,r){let o=new zr,a=new Gh,l=new Set,c=[],h=new Map,A=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return l.add(d),d===0?"uv":`uv${d}`}function g(d,y,T,B,P,N){let D=B.fog,F=P.geometry,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?B.environment:null,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,G=e.get(d.envMap||k,H),Y=u[d.type],V=n.precision;d.precision!==null&&(V=n.getMaxPrecision(d.precision),V!==d.precision&&qe("WebGLProgram.getParameters:",d.precision,"not supported, using",V,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,se=q!==void 0?q.length:0,we=0;F.morphAttributes.position!==void 0&&(we=1),F.morphAttributes.normal!==void 0&&(we=2),F.morphAttributes.color!==void 0&&(we=3);let ke,Z,me,ye;if(Y){let ae=gi[Y];ke=ae.vertexShader,Z=ae.fragmentShader}else{ke=d.vertexShader,Z=d.fragmentShader;let ae=a.getVertexShaderStage(d),Ce=a.getFragmentShaderStage(d);a.update(d,ae,Ce),me=ae.id,ye=Ce.id}let Te=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ve=P.isInstancedMesh===!0,at=P.isBatchedMesh===!0,Ye=!!d.map,lt=!!d.matcap,Bt=!!G,tt=Bt&&G.isPMREMTexture===!0,Zt=!!d.aoMap,Pt=!!d.lightMap,Cn=!!d.bumpMap&&d.wireframe===!1,ce=!!d.normalMap,Re=!!d.displacementMap,Ge=!!d.emissiveMap,Ue=!!d.metalnessMap,Ne=!!d.roughnessMap,Je=d.anisotropy>0,U=d.clearcoat>0,$e=d.diffuseRoughness>0,Fe=d.dispersion>0,Be=d.retroreflectivity>0,ne=d.iridescence>0,xt=d.sheen>0,Qe=d.transmission>0,We=Je&&!!d.anisotropyMap,b=U&&!!d.clearcoatMap,S=U&&!!d.clearcoatNormalMap,O=U&&!!d.clearcoatRoughnessMap,j=$e&&!!d.diffuseRoughnessMap,X=ne&&!!d.iridescenceMap,oe=ne&&!!d.iridescenceThicknessMap,re=xt&&!!d.sheenColorMap,$=xt&&!!d.sheenRoughnessMap,ee=!!d.specularMap,ue=!!d.specularColorMap,be=!!d.specularIntensityMap,R=Qe&&!!d.transmissionMap,te=Qe&&!!d.thicknessMap,ie=!!d.gradientMap,le=!!d.alphaMap,fe=d.alphaTest>0,Me=!!d.alphaHash,he=!!d.extensions,J=fi;d.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(J=i.toneMapping);let _e=tt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ae={shaderID:Y,shaderType:d.type,shaderName:d.name,vertexShader:ke,fragmentShader:Z,defines:d.defines,customVertexShaderID:me,customFragmentShaderID:ye,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:V,batching:at,batchingColor:at&&P._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&P.instanceColor!==null,instancingMorph:Ve&&P.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ye,matcap:lt,envMap:Bt,envMapMode:Bt&&G.mapping,envMapPMREM:tt,envMapMaxLod:tt?_e.length-1:null,envMapSize:tt?_e[0].width:null,aoMap:Zt,lightMap:Pt,bumpMap:Cn,normalMap:ce,displacementMap:Re,emissiveMap:Ge,normalMapObjectSpace:ce&&d.normalMapType===MA,normalMapTangentSpace:ce&&d.normalMapType===To,packedNormalMap:ce&&d.normalMapType===To&&Gx(d.normalMap.format),metalnessMap:Ue,roughnessMap:Ne,anisotropy:Je,anisotropyMap:We,clearcoat:U,clearcoatMap:b,clearcoatNormalMap:S,clearcoatRoughnessMap:O,diffuseRoughness:$e,diffuseRoughnessMap:j,dispersion:Fe,retroreflection:Be,iridescence:ne,iridescenceMap:X,iridescenceThicknessMap:oe,sheen:xt,sheenColorMap:re,sheenRoughnessMap:$,specularMap:ee,specularColorMap:ue,specularIntensityMap:be,transmission:Qe,transmissionMap:R,thicknessMap:te,gradientMap:ie,opaque:d.transparent===!1&&d.blending===lr&&d.alphaToCoverage===!1,alphaMap:le,alphaTest:fe,alphaHash:Me,combine:d.combine,mapUv:Ye&&f(d.map.channel),aoMapUv:Zt&&f(d.aoMap.channel),lightMapUv:Pt&&f(d.lightMap.channel),bumpMapUv:Cn&&f(d.bumpMap.channel),normalMapUv:ce&&f(d.normalMap.channel),displacementMapUv:Re&&f(d.displacementMap.channel),emissiveMapUv:Ge&&f(d.emissiveMap.channel),metalnessMapUv:Ue&&f(d.metalnessMap.channel),roughnessMapUv:Ne&&f(d.roughnessMap.channel),anisotropyMapUv:We&&f(d.anisotropyMap.channel),clearcoatMapUv:b&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:X&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:re&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(d.sheenRoughnessMap.channel),specularMapUv:ee&&f(d.specularMap.channel),specularColorMapUv:ue&&f(d.specularColorMap.channel),specularIntensityMapUv:be&&f(d.specularIntensityMap.channel),transmissionMapUv:R&&f(d.transmissionMap.channel),thicknessMapUv:te&&f(d.thicknessMap.channel),alphaMapUv:le&&f(d.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ce||Je),vertexNormals:!!F.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Ye||le),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||F.attributes.normal===void 0&&ce===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:de,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:we,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ae=>ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:J,decodeVideoTexture:Ye&&d.map.isVideoTexture===!0&&ut.getTransfer(d.map.colorSpace)===vt,decodeVideoTextureEmissive:Ge&&d.emissiveMap.isVideoTexture===!0&&ut.getTransfer(d.emissiveMap.colorSpace)===vt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===St,flipSided:d.side===$t,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:he&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&d.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function w(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let T in d.defines)y.push(T),y.push(d.defines[T]);return d.isRawShaderMaterial===!1&&(p(y,d),m(y,d)),y.push(d.customProgramCacheKey),y.join()}function p(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function m(d,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function v(d){let y=u[d.type],T;if(y){let B=gi[y];T=NA.clone(B.uniforms)}else T=d.uniforms;return T}function E(d,y){let T=h.get(y);return T!==void 0?++T.usedTimes:(T=new Ox(i,y,d,s),c.push(T),h.set(y,T)),T}function x(d){if(--d.usedTimes===0){let y=c.indexOf(d);c[y]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function _(d){a.remove(d)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:v,acquireProgram:E,releaseProgram:x,releaseShaderCache:_,programs:c,dispose:M}}function zx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,w,p,m){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:w,renderOrder:u.renderOrder,z:p,group:m},i[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=o(u),v.groupOrder=w,v.renderOrder=u.renderOrder,v.z=p,v.group=m),e++,v}function l(u,f,g,w,p,m,v){v.reversedDepth===!0&&(p=-p);let E=a(u,f,g,w,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,f,g,w,p,m){let v=a(u,f,g,w,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||Vx),n.length>1&&n.sort(f||id),s.length>1&&s.sort(f||id)}function A(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:A,sort:h}}function Wx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new sd,i.set(n,[o])):s>=r.length?(o=new sd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Pe};break;case"SpotLight":t={position:new L,direction:new L,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Kx=0;function Xx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qx(i){let e=new Yx,t=Jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new st,o=new st;function a(c){let h=0,A=0,u=0,f=0,g=0,w=0,p=0,m=0,v=0,E=0,x=0,_=0,M=0,d=0,y=0,T=0;c.sort(Xx);for(let P=0,N=c.length;P<N;P++){let D=c[P],F=D.color,k=D.intensity,H=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===qi?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*k,A+=F.g*k,u+=F.b*k;else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,q=t.get(D);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=G;let se=V.getViewportCount();for(let we=0;we<se;we++)n.sunShadowMatrix[w+we]=V.getMatrix(we),n.sunShadowCascade[w+we]=V._cascadeData[we];w+=se,g++}n.sun[f]=Y,f++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,q=t.get(D);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=D.shadow.matrix,_++}n.directional[p]=Y,p++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(F).multiplyScalar(k),Y.distance=H,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[v]=Y;let V=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,V.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[v]=V.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=G,d++}v++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(F).multiplyScalar(k),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=Y,E++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let V=D.shadow,q=t.get(D);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=D.shadow.matrix,M++}n.point[m]=Y,m++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(k),Y.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[x]=Y,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=A,n.ambient[2]=u;let B=n.hash;(B.sunLength!==f||B.directionalLength!==p||B.pointLength!==m||B.spotLength!==v||B.rectAreaLength!==E||B.hemiLength!==x||B.numSunShadows!==g||B.numDirectionalShadows!==_||B.numPointShadows!==M||B.numSpotShadows!==d||B.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-T,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=T,B.sunLength=f,B.directionalLength=p,B.pointLength=m,B.spotLength=v,B.rectAreaLength=E,B.hemiLength=x,B.numSunShadows=g,B.numDirectionalShadows=_,B.numPointShadows=M,B.numSpotShadows=d,B.numSpotMaps=y,n.version=Kx++)}function l(c,h){let A=0,u=0,f=0,g=0,w=0,p=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let x=c[v];if(x.isSunLight){let _=n.sun[A];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),A++}else if(x.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(x.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let _=n.rectArea[w];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),w++}else if(x.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function rd(i){let e=new qx(i),t=[],n=[],s=[];function r(A){h.camera=A,t.length=0,n.length=0,s.length=0}function o(A){A.isLightProbeGrid?s.push(A):t.push(A)}function a(A){n.push(A)}function l(){e.setup(t),s.sort((A,u)=>A.priority-u.priority||A.id-u.id)}function c(A){e.setupView(t,A)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Zx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new rd(i),e.set(s,[a])):r>=o.length?(a=new rd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`,ew=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],tw=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],od=new st,Do=new L,Uh=new L;function nw(i,e,t){let n=new zi,s=new pe,r=new pe,o=new yt,a=new sr,l=new Xa,c={},h=t.maxTextureSize,A={[Ai]:$t,[$t]:Ai,[St]:St},u=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:jx,fragmentShader:$x}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new dt;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new pt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let m=this.type;this.render=function(M,d,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===$u&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let T=i.getRenderTarget(),B=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(fs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=m!==this.type;D&&d.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=M.length;F<k;F++){let H=M[F],G=H.shadow;if(G===void 0){qe("WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Y=G.getFrameExtents();s.multiply(Y),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,G.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ar){if(H.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new on(s.x,s.y,{format:qi,type:jn,minFilter:An,magFilter:An,generateMipmaps:!1}),G.map.texture.name=H.name+".shadowMap",G.map.depthTexture=new Di(s.x,s.y,Qn),G.map.depthTexture.name=H.name+".shadowMapDepth",G.map.depthTexture.format=oi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt}else H.isPointLight?(G.map=new Ro(s.x),G.map.depthTexture=new jr(s.x,Zn)):(G.map=new on(s.x,s.y),G.map.depthTexture=new Di(s.x,s.y,Zn)),G.map.depthTexture.name=H.name+".shadowMap",G.map.depthTexture.format=oi,this.type===ds?(G.map.depthTexture.compareFunction=V?Eh:_h,G.map.depthTexture.minFilter=An,G.map.depthTexture.magFilter=An):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();H.isPointLight!==!0&&G.updateMatrices(H,y);let se=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let we=0;we<q;we++){let ke=G.getCamera(we);if(H.isPointLight){let Z=G.camera,me=G.matrix,ye=H.distance||Z.far;ye!==Z.far&&(Z.far=ye,Z.updateProjectionMatrix()),Do.setFromMatrixPosition(H.matrixWorld),Z.position.copy(Do),Uh.copy(Z.position),Uh.add(ew[we]),Z.up.copy(tw[we]),Z.lookAt(Uh),Z.updateMatrixWorld(),me.makeTranslation(-Do.x,-Do.y,-Do.z),od.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(od,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,we),i.clear();else{we===0&&(i.setRenderTarget(G.map),i.clear());let Z=G.getViewport(we);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(o)}n=G.getFrustum(we),x(d,y,ke,H,se,this.type)}G.isPointLightShadow!==!0&&this.type===ar&&v(G,y),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(T,B,P)};function v(M,d){let y=e.update(w);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new on(s.x,s.y,{format:qi,type:jn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(d,null,y,u,w,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(d,null,y,f,w,null)}function E(M,d,y,T){let B=null,P=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)B=P;else if(B=y.isPointLight===!0?l:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let N=B.uuid,D=d.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let k=F[D];k===void 0&&(k=B.clone(),F[D]=k,d.addEventListener("dispose",_)),B=k}if(B.visible=d.visible,B.wireframe=d.wireframe,T===ar?B.side=d.shadowSide!==null?d.shadowSide:d.side:B.side=d.shadowSide!==null?d.shadowSide:A[d.side],B.alphaMap=d.alphaMap,B.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,B.map=d.map,B.clipShadows=d.clipShadows,B.clippingPlanes=d.clippingPlanes,B.clipIntersection=d.clipIntersection,B.displacementMap=d.displacementMap,B.displacementScale=d.displacementScale,B.displacementBias=d.displacementBias,B.wireframeLinewidth=d.wireframeLinewidth,B.linewidth=d.linewidth,y.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let N=i.properties.get(B);N.light=y}return B}function x(M,d,y,T,B,P){if(M.visible===!1)return;if(M.layers.test(B)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===ar)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let F=e.update(M),k=M.material;if(Array.isArray(k)){let H=F.groups;for(let G=0,Y=H.length;G<Y;G++){let V=H[G],q=k[V.materialIndex];if(q&&q.visible){let se=E(M,q,T,P);M.onBeforeShadow(i,M,d,y,F,se,V),i.renderBufferDirect(y,null,F,se,M,V),M.onAfterShadow(i,M,d,y,F,se,V)}}}else if(k.visible){let H=E(M,k,T,P);M.onBeforeShadow(i,M,d,y,F,H,null),i.renderBufferDirect(y,null,F,H,M,null),M.onAfterShadow(i,M,d,y,F,H,null)}}let D=M.children;for(let F=0,k=D.length;F<k;F++)x(D[F],d,y,T,B,P)}function _(M){M.target.removeEventListener("dispose",_);for(let y in c){let T=c[y],B=M.target.uuid;B in T&&(T[B].dispose(),delete T[B])}}}function iw(i,e){function t(){let R=!1,te=new yt,ie=null,le=new yt(0,0,0,0);return{setMask:function(fe){ie!==fe&&!R&&(i.colorMask(fe,fe,fe,fe),ie=fe)},setLocked:function(fe){R=fe},setClear:function(fe,Me,he,J,_e){_e===!0&&(fe*=J,Me*=J,he*=J),te.set(fe,Me,he,J),le.equals(te)===!1&&(i.clearColor(fe,Me,he,J),le.copy(te))},reset:function(){R=!1,ie=null,le.set(-1,0,0,0)}}}function n(){let R=!1,te=!1,ie=null,le=null,fe=null;return{setReversed:function(Me){if(te!==Me){let he=e.get("EXT_clip_control");Me?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),te=Me;let J=fe;fe=null,this.setClear(J)}},getReversed:function(){return te},setTest:function(Me){Me?de(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(Me){ie!==Me&&!R&&(i.depthMask(Me),ie=Me)},setFunc:function(Me){if(te&&(Me=IA[Me]),le!==Me){switch(Me){case Da:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Me}},setLocked:function(Me){R=Me},setClear:function(Me){fe!==Me&&(fe=Me,te&&(Me=1-Me),i.clearDepth(Me))},reset:function(){R=!1,ie=null,le=null,fe=null,te=!1}}}function s(){let R=!1,te=null,ie=null,le=null,fe=null,Me=null,he=null,J=null,_e=null;return{setTest:function(Ae){R||(Ae?de(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(Ae){te!==Ae&&!R&&(i.stencilMask(Ae),te=Ae)},setFunc:function(Ae,ae,Ce){(ie!==Ae||le!==ae||fe!==Ce)&&(i.stencilFunc(Ae,ae,Ce),ie=Ae,le=ae,fe=Ce)},setOp:function(Ae,ae,Ce){(Me!==Ae||he!==ae||J!==Ce)&&(i.stencilOp(Ae,ae,Ce),Me=Ae,he=ae,J=Ce)},setLocked:function(Ae){R=Ae},setClear:function(Ae){_e!==Ae&&(i.clearStencil(Ae),_e=Ae)},reset:function(){R=!1,te=null,ie=null,le=null,fe=null,Me=null,he=null,J=null,_e=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},A={},u={},f=new WeakMap,g=[],w=null,p=!1,m=null,v=null,E=null,x=null,_=null,M=null,d=null,y=new Pe(0,0,0),T=0,B=!1,P=null,N=null,D=null,F=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Y=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=Y>=2);let q=null,se={},we=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),Z=new yt().fromArray(we),me=new yt().fromArray(ke);function ye(R,te,ie,le){let fe=new Uint8Array(4),Me=i.createTexture();i.bindTexture(R,Me),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<ie;he++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(te+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return Me}let Te={};Te[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(Ys),ce(!1),Re(ih),de(i.CULL_FACE),Pt(fs);function de(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Ve(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function at(R,te){return R===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===te&&u[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),u[i.DRAW_FRAMEBUFFER]=te,u[i.READ_FRAMEBUFFER]=te,!0):u[R]===te?!1:(i.bindFramebuffer(R,te),u[R]=te,!0)}function Ye(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),u[R]||null}function lt(R,te){let ie=g,le=!1;if(R){ie=f.get(te),ie===void 0&&(ie=[],f.set(te,ie));let fe=R.textures;if(ie.length!==fe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,he=fe.length;Me<he;Me++)ie[Me]=i.COLOR_ATTACHMENT0+Me;ie.length=fe.length,le=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,le=!0);le&&i.drawBuffers(ie)}function Bt(R){return w!==R?(i.useProgram(R),w=R,!0):!1}let tt={[ps]:i.FUNC_ADD,[eA]:i.FUNC_SUBTRACT,[tA]:i.FUNC_REVERSE_SUBTRACT};tt[nA]=i.MIN,tt[iA]=i.MAX;let Zt={[sA]:i.ZERO,[cl]:i.ONE,[rA]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[uA]:i.SRC_ALPHA_SATURATE,[cA]:i.DST_COLOR,[aA]:i.DST_ALPHA,[oA]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[hA]:i.ONE_MINUS_DST_COLOR,[lA]:i.ONE_MINUS_DST_ALPHA,[AA]:i.CONSTANT_COLOR,[dA]:i.ONE_MINUS_CONSTANT_COLOR,[fA]:i.CONSTANT_ALPHA,[pA]:i.ONE_MINUS_CONSTANT_ALPHA};function Pt(R,te,ie,le,fe,Me,he,J,_e,Ae){if(R===fs){p===!0&&(Ve(i.BLEND),p=!1);return}if(p===!1&&(de(i.BLEND),p=!0),R!==ll){if(R!==m||Ae!==B){if((v!==ps||_!==ps)&&(i.blendEquation(i.FUNC_ADD),v=ps,_=ps),Ae)switch(R){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",R);break}else switch(R){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",R);break}E=null,x=null,M=null,d=null,y.set(0,0,0),T=0,m=R,B=Ae}return}fe=fe||te,Me=Me||ie,he=he||le,(te!==v||fe!==_)&&(i.blendEquationSeparate(tt[te],tt[fe]),v=te,_=fe),(ie!==E||le!==x||Me!==M||he!==d)&&(i.blendFuncSeparate(Zt[ie],Zt[le],Zt[Me],Zt[he]),E=ie,x=le,M=Me,d=he),(J.equals(y)===!1||_e!==T)&&(i.blendColor(J.r,J.g,J.b,_e),y.copy(J),T=_e),m=R,B=!1}function Cn(R,te){R.side===St?Ve(i.CULL_FACE):de(i.CULL_FACE);let ie=R.side===$t;te&&(ie=!ie),ce(ie),R.blending===lr&&R.transparent===!1?Pt(fs):Pt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let le=R.stencilWrite;a.setTest(le),le&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ue(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(R){P!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),P=R)}function Re(R){R!==Zu?(de(i.CULL_FACE),R!==N&&(R===ih?i.cullFace(i.BACK):R===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),N=R}function Ge(R){R!==D&&(G&&i.lineWidth(R),D=R)}function Ue(R,te,ie){R?(de(i.POLYGON_OFFSET_FILL),(F!==te||k!==ie)&&(F=te,k=ie,o.getReversed()&&(te=-te,ie=-ie),i.polygonOffset(te,ie))):Ve(i.POLYGON_OFFSET_FILL)}function Ne(R){R?de(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function Je(R){R===void 0&&(R=i.TEXTURE0+H-1),q!==R&&(i.activeTexture(R),q=R)}function U(R,te,ie){ie===void 0&&(q===null?ie=i.TEXTURE0+H-1:ie=q);let le=se[ie];le===void 0&&(le={type:void 0,texture:void 0},se[ie]=le),(le.type!==R||le.texture!==te)&&(q!==ie&&(i.activeTexture(ie),q=ie),i.bindTexture(R,te||Te[R]),le.type=R,le.texture=te)}function $e(){let R=se[q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function Be(){try{i.compressedTexImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function ne(){try{i.texSubImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function xt(){try{i.texSubImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function b(){try{i.texStorage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function S(){try{i.texStorage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function O(){try{i.texImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function j(){try{i.texImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function X(R){return A[R]!==void 0?A[R]:i.getParameter(R)}function oe(R,te){A[R]!==te&&(i.pixelStorei(R,te),A[R]=te)}function re(R){Z.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function $(R){me.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),me.copy(R))}function ee(R,te){let ie=c.get(te);ie===void 0&&(ie=new WeakMap,c.set(te,ie));let le=ie.get(R);le===void 0&&(le=i.getUniformBlockIndex(te,R.name),i.uniformBlockBinding(te,le,le),ie.set(R,le))}function ue(R,te,ie){let fe=c.get(te).get(R);l[fe]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,ie),l[fe]=ie)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},A={},q=null,se={},u={},l={},f=new WeakMap,g=[],w=null,p=!1,m=null,v=null,E=null,x=null,_=null,M=null,d=null,y=new Pe(0,0,0),T=0,B=!1,P=null,N=null,D=null,F=null,k=null,Z.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ve,bindFramebuffer:at,getBoundFramebuffer:Ye,drawBuffers:lt,useProgram:Bt,setBlending:Pt,setMaterial:Cn,setFlipSided:ce,setCullFace:Re,setLineWidth:Ge,setPolygonOffset:Ue,setScissorTest:Ne,activeTexture:Je,bindTexture:U,unbindTexture:$e,compressedTexImage2D:Fe,compressedTexImage3D:Be,texImage2D:O,texImage3D:j,pixelStorei:oe,getParameter:X,updateUBOMapping:ee,uniformBlockBinding:ue,texStorage2D:b,texStorage3D:S,texSubImage2D:ne,texSubImage3D:xt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:We,scissor:re,viewport:$,reset:be}}function sw(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,A=new Set,u,f=new WeakMap,g=new Set,w=new FinalizationRegistry(b=>g.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,S){return p?new OffscreenCanvas(b,S):Xs("canvas")}function v(b,S,O){let j=1,X=We(b);if((X.width>O||X.height>O)&&(j=O/Math.max(X.width,X.height)),j<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let oe=Math.floor(j*X.width),re=Math.floor(j*X.height);u===void 0&&(u=m(oe,re));let $=S?m(oe,re):u;return $.width=oe,$.height=re,$.getContext("2d").drawImage(b,0,0,oe,re),qe("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+oe+"x"+re+")."),$}else return"data"in b&&qe("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),b;return b}function E(b){return b.type===Qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function x(b){i.generateMipmap(b)}function _(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(b,S,O,j,X,oe=!1){if(b!==null){if(i[b]!==void 0)return i[b];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let re;j&&(re=e.get("EXT_texture_norm16"),re||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8),O===i.UNSIGNED_SHORT&&re&&($=re.R16_EXT),O===i.SHORT&&re&&($=re.R16_SNORM_EXT)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),S===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8),O===i.UNSIGNED_SHORT&&re&&($=re.RG16_EXT),O===i.SHORT&&re&&($=re.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),S===i.RGB&&(O===i.UNSIGNED_SHORT&&re&&($=re.RGB16_EXT),O===i.SHORT&&re&&($=re.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){let ee=oe?Gr:ut.getTransfer(X);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=ee===vt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&re&&($=re.RGBA16_EXT),O===i.SHORT&&re&&($=re.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function d(b,S){let O;return b?S===null||S===Zn||S===gs?O=i.DEPTH24_STENCIL8:S===Qn?O=i.DEPTH32F_STENCIL8:S===cr&&(O=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zn||S===gs?O=i.DEPTH_COMPONENT24:S===Qn?O=i.DEPTH_COMPONENT32F:S===cr&&(O=i.DEPTH_COMPONENT16),O}function y(b,S){return E(b)===!0||b.isFramebufferTexture&&b.minFilter!==Qt&&b.minFilter!==An?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function T(b){let S=new WeakRef(b);n.get(b).__ref=S,g.add(S),w.register(b,S,S)}function B(b){let S=n.get(b).__ref;S!==void 0&&(g.delete(S),w.unregister(S))}function P(b){D(b.target)}function N(b){F(b.target)}function D(b){b.removeEventListener("dispose",P),B(b),H(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&A.delete(b)}function F(b){b.removeEventListener("dispose",N),B(b),Y(b)}function k(){for(let b of g){let S=b.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):D(S))}g.clear(),A.clear()}function H(b){let S=n.get(b);if(S.__webglInit===void 0)return;let O=b.source,j=f.get(O);if(j){let X=j[S.__cacheKey];X.usedTimes--,X.usedTimes===0&&G(b),Object.keys(j).length===0&&f.delete(O)}n.remove(b)}function G(b){let S=n.get(b);i.deleteTexture(S.__webglTexture);let O=b.source,j=f.get(O);delete j[S.__cacheKey],o.memory.textures--}function Y(b){let S=n.get(b);S.__depthDisposeCallback&&S.__depthDisposeCallback();let O=b.depthTexture;if(O&&O.renderTarget===b&&D(O),b.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(S.__webglFramebuffer[X]))for(let oe=0;oe<S.__webglFramebuffer[X].length;oe++)i.deleteFramebuffer(S.__webglFramebuffer[X][oe]);else i.deleteFramebuffer(S.__webglFramebuffer[X]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[X])}else{if(Array.isArray(S.__webglFramebuffer))for(let X=0;X<S.__webglFramebuffer.length;X++)i.deleteFramebuffer(S.__webglFramebuffer[X]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let X=0;X<S.__webglColorRenderbuffer.length;X++)S.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[X]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let j=b.textures;for(let X=0,oe=j.length;X<oe;X++){let re=n.get(j[X]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(j[X])}n.remove(b)}let V=0;function q(){V=0}function se(){return V}function we(b){V=b}function ke(){let b=V;return b>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,b}function Z(b){let S=[];return S.push(b.wrapS),S.push(b.wrapT),S.push(b.wrapR||0),S.push(b.magFilter),S.push(b.minFilter),S.push(b.anisotropy),S.push(b.internalFormat),S.push(b.format),S.push(b.type),S.push(b.generateMipmaps),S.push(b.mipmapsAutoUpdate),S.push(b.premultiplyAlpha),S.push(b.flipY),S.push(b.unpackAlignment),S.push(b.colorSpace),S.join()}function me(b,S){let O=n.get(b);if(b.isVideoTexture&&xt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&O.__version!==b.version){let j=b.image;if(j===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(O,b,S);return}}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function ye(b,S){let O=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){Pt(O,b,S);return}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function Te(b,S){let O=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){Pt(O,b,S);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function de(b,S){let O=n.get(b);if(b.version>0&&O.__version!==b.version){Cn(O,b,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}let Ve={[Js]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},at={[Qt]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[ph]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[xA]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},Ye={[yA]:i.NEVER,[Sh]:i.ALWAYS,[_A]:i.LESS,[_h]:i.LEQUAL,[EA]:i.EQUAL,[Eh]:i.GEQUAL,[SA]:i.GREATER,[CA]:i.NOTEQUAL};function lt(b,S){let O=S.magFilter,j=S.minFilter;if(S.type===Qn&&S.format!==oi&&S.format!==pi&&e.has("OES_texture_float_linear")===!1&&((O!==Qt||j!==Qt&&j!==ul)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Qt,j=j!==Qt&&j!==An&&S.mipmaps.length>0?ul:Qt),i.texParameteri(b,i.TEXTURE_WRAP_S,Ve[S.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Ve[S.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Ve[S.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,at[O]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,at[j]),S.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Ye[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qt||S.minFilter!==ph&&S.minFilter!==ms||S.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Bt(b,S){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",P),T(S));let j=S.source,X=f.get(j);X===void 0&&(X={},f.set(j,X));let oe=Z(S);if(oe!==b.__cacheKey){X[oe]===void 0&&(X[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),X[oe].usedTimes++;let re=X[b.__cacheKey];re!==void 0&&(X[b.__cacheKey].usedTimes--,re.usedTimes===0&&G(S)),b.__cacheKey=oe,b.__webglTexture=X[oe].texture}return O}function tt(b,S,O){return Math.floor(Math.floor(b/O)/S)}function Zt(b,S,O,j){let oe=b.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,O,j,S.data);else{oe.sort((be,R)=>be.start-R.start);let re=0;for(let be=1;be<oe.length;be++){let R=oe[re],te=oe[be],ie=R.start+R.count,le=tt(te.start,S.width,4),fe=tt(R.start,S.width,4);te.start<=ie+1&&le===fe&&tt(te.start+te.count-1,S.width,4)===le?R.count=Math.max(R.count,te.start+te.count-R.start):(++re,oe[re]=te)}oe.length=re+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let be=0,R=oe.length;be<R;be++){let te=oe[be],ie=Math.floor(te.start/4),le=Math.ceil(te.count/4),fe=ie%S.width,Me=Math.floor(ie/S.width),he=le,J=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,fe,Me,he,J,O,j,S.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function Pt(b,S,O){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);let X=Bt(b,S),oe=S.source;t.bindTexture(j,b.__webglTexture,i.TEXTURE0+O);let re=n.get(oe);if(oe.version!==re.__version||X===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let J=ut.getPrimaries(ut.workingColorSpace),_e=S.colorSpace===On?null:ut.getPrimaries(S.colorSpace),Ae=S.colorSpace===On||J===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ee=v(S.image,!1,s.maxTextureSize);ee=Qe(S,ee);let ue=r.convert(S.format,S.colorSpace),be=r.convert(S.type),R=M(S.internalFormat,ue,be,S.normalized,S.colorSpace,S.isVideoTexture);lt(j,S);let te,ie=S.mipmaps,le=S.isVideoTexture!==!0,fe=re.__version===void 0||X===!0,Me=oe.dataReady,he=y(S,ee);if(S.isDepthTexture)R=d(S.format===pi,S.type),fe&&(le?t.texStorage2D(i.TEXTURE_2D,1,R,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,R,ee.width,ee.height,0,ue,be,null));else if(S.isDataTexture)if(ie.length>0){le&&fe&&t.texStorage2D(i.TEXTURE_2D,he,R,ie[0].width,ie[0].height);for(let J=0,_e=ie.length;J<_e;J++)te=ie[J],le?Me&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,te.width,te.height,ue,be,te.data):t.texImage2D(i.TEXTURE_2D,J,R,te.width,te.height,0,ue,be,te.data);S.generateMipmaps=!1}else le?(fe&&t.texStorage2D(i.TEXTURE_2D,he,R,ee.width,ee.height),Me&&Zt(S,ee,ue,be)):t.texImage2D(i.TEXTURE_2D,0,R,ee.width,ee.height,0,ue,be,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){le&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,R,ie[0].width,ie[0].height,ee.depth);for(let J=0,_e=ie.length;J<_e;J++)if(te=ie[J],S.format!==$n)if(ue!==null)if(le){if(Me)if(S.layerUpdates.size>0){let Ae=Fh(te.width,te.height,S.format,S.type);for(let ae of S.layerUpdates){let Ce=te.data.subarray(ae*Ae/te.data.BYTES_PER_ELEMENT,(ae+1)*Ae/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,ae,te.width,te.height,1,ue,Ce)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,te.width,te.height,ee.depth,ue,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,R,te.width,te.height,ee.depth,0,te.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,te.width,te.height,ee.depth,ue,be,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,R,te.width,te.height,ee.depth,0,ue,be,te.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{le&&fe&&t.texStorage2D(i.TEXTURE_2D,he,R,ie[0].width,ie[0].height);for(let J=0,_e=ie.length;J<_e;J++)te=ie[J],S.format!==$n?ue!==null?le?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,te.width,te.height,ue,te.data):t.compressedTexImage2D(i.TEXTURE_2D,J,R,te.width,te.height,0,te.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Me&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,te.width,te.height,ue,be,te.data):t.texImage2D(i.TEXTURE_2D,J,R,te.width,te.height,0,ue,be,te.data)}else if(S.isDataArrayTexture)if(le){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,R,ee.width,ee.height,ee.depth),Me)if(S.layerUpdates.size>0){let J=Fh(ee.width,ee.height,S.format,S.type);for(let _e of S.layerUpdates){let Ae=ee.data.subarray(_e*J/ee.data.BYTES_PER_ELEMENT,(_e+1)*J/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,ee.width,ee.height,1,ue,be,Ae)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,be,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,R,ee.width,ee.height,ee.depth,0,ue,be,ee.data);else if(S.isData3DTexture)le?(fe&&t.texStorage3D(i.TEXTURE_3D,he,R,ee.width,ee.height,ee.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,be,ee.data)):t.texImage3D(i.TEXTURE_3D,0,R,ee.width,ee.height,ee.depth,0,ue,be,ee.data);else if(S.isFramebufferTexture){if(fe)if(le)t.texStorage2D(i.TEXTURE_2D,he,R,ee.width,ee.height);else{let J=ee.width,_e=ee.height;for(let Ae=0;Ae<he;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,R,J,_e,0,ue,be,null),J>>=1,_e>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let J=i.canvas;if(J.getAttribute("content")!=="drawable"&&J.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==J){J.appendChild(ee),A.add(S),J.onpaint=Ce=>{let gt=Ce.changedElements;for(let He of A)gt.includes(He.image)&&(He.needsUpdate=!0)},J.requestPaint();return}let _e;try{_e=J.getElementImageDefaultSize(ee)}catch(Ce){if(Ce.name!=="InvalidStateError")throw Ce;J.requestPaint();return}let Ae=Math.ceil(_e.width),ae=Math.ceil(_e.height);if(Ae===0||ae===0)return;(fe||b.__width!==Ae||b.__height!==ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ae,ae,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Ae,b.__height=ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:Ae,height:ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(le&&fe){let J=We(ie[0]);t.texStorage2D(i.TEXTURE_2D,he,R,J.width,J.height)}for(let J=0,_e=ie.length;J<_e;J++)te=ie[J],le?Me&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,ue,be,te):t.texImage2D(i.TEXTURE_2D,J,R,ue,be,te);S.generateMipmaps=!1}else if(le){if(fe){let J=We(ee);t.texStorage2D(i.TEXTURE_2D,he,R,J.width,J.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,be,ee)}else t.texImage2D(i.TEXTURE_2D,0,R,ue,be,ee);E(S)&&S.mipmapsAutoUpdate===!0&&x(j),re.__version=oe.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function Cn(b,S,O){if(S.image.length!==6)return;let j=Bt(b,S),X=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);let oe=n.get(X);if(X.version!==oe.__version||j===!0){t.activeTexture(i.TEXTURE0+O);let re=ut.getPrimaries(ut.workingColorSpace),$=S.colorSpace===On?null:ut.getPrimaries(S.colorSpace),ee=S.colorSpace===On||re===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=S.isCompressedTexture||S.image[0].isCompressedTexture,be=S.image[0]&&S.image[0].isDataTexture,R=[];for(let ae=0;ae<6;ae++)!ue&&!be?R[ae]=v(S.image[ae],!0,s.maxCubemapSize):R[ae]=be?S.image[ae].image:S.image[ae],R[ae]=Qe(S,R[ae]);let te=R[0],ie=r.convert(S.format,S.colorSpace),le=r.convert(S.type),fe=M(S.internalFormat,ie,le,S.normalized,S.colorSpace),Me=S.isVideoTexture!==!0,he=oe.__version===void 0||j===!0,J=X.dataReady,_e=y(S,te);lt(i.TEXTURE_CUBE_MAP,S);let Ae;if(S.isDepthTexture){if(fe=d(S.format===pi,S.type),he)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,te.width,te.height);else for(let ae=0;ae<6;ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,fe,te.width,te.height,0,ie,le,null)}else if(ue){Me&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,fe,te.width,te.height);for(let ae=0;ae<6;ae++){Ae=R[ae].mipmaps;for(let Ce=0;Ce<Ae.length;Ce++){let gt=Ae[Ce];S.format!==$n?ie!==null?Me?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,0,0,gt.width,gt.height,ie,gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,fe,gt.width,gt.height,0,gt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,0,0,gt.width,gt.height,ie,le,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,fe,gt.width,gt.height,0,ie,le,gt.data)}}}else{if(Ae=S.mipmaps,Me&&he){Ae.length>0&&_e++;let ae=We(R[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,fe,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(be){Me?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,R[ae].width,R[ae].height,ie,le,R[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,fe,R[ae].width,R[ae].height,0,ie,le,R[ae].data);for(let Ce=0;Ce<Ae.length;Ce++){let He=Ae[Ce].image[ae].image;Me?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,0,0,He.width,He.height,ie,le,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,fe,He.width,He.height,0,ie,le,He.data)}}else{Me?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ie,le,R[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,fe,ie,le,R[ae]);for(let Ce=0;Ce<Ae.length;Ce++){let gt=Ae[Ce];Me?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,0,0,ie,le,gt.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,fe,ie,le,gt.image[ae])}}}E(S)&&S.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),oe.__version=X.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function ce(b,S,O,j,X,oe){let re=r.convert(O.format,O.colorSpace),$=r.convert(O.type),ee=M(O.internalFormat,re,$,O.normalized,O.colorSpace),ue=n.get(S),be=n.get(O);if(be.__renderTarget=S,!ue.__hasExternalTextures){let R=Math.max(1,S.width>>oe),te=Math.max(1,S.height>>oe);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,oe,ee,R,te,S.depth,0,re,$,null):t.texImage2D(X,oe,ee,R,te,0,re,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,X,be.__webglTexture,0,Be(S)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,X,be.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(b,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),S.depthBuffer){let j=S.depthTexture,X=j&&j.isDepthTexture?j.type:null,oe=d(S.stencilBuffer,X),re=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(S),oe,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(S),oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,b)}else{let j=S.textures;for(let X=0;X<j.length;X++){let oe=j[X],re=r.convert(oe.format,oe.colorSpace),$=r.convert(oe.type),ee=M(oe.internalFormat,re,$,oe.normalized,oe.colorSpace);ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(S),ee,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(S),ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(b,S,O){let j=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(S.depthTexture);X.__renderTarget=S;let oe=j?S.depthTexture.image[0]:S.depthTexture.image;(!X.__webglTexture||oe.width!==S.width||oe.height!==S.height)&&(oe.width=S.width,oe.height=S.height,S.depthTexture.needsUpdate=!0),j?de(S.depthTexture,0):me(S.depthTexture,0);let re=X.__webglTexture,$=Be(S),ee=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ue=S.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===oi)ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ee,re,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ee,re,0);else if(S.depthTexture.format===pi)ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ee,re,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ee,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(b){let S=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){let j=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let X=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",X)};j.addEventListener("dispose",X),S.__depthDisposeCallback=X}S.__boundDepthTexture=j}if(b.depthTexture&&!S.__autoAllocateDepthBuffer)if(O)for(let j=0;j<6;j++)Ge(S.__webglFramebuffer[j],b,j);else b.texture.mipmaps.length>0?Ge(S.__webglFramebuffer[0],b,0):Ge(S.__webglFramebuffer,b,0);else if(O){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),Re(S.__webglDepthbuffer[j],b,!1);else{let X=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,oe)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Re(S.__webglDepthbuffer,b,!1);else{let X=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(b,S,O){let j=n.get(b);S!==void 0&&ce(j.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ue(b)}function Je(b){let S=b.texture,O=n.get(b),j=n.get(S);b.addEventListener("dispose",N),T(b);let X=b.textures,oe=b.isWebGLCubeRenderTarget===!0,re=X.length>1;if(re||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,o.memory.textures++),oe){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let ee=0;ee<S.mipmaps.length;ee++)O.__webglFramebuffer[$][ee]=i.createFramebuffer()}else O.__webglFramebuffer[$]=i.createFramebuffer()}else{if(S.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)O.__webglFramebuffer[$]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(re)for(let $=0,ee=X.length;$<ee;$++){let ue=n.get(X[$]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&ne(b)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<X.length;$++){let ee=X[$];O.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[$]);let ue=r.convert(ee.format,ee.colorSpace),be=r.convert(ee.type),R=M(ee.internalFormat,ue,be,ee.normalized,ee.colorSpace,b.isXRRenderTarget===!0),te=Be(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,R,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,O.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(O.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),lt(i.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ce(O.__webglFramebuffer[$][ee],b,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ee);else ce(O.__webglFramebuffer[$],b,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(S)?x(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(re){for(let $=0,ee=X.length;$<ee;$++){let ue=X[$],be=n.get(ue),R=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(R=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,be.__webglTexture),lt(R,ue),ce(O.__webglFramebuffer,b,ue,i.COLOR_ATTACHMENT0+$,R,0),E(ue)&&x(R)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&($=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,j.__webglTexture),lt($,S),S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ce(O.__webglFramebuffer[ee],b,S,i.COLOR_ATTACHMENT0,$,ee);else ce(O.__webglFramebuffer,b,S,i.COLOR_ATTACHMENT0,$,0);E(S)?x($):S.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Ue(b)}function U(b){let S=b.textures;for(let O=0,j=S.length;O<j;O++){let X=S[O];if(E(X)&&X.mipmapsAutoUpdate===!0){let oe=_(b),re=n.get(X).__webglTexture;t.bindTexture(oe,re),x(oe),t.unbindTexture()}}}let $e=[];function Fe(b){if(b.samples>0){if(ne(b)===!1){let S=b.textures,O=b.width,j=b.height,X=i.COLOR_BUFFER_BIT,oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(b),$=S.length>1;if($)for(let ue=0;ue<S.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ue=0;ue<S.length;ue++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[ue]);let be=n.get(S[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,X,i.NEAREST),l===!0&&($e.length=0,$e.push(i.COLOR_ATTACHMENT0+ue),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&$e.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ue=0;ue<S.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,re.__webglColorRenderbuffer[ue]);let be=n.get(S[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let S=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Be(b){return Math.min(s.maxSamples,b.samples)}function ne(b){let S=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(b){let S=o.render.frame;h.get(b)!==S&&(h.set(b,S),b.update())}function Qe(b,S){let O=b.colorSpace,j=b.format,X=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==as&&O!==On&&(ut.getTransfer(O)===vt?(j!==$n||X!==Tn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",O)),S}function We(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=q,this.getTextureUnits=se,this.setTextureUnits=we,this.setTexture2D=me,this.setTexture2DArray=ye,this.setTexture3D=Te,this.setTextureCube=de,this.rebindTextures=Ne,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ne,this.dispose=k}function rw(i,e){function t(n,s=On){let r,o=ut.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===vh)return i.RGB;if(n===$n)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===_o||n===Eo||n===So||n===Co)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Ml||n===vl||n===yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===El||n===Sl||n===Cl||n===Bl||n===Bo||n===bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===El)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return r.COMPRESSED_RG11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===Dl||n===Il||n===Rl||n===Fl||n===Pl||n===Ul||n===Ll||n===Nl||n===Ql||n===Ol||n===kl||n===Gl||n===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Vl||n===Wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Jl||n===bo||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ow=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aw=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:ow,fragmentShader:aw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,A=null,u=null,f=null,g=null,w=typeof XRWebGLBinding<"u",p=new zh,m={},v=t.getContextAttributes(),E=null,x=null,_=[],M=[],d=new pe,y=null,T=null,B=new un;B.viewport=new yt;let P=new un;P.viewport=new yt;let N=[B,P],D=new al,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=_[Z];return me===void 0&&(me=new js,_[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=_[Z];return me===void 0&&(me=new js,_[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=_[Z];return me===void 0&&(me=new js,_[Z]=me),me.getHandSpace()};function H(Z){let me=M.indexOf(Z.inputSource);if(me===-1)return;let ye=_[me];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,c||o),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<_.length;Z++){let me=M[Z];me!==null&&(M[Z]=null,_[Z].disconnect(me))}F=null,k=null,p.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(E),f=null,u=null,A=null,s=null,x=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(d.width,d.height,!1),T!==null){let Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return A===null&&w&&(A=new XRWebGLBinding(s,t)),A},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(d),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Te=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?pi:oi,Te=v.stencil?gs:Zn);let Ve={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};A=this.getBinding(),u=A.createProjectionLayer(Ve),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new on(u.textureWidth,u.textureHeight,{format:$n,type:Tn,depthTexture:new Di(u.textureWidth,u.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new on(f.framebufferWidth,f.framebufferHeight,{format:$n,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(Z){for(let me=0;me<Z.removed.length;me++){let ye=Z.removed[me],Te=M.indexOf(ye);Te>=0&&(M[Te]=null,_[Te].disconnect(ye))}for(let me=0;me<Z.added.length;me++){let ye=Z.added[me],Te=M.indexOf(ye);if(Te===-1){for(let Ve=0;Ve<_.length;Ve++)if(Ve>=M.length){M.push(ye),Te=Ve;break}else if(M[Ve]===null){M[Ve]=ye,Te=Ve;break}if(Te===-1)break}let de=_[Te];de&&de.connect(ye)}}function V(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let me=Z.near,ye=Z.far;p.texture!==null&&(p.depthNear>0&&(me=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),D.near=P.near=B.near=me,D.far=P.far=B.far=ye,(F!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,k=D.far),D.layers.mask=Z.layers.mask|6,B.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let Te=Z.parent,de=D.cameras;V(D,Te);for(let Ve=0;Ve<de.length;Ve++)V(de[Ve],Te);D.projectionMatrix.copy(B.projectionMatrix),D.projectionMatrixInverse.copy(B.projectionMatrixInverse),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,D,Te)};function q(Z,me,ye){ye===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Oa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Z){return m[Z]};let se=null;function we(Z,me){if(h=me.getViewerPose(c||o),g=me,h!==null){let ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Te=!1;ye.length!==D.cameras.length&&(D.cameras.length=0,Te=!0);for(let Ye=0;Ye<ye.length;Ye++){let lt=ye[Ye],Bt=null;if(f!==null)Bt=f.getViewport(lt);else{let Zt=A.getViewSubImage(u,lt);Bt=Zt.viewport,Ye===0&&(e.setRenderTargetTextures(x,Zt.colorTexture,Zt.depthStencilTexture),e.setRenderTarget(x))}let tt=N[Ye];tt===void 0&&(tt=new un,tt.layers.enable(Ye),tt.viewport=new yt,N[Ye]=tt),tt.matrix.fromArray(lt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(lt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Ye===0&&(D.matrix.copy(tt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Te===!0&&D.cameras.push(tt)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){A=n.getBinding();let Ye=A.getDepthInformation(ye[0]);Ye&&Ye.isValid&&Ye.texture&&p.init(Ye,s.renderState)}if(de&&de.includes("camera-access")&&w){e.state.unbindTexture(),A=n.getBinding();for(let Ye=0;Ye<ye.length;Ye++){let lt=ye[Ye].camera;if(lt){let Bt=m[lt];Bt||(Bt=new $r,m[lt]=Bt);let tt=A.getCameraImage(lt);Bt.sourceTexture=tt}}}}for(let ye=0;ye<_.length;ye++){let Te=M[ye],de=_[ye];Te!==null&&de!==void 0&&de.update(Te,me,c||o)}se&&se(Z,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}let ke=new ad;ke.setAnimationLoop(we),this.setAnimationLoop=function(Z){se=Z},this.dispose=function(){}}},lw=new st,gd=new je;gd.set(-1,0,0,0,1,0,0,0,1);function cw(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Dh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,E,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),A(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),w(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$t&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$t&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,x=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(lw.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function A(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function w(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hw(i,e,t,n){let s={},r={};function o(v,E){let x=E.program;n.uniformBlockBinding(v,x,s[v.id])}function a(v,E){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",p));let _=E.program;n.updateUBOMapping(v,_);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let E=i.createBuffer(),x=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,_),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],x=v.uniforms,_=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,d=x.length;M<d;M++){let y=x[M];if(Array.isArray(y))for(let T=0,B=y.length;T<B;T++)h(y[T],M,T,_);else h(y,M,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,x,_){if(u(v,E,x,_)===!0){let M=v.__offset,d=v.value;if(Array.isArray(d)){let y=0;for(let T=0;T<d.length;T++){let B=d[T],P=w(B,!0);A(B,v.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else A(d,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function A(v,E,x){typeof v=="number"||typeof v=="boolean"?E[x]=v:v.isMatrix3?(E[x]=v.elements[0],E[x+1]=v.elements[1],E[x+2]=v.elements[2],E[x+3]=0,E[x+4]=v.elements[3],E[x+5]=v.elements[4],E[x+6]=v.elements[5],E[x+7]=0,E[x+8]=v.elements[6],E[x+9]=v.elements[7],E[x+10]=v.elements[8],E[x+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-x),x):v.toArray(E,x)}function u(v,E,x,_){let M=v.value,d=E+"_"+x;if(Array.isArray(M)){_[d]===void 0&&(_[d]=[]);let y=_[d],T=!1;for(let B=0;B<M.length;B++)f(M[B],y,B)===!0&&(T=!0);return T}return f(M,_,d)}function f(v,E,x){if(E[x]===void 0)return typeof v=="number"||typeof v=="boolean"?E[x]=v:ArrayBuffer.isView(v)?E[x]=v.slice():E[x]=v.clone(),!0;{let _=E[x];if(typeof v=="number"||typeof v=="boolean"){if(_!==v)return E[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(_.equals(v)===!1)return _.copy(v),!0}}return!1}function g(v){let E=v.uniforms,x=0,_=16;for(let d=0,y=E.length;d<y;d++){let T=Array.isArray(E[d])?E[d]:[E[d]];for(let B=0,P=T.length;B<P;B++){let N=T[B],D=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(E[d])||Array.isArray(N.value),k=x;for(let G=0,Y=D.length;G<Y;G++){let V=D[G],q=w(V,F),se=x%_,we=se%q.boundary,ke=se+we;x+=we,ke!==0&&_-ke<q.storage&&(x+=_-ke),G===0&&(k=x),x+=q.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((x-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let M=x%_;return M>0&&(x+=_-M),v.__size=x,v.__cache={},this}function w(v,E){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var uw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function Aw(){return mi===null&&(mi=new Xr(uw,16,16,qi,jn),mi.name="DFG_LUT",mi.minFilter=An,mi.magFilter=An,mi.wrapS=Un,mi.wrapT=Un,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var ec=class{constructor(e={}){let{canvas:t=bA(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Tn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let w=f,p=new Set([xl,gl,ml]),m=new Set([Tn,Zn,cr,gs,dl,fl]),v=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,M=null,d=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,P=!1,N=null,D=null,F=null,k=null;this._outputColorSpace=En;let H=0,G=0,Y=null,V=-1,q=null,se=new yt,we=new yt,ke=null,Z=new Pe(0),me=0,ye=t.width,Te=t.height,de=1,Ve=null,at=null,Ye=new yt(0,0,ye,Te),lt=new yt(0,0,ye,Te),Bt=!1,tt=new zi,Zt=new za,Pt=!1,Cn=!1,ce=new st,Re=new L,Ge=new yt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Je(){return Y===null?de:1}let U=n;function $e(C,Q){return t.getContext(C,Q)}let Fe,Be,ne,xt,Qe,We,b,S,O,j,X,oe,re,$,ee,ue,be,R,te,ie,le,fe,Me;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:A};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ae,!1),U===null){let Q="webgl2";if(U=$e(Q,C),U===null)throw $e(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(C){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Xe("WebGLRenderer: "+C.message),C}function he(){Fe=new _0(U),Fe.init(),le=new rw(U,Fe),Be=new A0(U,Fe,e,le),ne=new iw(U,Fe),Be.reversedDepthBuffer&&u&&ne.buffers.depth.setReversed(!0),D=U.createFramebuffer(),F=U.createFramebuffer(),k=U.createFramebuffer(),xt=new C0(U),Qe=new zx,We=new sw(U,Fe,ne,Qe,Be,le,xt),b=new y0(B),S=new Sp(U),fe=new h0(U,S),O=new E0(U,S,xt,fe),j=new b0(U,O,S,fe,xt),R=new B0(U,Be,We),ee=new d0(Qe),X=new Hx(B,b,Fe,Be,fe,ee),oe=new cw(B,Qe),re=new Wx,$=new Zx(Fe),be=new c0(B,b,ne,j,g,l),ue=new nw(B,j,Be),Me=new hw(U,xt,Be,ne),te=new u0(U,Fe,xt),ie=new S0(U,Fe,xt),xt.programs=X.programs,B.capabilities=Be,B.extensions=Fe,B.properties=Qe,B.renderLists=re,B.shadowMap=ue,B.state=ne,B.info=xt}w!==Tn&&(T=new D0(w,t.width,t.height,a,s,r));let J=new Vh(B,U);this.xr=J,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=Fe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Fe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(C){C===void 0||C===de||(de=C,this.setSize(ye,Te,!1))},this.getSize=function(C){return C.set(ye,Te)},this.setSize=function(C,Q,K=!0){if(J.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=C,Te=Q,t.width=Math.floor(C*de),t.height=Math.floor(Q*de),K===!0&&(t.style.width=C+"px",t.style.height=Q+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,Q)},this.getDrawingBufferSize=function(C){return C.set(ye*de,Te*de).floor()},this.setDrawingBufferSize=function(C,Q,K){ye=C,Te=Q,de=K,t.width=Math.floor(C*K),t.height=Math.floor(Q*K),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,Q)},this.setEffects=function(C){if(w===Tn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Q=0;Q<C.length;Q++)if(C[Q].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(se)},this.getViewport=function(C){return C.copy(Ye)},this.setViewport=function(C,Q,K,z){C.isVector4?Ye.set(C.x,C.y,C.z,C.w):Ye.set(C,Q,K,z),ne.viewport(se.copy(Ye).multiplyScalar(Je()).round())},this.getScissor=function(C){return C.copy(lt)},this.setScissor=function(C,Q,K,z){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,Q,K,z),ne.scissor(we.copy(lt).multiplyScalar(Je()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(C){ne.setScissorTest(Bt=C)},this.setOpaqueSort=function(C){Ve=C},this.setTransparentSort=function(C){at=C},this.getClearColor=function(C){return C.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(C=!0,Q=!0,K=!0){let z=0;if(C){let W=!1;if(Y!==null){let ge=Y.texture.format;W=p.has(ge)}if(W){let ge=Y.texture.type,De=m.has(ge),xe=be.getClearColor(),Ee=be.getClearAlpha(),ze=xe.r,Ze=xe.g,ht=xe.b;De?(v[0]=ze,v[1]=Ze,v[2]=ht,v[3]=Ee,U.clearBufferuiv(U.COLOR,0,v)):(E[0]=ze,E[1]=Ze,E[2]=ht,E[3]=Ee,U.clearBufferiv(U.COLOR,0,E))}else z|=U.COLOR_BUFFER_BIT}Q&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),T!==null&&T.dispose(),be.dispose(),re.dispose(),$.dispose(),We.dispose(),Qe.dispose(),b.dispose(),j.dispose(),O.dispose(),fe.dispose(),Me.dispose(),X.dispose(),J.dispose(),J.removeEventListener("sessionstart",Lt),J.removeEventListener("sessionend",hn),Jt.stop()};function _e(C){C.preventDefault(),Bh("WebGLRenderer: Context Lost."),P=!0}function Ae(){Bh("WebGLRenderer: Context Restored."),P=!1;let C=xt.autoReset,Q=ue.enabled,K=ue.autoUpdate,z=ue.needsUpdate,W=ue.type;he(),xt.autoReset=C,ue.enabled=Q,ue.autoUpdate=K,ue.needsUpdate=z,ue.type=W}function ae(C){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ce(C){let Q=C.target;Q.removeEventListener("dispose",Ce),gt(Q)}function gt(C){He(C),Qe.remove(C)}function He(C){let Q=Qe.get(C).programs;Q!==void 0&&(Q.forEach(function(K){X.releaseProgram(K)}),(C.isShaderMaterial||C.isNodeMaterial)&&X.releaseShaderCache(C))}this.renderBufferDirect=function(C,Q,K,z,W,ge){Q===null&&(Q=Ue);let De=W.isMesh&&W.matrixWorld.determinantAffine()<0,xe=hf(C,Q,K,z,W);ne.setMaterial(z,De);let Ee=K.index,ze=1;if(z.wireframe===!0){if(Ee=O.getWireframeAttribute(K),Ee===void 0)return;ze=2}let Ze=K.drawRange,ht=K.attributes.position,Le=Ze.start*ze,it=(Ze.start+Ze.count)*ze;ge!==null&&(Le=Math.max(Le,ge.start*ze),it=Math.min(it,(ge.start+ge.count)*ze)),Ee!==null?(Le=Math.max(Le,0),it=Math.min(it,Ee.count)):ht!=null&&(Le=Math.max(Le,0),it=Math.min(it,ht.count));let kt=it-Le;if(kt<0||kt===1/0)return;fe.setup(W,z,xe,K,Ee);let Tt,bt=te;if(Ee!==null&&(Tt=S.get(Ee),bt=ie,bt.setIndex(Tt)),W.isMesh)z.wireframe===!0?(ne.setLineWidth(z.wireframeLinewidth*Je()),bt.setMode(U.LINES)):bt.setMode(U.TRIANGLES);else if(W.isLine){let pn=z.linewidth;pn===void 0&&(pn=1),ne.setLineWidth(pn*Je()),W.isLineSegments?bt.setMode(U.LINES):W.isLineLoop?bt.setMode(U.LINE_LOOP):bt.setMode(U.LINE_STRIP)}else W.isPoints?bt.setMode(U.POINTS):W.isSprite&&bt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))bt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let pn=W._multiDrawStarts,Ie=W._multiDrawCounts,_n=W._multiDrawCount,Mt=Ee?S.get(Ee).bytesPerElement:1,es=Qe.get(z).currentProgram.getUniforms();for(let mn=0;mn<_n;mn++)es.setValue(U,"_gl_DrawID",mn),bt.render(pn[mn]/Mt,Ie[mn])}else if(W.isInstancedMesh)bt.renderInstances(Le,kt,W.count);else if(K.isInstancedBufferGeometry){let pn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ie=Math.min(K.instanceCount,pn);bt.renderInstances(Le,kt,Ie)}else bt.render(Le,kt)};function Ke(C,Q,K,z){N!==null&&C.isNodeMaterial&&N.setObject(z,C),Pt===!0&&ee.setState(C,K,!1),C.transparent===!0&&C.side===St&&C.forceSinglePass===!1?(C.side=$t,C.needsUpdate=!0,Dr(C,Q,z),C.side=Ai,C.needsUpdate=!0,Dr(C,Q,z),C.side=St):Dr(C,Q,z)}this.compile=function(C,Q,K=null){K===null&&(K=C),N!==null&&N.renderStart(C,Q,K),M=$.get(K),M.init(Q),y.push(M),K.traverseVisible(function(W){W.isLight&&W.layers.test(Q.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),C!==K&&C.traverseVisible(function(W){W.isLight&&W.layers.test(Q.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Cn=this.localClippingEnabled,Pt=ee.init(this.clippingPlanes,Cn),Pt===!0&&ee.setGlobalState(this.clippingPlanes,Q),N!==null&&ue.render(M.state.shadowsArray,K,Q);let z=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let De=0;De<ge.length;De++){let xe=ge[De];Ke(xe,K,Q,W),z.add(xe)}else Ke(ge,K,Q,W),z.add(ge)}),M=y.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(C,Q,K=null){let z=this.compile(C,Q,K);return new Promise(W=>{function ge(){if(z.forEach(function(De){let Ee=Qe.get(De).currentProgram;(Ee===void 0||Ee.isReady())&&z.delete(De)}),z.size===0){W(C);return}setTimeout(ge,10)}Fe.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ct=null;function wt(C){ct&&ct(C)}function Lt(){Jt.stop()}function hn(){Jt.start()}let Jt=new ad;Jt.setAnimationLoop(wt),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(C){ct=C,J.setAnimationLoop(C),C===null?Jt.stop():Jt.start()},J.addEventListener("sessionstart",Lt),J.addEventListener("sessionend",hn),this.render=function(C,Q){if(Q!==void 0&&Q.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(C,Q);let K=J.enabled===!0&&J.isPresenting===!0,z=T!==null&&(Y===null||K)&&T.begin(B,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(Q),Q=J.getCamera()),C.isScene===!0&&C.onBeforeRender(B,C,Q,Y),M=$.get(C,y.length),M.init(Q),M.state.textureUnits=We.getTextureUnits(),y.push(M),ce.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Zt.setFromArrayCamera(Q):tt.setFromProjectionMatrix(ce,Hn,Q.reversedDepth),Cn=this.localClippingEnabled,Pt=ee.init(this.clippingPlanes,Cn),_=re.get(C,d.length),_.init(),d.push(_),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){let De=B.xr.getDepthSensingMesh();De!==null&&Ht(De,Q,-1/0,B.sortObjects)}Ht(C,Q,0,B.sortObjects),_.finish(),N!==null&&N.updateLights(M.state.lightsArray),B.sortObjects===!0&&_.sort(Ve,at),Ne=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Ne&&be.addToRenderList(_,C),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&ee.beginShadows();let W=M.state.shadowsArray;if(ue.render(W,C,Q),Pt===!0&&ee.endShadows(),(z&&T.hasRenderPass())===!1){let De=_.opaque,xe=_.transmissive;if(M.setupLights(),Q.isArrayCamera){let Ee=Q.cameras;if(xe.length>0)for(let ze=0,Ze=Ee.length;ze<Ze;ze++){let ht=Ee[ze];Xo(De,xe,C,ht)}Ne&&be.render(C);for(let ze=0,Ze=Ee.length;ze<Ze;ze++){let ht=Ee[ze];$i(_,C,ht,ht.viewport)}}else xe.length>0&&Xo(De,xe,C,Q),Ne&&be.render(C),$i(_,C,Q)}Y!==null&&G===0&&(We.updateMultisampleRenderTarget(Y),We.updateRenderTargetMipmap(Y)),z&&T.end(B),C.isScene===!0&&C.onAfterRender(B,C,Q),fe.resetDefaultState(),V=-1,q=null,y.pop(),y.length>0?(M=y[y.length-1],We.setTextureUnits(M.state.textureUnits),Pt===!0&&ee.setGlobalState(B.clippingPlanes,M.state.camera)):M=null,d.pop(),d.length>0?_=d[d.length-1]:_=null,N!==null&&N.renderEnd()};function Ht(C,Q,K,z){if(C.visible===!1)return;if(C.layers.test(Q.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Q);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let De=Q.isArrayCamera?Zt:tt;if(!C.frustumCulled||C.intersectsFrustum(De)){z&&Ge.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ce);let xe=j.update(C),Ee=C.material;Ee.visible&&_.push(C,xe,Ee,K,Ge.z,null,Q)}}else if(C.isMesh||C.isLine||C.isPoints){let De=Q.isArrayCamera?Zt:tt;if(!C.frustumCulled||C.intersectsFrustum(De)){let xe=j.update(C),Ee=C.material;if(z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ge.copy(C.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ge.copy(xe.boundingSphere.center)),Ge.applyMatrix4(C.matrixWorld).applyMatrix4(ce)),Array.isArray(Ee)){let ze=xe.groups;for(let Ze=0,ht=ze.length;Ze<ht;Ze++){let Le=ze[Ze],it=Ee[Le.materialIndex];it&&it.visible&&_.push(C,xe,it,K,Ge.z,Le,Q)}}else Ee.visible&&_.push(C,xe,Ee,K,Ge.z,null,Q)}}}let ge=C.children;for(let De=0,xe=ge.length;De<xe;De++)Ht(ge[De],Q,K,z)}function $i(C,Q,K,z){let{opaque:W,transmissive:ge,transparent:De}=C;M.setupLightsView(K),Pt===!0&&ee.setGlobalState(B.clippingPlanes,K),z&&ne.viewport(se.copy(z)),W.length>0&&bs(W,Q,K),ge.length>0&&bs(ge,Q,K),De.length>0&&bs(De,Q,K),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Xo(C,Q,K,z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Le=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new on(1,1,{generateMipmaps:!0,type:Le?jn:Tn,minFilter:ms,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let ge=M.state.transmissionRenderTarget[z.id],De=z.viewport||se;ge.setSize(De.z*B.transmissionResolutionScale,De.w*B.transmissionResolutionScale);let xe=B.getRenderTarget(),Ee=B.getActiveCubeFace(),ze=B.getActiveMipmapLevel();B.setRenderTarget(ge),B.getClearColor(Z),me=B.getClearAlpha(),me<1&&B.setClearColor(16777215,.5),B.clear(),Ne&&be.render(K);let Ze=B.toneMapping;B.toneMapping=fi;let ht=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),Pt===!0&&ee.setGlobalState(B.clippingPlanes,z),bs(C,K,z),We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let it=0,kt=Q.length;it<kt;it++){let Tt=Q[it],{object:bt,geometry:pn,material:Ie,group:_n}=Tt;if(Ie.side===St&&bt.layers.test(z.layers)){let Mt=Ie.side;Ie.side=$t,Ie.needsUpdate=!0,Tr(bt,K,z,pn,Ie,_n),Ie.side=Mt,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge))}B.setRenderTarget(xe,Ee,ze),B.setClearColor(Z,me),ht!==void 0&&(z.viewport=ht),B.toneMapping=Ze}function bs(C,Q,K){let z=Q.isScene===!0?Q.overrideMaterial:null;for(let W=0,ge=C.length;W<ge;W++){let De=C[W],{object:xe,geometry:Ee,group:ze}=De,Ze=De.material;Ze.allowOverride===!0&&z!==null&&(Ze=z),xe.layers.test(K.layers)&&Tr(xe,Q,K,Ee,Ze,ze)}}function Tr(C,Q,K,z,W,ge){N!==null&&W.isNodeMaterial&&N.setObject(C,W),C.onBeforeRender(B,Q,K,z,W,ge),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(B,Q,K,z,C,ge),W.transparent===!0&&W.side===St&&W.forceSinglePass===!1?(W.side=$t,W.needsUpdate=!0,B.renderBufferDirect(K,Q,z,W,C,ge),W.side=Ai,W.needsUpdate=!0,B.renderBufferDirect(K,Q,z,W,C,ge),W.side=St):B.renderBufferDirect(K,Q,z,W,C,ge),C.onAfterRender(B,Q,K,z,W,ge)}function cu(C){let Q=0;for(let K of C)K.texture!==null&&Q++;return Q}function Dr(C,Q,K){Q.isScene!==!0&&(Q=Ue);let z=Qe.get(C),W=M.state.lights,ge=M.state.shadowsArray,De=W.state.version,xe=X.getParameters(C,W.state,ge,Q,K,M.state.lightProbeGridArray),Ee=X.getProgramCacheKey(xe),ze=z.programs;z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Q.environment:null,z.fog=Q.fog;let Ze=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;z.envMap=b.get(C.envMap||z.environment,Ze),z.envMapRotation=z.environment!==null&&C.envMap===null?Q.environmentRotation:C.envMapRotation,ze===void 0&&(C.addEventListener("dispose",Ce),ze=new Map,z.programs=ze,z.programVariants=new Map);let ht=ze.get(Ee);if(ht!==void 0){if(z.currentProgram===ht&&z.lightsStateVersion===De)return uu(C,xe),ht}else xe.uniforms=X.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,K,xe),C.onBeforeCompile(xe,B),ht=X.acquireProgram(xe,Ee),ze.set(Ee,ht),z.uniforms=xe.uniforms;let Le=z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Le.clippingPlanes=ee.uniform),uu(C,xe),z.needsLights=Af(C),z.lightsStateVersion=De,z.needsLights&&(Le.ambientLightColor.value=W.state.ambient,Le.sunLights.value=W.state.sun,Le.sunLightShadows.value=W.state.sunShadow,Le.directionalLights.value=W.state.directional,Le.directionalLightShadows.value=W.state.directionalShadow,Le.spotLights.value=W.state.spot,Le.spotLightShadows.value=W.state.spotShadow,Le.rectAreaLights.value=W.state.rectArea,Le.ltc_1.value=W.state.rectAreaLTC1,Le.ltc_2.value=W.state.rectAreaLTC2,Le.pointLights.value=W.state.point,Le.pointLightShadows.value=W.state.pointShadow,Le.hemisphereLights.value=W.state.hemi,Le.sunShadowMatrix.value=W.state.sunShadowMatrix,Le.sunShadowCascade.value=W.state.sunShadowCascade,Le.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Le.spotLightMatrix.value=W.state.spotLightMatrix,Le.spotLightMap.value=W.state.spotLightMap,Le.pointShadowMatrix.value=W.state.pointShadowMatrix),z.numLightProbeGrids=cu(M.state.lightProbeGridArray),z.currentProgram=ht,z.uniformsList=null,ht}function cf(C,Q,K,z,W){let ge=Qe.get(C),De=ge.currentProgram.id+","+z+","+W,xe=ge.programVariants.get(De);return xe===void 0?(xe=Dr(C,Q,K),ge.programVariants.set(De,xe)):(ge.currentProgram=xe,ge.uniformsList=null,ge.outputColorSpace=z,ge.toneMapping=W),xe}function hu(C){if(C.uniformsList===null){let Q=C.currentProgram.getUniforms();C.uniformsList=ur.seqWithValue(Q.seq,C.uniforms)}return C.uniformsList}function uu(C,Q){let K=Qe.get(C);K.outputColorSpace=Q.outputColorSpace,K.batching=Q.batching,K.batchingColor=Q.batchingColor,K.instancing=Q.instancing,K.instancingColor=Q.instancingColor,K.instancingMorph=Q.instancingMorph,K.skinning=Q.skinning,K.morphTargets=Q.morphTargets,K.morphNormals=Q.morphNormals,K.morphColors=Q.morphColors,K.morphTargetsCount=Q.morphTargetsCount,K.numClippingPlanes=Q.numClippingPlanes,K.numIntersection=Q.numClipIntersection,K.vertexAlphas=Q.vertexAlphas,K.vertexTangents=Q.vertexTangents,K.toneMapping=Q.toneMapping}function hf(C,Q,K,z,W){Q.isScene!==!0&&(Q=Ue),We.resetTextureUnits();let ge=Q.fog,De=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?Q.environment:null,xe=Y===null?B.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ut.workingColorSpace,Ee=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ze=b.get(z.envMap||De,Ee),Ze=z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ht=!!K.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Le=!!K.morphAttributes.position,it=!!K.morphAttributes.normal,kt=!!K.morphAttributes.color,Tt=fi;z.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Tt=B.toneMapping);let bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pn=bt!==void 0?bt.length:0,Ie=Qe.get(z),_n=M.state.lights;if(Pt===!0&&(Cn===!0||C!==q)){let It=C===q&&z.id===V;ee.setState(z,C,It)}let Mt=!1,es=!1;z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==_n.state.version||W.isBatchedMesh&&Ie.batching===!1||!W.isBatchedMesh&&Ie.batching===!0||W.isBatchedMesh&&Ie.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ie.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ie.instancing===!1||!W.isInstancedMesh&&Ie.instancing===!0||W.isSkinnedMesh&&Ie.skinning===!1||!W.isSkinnedMesh&&Ie.skinning===!0||W.isInstancedMesh&&Ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ie.instancingMorph===!1&&W.morphTexture!==null||Ie.envMap!==ze||z.fog===!0&&Ie.fog!==ge||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ee.numPlanes||Ie.numIntersection!==ee.numIntersection)||Ie.vertexAlphas!==Ze||Ie.vertexTangents!==ht||Ie.morphTargets!==Le||Ie.morphNormals!==it||Ie.morphColors!==kt||Ie.morphTargetsCount!==pn||Ie.numLightProbeGrids!==cu(M.state.lightProbeGridArray)?Mt=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==Tt)&&(es=!0):(Mt=!0,Ie.__version=z.version);let mn=Ie.currentProgram;(Mt===!0||es===!0)&&(mn=es===!0?cf(z,Q,W,xe,Tt):Dr(z,Q,W),N&&z.isNodeMaterial&&N.onUpdateProgram(z,mn,Ie));let qo=!1,Ni=!1,ts=!1,ft=mn.getUniforms(),sn=Ie.uniforms;if(ne.useProgram(mn.program)&&(qo=!0,Ni=!0,ts=!0),z.id!==V&&(V=z.id,Ni=!0),qo||q!==C){ne.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ft.setValue(U,"projectionMatrix",C.projectionMatrix),ft.setValue(U,"viewMatrix",C.matrixWorldInverse);let jt=ft.map.cameraPosition;jt!==void 0&&jt.setValue(U,Re.setFromMatrixPosition(C.matrixWorld)),Be.logarithmicDepthBuffer&&ft.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ft.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),q!==C&&(q=C,Ni=!0,ts=!0)}if(Ie.needsLights&&(_n.state.sunShadowMap.length>0&&ft.setValue(U,"sunShadowMap",_n.state.sunShadowMap,We),_n.state.directionalShadowMap.length>0&&ft.setValue(U,"directionalShadowMap",_n.state.directionalShadowMap,We),_n.state.spotShadowMap.length>0&&ft.setValue(U,"spotShadowMap",_n.state.spotShadowMap,We),_n.state.pointShadowMap.length>0&&ft.setValue(U,"pointShadowMap",_n.state.pointShadowMap,We)),W.isSkinnedMesh){ft.setOptional(U,W,"bindMatrix"),ft.setOptional(U,W,"bindMatrixInverse");let It=W.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ft.setValue(U,"boneTexture",It.boneTexture,We))}W.isBatchedMesh&&(ft.setOptional(U,W,"batchingTexture"),ft.setValue(U,"batchingTexture",W._matricesTexture,We),ft.setOptional(U,W,"batchingIdTexture"),ft.setValue(U,"batchingIdTexture",W._indirectTexture,We),ft.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&ft.setValue(U,"batchingColorTexture",W._colorsTexture,We));let Wn=K.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&R.update(W,K,mn),(Ni||Ie.receiveShadow!==W.receiveShadow)&&(Ie.receiveShadow=W.receiveShadow,ft.setValue(U,"receiveShadow",W.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&Q.environment!==null&&(sn.envMapIntensity.value=Q.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Aw()),Ni){if(ft.setValue(U,"toneMappingExposure",B.toneMappingExposure),Ie.needsLights&&uf(sn,ts),ge&&z.fog===!0&&oe.refreshFogUniforms(sn,ge),oe.refreshMaterialUniforms(sn,z,de,Te,M.state.transmissionRenderTarget[C.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let It=x,jt=0;for(let ni of M.state.lightProbeGridArray)ni.texture!==null&&(It.textures[jt]=ni.texture,It.min[jt]=ni.boundingBox.min,It.max[jt]=ni.boundingBox.max,It.resolution[jt]=ni.resolution,It.intensity[jt]=ni.intensity,jt++);for(let ni in It)It[ni].length=jt;sn.probesSH.value=It.textures,sn.probesMin.value=It.min,sn.probesMax.value=It.max,sn.probesResolution.value=It.resolution,sn.probesIntensity.value=It.intensity}ur.upload(U,hu(Ie),sn,We)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ur.upload(U,hu(Ie),sn,We),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ft.setValue(U,"center",W.center),ft.setValue(U,"modelViewMatrix",W.modelViewMatrix),ft.setValue(U,"normalMatrix",W.normalMatrix),ft.setValue(U,"modelMatrix",W.matrixWorld),z.uniformsGroups!==void 0){let It=z.uniformsGroups;for(let jt=0,ni=It.length;jt<ni;jt++){let du=It[jt];Me.update(du,mn),Me.bind(du,mn)}}return mn}function uf(C,Q){C.ambientLightColor.needsUpdate=Q,C.sunLights.needsUpdate=Q,C.sunLightShadows.needsUpdate=Q,C.directionalLights.needsUpdate=Q,C.directionalLightShadows.needsUpdate=Q,C.pointLights.needsUpdate=Q,C.pointLightShadows.needsUpdate=Q,C.spotLights.needsUpdate=Q,C.spotLightShadows.needsUpdate=Q,C.rectAreaLights.needsUpdate=Q,C.hemisphereLights.needsUpdate=Q}function Af(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,Q,K){let z=Qe.get(C);z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Qe.get(C.texture).__webglTexture=Q,Qe.get(C.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:K,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Q){let K=Qe.get(C);K.__webglFramebuffer=Q,K.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(C,Q=0,K=0){Y=C,H=Q,G=K;let z=null,W=!1,ge=!1;if(C){let xe=Qe.get(C);if(xe.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(U.FRAMEBUFFER,xe.__webglFramebuffer),se.copy(C.viewport),we.copy(C.scissor),ke=C.scissorTest,ne.viewport(se),ne.scissor(we),ne.setScissorTest(ke),V=-1;return}else if(xe.__webglFramebuffer===void 0)We.setupRenderTarget(C);else if(xe.__hasExternalTextures)We.rebindTextures(C,Qe.get(C.texture).__webglTexture,Qe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ze=C.depthTexture;if(xe.__boundDepthTexture!==Ze){if(Ze!==null&&Qe.has(Ze)&&(C.width!==Ze.image.width||C.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(C)}}let Ee=C.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ge=!0);let ze=Qe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ze[Q])?z=ze[Q][K]:z=ze[Q],W=!0):C.samples>0&&We.useMultisampledRTT(C)===!1?z=Qe.get(C).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[K]:z=ze,se.copy(C.viewport),we.copy(C.scissor),ke=C.scissorTest}else se.copy(Ye).multiplyScalar(de).round(),we.copy(lt).multiplyScalar(de).round(),ke=Bt;if(K!==0&&(z=D),ne.bindFramebuffer(U.FRAMEBUFFER,z)&&ne.drawBuffers(C,z),ne.viewport(se),ne.scissor(we),ne.setScissorTest(ke),W){let xe=Qe.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe.__webglTexture,K)}else if(ge){let xe=Q;for(let Ee=0;Ee<C.textures.length;Ee++){let ze=Qe.get(C.textures[Ee]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ee,ze.__webglTexture,K,xe)}}else if(C!==null&&K!==0){let xe=Qe.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,K)}V=-1};function Au(C){let Q=Qe.get(C);return(Q.__readFormat!==C.format||Q.__readType!==C.type)&&(Q.__readFormat=C.format,Q.__readType=C.type,Q.__formatReadable=Be.textureFormatReadable(C.format),Q.__typeReadable=Be.textureTypeReadable(C.type)),Q}this.readRenderTargetPixels=function(C,Q,K,z,W,ge,De,xe=0){if(!(C&&C.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let ze=ne.getBoundFramebuffer(U.READ_FRAMEBUFFER);ne.bindFramebuffer(U.READ_FRAMEBUFFER,Ee);try{let Ze=C.textures[xe],ht=Ze.format,Le=Ze.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let it=Au(Ze);if(it.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=C.width-z&&K>=0&&K<=C.height-W&&U.readPixels(Q,K,z,W,le.convert(ht),le.convert(Le),ge)}finally{ne.bindFramebuffer(U.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(C,Q,K,z,W,ge,De,xe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(Q>=0&&Q<=C.width-z&&K>=0&&K<=C.height-W){let ze=ne.getBoundFramebuffer(U.READ_FRAMEBUFFER);ne.bindFramebuffer(U.READ_FRAMEBUFFER,Ee);let Ze=C.textures[xe],ht=Ze.format,Le=Ze.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let it=Au(Ze);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.bufferData(U.PIXEL_PACK_BUFFER,ge.byteLength,U.STREAM_READ),U.readPixels(Q,K,z,W,le.convert(ht),le.convert(Le),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ne.bindFramebuffer(U.READ_FRAMEBUFFER,ze);let Tt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await DA(U,Tt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ge),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(kt),U.deleteSync(Tt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Q=null,K=0){let z=Math.pow(2,-K),W=Math.floor(C.image.width*z),ge=Math.floor(C.image.height*z),De=Q!==null?Q.x:0,xe=Q!==null?Q.y:0;We.setTexture2D(C,0),ne.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,De,xe,W,ge),ne.unbindTexture()},this.copyTextureToTexture=function(C,Q,K=null,z=null,W=0,ge=0){let De,xe,Ee,ze,Ze,ht,Le,it,kt,Tt=C.isCompressedTexture?C.mipmaps[ge]:C.image;if(K!==null)De=K.max.x-K.min.x,xe=K.max.y-K.min.y,Ee=K.isBox3?K.max.z-K.min.z:1,ze=K.min.x,Ze=K.min.y,ht=K.isBox3?K.min.z:0;else{let ft=Math.pow(2,-W);De=Math.floor(C.width*ft),xe=Math.floor(C.height*ft),C.isDataArrayTexture?Ee=Tt.depth:C.isData3DTexture?Ee=Math.floor(Tt.depth*ft):Ee=1,ze=0,Ze=0,ht=0}z!==null?(Le=z.x,it=z.y,kt=z.z):(Le=0,it=0,kt=0);let bt=le.convert(Q.format),pn=le.convert(Q.type),Ie;Q.isData3DTexture?(We.setTexture3D(Q,0),Ie=U.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(We.setTexture2DArray(Q,0),Ie=U.TEXTURE_2D_ARRAY):(We.setTexture2D(Q,0),Ie=U.TEXTURE_2D),ne.activeTexture(U.TEXTURE0),ne.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Q.flipY),ne.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),ne.pixelStorei(U.UNPACK_ALIGNMENT,Q.unpackAlignment);let _n=ne.getParameter(U.UNPACK_ROW_LENGTH),Mt=ne.getParameter(U.UNPACK_IMAGE_HEIGHT),es=ne.getParameter(U.UNPACK_SKIP_PIXELS),mn=ne.getParameter(U.UNPACK_SKIP_ROWS),qo=ne.getParameter(U.UNPACK_SKIP_IMAGES);ne.pixelStorei(U.UNPACK_ROW_LENGTH,Tt.width),ne.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tt.height),ne.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),ne.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),ne.pixelStorei(U.UNPACK_SKIP_IMAGES,ht);let Ni=C.isDataArrayTexture||C.isData3DTexture,ts=Q.isDataArrayTexture||Q.isData3DTexture;if(C.isDepthTexture){let ft=Qe.get(C),sn=Qe.get(Q),Wn=Qe.get(ft.__renderTarget),It=Qe.get(sn.__renderTarget);ne.bindFramebuffer(U.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let jt=0;jt<Ee;jt++)Ni&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qe.get(C).__webglTexture,W,ht+jt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qe.get(Q).__webglTexture,ge,kt+jt)),U.blitFramebuffer(ze,Ze,ze+De,Ze+xe,Le,it,Le+De,it+xe,U.DEPTH_BUFFER_BIT,U.NEAREST);ne.bindFramebuffer(U.READ_FRAMEBUFFER,null),ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||Qe.has(C)){let ft=Qe.get(C),sn=Qe.get(Q);ne.bindFramebuffer(U.READ_FRAMEBUFFER,F),ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let Wn=0;Wn<Ee;Wn++)Ni?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.__webglTexture,W,ht+Wn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ft.__webglTexture,W),ts?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,sn.__webglTexture,ge,kt+Wn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,sn.__webglTexture,ge),W!==0?U.blitFramebuffer(ze,Ze,ze+De,Ze+xe,Le,it,Le+De,it+xe,U.COLOR_BUFFER_BIT,U.NEAREST):ts?U.copyTexSubImage3D(Ie,ge,Le,it,kt+Wn,ze,Ze,De,xe):U.copyTexSubImage2D(Ie,ge,Le,it,ze,Ze,De,xe);ne.bindFramebuffer(U.READ_FRAMEBUFFER,null),ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ts?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Ie,ge,Le,it,kt,De,xe,Ee,bt,pn,Tt.data):Q.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,ge,Le,it,kt,Tt.width,Tt.height,Ee,bt,Tt.data):U.texSubImage3D(Ie,ge,Le,it,kt,De,xe,Ee,bt,pn,Tt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ge,Le,it,De,xe,bt,pn,Tt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ge,Le,it,Tt.width,Tt.height,bt,Tt.data):U.texSubImage2D(U.TEXTURE_2D,ge,Le,it,De,xe,bt,pn,Tt);ne.pixelStorei(U.UNPACK_ROW_LENGTH,_n),ne.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt),ne.pixelStorei(U.UNPACK_SKIP_PIXELS,es),ne.pixelStorei(U.UNPACK_SKIP_ROWS,mn),ne.pixelStorei(U.UNPACK_SKIP_IMAGES,qo),ge===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&U.generateMipmap(Ie),ne.unbindTexture()},this.initRenderTarget=function(C){Qe.get(C).__webglFramebuffer===void 0&&We.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?We.setTextureCube(C,0):C.isData3DTexture?We.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?We.setTexture2DArray(C,0):We.setTexture2D(C,0),ne.unbindTexture()},this.resetState=function(){H=0,G=0,Y=null,ne.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var dn=960,wd=new L(.62,.74,-.62).normalize(),Dt={lagoon:!1},xd=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Xt=i=>{if(Dt.lagoon)return 1;let e=(i%dn+dn)%dn;return xd(430,505,e)*(1-xd(880,950,e))},Fo=(i,e,t)=>({value:new Pe(i,e,t)}),rt={uTime:{value:0},uLight:{value:null},uSun:{value:wd.clone()},uOpen:{value:0},uAhead:{value:0},uNear:{value:62},uIsle:{value:0},uEx:{value:1},uSunCol:Fo(5,4,2.6),uAmbT:Fo(.4,.5,.35),uAmbB:Fo(.1,.12,.05),uHazeA:Fo(.4,.56,.8),uHazeB:Fo(1,.93,.8),uHazeK:{value:.00165}},Zi=`
uniform float uEx;
vec3 show(vec3 x){x*=uEx;const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);x=clamp(B*x,0.,1.);return mix(x*12.92,1.055*pow(x,vec3(1./2.4))-.055,step(.0031308,x));}`,xi=`
uniform float uTime,uOpen,uAhead,uIsle,uHazeK;uniform sampler2D uLight;uniform vec3 uSun,uSunCol,uAmbT,uAmbB,uHazeA,uHazeB;
float openAt(float z){if(uIsle>.5)return 1.;float s=mod(-z,${dn}.);return smoothstep(430.,505.,s)*(1.-smoothstep(880.,950.,s));}
// Sunlight falling through a canopy that is never drawn: pools of light with deep shade between them.
float dapple(vec3 p){
  float o=openAt(p.z);if(o>.99)return 1.;
  vec2 q=p.xz-uSun.xz/uSun.y*p.y;q.y=mod(q.y,${dn}.);
  float a=texture2D(uLight,q/40.+vec2(sin(uTime*.31)*.004,uTime*.0011)).g,b=texture2D(uLight,q.yx/16.+vec2(uTime*.0013,sin(uTime*.4)*.005)).g,w=texture2D(uLight,q/120.+.37).b;
  float d=smoothstep(.34,.80,a*.80+b*.42+(w-.5)*.9);
  return mix(.015+d*1.15,1.,max(o,smoothstep(17.,27.,p.y)*.75));}
vec4 hazeAt(vec3 p,float dist){
  vec3 v=normalize(p-cameraPosition);float o=.5*(uOpen+openAt(p.z)),k=max(dot(v,uSun),0.);
  float dens=mix(.0072,uHazeK,smoothstep(0.,.8,o))*mix(1.,exp(-max(p.y,0.)*.03),.6);
  float f=1.-exp(-max(dist-9.,0.)*dens);
  vec3 shade=mix(vec3(.060,.115,.060),uHazeA,o),lit=mix(vec3(.72,.70,.36),uHazeB,o);
  return vec4(mix(shade,lit,pow(k,3.)*mix(.62,.5,o)),f);}
vec3 haze(vec3 c,vec3 p,float dist){vec4 h=hazeAt(p,dist);return mix(c,h.rgb,h.a);}
`,Ms=et;Ms.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;varying vec3 vWP;
#endif`;Ms.fog_vertex=`#ifdef USE_FOG
vFogDepth=-mvPosition.z;vec4 wP_=vec4(transformed,1.);
#ifdef USE_INSTANCING
wP_=instanceMatrix*wP_;
#endif
vWP=(modelMatrix*wP_).xyz;
#endif`;Ms.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogNear,fogFar;varying float vFogDepth;varying vec3 vWP;
${xi}${Zi}
#endif
vec3 gSun=vec3(0.),gSunDir=vec3(0.,1.,0.);`;Ms.fog_fragment=`#ifdef USE_FOG
gl_FragColor.rgb=show(haze(gl_FragColor.rgb,vWP,vFogDepth));
#endif`;{let i=`vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif`;if(!Ms.lights_fragment_begin.includes(i))throw new Error("three.js changed its directional light shader");Ms.lights_fragment_begin=Ms.lights_fragment_begin.replace(i,`${i}
		#ifdef USE_FOG
		#ifdef HERO
		directLight.color *= mix( .30, .48, dapple( vWP ) );
		#else
		directLight.color *= dapple( vWP );
		#endif
		#endif
		gSun = directLight.color; gSunDir = directLight.direction;`)}function Vt(i,e={}){return i.customProgramCacheKey=()=>JSON.stringify([e.near,e.key,e.hero]),e.hero&&((i.defines??={}).HERO=""),i.onBeforeCompile=t=>{Object.assign(t.uniforms,rt,e.uniforms),t.vertexShader=`uniform float uTime,uNear;${e.vertPars??""}
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${e.near?`{vec4 wA_=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
wA_=instanceMatrix*wA_;
#endif
wA_=modelMatrix*wA_;transformed*=1.-smoothstep(uNear*${(e.near*.78).toFixed(3)},uNear*${e.near.toFixed(3)},distance(wA_.xz,cameraPosition.xz));}`:""}${e.vert??""}`);let n=t.fragmentShader;e.fragPars&&(n=n.replace("void main() {",`${e.fragPars}
void main() {`)),e.frag&&(n=n.replace("#include <map_fragment>",e.frag)),e.afterNormal&&(n=n.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${e.afterNormal}`)),e.afterLight&&(n=n.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${e.afterLight}`)),t.fragmentShader=n},i}function sc(i,e,t={}){return new Ft({uniforms:{...rt,map:{value:i},uSize:{value:new pe(...e)},uCut:{value:t.cut??.42},uGain:{value:t.gain??1}},side:St,alphaToCoverage:!0,vertexShader:`attribute vec3 color;attribute float sway;${t.rect?"attribute vec4 aRect;":""}varying vec2 vUv;varying vec3 vL,vT;varying vec4 vH;uniform float uNear;${xi}
void main(){
  vUv=${t.rect?"aRect.xy+uv*aRect.zw":"uv"};
  vec4 root=modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);vec3 p=position,n=normal;
  ${t.near?`p*=1.-smoothstep(uNear*${(t.near*.78).toFixed(3)},uNear*${t.near.toFixed(3)},distance(root.xz,cameraPosition.xz));`:""}
  ${t.face?"vec2 e=normalize(cameraPosition.xz-root.xz);mat3 im=mat3(instanceMatrix);vec3 sc=vec3(length(im[0]),length(im[1]),1.);vec4 w=root+vec4((vec3(e.y,0.,-e.x)*p.x*sc.x)+vec3(0.,p.y*sc.y,0.),0.);vec3 N=normalize(vec3(e.y,0.,-e.x)*(p.x)*1.4+vec3(e.x,.55,e.y));":"vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);vec3 N=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*n);"}
  ${t.sway?`{float g=uTime*1.35+root.x*.21+root.z*.17+p.y*.35;w.xyz+=vec3(sin(g)+.45*sin(g*2.7+p.x*3.),.25*sin(g*1.7+p.z*2.),cos(g*.8)*.7+.4*sin(g*3.1+p.x*2.))*sway*${t.sway.toFixed(3)};}`:""}
  vec3 V=cameraPosition-w.xyz;float dist=length(V);V/=dist;
  float o=openAt(w.z),vis=dapple(w.xyz),nl=dot(N,uSun),b=max(-dot(V,uSun),0.);
  vec3 tone=color;
  #ifdef USE_INSTANCING_COLOR
  tone*=instanceColor;
  #endif
  vec3 amb=mix(uAmbB,uAmbT,N.y*.5+.5);
  vec3 S=uSunCol*vis*mix(.40,.62,o);float rim=clamp(nl*.70+.30,0.,1.);
  vL=(S*rim*rim+amb*mix(.62,.85,o))*tone;
  vT=S*${(t.glow??1).toFixed(2)}*(.05+.70*b*b*b)*clamp(.62-nl*.42,0.,1.)*tone;
  vH=hazeAt(w.xyz,dist);gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform sampler2D map;uniform vec2 uSize;uniform float uCut,uGain;varying vec2 vUv;varying vec3 vL,vT;varying vec4 vH;${Zi}
void main(){
  vec4 t=texture2D(map,vUv);vec2 q=vUv*uSize;float l=.5*log2(max(dot(dFdx(q),dFdx(q)),dot(dFdy(q),dFdy(q)))+1e-6),a=t.a*(1.+max(l,0.)*.28);
  a=clamp((a-uCut)/max(fwidth(a),.0001)+.5,0.,1.);if(a<.04)discard;
  float leaf=smoothstep(.95,1.25,t.g/max(t.r,.001))*step(t.b,t.g);
  vec3 c=t.rgb*uGain*(vL+vT*mix(vec3(.6),vec3(1.05,1.35,.30),leaf));
  c*=mix(vec3(1.),vec3(.80,1.,.78),leaf);gl_FragColor=vec4(show(mix(c,vH.rgb,vH.a)),a);}`})}function Md(i,e,t){let n=new Ar(i),s=new Hi,r={value:0};s.add(new pt(new qn(10,48,32),new Ft({side:$t,uniforms:{k:r,uSun:{value:wd},isle:{value:t?1:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float k,isle;uniform vec3 uSun;
float h(vec3 p){return fract(sin(dot(floor(p),vec3(12.98,78.2,37.7)))*43758.5);}
void main(){vec3 v=normalize(d);float u=v.y,s=max(dot(v,uSun),0.);
vec3 F=mix(vec3(.05,.09,.03),vec3(.22,.34,.12),smoothstep(-.2,.6,u));F*=mix(.35,1.5,h(v*7.+3.));F+=vec3(2.2,2.2,1.5)*smoothstep(.35,.95,u)*step(.55,h(v*9.));F=mix(F,vec3(.04,.08,.08),smoothstep(0.,-.35,u));
vec3 O=mix(vec3(.75,.86,1.),vec3(.16,.34,.85),smoothstep(0.,.7,u));O=mix(O,vec3(1.3),smoothstep(.55,.62,h(floor(v*5.)+.5))*smoothstep(.15,.4,u)*.8);O=mix(O,mix(vec3(.10,.24,.08),vec3(.55,.80,.86),isle),smoothstep(.12,.04,u));O=mix(O,mix(vec3(.05,.30,.30),vec3(.10,.62,.66),isle),smoothstep(.02,-.15,u));
if(isle>.5&&k>.2){O=k<.7?mix(vec3(1.9,.85,.34),vec3(.22,.26,.55),smoothstep(-.05,.55,u))*(u<0.?.45:1.):mix(vec3(.05,.10,.18),vec3(.008,.02,.06),smoothstep(-.1,.6,u));F=O;}
vec3 c=mix(F,O,isle>.5?1.:k);if(isle<.5||k<.7)c+=vec3(1.,.9,.7)*(pow(s,40.)*mix(9.,16.,k)+pow(s,6.)*.8);gl_FragColor=vec4(c,1.);}`})));let o=[];for(let a=0;a<e;a++)r.value=a/(e-1),o.push(n.fromScene(s,.02,.1,50).texture);return n.dispose(),o}var Yh=new pt(new dt().setAttribute("position",new Oe([-1,-1,0,3,-1,0,-1,3,0],3)));Yh.frustumCulled=!1;var dw=new As(-1,1,1,-1,0,1),fw=new Hi().add(Yh),Wh=(i,e,t)=>new Ft({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 uv_;"+e,...t}),ic=class{constructor(e){this.r=e,this.main=new on(4,4,{samples:4}),this.mips=[0,1,2,3].map(()=>new on(4,4,{depthBuffer:!1})),this.down=Wh({t:{value:null},p:{value:new pe},first:{value:0}},`uniform sampler2D t;uniform vec2 p;uniform float first;
void main(){vec3 c=texture2D(t,uv_).rgb*4.;c+=texture2D(t,uv_+p).rgb;c+=texture2D(t,uv_+p*vec2(-1.,1.)).rgb;c+=texture2D(t,uv_+p*vec2(1.,-1.)).rgb;c+=texture2D(t,uv_-p).rgb;c*=.125;
if(first>.5){float l=max(c.r,max(c.g,c.b));c*=c*smoothstep(.70,1.,l);}gl_FragColor=vec4(c,1.);}`),this.up=Wh({t:{value:null},p:{value:new pe}},`uniform sampler2D t;uniform vec2 p;
void main(){vec3 c=texture2D(t,uv_).rgb*2.;c+=texture2D(t,uv_+p).rgb;c+=texture2D(t,uv_+p*vec2(-1.,1.)).rgb;c+=texture2D(t,uv_+p*vec2(1.,-1.)).rgb;c+=texture2D(t,uv_-p).rgb;gl_FragColor=vec4(c/6.*.8,1.);}`,{blending:di,transparent:!0}),this.end=Wh({t:{value:null},b:{value:null},p:{value:new pe},sharp:{value:.5},asp:{value:1},flash:{value:0},warm:{value:new L(1,1,1)}},`uniform sampler2D t,b;uniform vec2 p;uniform float sharp,asp,flash;uniform vec3 warm;
void main(){
  vec3 c=texture2D(t,uv_).rgb,n=texture2D(t,uv_+vec2(0.,p.y)).rgb,s=texture2D(t,uv_-vec2(0.,p.y)).rgb,e=texture2D(t,uv_+vec2(p.x,0.)).rgb,w=texture2D(t,uv_-vec2(p.x,0.)).rgb;
  vec3 lo=min(c,min(min(n,s),min(e,w))),hi=max(c,max(max(n,s),max(e,w))),k=sqrt(clamp(min(lo,1.-hi)/max(hi,.001),0.,1.))*-.2*sharp;
  c=clamp((c+(n+s+e+w)*k)/(1.+4.*k),0.,1.);
  c+=texture2D(b,uv_).rgb*.42*(1.-c*.6);
  float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.12)*warm;c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.16);
  vec2 d=(uv_-.5)*vec2(min(asp,1.5),1.);c*=1.-.22*smoothstep(.35,1.05,length(d));
  gl_FragColor=vec4(c+flash,1.);}`)}size(e,t,n){this.main.samples!==n&&(this.main.samples=n,this.main.dispose()),this.main.setSize(e,t),this.end.uniforms.asp.value=e/t,this.end.uniforms.p.value.set(1/e,1/t),this.mips.forEach((s,r)=>s.setSize(Math.max(2,e>>r+2),Math.max(2,t>>r+2)))}draw(e,t){Yh.material=e,this.r.setRenderTarget(t),this.r.render(fw,dw)}finish(){let{r:e,down:t,up:n,end:s,mips:r}=this,o=e.autoClear;e.autoClear=!1;let a=this.main;r.forEach((l,c)=>{t.uniforms.t.value=a.texture,t.uniforms.p.value.set(1/a.width,1/a.height),t.uniforms.first.value=c?0:1,this.draw(t,l),a=l});for(let l=r.length-1;l>0;l--)n.uniforms.t.value=r[l].texture,n.uniforms.p.value.set(1/r[l].width,1/r[l].height),this.draw(n,r[l-1]);s.uniforms.t.value=this.main.texture,s.uniforms.b.value=r[0].texture,this.draw(s,null),e.autoClear=o}};function vd(i){let e={...rt,sky:{value:i.sky},dusk:{value:i.dusk??i.sky},skyF:{value:i.skyfront},duskF:{value:i.duskfront??i.skyfront},peaks:{value:i.peaks},uDusk:{value:0},uNight:{value:0},uTurn:{value:0}},t=new pt(new qn(900,48,32),new Ft({side:$t,depthWrite:!1,depthTest:!1,uniforms:e,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D sky,dusk,skyF,duskF,peaks;uniform float uDusk,uNight,uTurn;${xi}${Zi}
float hash(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.72)))*43758.5453);}
void main(){vec3 v=normalize(vD);float az=degrees(atan(v.x,-v.z)),el=degrees(asin(clamp(v.y,-1.,1.))),s=max(dot(v,uSun),0.);
vec2 uv=vec2(.425+az/360.,1.-(90.-max(el,.6))/91.4);
vec3 c=texture2D(sky,uv).rgb;float fr_=smoothstep(88.,78.,abs(az));c=mix(c,texture2D(skyF,vec2((az+90.)/180.,uv.y)).rgb,fr_);float cl=smoothstep(.25,.6,min(c.r,c.g)/max(c.b,.001)*.75+c.r*.4-.1);c*=mix(vec3(1.25,2.15,3.2),vec3(3.6),cl);
c=mix(c,uHazeA*1.5,smoothstep(9.,0.,el)*.5);
#ifdef LAGOON
if(uDusk>.001){vec3 d=texture2D(dusk,vec2(az/360.+uTurn,1.-(90.-max(el,.4))/91.4)).rgb;float fu=(az/360.+uTurn-.3276)*2.;d=mix(d,texture2D(duskF,vec2(fu,1.-(90.-max(el,.4))/91.4)).rgb,smoothstep(.01,.06,fu)*smoothstep(.99,.94,fu));float w_=dot(d,vec3(.33));d=max(vec3(0.),mix(vec3(w_),d,1.75))*(w_*w_*2.2+.16)*vec3(1.35,.80,.86);d+=vec3(1.,.27,.06)*exp(-max(el,0.)*.10)*(.26+.75*pow(s,6.));c=mix(c,d,uDusk);}
if(uNight>.001){vec3 n=mix(vec3(.030,.075,.16),vec3(.004,.012,.045),smoothstep(0.,55.,el));vec3 g=v*150.,f=fract(g)-.5;float h=hash(floor(g));n+=vec3(.9,.95,1.)*smoothstep(.972,1.,h)*smoothstep(.30,.0,length(f))*(2.6+1.6*sin(uTime*2.+h*900.))*smoothstep(2.,14.,el);
float mw=pow(max(0.,1.-abs(dot(v,normalize(vec3(.5,.45,.74))))*2.6),3.);n+=vec3(.10,.10,.17)*mw*(.3+1.6*texture2D(uLight,v.xz*1.7).b);
n+=vec3(1.,.97,.88)*smoothstep(.99930,.99942,dot(v,uSun))*(1.35-.75*smoothstep(.35,.75,texture2D(uLight,v.xy*3.).b))+vec3(.35,.45,.65)*(pow(s,260.)*.55+pow(s,16.)*.12);c=mix(c,n,uNight);}
#endif
vec2 q=vec2((az+84.)/168.,(el+1.6)/26.6);
if(q.x>.001&&q.x<.999&&q.y>0.&&q.y<1.){vec4 p=texture2D(peaks,q);float e=smoothstep(0.,.05,q.x)*smoothstep(1.,.95,q.x);
#ifdef LAGOON
p.a*=smoothstep(0.,.9,q.y*4.);p.rgb=mix(vec3(.05,.14,.07),vec3(.16,.30,.12),dot(p.rgb,vec3(.5)))*(uSunCol*.22+uAmbT);q.y*=2.1;p.a=texture2D(peaks,vec2(q.x*.9+.05,q.y)).a;c=mix(c,mix(p.rgb,mix(uHazeA,uHazeB,pow(s,3.)*.5),.62),p.a*e*smoothstep(1.,.96,q.y));
#else
c=mix(c,mix(p.rgb*1.9,uHazeA,smoothstep(6.,0.,el)*.45),p.a*e);
#endif
}
if(el<.1)c=mix(uHazeA,uHazeB,pow(s,3.)*.5);
float glow=1.-uNight;c+=uSunCol*.2*glow*(pow(s,mix(300.,1400.,uDusk))*14.+pow(s,mix(14.,26.,uDusk))*.32);
#ifndef LAGOON
float o=uAhead;vec3 wood=mix(vec3(.045,.10,.03),vec3(.9,.95,.45),pow(s,4.)*.8+.06*smoothstep(10.,40.,el));wood*=.55+.9*texture2D(uLight,vec2(az*.03,el*.04)).b;c=mix(wood,c,smoothstep(0.,.55,o)*.93+.07);
#endif
gl_FragColor=vec4(show(c)+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);}`}));return i.dusk&&(t.material.defines={LAGOON:""}),t.renderOrder=-100,t.frustumCulled=!1,t.uniforms=e,t}var Po={plants:{spray1:[98e-5,.75098,.24902,.99902,1.773,1.816],spray2:[.25098,.75098,.49902,.99902,1.65,1.824],spray3:[.50098,.75098,.74902,.99902,1.588,1.834],spray4:[.75098,.75098,.99902,.99902,1.578,1.832],ivyrun:[98e-5,.25098,.12402,.74902,.914,4],vine1:[.12598,.25098,.24902,.74902,.467,3.951],vine2:[.25098,.25098,.37402,.74902,.398,3.971],vine3:[.37598,.25098,.49902,.74902,.748,3.982],ivymat:[.50098,.50098,.74902,.74902,1.992,1.939],fox:[.75098,.50098,.99902,.74902,1.959,1.684],meadowA:[.50098,.37598,.74902,.49902,2,.85],meadowB:[.75098,.37598,.99902,.49902,2,.797],meadowC:[.50098,.25098,.74902,.37402,2,.84],meadowD:[.75098,.25098,.99902,.37402,2,.768],lupin:[98e-5,98e-5,.24902,.24902,2,1.35],fern:[.25098,.12598,.49902,.24902,2,.535],shade1:[.25098,98e-5,.49902,.12402,2,.729],shade2:[.50098,.12598,.74902,.24902,1.957,.68],grassy:[.50098,98e-5,.74902,.12402,2,.957],nettle:[.75098,.12598,.99902,.24902,2,.936]},trees:{tree0:[98e-5,.50195,.24902,.99805,1.855,1.975],tree1:[.25098,.50195,.49902,.99805,1.799,1.938],tree2:[.50098,.50195,.74902,.99805,1.258,1.967],tree3:[.75098,.50195,.99902,.99805,1.85,1.975],tree4:[98e-5,.00195,.24902,.49805,1.959,1.559],tree5:[.25098,.00195,.49902,.49805,1.578,1.553],palmfar:[.50098,.00195,.74902,.49805,1.18,1.521],palmfar2:[.75098,.00195,.99902,.49805,1.15,1.523]},isle:{frond:[98e-5,.00195,.12402,.99805,1.406,5.145],spray1:[.12598,.50195,.37402,.99805,1.773,1.816],spray4:[.37598,.50195,.62402,.99805,1.578,1.832],tropic1:[.62598,.50195,.87402,.99805,2,1.83],hibiscus:[.12598,.00195,.37402,.49805,1.98,1.658],fern:[.37598,.25195,.62402,.49805,2,.535],grassy:[.37598,.00195,.62402,.24805,2,.957],nettle:[.62598,.25195,.87402,.49805,2,.936]}};var yd={rock0:{p:"6DE1NWfC4yBHGbLHJTzDHq7X7ldSFnXTpEhbIJnmCoh8OG5guY4JNLhsw3+4IzpqS2W7bVaoJ3DXcSipamcSbTqLUIv5RIiKD5dYTK6zTJ29Oc2XExvkIwC+f3pfNJBFSHrtKFxKzHpHL3o1UB6RH08Ljhi7JOQSbyRGL9oIfRV8GbgYClY3XCmiW1meUmq9e1+DX8CvxXp8cGq3yGpVZxu9TXambFzFOIPKPodI7JClNv//faiSHPz/A6lXKNb0Sm27VuYOemAfYLIl+G3/TIgr43nzTjpjD5KIOPZ2o4sxQwZiboxODErmraUeEs3vNmQvaJFq41rkXihpIlDIWSFrHhRVBqC7ZRgTEaDGPRTyFAnAsGsWJF1InXfkHxRcJIi3P3wvSndXTAQmcoCBR8w0n2D3GmFADBRoIS4dvgiIKWNPqw1SNptNyzpkT9tLm16cYDlZ9VDAXptD9FpNZld2S2DcYRNHgCK0C6/De4vVZLjRtYe/WkXpmo8mS0/1JZaxTS7TUXTfZlHTqXA7YV/aMlTpD9G0iFW3C6uaZmOgBnmVIJrOF33KsYYzC8GtEpQpIZ+9mTZbEAhWozP9HopITUHuHPNBk5IaKROmEZreMpJ8Vo9bH8eZvFeVENtEGGzbDlBbW24DYPlhO31oSQYYroDHPhwf1XgySTgQA27UOjYQFF/mY/6EWVfzZSM+f3VbM3EpcK0PHzXw4Y9kCoLYBJYNEb7XAzsGEHHEAm02Vb3drm5nMfz3Ll3GSS3XfSagETO+EY/PYMHEgJv4RhPAg05hZ3AdrELNWjklxEz0bewp0k3vHUrr5YHzKp78JHxII1z7PXNSDXZxPnW5VP9boa1MKmDh3KEGO3vhE34RW++NuZ6ZNiqsSHTKWSpvUSWaFo1OIW/ZZHl4xHOoSKruMVEUbK81/oP5YeSwoKfhMGPPaQkAAMOZAAB4FhSQEwMnEjmBuX84SlRAZ5D1EaOCeYtMAk2MpYdSWEGmdW63HwP44lCVGOjr8TD/E7u5CjbVDqiMEkNUDhWy73YmT5JCKKW6KXXOwoSCA1yBU3lcSu5WbnM9Uq1JSqgBHM/ZC2A+D7fM03dnDlOhq3ePB0eSVEmpELOGdigkOaQJ7jWtPSwB00gRU/wKNQlYBIGqMljSZv4o221MC6Rm2B2EDy9VsCJZEPBhWBZeD6tngm3QUCE0MATVF9GlRAO+I92luBteEf6DVWKpR/cAyT2LNqUAmkZySQAA2VKwLR4S4XByCUXYEyKfFIHKsUKFN/vTyTH9KyMOwFU4Jp8h40c8I0IkRChKFcklKT0+QgmtGVfaVoqKlX6hO2H4IhFcFi4wtBE3KguqfxAnKcqwhgxwEyFkdActGLRo8DpsH6Yy1ytwGFsbLFI+U5CVPTkaRMN7X0MkSXdzhyOQObunITU2Q5RcmSBmQhFF0ERjXRwUnjvCREId9gksMMKBVCJZPfGYNDu9Rh2hXUsWTUytgh7EPS83PjB/OSgXdDEVPnVxbS9yRi2W8ibjPtiD8xQoOrZnkBVAFG1BOlwiXL4EvQOGJqhzl04eZLAOXjWbD36BoSrcEj6noDbjUGM3OyYhQYh1KCqsQEwxBwDBJFiT8hXqDKKT+lV+HY4zgG2yKOAp9ErlDilk4VvgDjVqPFBpD1hWDwjUGgZTKWrFAxx7BBAuDkGCoFpmEfrg",i:"AAABAAIAAgADAAQABQAGAAcACAAJAAoACwAMAA0AAAAOAAEADwAQABEAEgATABQAEgAVABMAFgAXABgAGQAaABsAHAAFAA8AHQAeAB8AIAAhACIAGQAJABoAIwAkACUAJgAnAB4AKAApACoAKwAsAC0ALgAQAC8ACgAYAAgAMAAxADIALgAzABAANAA1ADYANwA4ADkAKAA6AAoAOwA5ADgAGgAJAAgALAArADwAPQA+AD8APwBAAD0APgBBAEIAQwBEAEUARgBHAEgASQBKAEsATABNAA0ATgBMAEgATwAzAFAAKABRACkAUQA4ACkAUgBTAFQAUwBVAFQAOgBWAAoAOwBXADkAEAAPAAUAEQBYADAAWQAfAB4AJAAjAAsALwAFAAcAWgBHAFsAWwBHAEYAXAADAAIAXQAEAF4ABABdAF8AMQBSACIAAQBgAFwAOABRADsAYQBiAAwAYwBkAGUAZgBeAAQAZwBoAB4AZwAeAB0AaQAvAAcAOwBqAFcAawBsAB8ACwAjAG0ADQAMAG4AIwBvAG0ASQBwAEoATQAkAAsACgBxACgAXQBeAHIAcwA5AFcAdAAKAAkAdABtAAoAPQBiAGEALwAQAAUAYgBuAAwAYgB1AG4AdgB3AHgAQQA9ABsAHQBsAEAAIwAlAHkADAB0AGEATQB6AAYATgB7AHoADQBNAAsADABtAHwACwBtAAwAZgB9AF4AfgB9AGYAbQBxAAoAbwBRAHEAUQBqADsACQAZAHQAGQBhAHQAbwBqAFEAfwCAAIEAIwB5AIIAJQAcAHkAMABYAFMAUQAoAHEAdQBsAGsAgwB1AGsAdQBAAGwAdQBiAEAABQAcACUAaQAHAIQAhQCCAIYAIwBqAG8AcQBtAG8AbQB0AHwAhgBqAIUABQAlAAYAgwBrAFkAWQCHAIMAfAB0AAwATQBMAE4AMwAuAFAABgAlACQAAwBcAIgAiQCKAEcAfwCBAFwAPgA9AEEAhgAhAFcAIwCFAGoAggCFACMATgBHAHsAegAHAAYAhAAHAHoAIgAyADEAggB5ADIAHAAyAHkARACLAEUATQAGACQAjACNABQAjgCNAIwAKwAtAI8AagCGAFcAkABXACEAaQBQAC4AaQAuAC8AkQBQAGkAEQAwABwAHAAwADIAkgCTAJQAhgCCAJUAUgAgACIADwARABwAlgAtAJcALQCWAI8AmACUAIAAmQCaAJsAmQCcAJoAMQAwAFMAVwCQAHMAiABDAJ0AggAyACIAXAACAAEAkABjAGUAYwCQACEAggAiAJUAlQAiACEAZQBzAJAAGgBfAF0ALQAsAJ4AAQAtAJ4AnwAEAF8APQAZABsAPQBhABkAoACcAKEAoAChAKIAaABnAF4AaAB9AB4AowBKAHAAmwCaAI0AjQCOAJsAnwCkAAAApQAWAFYAFgAYAFYAGAAKAFYAVQBTAFgAFACgABIAWQAeACcAQgBBAF0AGgBdAEEAGgBBABsAZwAdAKYApwA1ADQAoAAUAJoAjQCaABQAPwCmAB0APwAdAEAAqACXAKkAVgA6AKUAqgB4AKsAOQBzAGUARwBDAIkArACtAKAArgClAK8AOgAqAKUApQAqALAAKAAqADoAKQA4ACoAngAsADwAAQCeAGAAPABgAJ4AWgAmAJ0AqACxAJcArwClALAAnwBfAKQAHwBsAB0AsgA3ALMAlgB3AHYAdgCPAJYAtACOALUAtQCOAIwAKgA4ADcApwA0ABUANAATABUAsQC2AJcAtwC2ALEAuAC5AK4AuQAWAK4ApQCuABYAJwAmAFsAGgAXAF8ApABfABcAugA0ALMAugC7ADQAsACyALwAXACBAEMAuACvAL0AvgC9AK8AtgC3AL4AvgC/ALYAkgDAAHAAcADAAKMAQwBHAJ0AmwCOAMEAsAA3ALIAKgA3ALAAwACnAKMApwAVAKMAtgC/AMIAqgCUAJgAFQCtAKMAowCtAKwAsQC9ALcApAC9ALEAvQCkALgADgCxAKgAIADDACEAwQDDACAAkwDEAJQAxQCYAIAANwA5AMYAxgA5AGUAxgBlAGQAhgCVACEAFwAWALkAvgDHAL8AvwDHALwAvwC8ALIAAACkALEAAACxAA4AegBNAE4AFwC4AKQAFwC5ALgAxgDIALoAxgC1AMgAuACuAK8AyQCWAJcAyQB4AJYAdwCWAHgANAA2ALMAjAC7ALUAGgAIABgAjwA8ACsAjwB2ADwAPAB2AMoAPADKAMUAugCzAMYAswA3AMYArQAVABIAvwCyALMAvwCzADYAQwCBAEQAoACaAJwAGgAYABcArACgAKIAywCiAKEAoQCcAFUAoQBVAMwAowCsAEoArwDHAL4AxwCvALwAZAC0AMYAtQDGALQAZABjALQAvgC3AL0AgACUAMQAgADEAIsAiQBDAEUAiQBFAIoAxADNAIsAkwDNAMQAzQDOAIsAXABDAIgAlwC2AMkAUgBUACAAMQBTAFIASQDNAJMAzwDNAEkATAANAG4AcgBCAF0AQgByAD4AzQDPAFAATwBQAM8AnwAAAAIATwBLAMsAMwBPAMsAawAfAFkAyAC1ALoAugC1ALsAeADCAKsAgABEAIEAiwBEAIAATgBIAEcAxQBgADwAYADFAH8AfwBcAGAAxQCAAH8ANQDCAL8ANQC/ADYA0ACrADUAwgA1AKsAVQCZAFQA0QB7AEUAewBHAIoA0QCEAHsAzQBQAM4AkQDRAM4AzgBQAJEAygB2ANIAxQDKAJgA0gCYAMoAkwBwAEkAkgBwAJMA0AA1AMAANQCnAMAAPwByAF4APwBeAKYAhAB6AHsAywChADMAMwChAMwArABLAEoArADLAEsArACiAMsASQBPAM8ASQBLAE8APgByAD8A0gB4AKoAeADSAHYA0gCqAJgAtABjAMMAYwAhAMMAwwCOALQAwwDBAI4AmQBVAJwALQCpAJcADgCoAKkAAQAOAC0ADgCpAC0ArwCwALwASABuAHUAPQBAAGIAJgBaAFsAWgCdAEcAXgBnAKYAfQBoAF4AkQBpANEAaQCEANEAgwBIAHUAgwBGAEgASABMAG4AqwDQAMAAwACqAKsAlACqAJIAqgDAAJIARQCLANEAiwDOANEAyQDCAHgAyQC2AMIARQB7AIoANAC7ABMAEwC7ABQAuwCMABQArQASAKAAJwBbAEYAhwBGAIMAfQDTAB4AHgDTACYA0wCdACYAnwACAAQAWADMAFUAEQDMAFgAMwDMABAAzAARABAAwQAgAJkAmQCbAMEAmQAgAFQAWQAnAIcAJwBGAIcA0wB9AH4A0wCIAJ0ABAADAGYAfgBmAAMAAwDTAH4A0wADAIgA",lo:[-1.114,-.655,-1.6793],s:3.2967},rock1:{p:"cM0BQf0pHKWsVDw/PL0bQ7AvsGYednWWZ4PXSA24/ZQnVbStQNJHJDwcgdahMcg27cy6Iq0woaLkgodwBnb2eS90+6jlg599jyoaLkwbRxqxHtcWWxWSJgkcM92BSItGpRnRV1ZGtx+3Y1NPWybFVwY5JMbyE0okV+KuYSFU3e8rcQpsROxHX3hjdH51bbqY+K/la65cZbMaf2hsHdT4dqJrNd/vSllccg/HG50kfRAuBRSy+QKNBtmhfRkpCnqjIa5HVj5KLMNiVD5MN0pxcgSrp+aHft53edH7MI8aLar2dC9qTqAcbu5jjYkscoFc/8ymYZFWTfXsFlXgL/nWH8zfBOg1EyPlpuCJFaHp21ypMkLY/z3DOV7ZDEbsKJLiULSrOYkWggH8MJXgYAnaNrvilgVGQz3c//+8OPzDquM+Ckmvhec3J6uiThsvHAL9TTi6FH33Gy7AKMHoCdd3fZF+6MiuaOCXxetWgFiFqLQpFz0MOcbwKE0VcBubBadT7gPQCSt9uQYVEGlE7A5EBqx8jwK5FF5Reqr1doWHGeV2PWZpMvgxYauoMr9fUjW3c/DtUfywVyByEknotQZcFevzAAAWFEvp1esxDanBP9l4DHbM9XZ7QrImRZiSUFo1VFf4Y1dAa3OQC1whVXnOCBQt+lTsCHEiyWIGEwAAy1+nPwYaDUGNLm8OwUgTR7Amj373Pkgbt5/HOP0SfKLcJJ0KMJDjK6jVUJB5Ebrqw1JaFoDxvFZkW+GwgnNUbiZPAFL3f+F3nPPWfAyDculEeit6TQWfdl6JTg3JeAp9FgbeXGp8/SamWTPLeTyKRgTUaSltdpBmcTowhQuAgDxtEGwSjjatFuELrYfqEr0BsJIdDbYVb4hhB+8nIkoeTWgyPShRQAYj7xzuSXow1RfLOcjlbwGXI3v0qeGADlGQ09HwBa+YXcvdAsxwXk5lDKXGdT4/BrC0klEJCeGZMW/GAH+fEOccOKaJyuXbI6mJ8tykMKRm167UDr4WvpiKCvs7+O8zTmSHd/OXQvqeyx5nDRM2my04Ehsn9DJvDOw38juKgyGY49F3CkmvdTSSDQ/QvRVsDfXUEGzkBP96vkr6Aw15ojZVBAGJlT1tBSFzTrmFFBog9mf+COw6nmIfA1xMpvvVYkmdify1cC6WWc+3BZ7LprLqD/PpersYAE/C8KnqC8rl8Sx7BN1iKc7TIeZK19MmFRBheNQCOo1H5E6lDhrk8D4MDhvoPcZZBshXb8QeF0pGxr4ABZJJA631A5FGGUl2BEFgXXyNCa7AFWQCCnXL3gCiUmPIwwrjc1OlUAEvcSCUhA2CXwjGioM5Cl0+BaRECiBn/IlyCIJP7ar5FEoE6nDOBA5aoZEGAuKSXI4EBbC0SYC4BuKMpI1rCwJ9Z/lrTIWu5PvcPT/E374vAy5lADuSKz0XEq/MA/+VwqXQBrBtf78AAKKPvEscXpg+gYzTEroLksC2AfWixVDwgVSG3hwSgX+WB5hTaXSaJ4YPfj6GLAODPqdsxZt+EyQFfwuGNv5AYhdrZ8K7iPJvV2WRs1nQI4oL5lBMRqDKasdhKwvZFw81Q/JK5Ab0I3tcV8a5DmznXaWmECfpwXThDvvuU3NPeduEjaMDPPDM7C6hPRLXO65MMBgVMvVVafN1kg3GQqdfAhKRQRk20BWkSJ1Hkq7KQJEj",i:"AAABAAIAAwAEAAUABgAHAAgACQAKAAsADAANAA4ADwAAAAIAEAARABIABgAIABMAFAAVABYAFwADAAUAFAAYABkAGQAaABQADwAWABsADQAcAA4AHQAeAB8AAQAgACEAAwAiAAQAIwAVABQAJAAHAAYABwAkAA8AJQAmACcAIQAUACgAIQAYABQAKQAqACsAKwAqACwACwAZAAkAGQAlAAkAFAAaACMAAQAnACYAGAAgACYAAQAmACAALQAuAC8AMAAAACQAJAAAAA8AJQAZABgAJgAlABgAMQAyADMANAA1ADYALwA3ADgALwA5ADcAOgA7ADwABgA9AD4APQAGABMAPwBAAEEAQAA/AEIAQQBAAEMAIwAaADoAOgBEADsAGwAWAEUAQgAeAEAARgBHAEgASQBKAEsATABNADUATgABAE8AAQBOAFAAUQBSAFMAVABRAFMAVQBWAFcAWABZAFoAVQBYAFoAWwAtAFwAXAAtAF0AIgBeAAQAXwBgAAoAYQAjAGIAPABhADoAYwBkAGUAXgBmAGcAXwBoAGkAXwBpAGAAXQAtAC8AagBrAFQAVABTAGoAbABtAFEAbQBuAFEAUQBuAFIAEgARAGgAbwBXABIAEgBwAHEAcgBzADcACQAlACcACQAnAAoAdAB1AHYAdwB4AHkAdwB5AHoAewB8AH0AewA2AHwAZgByAGcAfgB/AG0AgAB7AEUAewCAAIEAUwCCAIMAUwCEAIIAPwCCAIQAIgADAIUANQB1AHQANQCGAHUAhwAfAHgAHQAfAIgAiQB5AIoAiwCMAIoAeQCLAIoAfgCNABMAUwCOAIQAjgCPAIQAkACRAEYAkgCTAJQAlACTAJUAjACLAJYAawBqAA0ADQBqAIMAagBTAIMAlwAHAJgABwCZAJgAeQB4AIsASQA3AEoAdwCHAHgAmgCbAHcAdwCbAIcASQCIAIcAlwCYAJwAnQCXAJwAEwCeAJ8ACACdABMAEwCdAJ4AKwBMACkATAA0ACoATAAqACkAeAAfAEIAHwAeAEIAiwBCAJYAiwB4AEIAhwCIAB8AiABLAB0ASwCIAEkAPAA7AEYAggBBAIMAPwBBAIIAlgBCAD8AKwAsAE0AjwA/AIQAPwCgAJYAfwB+AJ8AoACMAJYAoQCiAHcAogCaAHcAiQB6AHkARgA7AEcAowCkAKUApgCkAKMAMwCmAKMAHgCjAKUAbQB/AG4AfwCnAG4AnwCoAKkAnwCpAH8AfwCpAKcAUgBuAKcApwCOAFIAEwCfAH4AfgCqAD0APQCNAH4AEwCNAD0AjACgAIoAqwCKAKAAqwCJAIoAjgBTAFIAjgCnAKkAjgCpAI8AqQCoAKsAqwCPAKkASwBzAB4AcwAxAB4ANQA0AEwAoQCsAK0AoQB6AKwAegChAHcAjwCrAKAAgwBBAA0AQQAcAA0AfAA2AHQAdAA2ADUArgCsAHoAFAAWAA8ADwAoABQArwCJAKsAsABIADQANABIALEAlQChAK0AnACyAJ4AngCyAKgAngCoAJ8AoAA/AI8ADABWALMAVgAMAHAADQAMAGsAswBrAAwAQAAeAKUArwCuAIkAiQCuAHoAtACsAK8AtACtAKwAMgBzAHIANQCSAIYANQBNAJIAqACvAKsAtQCvAKgAmwBJAIcAmwA4AEkAtQB2ALYAtgC0ALUAtACvALUAlACVALQAlQCtALQAZgCmAHIApgAzAHIAtgB2AHUAdgCoALIAdgC1AKgArwCsAK4AbwC3AFAAbQBsALgAUQBUAGwAkgCUALkAuQCUALQAhgCSALkAtgB1ALkAtgC5ALQAhgC5AHUAugBpAIUAaQC7AIUAMQCjAB4AMQAzAKMAvAA7AEQAcwAyADEAdAB2AHwAdgB9AHwAPgA9AKoAAQBfACcAUABfAAEACwC9AEQARAC9ALwAvAC9ABcAAgAoAA8AQwBAAL4AXwBQAGgABwCdAAgABwCXAJ0AcgAzADIAuACqAG0AfgBtAKoAvwBaAKoAvwC4AGwAvwBsAFoAvwCqALgAHABBAMAAIgDBAF4AhQDBACIAtwBvABIATAArAE0AgADCAIEAgQDCALAAsADCAJAAOAA3AEkABAAtAFsAUAC3AGgAtwASAGgAgQA2AHsASgA3AHMAcwBLAEoAIwA6AGIAYQBiADoAVADDAGwAbADDAFYAVgBVAGwApgDBAKQAZgDBAKYAmgBdADgAmgA4AJsAXQAvADgAOwAFAEcABQA7ALwAmAB9AHYABABeAC0ALQBeAMQAYwBlAKUAxQCxAEgAxQBIAEcAKgA0ALEAsQAsACoAHQBLAB4AWABXAE4AVQBXAFgAUABOAG8AQAClAL4AvgDGAMcAbwBOAFcADwCZAAcAwADHAMYAZABpAGgAyACSAE0AyACTAJIALADIAE0AyQDIACwAyADJAJMALADFAMkAogDKAJoAygBdAJoAvQDLABcAAwDLAAoAywADABcAngCdAJwAWQBOAE8AWABOAFkARwDMAMUAxADNAC4AZwDNAMQAzQBnAHIAuwDBAIUAVQBaAGwAXgDBAGYAGgAZAAsAGgALADoACwBEADoAdgCyAJwAmAB2AJwARQB9ABsARQB7AH0AJAAGAD4APgAwACQAPgDOADAAkABGALAASACwAEYAFgDPAEUARQDPAIAAzwDCAIAAxgC+ANAAvgClANAApQBlANAAXwAKACcAgQA0ADYANACBALAAsQDFACwAyQBcAJUAlQBcAKEAyQBbAFwApAC7AGMApQCkAGMAuwCkAMEAyQDFAMwAWwDJAMwAZAC7AGkAZABjALsADgDRAAwAHADRAA4AwADRABwADADRAHAA0QBxAHAAmAAbAH0AmACZABsAmQAPABsAQQBDAMcAxwDAAEEAvgDHAEMAkwDJAJUAXACiAKEAXADKAKIAXABdAMoACgDLAL0AwADGANEAswBUAGsAswBWAFQAVgDDAFQAOQAvAC4AcgA5AC4AzQByAC4ANwA5AHIAzABHAAUALQDEAC4AxABeAGcAWgBZAM4ABQC8ABcACgBgAAMAugADAGAAxgDQANIA0AAQANIAYABpALoAVgBwAFcAVwBwABIAaAAQAGQAugCFAAMAzAAEAFsAEADQAGUAZQBkABAAEABoABEACwAKAL0APgCqAFoAWgDOAD4AzgBZADAAFQDPABYAzwAVAGEAFQAjAGEAIQAoAAIAAgABACEAIQAgABgAwgCRAJAAwgDPAJEAzwBhAJEAkQBhAEYAYQA8AEYAzAAFAAQAMADTAAAAAADTAAEAMABZANMAWQBPANMAAQDTAE8A0QASAHEA0gDRAMYA0gAQANEAEgDRABAA",lo:[-1.0136,-.4059,-1.0236],s:2.1041},rock2:{p:"cEuEQ///pTz+SEP8iTH2RKv6kFbERgv7ulh8S17zxjNRPJL62z2EIBvrl1jEMQ73dCd+S8Hvhi1AT+jqfRrSR47nqzgiKOLpg2P8IgTkW196NU3zZh33NV/dBRRzM97C7R0rKBG/2Ri4RGcdOBd0OnURzwNfOIgt6nwGOT5OSHddUQlcwnlhNhRxa4coRwQdhHcKRjoPu2pIS8MRtCv4VtPSW1LnJ+cDVUq5JIUGmlB7L+cIoTuDHi7oY1wqH/XjEWANRWLyh2DtR6XunEQBUB7YgSdtGBzMPT60EKnTkE+1DpfNdiJcPw8PYCPEIbcUbxrLNqEPxVdDSrPRrWnZO//Y1BFlUL7VSQ6bTcHGWGN7F2/dkgwjRU2+w3CyKL/H21GIBZe/NSKxVmrCGz6NDwTMmEq7VZ+642I5QRrMhVYrUV7AmmcnKkYF4HhSFd4S51ckG7IGHWwEDtbCgxDvTEa2CiyoUT6wP24lMVbENDVlV++19hr3F/md1DikA1K6EVt4VPGsARP9J2KjuHxxUvpQzl6CQxevkxFxJtAZVRGNIAwuzAkrJG0qIAldRsSm4itjBSmtaWcpKRW/fybRD5WtrmgfLl+8NmbKHEG4EZSoFf4dyY0LCdQ3R3TwAd9JeGVzJFm3WBiGJXyo5W0PHoK4gW3hD1ywUE65XMunk2ovKUemp2xACtiwGkuZAsKwAjlkBHaYIQkMIjBA4QQfJikriA7wIYs6gmoXBX+stAsMSwqPai36U8uRb0YpXr6kLG7bBoupLV1xBduhjQ/DIyuYFmgrVauWznTROsCHi3ErCNaS6RUAGC+TvFHmXL+Snmi8MO2ehQduNV14dFwwA0ee23v2WCMnzIMbVYdBkhHxTqqRohDGJ4CB0y2tBYCVWx9WDCeI9QU1MXsjAACFLg84EHjqIS+Sww2mMPwYzQtgLJwjHR2pT76CuB1oSj54rDr0VnR17n3AE7B9PV9pEgUUxxW3D8WC/l15X6+L9QgfREdypoqXQAYwjoDDV+5OwDO+CQ2D3nZgNEGB3Wg1BqKA4XS8Sxx/4VnZBMd/im0WUfKBHkj2AmiKNVI6ZDVyX2aeZRNlnllaZptfnwwrIZxN0BBIGDFJqQ3+EONcfG+LT3p0lzAxUapqWRw1SB1nCRfoClFwQXptDDR5qGQAAJhj3y8MTZotCifETLtJPHT7WpNvVz+KCCBtE2LkYU51rIAQI7Zu/GwTACRrsXVRXchl+CLQCb5ddINjAixTGzizF2AF3Dl8FFoK8zFQHB8PsgdoQT1dwEv/YtJZppHSFDRNmDOKD3NL5AfFNvBJ8h15GTFBOA6WRD9IMITwJxFc9khnEHkRJ1AMG9wHNUR3FKIrvjhvGOUc302hEjAjVwNgKGNBYEzcYIs2o2IfB8g8eRTqRAM5Zl6gXbg80XJBXw9AHYGvMxdGelG+EHQu7CGNSzwvv5RyDVE50WA4X/on2BC7RGktxo2KKx5BXy00Fg8qOJb/MZAdNJmeLXUj/JpCHQ4baZMNQMUkjD82VjUUGE4eVz4lFJJwM6k3MGkSWp0b+WBTRwINKZrWIjwYUocMHfQPm0+VUroUH37TU5Ic807QS4AOizl5MsYSq4wsQZwY4ktSOdIO9UTYJfkNfIk9JJIPoUeoFd4BzU73M5sHeFqrQFQHXGkfMzQJt0LEFwAAAEdtHrwE",i:"AAABAAIAAAADAAQAAAAEAAEABQAGAAcAAQAIAAIAAwAAAAcABQACAAYABAAJAAEACgACAAgAAQAJAAgAAgALAAYADAANAAcADgAPABAAEQASABMAFAAVABYAFwAYABkACwACAA4ACAAJABoAGwAcAB0AHgAGAAsADAAHAB8AIAADAA0ABAAhACIAIgAJAAQAHgALAAYAIwALAA4AJAAlAAYAJgAnACgAIgAhACkAKgAgAA0ABgALACQAIgAaAAkAEAAjAA4AKwAsAAoALQAfACUADgAKAC4AKgApACEALwANAAwAKgANAC8AMAAtACUALQAvAAwAJAALACMAKwAaADEAJQAkADIAIgAzABoAKQAqADQAMwAiADUANgA3ADgALwAtADkALgAsADoAIgApADUAOwAsADEAJAAjADIAKgAvADwAPQAxABoANQApADQAGgAzAD0AJQAyADAAEAA+ACMAMgAjAD8ABQAHAAAAMQAsACsAMgA/ADAAQAAzADUAEAAPAEEAQgAVABQAQwA0ADwARABFAEYALgA6AEcADwAuAEEAIQAEAAMAPwAjAEgASQA8AC8ASAAjAEoASwBDADwAPABJAEsASQAvAEwATQBOAE8ASQBQAEsAPQA7ADEAIwA+AEoAPgAQAFEAUgBMAC8ALwA5AFMAMwBUAD0ASQBMAFAASwBQAFUAQwBLAFUAMABWADkAVwAwAD8AOQBWAFMAQQAuAEcAVwBIAFgALwBTAFIAWQBaAFsAUgBTAEwAQAA1AEMAXABWADAARwA6AF0AXAAwAFcAPQBeADsAOwBeADoAXgA9AF8APQBUAF8AQABUADMAPgBRAEEAUABMAFMAUwBVAFAAUwBWAGAAYQBXAFgARwBiAEEAYwBAAGQAPgBBAGIAZQBgAFwAZgA+AGIAQABnAFQAIQAgACoAVABnAF8AQwBVAGgARwBpAGIAQABDAGQAYQBqAFwAFwBrAGwAXQA6AG0AbgBiAGkARwBdAGkAWABqAGEAZgBiAG4AbwBIAHAAYwBnAEAAUwBgAGUAcQBaAHIAUwBzAFUAZQBcAGoAcQB0AHUAaABVAHMAXgB2AG0AdwB2AHgAUwB5AHMANwBPAHoAcABmAHsAfABnAGMAUwBlAHkAXQBtAH0AXgBnAHgAfgBsAH8AgABvAHAAgABYAG8AXgB4AHYAQwBoAIEAZABDAIEAbQB2AH0AggBlAGoAbgB7AGYAYwBkAIMAhABqAFgAgwCFAGMAXQB9AGkAcwCBAGgAdgB3AH0AgACGAFgAWACGAIQAhwCIAIkAigCLAIwAewCAAHAAZwB8AIcAZwCHAHgAYwCFAI0AjgB3AHgAfQB3AI8AkAB7AIwAkQB5AGUAkgCGAIAAZACBABYAZQCCAJEAkwCUAI4AYwCNAJUAkgCAAJYAggBqAIQAhwB8AJcAmACBAHMAhACGAJIAmABzAHkAYwCIAJcAhwCXAIgAjQCFAIMAjABuAGkAkQCCAJkAggCEAJkALgAKACwAYwCVAJoAIAAhAAMAiABjAJoAgwBkABYAmQCEAJIAmwCWAJAAZwBeAF8AcABIAGYAjABpAIoAFgCNAIMAkQCZAJwAjgCUAHcAfQCKAGkAjACbAJAAnQCeAJ8AfQCgAIoAoQCHAIkAlQCNAJoAeACHAKEAFQCNABYAogB5AJEAmAB5AKIAmwCjAJYAoACkAIoAowCbAIwAQwA1ADQApQCMAIsAmAAUABYAmgCNABUApgCgAH0AFACYAKcAjAClAKMAOACoAKkABwAGAB8AfQCPAKYAmACiAKcATwCSAJYAoACmAKQAPgBIAEoAmgB/AIgAqgCrAKwApACtAIoAiQCuAKEAWQCLAIoAWQCKAK0ATwCZAJIAjgB4AK4ATwCWAK8ApgCwAKQAlgCjAK8AkwCOAK4AoQCuAHgAiQCxAK4AfwAVAEIArQByAFkAiQCIALIAFACnALMApAByAK0AtACvAKMApgCUALUAfwCyAIgApACwABMAmQBPAJwAtgCiAJwAtQCwAKYAcgBaAFkAiQC3ALEAuAATALAAswCnALkARQCLAFsApQC6AKMAFAB+AEIARQClAIsAtwCJALIAsgB/AGsAuwC8AL0AFACzAH4AtgCcAE4AWwBaAEUAvAC7AL4AqgC0AKMAfwBsAGsATwBOAJwAtQCUAJMAWgBGAEUAEQCwALUAEwBxAHIAuQCnAKIArACeAKgAcgCkABMApQBFALoAvwCTAK4AwACuALEAEQC4ALAAdQBGAFoAYQBcAFcAlwB8AGMAtwDAALEAwQCzALkAkwC/ABEAcQB1AFoAuQCiALYAKwAKAAgAwgAZAMMAEQC1AJMAOwA6ACwAuAARABMArgDAAL8ALQAMAB8AvQDEALsAwQB+ALMAqwCqALoAvgB+AMEAfgAXAGwAGgArAAgAwQC5AL4ArwC0AE8ATgBNALYABgAlAB8AqgCsALQAcQATAHQARABGAHUAvgC5ALwAEgB0ABMARAB1AHQAvQC2AE0ARQBEALoAQgB+AH8AlACPAHcARAAnALoAvgAXAH4ANwDFAE0AKABEAHQAtACsAKgAwADGAL8AqAB6ALQALgAPAA4AvAC5AL0AxwC3ALIAugAnAKsAwwDAALcAJwBEACgAtgC9ALkAAwAHAA0AxwCyAGsAtwDHAMIAAgAFAAAAJwCfAKsAyADGAMAArACrAJ4ANwBNAE8AJgARAL8AdAASACgAyQAnACYATwC0AHoAFwDHAGsAPAA0ACoAbQA6AF4AtwDCAMMAFwC+AMoAnwAnAMkAwwDIAMAAngCrAJ8AygC+ALsAyQAmAMsAJgASABEAFQB/AJoAjwCUAKYAxgDIAL8AnwDJAMwAywAdAMkAxwAZAMIAvwDIACYAJgDIAMsAUQAQAEEAygAYABcAFwAZAMcAHQDMAMkAuwDNAMoAogCRAJwAHQAcAMwAkACAAHsAegCoADgAzgCpAKgAHQDLAM8AXABgAFYAxQC9AE0AwwDQAMgAyADPAMsAHACfAMwAzQC7AMQAqACeAM4AGADDABkAygDRABgAngDSAM4A0wCpAM4AOAA3AHoAHACdAJ8AnQDSAJ4A0ADPAMgAqQDTABwAzQDRAMoAxQA3AM0AHQDPANAASABvAFgAvQDFAM0AzQDEAL0AnQAcANIANgDQANEAHQDQABsA0wDOABwA0QDNADYAOACpABwAGADQAMMA0AAYANEAOAAcABsA0AA2ABsANwA2AM0AzgDSABwANgA4ABsAAgAKAA4AFgCBAJgAugCqAKMAWQBbAIsASAA+AGYASABXAD8AJgAoABIAMAA5AC0AjAB7AG4AkACWAIAA",lo:[-.8577,-.5654,-1.35],s:2.991},rock3:{p:"aiyXA11rRxBaCcBluxy8CH1L7Q0hECxmaBPBDaduPgh9D/FwxxugG2pdXiGyL0JgI1+PCfpHfFXCBgVgTFUfBlRQlnE+EzphMknxCvdNvE2CCZpc9lcDCTpzGmP5Ed9yE1wJCYuDT9VDBptHxehWAd5P3bzQDKVaLM4yD1Vog+l1HLcQuuB1EXMd+9KeGVwNG9+7GT8UQ8a2Ea8Y7b3+GRwNFtEeEbUg/8zlCuIn5+bTH8URDrQPIiUROEghAwKCGUvqCFGc7zMAAGSQLl1FDL6KNFWDCj+U815jCZGUI1aLCVCavjmfEz+bbCWXDdiZEWEUFiabHFmLF9WacUf5EhCfMTYGBoRVVDBXCAdPPf+lECUkou6SEigf//8DCFo+7vplBiw3u/doDa0t8vNkF5wyBXTjUDxlY3O4UrtxtYCzTBZkWmJGT5OHfX9rSuSKIGJxRDuKenVWRA6P/ZzBNX2E+ofRMLGTYnCZOMWQMVbdWJ5/sz6ABp9rWy2ZBf50mSJwBXuSC3RNC5kOt294DBYYmmoyBhIgNH0SE6cbmnb2DS4wN5x/ETI0rKKHFGZJuYaxFLwUuXvVFSBIPGucDDk3eYO/LqIMl30zK1oLgIS6OrYjNWtfMsIY0XjWOFYswUptMWwlAlq3OJUirV2WFbQIkjWIQZBXAi4xUApu6DmuXPZjHTnOTlR2jENfXHx3qUTXUVWE+hvSM2xphRlFQTN+XTUFTSGKWUPxP/M9bFSXV9NdikzpXEtkoEGaXjltcl7uVIRuwogtE1JwAG6qFYZ6yHrYEyhxOohDEZOKSHfoEpORvoGJGwyUJY0tHnSVgH3HICaZB3hRHpGVH2FlIXiZXHfBNl6NRJ3sKLGHhfJpBJQ7oLbzDqJJgvbuEi5AzOEIJyMhwugeKfEnw9feLwRAkfAsIK1EGN/YMEQ7AuaiJjM++dstNVVIQQi9EGJ86BzxCJuLbB0gD9eV5wY6FuKRER2ZCv1121Z5Bc8mSFlfB6EVSFBjDTwVzlDWCUg+jkvlEGYkhEmNEswVgTubD8YZe0ImInAjwD+yNVE1dTohKos5BTwKLMaV90mCTKyJxqIPP8M8l6mrNlwnYJr4OecsnJe1P4E4SoJMPRQy4X76PuU9/2hgSJo7Q3iTQ+c43awlNVs836/IMnUqOolpQ1VHFrDeMnZPaqHoR/lVvofrR8VW7LuvQZRiVaWbRBpxILlmPORn5pQ6RdZ/U7SJFIB11KrzErleOtJBI6Bi/LfLHBd0684NNQ5Z/+IyLe9UolTwT/E4d0peSb8+gluMUKZImo0xEq5Uh56RD6xpWaOaE/V+JYnBD/1jgC2nDXswayNBHGxG2zeiHmIsujVMKBw4sx2MGk+bZqu7ISgK3pEeFgAADW+OBwoBXwQEFzx7WAVZMJWOTw3xNFmDAAAQH4CQvhJ0Jx2XEwrzK3OWfxJTOzOG0iJpQGGMhREqNxiVFPiMAlBNgvkXCSRPzOXpCuxdiiTfNJ6bDlw7SX+NuGi5VbRiz3ElSahg62EuTrtXtFx1UdxcvPFqFLVRt+x+FWtaUr9aL1ExqLBrD0Uzq1SlBpELX1CUEn8KulW4CXoEBERlGAMTDV8wC/wEu5E1F9AIW2eSCdkRjnlKHjIIm2oCBiwKpKRbH2x8Fpy9FQ4MwbDMFwIXsbArEzQgJK93K5YXG5q4JMQN",i:"AAABAAIAAQADAAIAAQAEAAMAAwAEAAUABgADAAUAAwAGAAcACAAJAAoACQAIAAsADAAKAAkADQAMAAkACQAOAA0ACwAOAAkADgAPABAAEQASABMAFAATABIAFQAWABcAFQAYABYAFwAZABoAFgAbABcAHAAbABYAFwAbABkAGwAcABkAHQAVABcAFQAWABgAFwAaAB4AHwAgACEAIgAjACAAIgAgAB8AHwAQACIAJAAlACIAIgAlACMAIAAjACUAJgAhACAAIQAmACcAJQAoACkAKQAgACUAKQAqACAAIAAqACYADQArACwALAAAAAIALAArAAAAHQAtABUAFQAtAC4ALwAwAC0ALQAwADEALQAyAC8AMwA0ADUANAA2ADcANgA4ADkAOgA3ADsAPAA5ADgAOQA3ADYANAA9ADYADQAAACsAAAANAD4ADgA+AA0AAAA/AAEAAAA+AD8APgAfAD8ADgAQAB8ADgAfAD4AIQBAAD8APwAfACEAQQBCAEMARABCAEEAQgBEAEMARABFAEMARgBHAEgARABIAEUASABJAEUASgBDAEUASgBFAEkASwBMAE0ATABOAE8AUABRAFIAUwBUAFUAVABWAFUAVgBXAFUAVgBYAFcAWQBaAFQAVABTAFkAWwBWAFQAVgBbAFgAUwBVAFwAXQBVAF4AVQBfAF4APQBgAF4AVQBXAF8AXwA9AF4AXwBXAD0AYQBiAGMAZABiAGEAZABlAGIAEAAPACIAIgAPAGIAYgBlACIAZQBkAGYAZABnAGYAZwBoAGYAZgBoAGUAZQBoAGkAaABnADsAaQBqACgAOwBrAGgAOwBnAGwAOwA8AGsANwA8ADsAPAA3ADkAaQBoAGsAawBqAGkAawA8AGoAaQAoAGUAbQAWADEALQAxABYAFgAuAC0ALgAWABUAFgBtABwAbQARABwAEQBuABwAbQAxADAALwAyAG8AFwBwAB0AcABxAB0ALQAdADIAMgAdAHEAcAByAHEAbwAyAHMAcQBzADIAcQB0AHUAdQBzAHEAdABxAHIAdgBzAHUAdQB0AHYAcgB2AHQAdwB4AHkAeQB6AHcAPwAEAAEAewB3AAQABAB3AAUAPwB7AAQAdwB7AHgAPwBAAHsAeAB7AEAAeABAAHkAQwB8AH0AfAB+AH0AfAB/AH4AfgB/AIAAQwBKAHwAgQCAAIIAgAB/AAwAfAAIAH8ASQAIAEoACAAMAH8AgAAMACwALAAMAA0AUACDAIQAhQCEAIMAJwAmAIYAJgAqAIYAKABqACkAKQBqACoAagCGACoAagA8AIYAOACGADwAOACHAIYAiACJAIoAigCLAIgAUQBPAE4ATgBSAFEASwBNAIoATABPAE0ATQBPAIwATQCMAIoAigCMAIsAjQCLAIwAUQCOAE8AjgCPAE8AjABPAI8AIgBlACQAZQAlACQAZQAoACUAiACQAJEAkQCJAIgAiwCNAJIAjQCMAI8AkwCIAIsAlACTAIsAlQCUAIsAiwCSAJUAkgCNAJUAlQA1AJQANQCVADMAlgCTAJQAlgCXAJgAlwCWAJQAmQCXAJQAmQCUADUANQA0AJkAOgCXAJkAmQA3ADoANAA3AJkAFACaABMAmwATAJoAmgAUAJwAnACdAJoAdgByAJ4AnwCeAJwAngCTAJYAngCWAJwAlgCdAJwAnQCWAJgAUQCgAI4AoQCgAFEAUQBQAKEAUABcAKEAhQBcAIQAXABQAIQAoACiAI4AVQCgAKEAXACFAFMAXABVAKEACwBJAKMARwCjAEkAowBHAKQAmwCkAEcAmwClAKQAowCkAKYAowCmAAsAYQCmAKQACwAIAEkApwCAACwApwCoAKkAAwAHAKgAqACqAKkAqQCqAIUAqACFAKoAqAAHAIUAhQAHAFMABwBZAFMAqACnAAIApwAsAAIAAgADAKgAJwB5AEAAqwB5ACcAIQAnAEAASwCsAK0ASwCtAK4ABQB3AK8ArwAGAAUAdwB6AK8ArwCwALEAsgB5ALMAswC0ALIArwBZAAYAsQBZAK8ABgBZAAcAsQBaAFkAWgCxALUAtQC2AFoAtQC3ALYAsQCwALUAsAC0ALUAswC3ALQAtwC1ALQArwB6ALIAegB5ALIArwCyALAAsgC0ALAASgAIAHwADAAIAAoAtwBbALYAWgC2AFQAVAC2AFsAbQAwAC8AbQASABEAuABtAC8AuAAvALkAuAC6ABIAbQC4ABIAuAC5ALoAFAASALoAjgCNAI8ACwAPAA4AqQCFAIMASQBIAEcACwBjAGIADwALAGIAYwALAKYApgBhAGMAqwCzAHkAJwCGAKsAqwCGALsAWwC7AIYAuwC3AKsAswCrALcAWwC3ALsAvACHADgANgC8ADgAvAA2AD0AhwC8AD0AhgCHAFsAWABbAIcAWACHAFcAhwA9AFcAvQA0ADMAogCNAI4AjQCiAL4AvgCVAI0AvwC+AKIAvwAzAL4AMwC/AL0AlQC+ADMAoADAAKIAoABVAMAAogDAAL8AVQBdAMAAXQC9AMAAvQBdAF4AvQC/AMAAvQBeAGAAvQBgADQAPQA0AGAAuQAvAG8AuQBvAMEAuQDBALoAbwBzAMEAcwCfAMEAwQDCALoAugDCABQAnAAUAMIAwQCfAMIAwgCfAJwAdgCfAHMAdgCeAJ8AkQCQAMMAHABuAMQAxABuAEYAEwBuABEAbgBHAEYAEwCbAG4AbgCbAEcAcAAXAMMAcADDAHIAwwCTAHIAcgCTAJ4AkACTAMMAiACTAJAAxQDGAMcAfgDFAH0AxgDFAH4AgQB+AIAApwCCAIAApwCpAIIAggCpAMgAUABSAMYAUADGAIMAxgDIAIMAgwDIAKkAfgCBAMYAyADGAIEAgQCCAMgAyQDFAMcAQQCuAEgAygCuAK0ASACuAMoASABEAEEAQQBDAMsAQwB9AMsArgDJAMwArgDMAEsASwDMAEwAzADJAE4AzABOAEwArgBBAM0ArgDNAMUAxQDJAK4AQQDFAM0AQQDLAMUAxQDLAH0AxwDGAFIAxwBSAMkAyQBSAE4AOgCYAJcAmwCaAKUApAClAGEApQBkAGEAmgCdAKUAnQDOAKUApQDOAGwAZwClAGwApQBnAGQAnQA6AM4AzgA6AGwAnQCYADoAbAA6ADsAzwCsANAAzwDKAK0AzwBIAMoAxAAZABwAGQDEANEAGgAZANAA0ADRAEYAGQDRANAARgDPANAAzwBGAEgA0QDEAEYA0gCsANMASwCKANMA0gDDABcArADSAB4AkQDDANIAiQCRANIAigDSANMAiQDSAIoA0ACsAB4ArADPAK0A0wCsAEsAGgDQAB4AFwAeANIA",lo:[-.7752,-.029,-.5251],s:1.6262},rock4:{p:"BWTwYd43CGTRX/hLCofXZQ43CUkuaKdL8lweYyVbTZdmZgs3Uq5CYZ8vkIoiY5sZY3HIZZoes4GNYeYuNqDyZ2NQEoOyZNRWK3frYT5s548PZshrZ421ZV1+nYA0Z2mBs1GsZLhyEdpqVIcYELfLZ0BK39QUZO5ILNdcaJ1UnN2/YjJSzMCKatJnos8eaz1mRcV8b5p1NMulCGKmTdExEeSqVMoFDJKrxrr3EC6t5tsgF7ekf9nRO1OkFuWIG6cJGe/UP3YUM/dvHtcRscrPFhkJV9awNrURw+lJFZwVtsQ8UGynsKH7QECznpuGZ4yvub3KYw6lhbWbaLSnIMAlaXmZrGHfZGEljlCqYt4XBT/kaFNFl2ggYnEeC6ffaI+V5NrXNd+Ip9maN7t38s/oSkx1N9SCRi2C/c1DTEeBZMkBSi+XFt+xOOCZw8h6U9OYXM9AVy5t/sTpWueO98o1Ybt6B8pXbkp/FxOLIyM4PQOMLWVeBxMUS8lUyxEfLaV69BhaTIJayxt9Q2CNaCpqYm5SHTZQXRqQhiIYQ1Wiw4LtK+22GkxlWomtwWtzIv6xWVscXBSuQkPkYxOPLFL0YLibXkbhYYifljyyV+2sczsOYKafHzqlYc6Dhlu3X7iqsNj2E5UU/L1TE/YIEpxaCaQYo53pDpgIloboBkkOMXPDCakHsIKNBUE+NzMHEUcewJt6W3AT4IBBRmYMYmZAJ4AFAIB8VDq1xXlgZ72r25bna7WqiiktY3dBgx6/LmQl0Tr2ZH4mkt72VOJK6NxgTTFOPet5NChD6Oe5WUlAGjmpPCoCa0B2UzoHdCorMpwOWVdNYlINmYI1YFESIT/vWssOaGFZZUUVdPZcGNRMQvuiHJg80/fNHthFoeJ6DrFEffESFRJjQPBzE2ovx/JnHlVb6fd7FUY42c4BBDaOut6nCx2Q8NNHC8SbZ8nYAq99LNhKBVhgCrtrBRmI2ryFA/mUfIteCrd/AoCSCJ9z0qePAx+AcYdJCWlp/3Q1CO1b57VIA/tGLclYAdVPPLMAAApUoeRZDu8xy9ijDD43pcCLDvUckKmeCqg55sqWCIM/xezhE8h6vcHdTcsVp7PZbtWLqZ6eBDCQYYw3EKKc0owVEzCxzpYTDtynyf0+MOoan/taP4IX9OVwSBkTEP+tM4ko1OyZSFAt//jpRuAc8e3HU+AbTOjIVbMxyuoaWKsgc+fpW48yO2r+BsQ4UGI7Cu9MjGm4CsRLF0PoEwVBOk61E+5UJCdOFhgyfSUNE3E7zg4mGVVBGDyYFTZSEwtWGAZUZzadG+xh5lpgFBRohVNSGot6U2aBF1yQq0g3GQJwwwxGHUt6hVnLCTkIbkUCFgAAWkgFCp0HiTtKDIgKlx8IIF4gqTVUJD0AaykpIRAQA0Zoaf5gQjj8Z5ZfHiHgN2iw0OsHHi6BGaYWB+KiO7+5VXcZZSLRH32hfRs6J0apBBmNHgSF3BJAI9iHgTMDHkumEzCwIUewhSIzKMmv5EIRZfl2pZ04G1K16tsPFcScJOQaEH6Kcd8TGieTJuB5JYScoeblDauBSt/3DR2VNtlBDTqd+f5qHW4qYf2PJNQjG/XAFeIgMf0lIwkV//8oIAwf3/3rGtcgAAD8HJRet3edF0+Ud3dBGvKjSGguGx+SNF6fF9WZ9ILTGQOyJlp0GoymcEZKHa2w",i:"AAABAAIAAwABAAAAAwAEAAEABQAGAAcABwAIAAkACQAFAAcACQACAAUABQAKAAYAAgAKAAUAAQALAAIAAQAMAAsACwAMAA0ABAAMAAEADQAMAA4ADAAPAA4ABAAQAAwAEQASABMAEwAUABUAEwASABQAEgAWABQAEgAKABYAFwAVABQAFAAWABcAFwAWABgAGQAaABsAGwAaABwAHQAeABoAHwAgACEAHwAiACMAJAAiAB8AJQAmABoAJQAnACYAKAAnACUAKAApACcAKAAqACkAAAArACwAAAAtAAMACAAuACsACAACAAkACAAAAAIACAArAAAAKgAvACkAMAAxADIAMgAzADAAMgA0ADMAMwA0ADAANQA2ADAANQAlADYANAA1ADAANQA3ACUAMgA4ADQANAA4ACoAOQA0ACoANAA5ADUAOgAqADgAOgA7ACoANQA5ADcAJQA3ACgAKAA3ADkAOQAqACgAPAA9AD4APwBAAD0AQAA+AD0APwBBAEAAQABBAEIAQQBDAEIARABDAEEARQBGAEcARQBIAEYAEABJAAwASgAMAEkASQBLAEoATABDAEQATABNAEMATgBNAEkATgBDAE0ATQBLAEkATwBGAEgASwBGAE8ASgBLAE8ATQBMAEYATQBGAEsAIgAkAFAAUQAiAFAAUQBSAFMAIwAiAFEAVABTAFIAUwBVAFEAVQBTAFQAVgBXAFQAUQBVAFgAWABVAFkAWgBZAFUAJgBbAEUAJgAnAFsASABFAFsAJwBcAFsAXAAnAF0ASABbAFwAPABeAF8AXwBeAGAAYABeAC0APgBCAF4APgBAAEIAOABhADoAYQAXADoAYgAxAGMAYgAyADEAYgA4ADIAYgBhADgAZAAVAGEAFwBhABUAZQBmAFkAXwBgAGcAWQBaAGUAZgBoAFkAaABpAFkAZwBgAGoAagBoAGYAaABqACwALABqAGAALABgAAAACABpAGgAaABrAAgACABrAC4AawArAC4ALABrAGgAawAsACsAZQBqAGYAZQBnAGoAbABtAG4AbwBsAHAAcQBsAG8AYwBsAG4AbABjAHIAcgBjADEAcAByADEAcwBsAHEAcABsAHIAdAB1AHYAdwB4AHQAdAB5AHcAdAB6AHkAdAAZAHoAdgAZAHQAewB8AH0AfgB/AIAAfAB+AH0AgQCCAIAAggCBAHgAeAB3AIIAggB3AH0AggB+AIAAggB9AH4AgwCEAIUAhQCEAFIAUACDAFEAhQBRAIMAhACGAFIAUQCFAFIAhABvAIcAhwCAAIYAhACHAIYAgACHAIEAhgBUAFIAVACGAFYAhgCAAFYAeACBAIcAeACHAG8AcAB4AG8AdAB4AIgAcACIAHgADgAPAF0ADABKAA8ADwBKAFwAXQAPAFwASgBPAFwATwBIAFwAaQAIAAcAIwBRAFgAWACJACMABwBYAGkAWABZAGkAFwAYADsAOwAYAIoANgAlAB4AJQAaAB4ABgAKABIAAgANAAoAAgALAA0ACgAYABYAGAAKAA0AGAANAA4AfQCLAHsAiwCMAHsAjQAZABwAiwCOAIwAjACOAI0AGQCNAI4AjwAgAJAAIAAfACMAkQAgACMAkgCTAGMAkwCSAJQAkQCVACAAlgCTAJcAmACWAJcAYwCTAGIAjwCQAJQAkACVAJQAkAAgAJUAlACSAI8AkwCUAJcAlwCUAJUAkQCXAJUAkwCWAGIAYgCWAGEAZABhAJYAZACWAJgAmAATAGQAEwAVAGQAVgCZAFcAmgCZAJsAmQCcAFcAmgCcAJkAmQBWAJsAfwCbAFYAmgCdAJwAVwCcAJ4AnwCgAJ4AnACfAJ4AnACdAKEAogCfAJwAoQCiAJwAoQCjAKIAgAB/AFYAmgCbAKQApACbAH8ApACdAJoAnQCkAKUAfgB8AH8AfAB7AKYAfwCmAKQApgClAKQApgB/AHwAnQCjAKEApQCnAJ0AnQCnAKMAowCoAKIApQCjAKcAqQCqAFUAqQBVAFQAVwCpAFQAVwCrAKkAVQCqAFoAqgBlAFoAqwCsAKoAqwBXAKwAngCtAFcArQCeAKAArgBlAKoArgBnAGUArQCvAKwAVwCtAKwAPACtAKAAPABfAK0ArQBfAGcAqgCpAKsArgCqAKwArACvAK4ArwCtAK4ArQBnAK4ALwBdACkAXQAnACkAAwCwAAQAsAAtALEAXgCxAC0AXgBCALEAYAAtAAAALQCwAAMALwCKAA4ADgBdAC8AGAAOAIoAOwCKACoAigAvACoATABEALIAiABwALMAeQB9AHcAeQB6AH0AfQB6AIsAiwB6ALQAegAZALQAiwC0AI4AGQCOALQAWAAHAAYABgC1AFgAtgC3ALgAuAC3ALkAugC7ALYAuwC3ALYAtwC7ALwAtwBBALkAsgBBALcAQQCyAEQATAC8ALsAvABMALIAvACyALcAEAAEALAAsQAQALAAsQBCAE4AEACxAL0ATgBJAL0AQgBDAE4AsQBOAL0AGgC+ABwAvgCNABwAGgAmAL4AHAAZABsAkQAjAIkAEQCXAJEAkQCJABEAtQARAIkAtQCJAFgAlwARAJgAmAARABMAEQC1ABIAtQAGABIAvwB1AMAAwADBAL8AMQCzAHAAMACzADEAwQDCAB0AMAA2ALMAwgCzADYAwgAeAB0AwgA2AB4AiADDAHUAdQB0AIgAiACzAMMAdQDDAMAAwwCzAMAAdQDEAMUAdgB1AMUAdQC/AMQAxQAdAHYAdgAaABkAHQAaAHYAxAC/AMUAvwAdAMUAwADCAMEAvwDBAB0AswDCAMAAxgBjAG4AxwCSAGMAyAAkACEAJACDAFAAgwBxAIQAcQBvAIQAyQCPAMoAxwDKAJIAkgDKAI8AJAAfACEAIQAgAI8AxwBjAMYAyACDACQAyABxAIMAyAAhAMsAIQDJAMsAywDGAHEAywDKAMYAcQDIAMsAywDJAMoAIQCPAMkAcwBxAMYAygDHAMYAcwDGAG0AbQBsAHMAbQDGAG4AnwCiAKAAoACiAMwAoADMAD0AoAA9ADwAzACiAKgAqAA/AMwAqACjALgAowC2ALgAuAC5AKgAzAA/AD0AqAC5AD8AuQBBAD8ApgB7AIwAzQDOAM8ApgCMAM0ApgDQAKUAzwCmAM0ApgDPANAAjQDRAIwAzgCMANEAjADOAM0ARwDOANEAzgDQAM8ASQAQAL0A0gDOAEcA0gDQAM4ApQC6AKMAXgA8AD4AugC2AKMApQDQALoA0wDQANIAFwA7ADoAugDQANMA0gBHANMAuwC6ANMARwBGANMA0wBMALsAvgAmAEUA0QBFAEcATADTAEYAvgBFAI0AjQBFANEA",lo:[-1.314,-.4688,-.8974],s:2.492},cliff0:{p:"lGISQ3Bob19vP85lS2eSOT5mMGRSN+RwmWCMUU9gfGGHS4pnH2n+S5pkPl67OcJvyVjFQlphD1EJRc1gpFV4PVxsC1s9U0tgdlOhVa5dK1bvTXVgV069N6xrr07VRS9kGFuWSy5mC1GgSuljPkoUQ2NmLkpsQsZknlXRROVkkFA6UhNh80LLRfdhwmUoU/1aOmACSMxmL2LmSe1krUrbRMdl71yNQq1lTVwERR1nS3arOW5q/2vvMZJx/F+/NeZw60R9PmVnUUuoNTpthEmsVEZa/mtRZIBMnXEvaNxDU3CFakJFimz5ajlI93FNXYZOD3oMY3dMHnE3YDxN8GgAY2tNPWOgZyZN92G2Za1N7GBsbzw5ZVHyWFZX21WJWctcDlK3W4ZbdVt+XTRZ1WBpYpJT4FjjW3RYF1aLWW5aCUymVzVZWViAVzpecVB5ZgFHcVAWY39Jc0XIVt5ZBUhSVhdZGnA+WZ5Qv3OZW9lSqW+GWnlTa3ehVVVY/3oWWyxQEGonUMNeoGlwVThU6F96XH5YblwJaWVJQXwmS6BoM3yLT/ZiCWW/Q25ny3iNRRNqdYlEQMhtPnwOSPtoR3kiSExqsXOiRaBplXg8UARadH7eWEFTcXvfTAhjSDdaQFJhXj0YRm9giDTkSWdbc0VzQYJkqz/DQcRjGCJdN4FeJiiiNAthtkBwRahfF0Q5Ndpq0yygO1hgdTKxS85bUDfMU/RW/j/mVMFWUDGWWZVR0DfJT4FbUTD8Uf9Szyx+TWZWBSbgS2xSSyXVOulf9hrzQ7pWkCZBjL43Mx8zjdk5HCMOiqY3WDa8kLFEeDWlk/JGnSzijkZEuSwlkpFGkinoi3FIPyYJj1VKnkVTlAs/B0ibld88Ukd4l+k8+j93llhAnC55mLE2WzaqlgZBrTdYlQU/Oih8o6Ij4zaYpvAe3zr4qYYZBzUdkj48ejHGjgJAXTY2jtI9Wjftj8A5aDKdjD849UO9kO00cjjZhzI36kWiisw12DagkItChDeklKs+oEIFoQAtyEGOmyY2b0ZClG86vkDkqCgbMEbiodortzAzoKQrMiw+ibk2ZTsuiFs0Lz9Wh1QzVzSslQhFTSHIivZITiSMmiMxxyMKmQg0yCBFmJc1vT1vqWEVZDFVqPkWkDbRqmYVtR9Tlxo4mCEPlS8/gCAzht4xSx2dhhc0nBpVin42wW5mj60zDWtzkdw5+GD3kXc2PVAsk0Q35E7ij/8zn2KojoIy+Frukqg4PF0rlG02rmCDlJw6uV5OmvoxL2Bpls4xE2VwmPAtdmOrmEYyWFh/npk0k1s2osIrw1W5od4ufVz3nII1pFt8niQwJFy1m10vF1jlisYxJl61iGkw5GkRi+8xkF4wiO4qEGv/iOYttWYNovEpbGFgnoUtfGiqnakrZUfzh8swNU4LikMyykifh7M0X2oroP8jimwuorknrW3pm1Qsj2rdlrYvM1y1oIAok14Co5olk1lvo2UlC1wPpV4h9VxPn+wq/2LtpJMjD0qBmfk3ZVGVln0950sqntUzvVOLnLg1xFsYmYw1GmYmnFwni1/ykrs4fFOcixc0oFOhiCUy3l3qlk89KF63l+A+Wklhpm4jJVYNoxAoSl3wnnwt/U19h3cysFmQhc4lPEjMs58GVUmUsaEJkE04tWIDdzsLrzoLEThAriIMaksIs9IJVViEuAAAblOjtJsE/1oHtSME/E4UtQQBgERDrpUOAFxvuE0AvFGosdQJ1U+Pso8KkG9lqGwgyFigqlgZsmf1rqQUl07eq+kRM1n4qYAdJFSlrjgPIkoNq7EaWk5xqSEhyE5op6oiR2SFs4wLWFxBpwcfUWXMswwJhET1qmsSuE3/rtQPZzRYhmYz1C2rhFowXyRtdAEsOxiCeb8qzCHDc5Iy7zJzflceLylRfbEcZDyleGEmxTdNdpcnZj4fcLMwzD2xbQw2ukAkcZcsMy93aqwzIzN9cU0prC7Xcd8tgSgAcRgy7izGbgAydSAzffkh0SN7euUjoCOzeBIinSfZgV8qZiNIfHUcnCGmeFQlIB1zfRAmDi22c/wnESHYeNwoRzrfhIcu6TR5hJYxCzv/gjgp1TtQhSQzgjBcgSoqOC8Qb84swCrZalw1piYpbvsxSidthJgqdCfsbxg2zh7BhEwsljm9dZolVT9+eY8j/DxEe2MiZUK2gHIlE0C3fssfTkDnhfEw6EQDc1ktLTjqcvoowjo/dDQq2UigfsYeBkL6e7EhtkkGdhcrniEhgUArIRtWfBwkAzA9cuwpy0ORcOov5EICbYM43UFna0k0qTrlgaIpOyAzbO02bSVHamA4W0KbbnItXyIkgwMs6hWvgecpJCLBg5wqCzQrYYVDMUK7YpJDdD3TZZ8/oCNlU8lNKC0lXqZIMSXAWclKeyKtXJdIKSOLYCM7USj0ZS40dTULaN00OiX4Zks0XSUSaN83qS0DUIBSwipJTxVUkiA9aVA3zx8iaZIzNh+CZdszR1GkbdM1/WTUeusuzmFze0gxZV+KeSwvGmTxes0qF2Lrd5wu8W/Db1M83mDcg7Uskl1xgjQs0177fpUswl4PdakxTGMadAIy5FsqecQpZ2zGgF4xJGkmf2syQFzIfDIsG2D9fQMsJGdGc1sz3Gu3cDA1VWp1dCYtu2ROdi0r+0tmdMQsWV4yczUxLGoRftQqpGuIf78rfW2SgJ4tTGX1fAUxQlSrcRkyMXole6AuEGjIfMcxVmr2e9Mu23PYbgo5ZFiUgzkjt1RyemImcUr9eG4ky11lhukmv0iDcyIsU1GfgGcewFRUf90j5lg3ft4nwVfLgIMkpVoPe7IrfFm4fAonsE6PfLYhgAwqfrQlgQ/Uf1smYQQefY4igRGxfDklFgUUerAlawT5fickRwUngRIn8BitZ+o05xJkbW0yBxJ4Z2gzBhFIZFc36w07Y581IxB6aSU0pATob9cx7wggYwQzzwVRaEMy7gc4ZZsv3wy9XmM8fBWPY4U2tBXQXyA7+RCgW5pD5QYVYDI8NQYGWypBAgYtV0hCjwYAVSlB6gZ+Ya83nwbaY3Q2hgQGczktAAXRdaMsChBadC8wHRladIMy4QQVgQ0qwARweGcp/AubcQYw/gUcabg3TBvyZZU06AUAXH0/7xVHfbgnvyK0UdtPVBv0UMhNRRwIVJ1Mrg9KVgtEfgZoUAlCyhogVT1KNBPFQ7JVvg+RSQBJ3QxNR4xI2BjcS1lLyRwpTaxLOxk8UvxJaRN7OS1bAw73P+xVswSIPnNUswQMQMtRngVASDlJHgUGRmBMUAauSntFNwWFM/NZEgRJPBxWvgZnTBpDuQN3hzY7PQakh0A3khdhh9xAUgmzig9FyAOsiXFD3gMShM8s1BHpkhY9XgzLjT1AvgTDj1Q8rQxNhfAu3gKvjYA+tQqjhtozoBXHh2o0zQyfh/0yRhOqhxk54gM+glUsQxpHiN827B/BiINAkB7xiQVAEhCxheEwHR4niPxCfh2GiARFFLxGbNlFer0wahxHusHIbKxFGqi+ZqlPJLZLaJZPHK9Ra4xHOLzlaM5Lxcp2aldPv7MnWD5R4bTAYZ9QdaTOVSlNVcE8UJpdGbipTFRdmccjShpf4rGWTwhdc8+mR1tfPqz4SClbsr7rQoZdX830VOBYts0nUX9gs8TGVRBVkMNaYNpSucJzYc5TT7NiTGlbWLPzVsxP58ZmbKVHD64gcDI/ybaHZnROurP2ZeVP3M6GYNtVnM/XWGxXXtcuhOw75dcJhnM5ydOGhNA5Hd7RgqI5kcT9cY1DMb5RdIxBs9EscJtGn9hsb2lHbNRjcjVFsdZodWtDf8wndL9DTtg4d99FPNlpeX1FFdwndmxE9uCYc41GStpSet1DtswubshHSM09cqREuMkkdBZCA8c1f7BAKc/+bfFLitmLb4ZLgeUDbjJJD9/mcVNM+eFzcS9Lot6cbsxKqrQPhCo7VsXeggBBcbqnhOc9UbsvgF1AIcaLhO49Gbilhk48rdbufhtEcMpLgENCXtbJgTBAC9tme8lF8NAxhKY8rdrGfmZEF98UeopDi99zfXxCXtxfgZ1Au8Ymgts/G9U1bUpL59lDbbNNxtMDbQpOUuC8bBhKL7Loc04/9rCbdu0+J6m0eQM+NbEvfYw+WMUYikozlcZbh6s4DtuujOc4qt5riwo4ydRgjkUzqNvGWDBb8NjMXv1Yy+O4XXJdieY5Rk9hseByRxxkeuXUW4NbvOzGVkli6OpAXExbW+MvX55ZWtyLV3ldCeODYCpbJd2mPKJ0utq1UxpgGt5nYutYoOkAQBZwq94palNPH9rWaWBP0dHLZihU9OD/aJtOb+bJYgNYH9CDaaBQPYHiYCZRH4gPWWtPQYwYY6lQiIbBS6ddNYTCUm5TWpPsUqRP5omNQuVpCZfrWqpMrpM1TsJak5HpR8dhjpIGRcNgRHrjYulJooWOZyNE5I/YRcxgj4CiW+FQgov3QnplapsiTP5XWpcMVVRNkabdS1Fd4KfVSYNcTZRpRyVcrpLaQq9ZwpKwQxNdhpRvS5lbwJboSORZxaK1Q1hbC6J9ZKxP3qNXX9FNE6N1b5E9t4HDoHontH8un9YrG4b+nm8oKqkHnAA3q6K1nYQ2SKNOmYY6aKBhlWI7zqmultg5Rpy4mYQ50aa5kuk99ZaUnZ8yvagGo/kqJKA/pjMo4ZnPp0QnB5YdpEIrzJnMkcA7T5j4mVw22ZcJk/06vn/toZQoQYXCoUgl2JEuoLcs64sEne4tu4b6mU0yhophmm8z4YuXmYQyTIoFmLk0H42dlLY5oY5qo+snqKhgoTMxHa8Tl2A6uJhAlu05yJMUkxw7jo19p2MjfXVokl46XYIxlcg6Cnrrmboy83+5kAs29Xcon78oKYcPlMI4UYYQmygzAITrlPc3Z6iUtGUOnJ5quJ4EfJo5uFACkKVguDkGDJXhs9EIpMhVkpoxqshFlqwrhcNylMouP8D4l28ue8Eyl0IqQ8QZmAEsjr09lRwrlbx0kuMuNLymlnouctgTnXcbKtDEmTkmptESmCEjFc99lbglQNXEle4kSNGBm74h3MWXmTclaswdlxYmcc/yk5koX9M0kOArAs7ZkpwolMrSmHwo9M/vnpAc/tKsnAEhGrWNnfUwG7XjooAqULGQoxAqMLnjnuMtNbv6oQUj67fPqQAcHK8frxUVf6tdq9cgq62ery4YF7GGs9ALMLASofUvVq4Tp64lN7kxpbgi/qqMp5Mmkrh7rooN7LjmsMMKvbhwpzwgMbRFuDIGUbFJuIQF87Xls1EKKLoQuMEDbbL2tr0EYLNPs+cIqLqisrIKVb9Ms0IJFrm8s8sLebxCr4wMs7wusqgNL8TjqwwP7r4zss8LhcPgqn0SHL82uIwDaKuCkxU8prNDmKc5sq5Ml0Y1x6+1mHw3VLEBmVg1Kc1PlVUlYL7CngAkUMiDopYb/MNjpSAaycrvkyEpwMe0nLUjzL11pVcbbavVkak7Vq1dmhw3WLE/m2Q0erJimQ4yFbK3nXwzrawxuLADGKgjuCkEirAxuM4DRtTSoqgU2cy6o1UWlrmqqkUWdNO5qKMLfs3fps0TS806qkcSqccWqN8Rt8aEpvgWzc6wnWEhf8tLnHsl0LVKk6U5XbWflIs3k5+Hrgsa58QQsp0NpsiStu0JQsRftq8JINcamIwjJ9ABsuIJuLKNm1YvILeHk6gzdbqWmV0xi7rolR8wSbjDkAk0JroUnZ8upMI6uGUF3G6MpDInsG79rLkTwG6TqF4dLnS+pz8g+HUfqMEcRoqNqUUhVHPWsI4P93lCq74aToVvrKAaknQyso4Mf3ThpHAjXm6Npckiwmu8on4hkGwBpcojJ2/1oWkkIoZPpz0hwXS/oxciHXtCpDwkXH+vrzoPCHyRp5IdXpKPq3kc/5TldA4565FCfAo2xICWgeYurHFGcCswZ3zScVozoIGhanQ+A4ULa5w+R4N+bbg+fIHdalNBfXxWaU5A53p4ZWdFDnXubNc9c36VaEtDRHaCaiI9J3vVZahI+pP/czY4YJFyb7M5BYBkbj01eIJgbNA5b348gwEvhYjWhKUxa3+Ahh8tH3iBgEItKZDjiocymIdpiOguWG/rhxwt/G6KhRsvmHSCgrswP3gwinktVHPuhUItcHR3itkt73v/htwui3Myg+8r9XLlgv0x+nnBhAkteHrofdcuRYPhhwguNIDHh0gvgoqefwYznpExflw0l3NcgEQrYG2QfzYqoY2cib0v5Ir4hs0vg3CtiggvaaGzhQQ4RJtshv01rJjxg8406I9Pib8xNpEchB40m5BNgFU1m5r2iBs09JX8faA015kle3E4F5rrjMc4oqcgi9M2yrD4hpk6AZ7ggZQ4A6qHfMs8waAyfN44F5/wiY44TaKZjl09sp4liQU2FqGOi4A3Eab7jN84xKROjpU7yJo0jmo4C6oNkYY6C6ulio88hK01jhE71anyjgg8Q5/9j+w8XZoEdhI5qKs8dLI+jM7zi00zac/pj0kyyth9kSor8cmwju80U7xhirgz4rqHihY3V7ZWkAM4orUSiyw3zLAijJA7H7Urjpo3m7IGj3I3asbMiu84lL2UjUA0W7FZiyg3MsM9kXIyI8iYkGwxtcF+j5kxqLyxkNIxdblMjA0z57rTjhM23MhRi1w2QsmviDAyR8eNjXA18MgyixwzxsbFiYc0udWnkYMrYskmh8s0U41UuOwAwHdvtEwIgXs6uLwEE4lzuNoA04Q/uJUA/3JPuDoEcWZXuAgDqmtusjELzWoFrj4Q7WW4sWkLy2vRsHoPTH8TuBUD0WhssQgOIm1FuFMDLNKrqwIOXNY6pFcTDNWYpnAPod2Cj7wtCN9EjcEyeNxOkxkpndp9lt8iTNpYmLAhFdcdn+QWleJVfeI+S+GEgIY6n+MCfFlCfeRJdQ9F/ts/i6k35uBbiTY4aep7XhBaqemFXzhX7earX+dWyudxZ2lQXei9ZLVSzuV0cWJKdOW9cj5IKuyIWbJf6OhgY4hUwOxnTlBhou2gUx9i5ex9RkFiBVAbI8x/Ck/UJp564TxsJsJ5eVAyIwB+m1SbLMd2BUyPL4Nw40MaMOxtFlHDJ3t87DxPIvCBgD1RKIZ38ThGJ8N6lEvlNMxrDVOoMSRu+ENxJ6Z2bj0HKQJ1lzesKT11pD4vK0Z0ijNRMd1l11VZJKKEskD7H3iFMk3HHsONlj2wIPmErD2eHa6LmzwDJPCBJiREMRVq2R1dNK9fpisYKzV3BDCKItaEQTIfGomRTjBMHAKRCymhIGaLeTauKbh3xVb/KRJ5w2BcI+SDzGMBL01zDliCNjJvSneCIlGF6nAGLRl30GK/MZ9ztFVqJDF9jmotMAp2F3thJ4p+x3XYL9dugXBlK4F2QHpkKaB30XgnMCdqt4K2NbltfnjFMxFrT3inMylpIG9INm9nzoJRLL10mYT1JTt+oYAiNoxrnn6PJG5/MF4+HWp6OnQkHPR5IV4mHI6L6FmhH7R7Il0XHYCCpF0xIsmAVFUCI+F/F2KJGK2BTRwNJ02Kzxm+JaGK6BiIJvmCDyWPH5GPHRm1IX6JUhvsIFCSdhXrJl2ErxS9JKR8bRzVI1+VqxGgJSSIhxNXIl+SmA4vJGuAfwUAJcaN4xCRI2CVaQAzJgV78wUJKRR+PwZpJsx8IQo7JQF7yAaNJsORmQcXJqWUDgUqJxRzrQPxKBCFrQYFKRyDjAPDJhuGWAKLLPNmZwQ8KktqbAL8KNtsGgP1MGJifgMuOUFaQAPtNMNdAAApJxh34gCfKX5zaAvyJ2x+BRHnJHt8oSf6HhSgjyTCIFCe4yPTI9qdSiNDI36WlRxMJSCYoSpQHOqTqyS4IbmTQCnPI1CWHC3AGaGcKCn7Gbyl9SroFYCpFy29FjOokS6HGzSgbCxsFJSmeDBZFuOhwiypGyCjoyhvHlmqpxsTJXWcwCGxGw+wHyh1Hm6m4iXWJOKadCiNISWdryqrHuik0CCkF6G87RzbFhW8CBfaElbAORucGR288iO2FKS7ESC7Ei6/+BY0EuHFPBr9DwTEyBu3EfPBHBU8E2rDDB7cDlfCkB1aD1/EHiE9EEfAvB+mGy24rhSXIpOrtSbUGTS6sCYIG7W2pSSpEZ+4ZRD+HtmyUBRPGfa8hxXZFy+/IA/5IKiujxrJH3quBhmGHbms1SYOGOGzhyN5GVKy7SXMG+OwbSO0DIW88SV3Dk+9dC6hEmSr5CqzEeGyljQVE8ytlyqrHMurhSjiGP+uLCgFFgS1hCuRFi6xRCpqFWetkykTE4GuISzBFlattSrUFy+udityGrysIy1YFY+tDizvEr+uIxV/IDWkNxTEIFWp7hKfJHaeFA7VIsybgBA2ISupAwmjJTOarg0BJSOkuwswJNqi7CUSDMK9ayv9Eha1SilLEte2eT+iDba8PTJJCx29FytmDU25yywUEB+7xCgUEPi2WirqDNu7mipyCRi7Zj6kCHm9MCClC4O9wnP8CEqecH+PCKKcNnq3CxmWzX/xDO2VKHt7EIyQkXXYDsKPEomsEHiOnIFxEz2MIYVKD8CR9IjYEmWPzozcF7+KKXGtDe2YinCJEHuR/m2sEa6Sm4RZDIaTBmhxE86Ki2/4FpKFIos3CLWaiWFiGNeGe2MEDyuU82GNEzKMNV0TGVKS6l3PGkGJNFuJGz+MAV6vF7uQ+GHzE72UcmJ6Fk2QRGFxDyCXkYREHe9+zWQECsahkmKSC16flGGFDvCi8GABChihGGbQBjCkfnOvBC+k+GTLCAqhnGNsD6+f+V/KEbidI1zIFVSWSIGfItuDG3mzIAODWoQCINSDcVk/HfmPf0LSGp6SbjkeFQaY8TQPF7aa5zA0FrWdET7eC4GnCUpmH5yJK0nEFLKbalJLF8OauE4cE9ufIUhoC2WqrEvQEXufiDWvErykOjlGE3aldjijEbWjnjWtFKKpQjeREhygujy0ETunvzkzEVKfDjyqDhqm+lh6FVOZ7VSiG5GRRlXMEQGiOlVsIHqNQnoeAP+kknUAAKKn84FYBWSfV4eOAgCkRoH8Ajii5oIpB8+bbYytAcuji4JnAG2j24g5AOSkhZOEBL6k8Y4DAD2onGj3BTyoGW/ZAommUGW4AS2yKmn1Af223mUbADayG2kBA3W4f2SUBzent2NJBfmpJWWjA+qt7W3wAEurcnNSAHyn7WWNAPer82QQABuvh2hiAemt7Gg1AJCsRGcpAUq48EDlBnWyPVNLBDa04D6cCeOqJVJTCDuokkZOCbKpwE+yB7ytDkBtCIW0Vj8VBze320dEBlO3gkXyA5288kY3Bbi1bEuYAU+7K0mKBHO6jD1NCTyuwETFB5K72ELqBzO8TE2VDD2om0uACNynCFJwBJe5lWFBCuSjplAjDNCpJly1DOmjaWMkBSGtdFi4Bt6pAVp2BcGs/12nAzmwul37AwutGlnkCA2nG1erCTynsFRzCC+rC1bLBY2uCVeABNCxgTrWEPyufjZ3EJ+v9z3zEP6zODzZD8us/DzWDnWquD0hDqKyWj98CiS09EDSC9e03T7dDA+u7VxnAiWyC1cMAxCyFlkNA2i53164AYK5besRIs2XCu6QJjCaXeesJH2bJermKweSldpLIpWdhfj5JCGZH/XyJkuahPxBI32YiOSwIDiZWtsAIPKdY+Q3H+ecxOX+HZicQeGdG9Kdf+0sG2Cfr+woL/uI1OgzLtaNy9sYOCB9wthrKRyR8vlVH2abU+pTNEmDZPZqLGqRus5FNOx+EslGIKmbMMCVG3abycyVHe2c+LrOH0+YSdOWH6aea9mwG9KaJrQuPS1mg6SQQQBflJnsNeJtwK/bOMxtU6JXLVF8IJMjPUhifZojOANxbYEgMa9saJb/N0VzyY2oMINy8on1MRZvSZazM0F0TZeIMaR0z48SLGF7ZI1fOpBwuJPTPJlqWIjFP0lsZJQ0QBloC9TZDeao4MjJCtapONQ0DHGo+MgjDmapv9HUB9+neMutBX6oWdUUBJqtU8mhFw6bY8/2GKKd2tevEZinp8PdD7umB8hLBQyuFcTRBeWoZr0SCH2oO7pMF6+a8L3LFouaEfNeCAa3oPeFChK4mPQwCt24DfaxD6CyhPpxDEC3jPqiED63s/fsC8yzKPEzCmu0F+3eGPefQuikGYGfputDFbOkD+EvDFKu1fX2DuCwhPbWEyupUfSNCaywXPklEIuyXNzFEP+l09qMARm8oufOA+q00eS8BJyr/exdB1yulOyuCyOwHu0BBQKtHe5oBHmyOOwxB+Cxd/IRBJC55e/TBe62Je6oB4m0lvBZByG0ut3sA4qq//84F0Kl7toHGE+gkOM3GDSilP4OFEyxvvQgC7izmeLlFIqmXeIRBDC+S91lBsiqlrs9BQCyKc3GNS16kcXYNAR9tL13Mq9+sb76M215yMwtO/1vguekOR18D6aQEniYgq5KESucQq/tFCuX26eJCLamI7OjDRefZ6XRD/WXsrQhBs2o/q46BeumTrHlEQuaLJ+5DNyZWqLxCP+kb7LrD4Cey7jvCYmno6guBIOmkqnGHLSSR7FwFp2Z7r24FdaZ3qYTGpGU0bBzHYaXtah/BMKy/Lv7A4y3iKDxA9a4Ffx/JpWXz8wVBMW6craSBe6o+b6ECaWndrv1DIGkGbfbEaCg6bQ7DSmjspvZBWameqJ0BGqlvZwJCf+fZKASA86oApi2AbykLZM4AGan9Jk3AO+oT59nAJir7pYJB82grJ/vAkK0453KARW1AZ7SAg6xlKJRA4KvRIbiIlqATZRLHaOHgI0cInqENI/DHbaHKZWYG3SJSoxQJCWFWZYfIqeK56C5H5+Q+JR6HwKLu6OmFwaR+ptTEXWVtqL/EQmWDJagDg+UhpsMFtuPAKD6G4qSKJ2TH/SLt5BKETeUR/3kHgCbS/IiMryGlPl5LW6QNO70PbZ0bvhXL3aK2fzrIKeZg/PPOsl5//C5Pe5wSPbNNhaDcfAxQO1uve8sQtRrk/eGMZqHkvcWM8+HLj/usO8H",i:"AAABAAIAAwACAAEABAAFAAYABwAIAAkABwAJAAoACwAMAA0ABwAKAA4ADwAQABEADwASABMADwAUABAAEQAQAA0AFQAWABEABAAGABcAGAAZAAUABAAQAAUAFAAFABAABgAFABkADwARABoABAAXAAsADQAQAAQABAALAA0AGAAFABQAGwAUAAgAAAAcABQAAAAUABsAHAAYABQAAAAYABwACQAPABMAFAAPAAkACAAUAAkADAAVABEADAARAA0AAAACAB0AAgADAB4AHwADAAcAAwAIAAcAIAAJABMAAQAbAAgACgAhAA4AIQAKACAACQAgAAoACAADAAEAGwABAAAADAAiABUAIwAkACUAIwAlACYAJwAoACkAKQAkACMAIwAmACoAJgArACoAKgArACwALQArACYALgAvADAAMQAwAC8AMQAyADAAMwAvADQAMQAvADMALgAiAAwAIgAuADUAMgAxACoALAAyACoANgAMAAsANgAuAAwANgA0AC4ANAAvAC4ANAA2ADMALAA3ADgALgAwADUANQA5ADoANQAwADkANQA6ACIAOAAyACwAOwA8AD0APgA/AEAAPQBBADsAQgApACoANwArAEMAKgApACMANwAsACsAQgAxADMAMwA2AEIAMQBCACoAPQA8ACcAQgAXAD0AKQBCAD0AQgA2AAsAQgALABcAFwBBAD0AQAA7AEEAJwApAD0APwA7AEAAFwAGAEAARAAGABgAPgBEAEUARgAAAB0ARwAdAEgARwBJAEoAAABLABgATABNAD4AAABGAEsASgBEABgASQBEAEoAQQAXAEAARABJAE4ARQBMAD4AGQAYAAYARwBLAB0ASgBLAEcARgAdAEsARABAAAYAPgBAAEQAGABLAEoATwBQAFEAFgASABoAIABSAE8AUgBTAE8AVABVACAAVgBSABMAEgAWAFYAEwASAFYAUABPAFMAUwBWAFAAVgAWAFAAVgBTAFIAIABXACEAVwAgAFUAWABUACAAIABPAFgAUQBQAFkAGgARABYAEwBSACAAFgAVAFAAOQBaAFsAWgA5AFwAWgBdAFsAWQBeAF8AIgBbABUAXABeAFoAXgBdAFoAXQBeAFkAFQBbAF0AFQBdAFkAFQBZAFAAOgA5AFsAXAA5ADAAOgBbACIAXwBgAFkAWABPAGEAYQBZAGIAYQBPAFkATwBRAFkAYwBkAGUAZgBnAGgAZwBpAGgAaQBqAGgAagBpAGsAbABtAG4AbgBvAGwAcABxAHIAcwB0AHUAdgB3AHgAeAB5AHYAeQB4AHoAewB6AHwAeQB7AHYAeQB6AHsAewB8AH0AfgB3AHYAdwB+AGYAfgB/AGYAdgB/AH4AbAB/AHYAcgB/AGwAgAB0AHMAbgCBAG8AgQByAG8AggBtAGwAgwB0AIQAdACDAHUAcwCFAIAAaAB3AGYAdwBoAGQAZAB4AHcAYwB4AGQAeABjAHoAhgB6AGMAfQB8AIcAewBsAHYAhwCIAH0AggBsAHsAZwCJAGkAagBrAIoAgQCAAIUAcACFAIsAiwCMAHAAjACLAI0AjgCPAHUAjgCQAI8AkQBxAHAAiQBxAJEAkQBwAIwAiQCRAGkAkgBpAJEAawBpAJIAfAB6AIYAkwCGAGMAkwBjAGUAkwBlAJQAlQCUAGUAZgB/AHIAhQByAIEAcgCFAHAAbABvAHIAdQCDAI4AlgCXAJgAmQB7AJoAmACbAJYAnACdAJ4AnwCdAKAAnwCeAJ0AmAChAKAAoACiAJ8AowCkAKUApgCkAKMApwCoAKQAqQCqAKsAqgCsAK0AqwCqAK0AoAChAKIArgCvALAAsACiAKEAsQCyALMAsAC0ALUAsAC1AK4AlwC2ALcAmQCCAHsAuAC5ALoAugC5ALsAvAC5ALgAuQC9ALsAvgC/AMAAwAC/AMEAwACBAG4AgACBAMAAowDBAKYAwgCfAKgAqACmAMIApwCkAKYApgCoAKcAwADBAKMAtwDDAKEAwABuAL4AqwCWAJsAmwCpAKsAqQCbAJoAmACaAJsAmgCYAMQAqQCaAMUAxgCqAKkAnACeAMcAyACmAMEAmgB7AH0ArwCuALkAsAChAMMAtgDDALcAwwC2ALQAnACZAMQAtwChAJcAoQCYAJcAnADEAJ0AhACAAMAAhADAAMkAugDKAKQApADKAKUAqAC8AKQAqADLALwAywCvALwAyQDAAKUAwACjAKUAgACEAHQArwCiALAApgDIAMIAyADHAMIAxwCeAMIAwQC/AMgAsADDALQAfQCyAMUAsQDMALIAmQBtAIIAfQCzALIAbQC+AG4AvgBtAL8AmQC/AG0AvACvALkAuACkALwArgC9ALkAuAC6AKQAmACgAMQAxACgAJ0AnwDCAJ4ArwCoAJ8AogCvAJ8AvwCZAMcAxwDIAL8AmQCcAMcAmgDEAJkArACqAMYAsgDMAMYAqQDFALIAxgCpALIAxQCaAH0ArADGAM0AzgDPANAAjgDRANIAzwDTANAA1ADVANYA1wDVANQA0QDYAM4A1ADWANkA2ADPAM4A2gDQANsA1QDXANoA1wDQANoA2gDWANUA3AC9AK4A3QC9AN4A3wDgAN0A3QDhAN8A4ADiAOMA4wDkAOAAhADJAIMA3QDlAOEA4ADmAN0AuwC9AOYA3QDeAOUA5wDWAOUAgwDoAI4A1gDaAOUAzwDpANMA2ADpAM8A6QDYAOgA3wDpAOgA3wDoAOIA4gCDAMkA6ADYANEA6ADRAI4A4gDoAIMA4gDJAOMA2wDpAOEA6QDfAOEA2wDhANoA6QDbANMA2gDhAOUAyQClAMoAyQDKAOQAvQDdAOYA3wDiAOAA6gB8AOsAhgDrAHwA7ADtAO4A7wDwAPEA8gDxAPAA8wD0APUA9gDzAPcA+AD5APoA+QD4AOwA+wD8AP0A/gD7AP8A/AAAAf0A+wD+AAEBAAHsAAIB+wADAfwA+AACAewABAEFAQYB/wACAfIAhwDqAAcBBAEHAQUB6gAFAQcB8AAIAf8A/wAIAf4A7wAIAfAA8AD/APIACQH6AAoBCwEKAfoA+QALAfoA6gDrAAUB/gAIAQwBCAHrAAwB7ADuAA0BDAHrAA4B8QDyAA8B8QAQAREBDwEQAfEAEgEGAe8AEgHvABMBsQCIABQBBwEUAYgAFQEQAQ8BDwEWARUBFwEWAQ8B8gAXAQ8BEAEYARkBGgEYARABGgEQARUBGwEBAf4AHAH7AAEB7QD7ABwBBgEUAQQBFAEHAQQBHQH4APcAHgEfASABBgEIASEBBgEFAQgBDQEiAQsBDQELAfkA7AANAfkA9gAfAfQA+wDtAAMBAAEDAewAIwELASIBCwEjAQoB/wD7AP0A8gAdARcBAwHtAOwA9QD3APMA9wD1ABUBFQEWAfcAHgH1AB8BJAEeASABJAH1AB4B9QAkARUBCQEKAfYAAgH4AB0BJQEmARsBJwEOASUBCQH3APgAGwEnASUBDAEOAScBJwEbAf4A/gAMAScBFwEdAfcAFgEXAfcA7wDxABEBEQETAe8AHQHyAAIBBQHrAAgB7wAGASEB9wAJAfYA+AD6AAkBBwGIAIcAkwDrAIYA/wD9AAIBEQEZARMBsQCzAIgAGQERARABhwB8AOoACAHvACEBAAECAf0A8wD2APQA9QD0AB8B6wCTAA4BAAH8AAMBKAEpASoBKwFeAFwALAEtAVwALgEtASwBLgEsASgBLAFcACgBKAFcACkBLwEuASoBKAEqAS4BMAEvASoBMQEwASoBHwEwATEB9gAwAR8BMgEvATABCgEjATMBMgEKATMBMAH2ADIBCgEyAfYAKgEpATcANAFeACsBXgA0AV8ANAE1AV8AMQEgAR8BNgEzASIBIwEiATMBNgE3ATIBOAEyATcBNgEyATMBMQEqASABOQEgASoBMgApATAAKQFcADAAMgA4ACkBOgE7ATwBPQE6AT4BLQA3AEMAPwEmACUAQAFBAUIBPgFDAUQBRQFDAT4BrQBCAUYBRgFCAUcBSAE8ATsBOwFJAUgBSgFLAUwBRQE+ATwBRAFNAT0BPgFEAT0BTgFPAUMBTwEtACYAKwAtAEMASwEmAD8BTQFQAT0BTwEmAEsBTwFKAUQBSgFPAUsBRwFRAVIBTQFKAUwBTQFEAUoBSQFTAUIBUwFJATsBOQFUASQBIAE5ASQBVQFNAUwBrQCsAEABRAFDAU8BLQBUATkBTwFUAS0AVgFRAUcBVgFXAVABUAFXAT0BUQFWAVABKQE4ADcAQgGtAEABNwA5ASoBQgFTAUcBPAE+AToBOwFWAVMBRwFTAVYBOgFWATsBVgE6AVcBVwE6AT0BNwAtADkBWAFLAT8BzQASAVkBEgHNAMYATgFaAVsBzACxABQBzQBcAawArABcAUABFAESAcYAxgDMABQBXQFUAU4BFQEkAVQBFQFUAV0BFQFdARoBTwFOAVQBWwEaAU4BXQFOARoBXgESARMBXwFgAWEBBgESARQBWgFDAUUBXgFhAVkBYQFeAV8BTgFDAVoBSAFhAWABRQFiAWMBYAFjAUgBXgFZARIBWQFhAUIBQQFZAUIBQQHNAFkBQAHNAEEBXAHNAEABRQE8AWIBYwFiATwBYwE8AUgBYQFIAUIBSQFCAUgBWwEYARoBWwFkARgBRQFjAVoBGQEYARMBGAFeARMBGAFkAV4BYwFkAVoBXwFeAWQBXwFkAWMBXwFjAWABWwFaAWQBZQFmAWcBaAFlAWcBZwFpAWgBZwFmAWoBagFmAWsBbAFtAW4BbgFvAWwBbwFwAWwBcQFtAXIBcQFuAW0BcQFvAW4BcwFxAXQBcQFyAXQBdAF1AXMBcAF2AXcBeAF3AXkBcwFvAXEBcAFvAXMBdgFzAXoBcwF2AXABewF8AX0BfgF1AX8BdQF+AXMBegFzAX4BcgGAAYEBgQGAAYIBdgF6AXkBdgF5AXcBbQGDAYIBgwFtAQ0BbQEiAQ0BDQHuAIMB7QCDAe4AeAF5AS4BZgGEAWsBhQFoAWkBgwHtAIIBbQGGAXIBgAFyAYYBhgGCAYABbQGCAYYBggGFAYEB7QCFAYIBhwF/AXQBdAF/AXUBhwF0AXIBeAE4AXcBcAF3AWwBiAFsAXcBOAGIAXcBbAE2AW0BeAEvATIBNgEiAW0BiAE4AWwBMgE4AXgBNgFsATcBNwFsATgBeQF6AYkBhQHtAGgBigFlAWgBJgFmAWUBigEmAWUBaAEcAYoBHAFoAe0AGwEmAYoBGwEcAQEBigEcARsBagFrAYQBYAA1AYsBNQErAYsBNAErATUBiwGMAWAAjAGLAY0BiwErAY0BjgGPAZABkQGSAZMBlAGSAZEBlAGVAZIBkAGSAZYBlQGWAZIBYgCVAZQBlgGNAZABlgGMAY0BjAGWAZUBNQFgAF8AWQBgAJUBLgGOAZABlQFiAFkAlwFhAJgBmAFhAGIALQEuAZABlQFgAIwBLQGQAVwAKwFcAI0BXACQAY0BkQFiAJQBYgCRAZgBjgEuAXkBLwF4AS4BkwGZAZEBmQGTAZoBmwGcAZ0BnQGcAZMBkwGcAZoBngGXAZ8BmQGYAZEBmAGZAZcBnwGXAZkBkgGgAZ0BkwGSAZ0BiQGOAXkBiQF9AY4BiQF7AX0BfAGPAX0BjgF9AY8BjwGgAZIBjwGSAZABoQGiAaMBpAGlAaEBogGhAaYBpwGkAagBpAGnAakBpgGqAaIBqQGrAaQBrAGiAaoBqgGtAa4BqgGuAawBrQGvAa4BowGiAa8BrgGvAaIBrgGiAawBsAGqAaYBhAGqAbABhAFmASYBsQGvAa0BlQCxAa0BlQCtAZQAlACtAZMAsgGjAbMBswGjAZUAlQCjAa8BJgG0AYQBZACzAZUAlQBlAGQAqgGEAbQBqgG0Aa0BkQCnAZIAtAEOAa0BtAElAQ4BJQG0ASYBrQEOAZMApAGhAaMBpwGoAaQBowGyAbUBigCkAaMBtgGKAKMBtQG2AaMBswG2AbUBsgGzAbUBswFkALYBtgFkAGoAigC2AWoApAGKAGsAawCSAKcBpwGkAWsAagBkAGgAtwG4AbkBugG7AbwBuAG9Ab4BvwHAAcEBwgHDAcQBwgHFAcMBxgHHAcgByQHCAcoBywHCAckBzAHNAcsBywHNAb8BzgHHAcMBzgHDAcUBxQHLAc8BvwHPAcsBuAG+AdABuAHQAbkBtwHRAbwB0gHTAc0BvgG9AdIB1AHSAc0BywHFAcIBtwG8AbsBzQHTAcABvQG7AdIB0wHSAbsBwAG/Ac0BwwHHAcQBywHUAcwBvQG4AbcBvQG3AbsBvwHBAc8BywHVAdQB1gHXAdgB1gHZAdcB2gHbAbcB3AHdAd4B3gHfAeAB4QHgAd8B4gHhAeMB3wHeAeMB4QHfAeMB5AHjAd4B5QHiAeMB5gG3AbkB2gG3AeYB5wHaAeYB6AHbAdoB5wHoAdoB6QHbAeAB4AHbAegB5gHcAecB3AHmAeoB6AHnAeAB4AHhAekB3gHnAdwB4AHnAd4B6wHsAe0B7QHuAeQB6wHvAewB8AHxAfIB8wHxAfAB8wHpAfEB9AHyAfEB9QHyAfQB4gH2AeEB4QH2AfcB9wH2AfgB5QH2AeIB9gHlAfkB2AH6AfgB9gH5AfsB+wH4AfYB5QH8AfkB+QH9AfsB+AH7Af4B+AHWAdgB1gH4Af4B/QH+AfsB6QHzAdsB6QH3AfEB/wHxAfcB9AHxAf8B4QH3AekB+AH6AfcBAAIBAusBAgIAAtwB7QHeAesB3QHcAQAC3QEAAusB6wHeAd0B7wHrAQMCAQIDAusB5AHeAe0B3AHqAQICtwHbAdEBBALRAdsB2wEFAgQCBgIFAtsB8AEHAvMBBwLbAfMBCAL0AQkC9AEIAvUB9wH0Af8BCgILAgwC1QENAg4CDQIPAg4CEALGARECEgITAhQCDQISAg8CFQIOAg8CDQIWAhICDgIVAhcCxwHGAcQBxAHKAcIBxgEYAhECEwIZAsYBGQLEAcYBxAEZAsoBEgIWAhMCEAITAsYBFwIaAg4CFgLKARkCFgINAsoBFgIZAhMCEQIbAhACFQIPAhICHAIDAgECHQIBAgACDgIaAtQB0gEeAr4B1AEaAh4CAwIcAh8C1QEOAtQBHAIBAh0CHAIdAh8CHQIaAh8C0gHUAR4CHwIXAiAC0AG+AeYBFwIfAhoCvgHqAeYBAgIdAgAC5gG5AdABvgEhAgICIQIdAgIC6gG+AQICGgIdAh4CHgIhAr4BHgIdAiECyQHKAQ0CDQLVAckBywHJAdUB1AHNAcwBIgIjAiQCSQAlAkwASQBIACUCJgJMACUCJwIjAiYCJQInAiYCKAIlAkgATABFAE4AKQIkAiMCKgInAiUCKwIsAioCIgI8ADsAJAItAiICLgItAiQCKgIlAisCKwIvAiwCKwIlAigCSQBMAE4AMAIjAiICTQAmAiMCTQBMACYCIgI7AD8AMAJNACMCPgBNAD8AMAI/AE0AIgI/ADACKwIxAi8CRQBEAE4AIwInAikCJwIyAsEBMwInAsEBMgI0AsEBzwE0AsUBxwE0AjUCKgIyAicCzwHBATQCMwIpAicCNAIyAjYCLAI2AioCNwI2AjgCNgI5AioCOgI5AjYCNQI0AjYCxwE1AjsCxQE0AscBxwHOAcUBOgIyAjkCMgIqAjkCOgI2AjICOwI2AjcCugE8Aj0CugG8AT4CPgK8AdEBwQE9AjMCPQIpAjMCJAIpAjwC0wG6AT0CKQI9AjwCwQHAAT0C0wE9AsABugHTAbsBPgIuAjwCugE+AjwCPwJAAkECQgJDAkQCQgJFAkYCQwJHAkQCRQJIAkYCRQJCAkQCRwJDAkkCQwJKAksCRwJFAkQCSwJMAk0CSAJFAk4CSQJPAkcCRwJPAkUCTwJQAkUCRQJQAk4CUQJAAj8CPwJBAlICSQJTAlQCQwJLAk0CVAJBAlUCVgJUAlUCVwJUAlYCVgJYAlcCWQJXAlgCQwJNAkkCWgJJAk0CWgJTAkkCVAJTAkECWwJDAkICRgJIAlwCSQJUAk8CXQJQAk8CXgJQAl0CVAJXAk8CXgJdAk8CTwJXAlkCWQJeAk8CWwJKAkMCQQJTAloCWgJSAkECXwJaAk0CTAJfAk0CYAJhAmICYwJhAmACtgBgAmQCYgJkAmACWQJlAl4CQQJAAlUCVQJAAmYCWAJWAlUCWQJYAmUCWAJVAmUCYQJmAkACYAK2AJcAZgJhAlUCZQJVAmcCYQJnAlUCZQJnAmECYgJhAkACaAJpAmoCawJpAmgCbAJoAmoCbQJuAm8CcAJxAnICbwJxAnMCcwJ0Am8CcQJwAnMCdQJzAnACdgJ3AngCeAJ5AnoCewJ8AncCeQJ4An0CeQJ+AnoCfwJ6An4CfgJ5AoACfAKBAncCewJ2AoICdgKDAncChAKFAoYChwKFAoQChwKIAoUCiQKKAosCiwKKAowCiwKMAmgCaAKMAooCjQKKAokCigKNAmgCjgKGAo8ChQKQAoYCkQKPAosCjwKGApACiwKPAokCkAKFAogCiQKPApACkgKTAo0CiQKQApQClQKWApcClwKYApUClgKZAo0ClwKaApMClwKbApwClwKdApsCkwKbAp0CkwKdApcCmgKXApYCkwKeAp8CoAKhAp4CoQKbAp8CkwKSAp4CkwKfApsCnAKbAqECoQKfAp4CngKSAqICjQKaApYCnAKYApcCnAKjApgCWwJCAkoCQgKOAkoCSAKkAlwCXAKkAqUCpQKkAqYCpQKnAqgCeAJ3An0CgQJ9AncCqQKAAn0CqgKrAqwCgAKpAq0CgAJ5An0CbgKBAnwCqwKqAq4CfQKtAqkCrQJ9AoECgQJuAq0CbwJ8AnECfAJyAnECqgKsAogCbgJ8Am8CrwKUAogCiAKsAq8CpAKwAqYCRgJcArECRgKxAkICpgKnAqUCjgJCArECXAKyArECsAKzAqYCqAKyAqUCpgKoAqcCswKoAqYCsgJcAqUCtAKxArICjgKxAoYCsQK0AoYCswKyAqgCtQK2AmgCaAKNArUCkwKaAo0CtQKNApkCtQKZArcClgK3ApkCggK4ArkCrgJyAnwClAKQAogCbgJtAq0CjwKRAkoCSwKRAosCjgKPAkoCSwJKApECogK6AokCugKNAokCuQK7ArwCvQKgAr4CuAK7ArkCvAK9Ar4CvgK5ArwCvgK/ArkCggK5AqsCqwKuAsACrgLBAsACqwK5Ar8CqwK/AqwCjQKiApICggLAAnsCggKrAsACwgLDArACoAKeAqICvwK+AqICjQK6AqICaALEAosCxQKgAr0CrgKqAnICxQLGAscCcgKqAnACdQKqAogCdQJwAqoCdgJ7AoMCyAJ2AngCgwJ7AncCwAJ8AnsCfALAAsECwQKuAnwCvQLJAsUCyQLGAsUCswKwAsMCygKEArIChAK0ArICswLKArICwwLLAswChgK0AoQCzAKzAsMChALKAocCzQLLAs4CzgJ0As0CywLNAswCzALKArMCzwKHAsoCzwLKAswCcwJ1AnQCzQJ0AnUCzALNAnUCzwKIAocCdQLPAswCawJoArYCxQKhAqACiALPAnUCoQLFApwCxwKjApwCxwKcAsUC0AKjAscCxgLQAscCvAK7Ar0C0QLcAK4A0gLTAtQC1QLSAtQCXwJMAtYCSwKLAsQC1wLSAtgC2QLXAtgC2gLXAtkC3gDTAtIC2wLTAtwC0wLcANwC2wLUAtMC3ADRAtwCPwJSAlEC3QLcAt4C3gLcAtEC3wLdArQA3ALdAt8C3gK1AN0C3wLbAtwC4AJSAl8C2QLgAtYC4AJfAtYC0QKuALUA3wK2AGQCZALhAt8C4QJkAuIC4wLEAmwC3gDcANMC4ALZAuQC3ADeAL0A4AJRAlIC5ALiAlECUQLgAuQC5QLZAtYC2ALSAtUCTAJLAuUCYgJAAuICUQLiAkACZAJiAuIC1QLbAuEC3QK1ALQA4gLVAuECxAJoAmwC4wLZAuUC5QLWAkwC0QK1AN4C2gLZAuMCtgDfArQA4QLbAt8C4wLlAsQC4gLkAtUC5ALYAtUC2ALkAtkC2wLVAtQCWgJfAlIC5QJLAsQC5gLnAlUB6AJVAecC6QLmAlUB5gLpAuoCWAFMAUsB6wIuAuwC7QLuAusC6wLvAi4CLgLvAvACUAFNAVUBJQDxAj8BJADxAiUA8gLzAvQCTAFYAekC8wLxAiQA9QLmAuoC6QJYAfMCJwA8ACICLQInACICKAAnAC0C9AIoAC0C9AItAvACJAI8Ai4C8AItAi4C8wIpACgAJAApAPMCKAD0AvMC8gL0AvAC9gLsAi4C9QLqAvYC6gL3AvYC9gL4AuwC9gL3AvgC6gLpAu0C7QLpAu4C7QL3AuoC7QL4AvcC8QLzAlgB7wLrAu4CVQFMAekC7wLyAvACWAE/AfEC+ALrAuwC7QLrAvgC8wLuAukC7wLuAvMC8wLyAu8C+QL6AvsC+gL5AvwC6AL6AvwCYwJeAmUC/QJjAv4C/wKtAAADAQMCAwMDBAMDAwIDBAMCA6sABQMCAwEDUgEBA0cBAQNGAUcBAQNSAQYDrQBGAQADAANGAQcDCAMBAwYDAwMHAwEDBQMBAwgD+wIFAwgD6AL8AgkDVQHoAgkDYQJjAmUCCAP5AvsCCAP8AvkC+gIKA/sCYwIKA/4CCgMLA/sCBQMKAwIDCwMKAwUDCgNjAgIDCwMFA/sC6AIMA/oCDQMMA+cCAgOWAKsAXgJjAv0CDgMPA1ABUQFQAQ8DUAFVAQ4DUQEPA1IB5wIMA+gC/QL+AhAD+gIRAxADAwMEA/8CVQH8Ag4D/AJVAQkDlgBjAmACAgNjApYA/gIKA/oCEAP+AvoCAQMHA0YBUgEPAw4DBgNSAQ4DCAMGAw4DBwMDAwADDgP8AggDBAOrABIDAwP/AgADrQASA6sA/wIEA60ABAMSA60AlgBgApcAEwMUAxUDFgMQAxcDFQMXAxgDFAMXAxUDFwMUAxkDDQMaAxgD5wIaAw0DGgMbAxgD/QIWAxkDFgMXAxkDHAP9AhkDHQMTAx4DHwMVAxgDIAMeAx8DEwMfAx4DFQMfAxMDGwMfAxgDIAMbAyEDHwMbAyADGQMiAxwDIgMjAxwDJAMZAxQDJAMiAxkDJQMmAycDEwMdAxQDJgMlAyIDJgMiAx0DIwMiAyUDEAMRAxcD+gIXAxED/QIQAxYDHAMoA/0CSAIpA7ACKgMrAycDJwMrAywDLQNIAk4CHAMjAygDLQNOAiMDGAMMAw0DKAMjA04CKANOAl4CUAJeAk4CpAJIArACIwMpA0gC/QIoA14CKQMjAywDKgMnAyYDGAMXA/oCGAP6AgwDIgMkAx0DJAMUAx0DIwNIAi0DIwMnAywDJwMjAyUDJgMdAyoDLgP2Aj4CLwMbAy4DLgM+Ai8DIAMhAwYCBgIHAiADGgPnAhsD5wLmAhsD9QIuA+YC9gIuA/UCGwPmAi4D0QEvAz4CPgL2Ai4CGwMGAiEDBgIbAy8DDAJ/AjADMQOAAm0CMgN/AgwCMAMxAzMD9QEIAjQDNQP1ATQDKwM2A8MC9QE1AzcDOAM5AzoDOwM0AwgCOwM8AzQDOgM2AysDsAIrA8ICOQM4Az0D8AEeAwcCHgMgAwcC2wEHAgYCKwOwAikDOAMqAx0DKgM4AysDLAMrAykDOAM6AysD9QE3Az0DHQP1AT0DHgP1AR0DPQM4Ax0D8gEeA/AB8gH1AR4DbQJvAj4DbQI+Az8DPgNvAnQCPwM+A0ADPgN0AkEDQQNAAz4DQQM8A0ADNAM8A0IDNANCAzUDQQNDAzwDQwNBA84CdALOAkEDBgIEAgUCLwPRAQQCQwNCAzwDBgIvAwQCQwM3A0IDNQNCAzcDrQJtAoACNwNDAz0DQwM5Az0DQwPOAjkDNgPLAsMCzgI2AzoDzgI6AzkDPwM8AzsDOwMIAkQDPAM/A0ADCQJFAwgCPwM7A0YDRgM7A0QDRgNEAwgCRwMIAkgDMgNJA38CMAN/AjEDfwJ+AoACfwKAAjEDywI2A84CRQNIAwgCRwNGAwgCRQNHA0gDMwM/A0YDMwNGAzADbQIzAzEDMwNtAj8DCQJKA0UDMANGA0cDRwNFAzADSgMwA0UDKwPDAsICfwJJA3oC4wJsAksDbAJqAksD4wJMA9oCTQNMA+MCSwNOA08DTQNQA0wDUAPaAkwD2QDnAFED0gJSA1MDVAPlAN4A1wJSA9IC1wLaAlIDUwNSA1UD4wJWA00DVgPjAk8D4wJLA08DVwNTA1UD2gJQA1gDVwNUA94A3gBTA1cD2gJYA1IDVANXA1IDWAPnAFID5wBYA1ED5wBUA1ID5QBUA+cA3gDSAlMD1gDnANkAyQK9AlkDuAJaA1sDuwJZA70CWwO7ArgCXAMyA10DMgMMAl0DXANeAzIDegIyA18DeAJ6AsgCyAJ6Al8DdgLIAmADMgNeA18DegJJAzIDyAJfA2ADdgK4AoICuAJ2AmEDYQNaA7gCXQMMAgsC/QH5AfwBYgNjA/0B/QH8AWQD/QFkA2ID/QFjA/4B2QHWAWMD1gH+AWMD/AHlAWUDZgMLAgoCZgMKAgsCZwNdAwsCaANpA2oDagMVAhICEgJoA2oDEgIUAmgD7AEfAmsDHwJsA2sDHwLsAQMC7wEDAuwB7QHsAe4B7gHsAW0D7gFuA+QB7gFtA24DEwJvAxQCIAIXAmoDIAJqA3ADIAJsAx8CagNpA3ADcANsAyACZQPjAeQBcQNyAxMCcQMTAhACcwNxAxACagMXAhUCdAN1A3YDdwN1A3QDeAN5A3oDegN7A3gDfAN0A3YDdgN9A34DfwN6A3kDfwNXAHoDeQN4A4ADgQOCA30DgwOCA4QDdgOBA30DVwB/AyEAgwOEA4UDhgN0A3wDhwOIA3wDiQOKA4cDfAOJA4cDiwN8A34DfgN8A3YDdQOBA3YDgwN+A4IDggN+A30DgQN7A4IDggN7A4QDegOEA3sDgQN1A3sDhQNVAIwDjQNUAGEAhQOEA1cAjgOMA40DjQOMA1UAVQCFA1cAjgOFA4wDVQBUAI0DYQBUAFgAVwCEA3oDjwOQA4oDkQOQA48DkgORA48DfAOLA48DjwOKA3wDiQN8A4oDjwOOA5IDkwOLA34DhQOOA5MDkwOOA4sDiwOOA48DfgODA4UDhQOTA34DeAOUA5UDlQOWA3gDlwMfAAcADgCXAwcAlwOAAx8AlgOYA5kDeAN7A5QDAwAfAB4AHwCAAx4AgAOXAw4AmgMeAIADeQOAA38DlQOUA5sDmwOUA3UDmgN4A5YDmgOAA3gDnAOaA5YDnAMeAJoDdwObA3UDewN1A5QDgAMOAH8DIQB/Aw4AnQOeA58DngOdA6ADoAOhA54DogOjA6EDpAOlA54DpgOhA6ADpgOgA6cDqAOkA6IDpAOjA6IDpAOeA6EDpwOgA6kDHgClAwIAmAOfA5kDowOkA6EDpAMdAKUDHgCcA5kDnwOlA5kDmQOlAx4ApQOfA54DAgClAx0AnAOWA5kDqgOrA5gDhgOsA60DqgOtA64DmwOvA5UDsAOtA6oDdAOGA7ADrwOqA5gDhgOtA7ADsQOqA64DsAOqA68DdwN0A7ADmwN3A7ADrwObA7ADsgOzA7QDtQO2A7cDswOyA7YDtAO4A7IDtgO0A7MDjgO5A7UDtgOyA7cDsgO6A7cDtQOSA44DuwO8A7gDuAO9A7sDvAO6A7gDugOyA7gDvAO+A78DvgO8A7sDwAPBA8IDwwPAA8IDxAPFA78DvwO+A8QDwwPGA8ADxwPBA8ADwQPIA8IDvgPCA8kDwgPIA8kDyQPIA8cDyAPBA8cDygPLA54BygPMA8sDzQPKA54BzgOeAZ8BzwOeAc4DzwPNA54BxgPQA8ADygPRA9ADygPQA8wDzAPQA8YDzAPGA8sDywONA54BngGNA2EAlwGeAWEAvQPDA9ID0gPCA70DwgPSA8MDxgO9A9MDxgO5A8sDuQPGA9MDuQPTA7QD0wO4A7QDuQOOA40DuAPTA70DtgO1A7kDuQONA8sDvQPGA8MDuwPCA74DuwO9A8IDuQO0A7YD1APVA9YD1wO3A9gDkgO1A9kD1wPaA7cDtQO3A9oDtQPbA9wD1wPbA9oD3QPeA98D4APfA+ED3APgA+ED4QPiA9wD4wPUA90D4wPgA9QD4APjA98D5APlA+YD5QPkA+cD1gPVA+gD1QPXA+gD5QPWA9gD6QPgA9sD1gPoA9gD6APXA9gD6QPVA9QD2wPXA+kD1gPnA+oD4APcA9sD1APgA+kD5QPnA9YDtQPcA9kDtQPaA9sD1wPVA+kD1APqA90D1APWA+oD4wPdA98D6wPsA+0D6wPuA+wD7wPrA/AD8QPyA/MD8wP0A/ED8wPtA/QD9QPyA/YD8wPyA/UD6wPtA/MD8APzA/UD8wPwA+sD8AP3A+8D9wPwA/UD+AP5A+4D+gPrA+8D7gPrA/gD+APrA/oD+gP7A/gD+gPvA/wD/QP+A/kD9APsA/8D9APtA+wD/gP/A+4D7gP5A/4D7APuA/8D+QMABP0DAQT5A/gDAQQCBPkD5gMCBAEEAQT7A+YD+wMDBAQE+wMBBPgDBQTmAwQE5gP7AwQE/APvA/cD/AMGBAcECAQJBAoEBQQDBOQDCwQDBAwEDAQDBA0EBAQDBAUEDgQMBA0EDwQMBBAEDgQQBAwEEQQSBA8EEwQMBBIEEQQPBBQEEgQRBBMEFATeAxEEFAQIBN4DDwQSBAwEFQQUBA8ECAQVBAkECAQUBBUE3wMIBOED3QMRBN4DCwQMBBME5wMLBBMEAwQLBOQDEAQVBA8EEwTqA+cDCQQVBBAECATfA94D5APmAwUEEQTdAxME3QPqAxMECwTnA+QDDgQJBBAEFgQXBAIE5QMYBBYEFgTmA+UD5gMWBAIEugPYA7cDGQQYBOUD5QO/AxkEGgQABPkDxQMbBL8DvwPYA7wDvAPYA7oDvwPlA9gDvwMbBBkEFgQYBBwEGAQdBBwEHQQYBBkEHAQaBBcEFwQWBBwE+QMCBBcEGgT5AxcEHAQdBBoEHgT8AwcEDgQfBAkEHwQNBCAEIQQJBCIEIwQiBAkEAwT7Aw0EDgQNBB8EIwQJBCAEJAQgBPwDHgQkBPwDDQT7A/oDIAQlBCMEIAQJBB8EJQQkBCMEJAQlBCAEDQT8AyAE+gP8Aw0EGQQbBB0E/wP+A/QDHgQHBAYEJAQeBCYEIgQjBCcEJwQmBB4EKAQiBCcEIwQmBCcEBgT8AykEJAQmBCME/AP3AykE9wP1AykE9gMpBPUDKgQrBCwELQQuBC8ELAQtBC8EMAQxBDIEMwQxBDAENAQxBDMENQQ2BDcELAQrBC0EMgQtBDgEOAQwBDIEOQQ2BDoELgQ2BC8ELQQyBC4ELgQyBDEEOwQtBCsELQQ7BDgEKgQsBDUELwQ2BDUENQQsBC8EsQOuAzwEPQQ3BD4EPwRABEEEQgRABD8EQwQ+BDwERAQ8BEIEPAREBEMEPARABEIEQQRABKwDQASuA6wDPASuA0AEPgQ5BDwENgQ5BDcEOQSxAzwEsQM5BKoDNwQ5BD4EPgRDBEUEqgM5BDoERQQ9BD4EqwM6BDYEOgSrA6oDMQRGBKsDLgSrAzYEMQSrAy4ERwRFBEgERwQ9BEUESARJBEoESwRMBE0ESQRIBE4EQwROBEUEQwRPBE4EPQRNBDUERwRNBD0ESARKBEcERQROBEgENQQ3BD0EQwREBEIEQwRCBFAEnwOYA50DUQRSBFMEqwNGBFMEUQRTBKkDoAOdA6kDmANSBKkDmAOpA50DqwNTBFIEqQNSBFEEqwNSBJgDrQOsA64DmAOWA5UDrwOYA5UDrANUBEEEVQSQA1YE2QORA5IDkQNXBJADVwTZA1gE2QNXBJED2QPcA1gEVgRZBFUEigOQA1UEiAOHA1oEhwOKA4gDiANaBIcDiAOKA1UEVQRbBFwEWwRdBFwEWwReBF8EWwRfBF0EYARhBGIEYQRgBGMEYAThAwgEYATiA+EDCARjBGAEWATiA2AEVwRYBGIEVwRiBGQEZQRiBGEE4gNYBNwDZgRWBGQEWQRbBFUEVgRmBFkEkANkBFYEZARnBGYEYgRnBGQEYgRYBGAEWQRmBGcEZASQA1cEYgRlBGcEaARpBIgDaARPBFAEaQQ/BFQEQgRoBFAEXQRqBFwEaARcBGoEaQRoBEIEQgQ/BGkEiANVBFwEQQRUBD8EaASIA1wEfANrBIYDVARrBGkEiANrBHwDawSIA2kEVASsA4YDhgNrBFQEbARMBG0EbgQrBEwEbwRuBHAEcARMBGwEcQRuBG8EcgRvBHMEcwR0BHIEbwRsBHMEbwRwBGwEcQRvBHUEdQQ7BHEEcQQrBG4EcQQ7BCsEdgRyBHQEbgRMBHAETQRMBDUEdwR4BEwEeQR6BHsEKwQqBEwERwRLBE0EfAR6BHkEdwR9BH4EdwR+BH8EdwRLBH0EdwRMBEsENQRMBCoEeASABIEEfQRLBEoERwRKBEsEdwSCBIAEdwR/BIIEgAR4BHcEeASBBEwEgQRtBEwEggSDBIQEggSEBIUEgASCBIUEfASGBHoEhwSIBIkEigSLBIwEjQSOBI8EjgSQBI8EkQSPBJIEiwRZBIkEWQSLBF4EkwSQBJIEhwSJBJQEkASVBJYEjwSTBJIEjwSQBJMEXgSXBF8EhwSNBI8EXgSLBJcElwSLBJgEmASLBIoEkQSHBI8EkQSIBIcEkQSZBIgEiwSJBIgEjASLBIgEmQSRBJIEXgRbBFkEkASOBJUEmgR9BEoEagSbBJwESQRPBGoEmgSdBH0EagRPBGgESQScBEoESQROBE8EQwRQBE8EnQR+BH0EmgSeBJ0EngSfBKAEoQSdBJ4EngSgBKEEagScBEkEogSeBJoEnASjBKIESgScBKIEmgRKBKIEagRfBJcEnASbBKMEpASiBKMEjASlBKQEjASkBIoEogSkBKUEogSlBJ4EngSlBJ8EXQRfBGoElwSKBJsElwSYBIoEowSKBKQEigSjBJsEpgSfBKUEmwRqBJcEjASIBKUEpwRjBKgECgSoBGMECgRjBAgECgSpBKgEYQSqBGUEpwSqBGEEYwSnBGEEqwRlBKoEqQQKBAkECQQhBKkEpwSoBKoEqQQhBKwEjgSWBJUElAStBIcEjgStBKwErASuBKoErwSUBGcErASqBKgEqwSqBK8ErgSsBK0ErAQhBI4EIgQoBCEEqgStBJQEqwSvBGcEqgSUBK8ErgStBKoEjgQhBCgEWQRnBIkElgSOBCgEjQSHBK0ElASJBGcEjQStBI4EZwRlBKsEqQSsBKgEfAR5BLAEpgSlBIgEpgSIBLEEkgSyBJkEfASzBIYEsASgBLEEoASmBLEEnwSmBKAEggR/BIMEsAShBKAEgwSwBHkEgwR5BHsEmQSyBIgEswSxBIgEswSIBLIEgwShBLAEgwR/BKEEnQShBH8EfgSdBH8EswR8BLEEfASwBLEEtAS1BLYEtwS4BLYEuQS1BLQEugS1BLkEuQS0BLsEvAS9BL4EvwTABMEEvwS+BMAEvgS9BMAEwgTDBLcEtwS2BLUEwwTEBMUEtAS/BMYEtAS2BLwExwTDBMIEvwTBBMYEwgS3BMgEtQTIBLcEtAS8BL8ExgS7BLQEuAS3BMMEvwS8BL4ExATJBMUEtgS9BLwEvQS2BLgEuATDBMUEygTLBMwEzQTLBMoEzgTKBMwEzgTFBMoEvQS4BM4EzgTPBL0ExQTOBLgEzgTMBM8E0ATIATsCNQI2AjsCOwLRBNAE0QQ7AtIE0ATSBNME1ATTBNIE0gQ7AtUE0ATRBNIE1QTWBNIE1QQ7AjcCogOhA9cE2ASiA9kE2gTZBKID2ATZBNsE2wTZBNwE1wShA6YD0gTbBNwEpwPdBKYD2ATbBNYE0gTWBNsEpgPdBNoE3ATUBNIEpgPaBNcEogPXBNoE2gTdBNkEMQLeBN8EogPYBN4E2ATWBN8E4ARIAN4E1QQ4AiwCSADgBCgC3gTYBN8EOALVBDcCLAIvAuEEOAI2AiwC3gRIAKIDpAOoAx0AqAOiAx0AHQCiA0gA4QTfBNUEKALgBDECMQLgBN4E3wThBC8CMQLfBC8C1gTVBN8ERwBIAEkA4QTVBCwCKwIoAjEC4gTjBOQE4gTlBOME5gTnBOgE5gTjBOcEzwTpBOoE4gTrBOUE7ATlBOsE7QTnBO4E7gTnBOME7gTjBO8E4wTlBOwEywTwBPEE8QTsBOkE8QTpBM8EzwTLBPEEzATLBM8E6wTpBOwE5gTkBOME8gTzBPQE9QT2BPcE9QT4BPYE8wTyBPQE+QTyBPME+gTBBPsE/AT9BP4E+gT8BP8EAAX1BP4E/gQBBf8E/AQCBf0EAwUEBegE9gT4BPME9QT3BAEFBQXoBAQFBgUHBQgFCQUKBQQFCQUEBQsFCQUMBQ0FCQUNBQoFCQULBQwFBgUKBQ0FDgX5BA0F/wT8BP4E/gT9BAcF8gQMBQsFBQUPBegEBgUIBQoFBQUIBQcFBAUKBQgFCAUFBQQF+gT/BBAFzwQRBcAEEgXABBEFwAQSBcEEEwUBBfcEDQX5BAYF+QQABQYF8wQUBfkE8wT4BBQF+AQABRQF+AT1BAAF+wQSBRUFFQX8BPsE+wTBBBIF+QQUBQAF+gT7BPwE9QQBBf4E8gQLBfME8gT5BA4FBQUHBf0EBwUGBQAFBwUABf4EBAUWBQsFzwTABL0EBQUXBQ8F7QToBOcE7QQYBQMFAgXiBP0EAwXoBO0E6AQPBRcF5AT9BOIEFwXmBOgEBAUDBRYFBQX9BBcF5gQXBf0E/AQVBesE6wQCBfwE6wTiBAIFFQURBesE6wQRBekEEQXqBOkEEgURBRUFEQXPBOoE5gT9BOQEyQTEBBkFGQUaBckEygTFBMkEGwUaBRwFGQUdBRoFGgXKBMkEygQaBRsF0AQcBcgBHAUaBcgBxgEdBRgCyAEdBcYByAEaBR0FyAHHATsCEQIYAhsCGwIYAh4FHQUZBRgCGALEBB4FGQXEBBgCHgXDBMcEHgXEBMMEHwUgBSEFIgUjBSQFJQUiBSYFJQXvBCIFIQUgBScFKAUpBSIFIwUfBSQFKgUgBSMFIgUrBSMFIAUqBScFJAUoBSIFIAUfBSMFIgUsBSYFLQUuBcsEywQuBfAE8AQvBfEELQUwBS4FLwXwBC4FzQQxBcsELQXLBDEFLgUhBS8FMgUzBRgFMgU0BTMFNQXIBLoE7gQYBe0ENgUDBRgF7wQlBTcFGAUzBTYF4wTsBDgF4wQ4Be8EJQUmBTcFNwUmBTIFOQU4BewEJgUsBTIFNwUyBRgFNwUYBe4E7wQ3Be4EOAUrBe8EJwUqBS8F8QQqBToF7AQ6BTkFKgU7BToFKgUjBTsFKwU7BSMFIgXvBCsFKwU4BTsF8QQvBSoFOgU7BTkFOAU5BTsFOgXsBPEEJwUvBSEFIgUpBTwFIgU8BT0FKQUoBT4FLAU9BT8FKQU+BTwFQAV1BHIEQQVABXIEQgVABUEFQgVDBUAFQwU/BUAFdQRvBHIEdQQ8BUQFRAU8BT4FPAV1BD0FPQV1BEAFQAU/BT0FQQVyBHYEIgU9BSwFNAVFBUYFRwVFBUgFRwVGBUUFLAU/BUgFSAUyBSwFQwVIBT8FMgVIBUUFNAUyBUUFSAVDBUcFUwRJBakD3QTUBNwESgVLBUwFTAVNBUoFTgVPBd0ETwVOBUsFSQVTBEsFSwVTBEwFSwVOBacDpwOpA0kFTAVTBEYETQVMBUYE3QSnA04F3QRQBdQESwWnA0kF2QTdBNwESwVKBVEFUgUfBSEFUwUoBVQFVQUoBVMFSgVNBVYFUgUwBVcFVgVUBR8FVAUoBSQFTQU0BFYFWAVXBS0FVgU0BFkFUgVKBVYFUgVWBR8FUwVWBVkFUwVUBVYFMAUtBVcFVAUkBR8FVwVKBVIFMAVSBS4FVwVRBUoFVQVZBTAEKAVVBT4FUwVZBVUFWQU0BDMEPgVVBUQFOAQ7BDAERAVVBXUEVQUwBHUEMAQ7BHUEMARZBTME1ARQBTEFLQUxBVAFWAVPBUsFWAUtBVAFWAVLBVEF3QRPBVAFUQVXBVgFWAVQBU8FTQVGBDQEMQQ0BEYE1AQbBdME1AQxBRsF0wQbBRwF0ATTBBwFMQXNBBsFygQbBc0EUgUhBS4FWgXBBBAF+gQQBcEExgTBBFoFwgTIBFsFwgRbBccEXAXIBDUFGwIeBV0FXAVeBcgEugTIBLUEuwQ1BbkExgRfBbsExgRaBV8FNQW6BLkEXQVgBWEFYgVgBV0FHgXHBF0FYQVjBV0FYwUbAl0FGwJjBWQFZAUQAhsCEAJkBXMDxwRiBV0FyAReBVsFWwVeBWUFYgVbBWYFxwRbBWIFZgVbBWUFEAX/BBMF/wQBBRMFGgASAA8AjACNAJEAZwBxAIkAcgBxAGcAZwBmAHIAswB9AIgArwDLAKgAugDkAMoA4ADkALoA5gDgALoAugC7AOYApAGrAaUBjwBzAHUADgUMBfIEDgUNBQwF0wDbANAAjwCQANIAvgKgAqICiQKUAq8CiQKvAqICrwKsAqICogKsAr8CZQPlAeMBZQNkA/wBZQPkAW4D9AH3AfoBCQL0AfoBMANKAwkC+gEwAwkCMAP6AdgBDAIwA9gB2AHXAQoCDALYAQoC2QELAtcBCwIKAtcB2QFjA2cDZwMLAtkBlQCvAbEBVQNSA1cDHQQABBoEcwCLAIUAjgDSAJAA0QDOAGcFyQDkAOMA",lo:[-2.1336,-.0344,-3.4596],s:4.9431},cliff1:{p:"J4AHZRBq5ICuZ3lpw37bZYZsusAblPltTLhvlKlqzryZj5dtBOUgaHR35NkGZpp1QuQYXnx7XtYlZCFy+stYae9pCccSYKRsjudnbRlwfODebCV148/TXDRyK+s3ZE5tIemBaPpwM+g+W/pzganocGlm8a3GcxpoIqfGcQ9ohNJla/ZsFeX4eohqs99Ec25qn+YgdpFoyNuSZE5z/umjbFRtINj8aBh1yMonVUJ+ltiiRDyT7dnOTHmQ59oARxGbYeFjWiCBrdfCTvSUw9orTz2Q2t9ZQiiJnuZhRtV4IO0IMiZw++AGOVWIcOR3QPOAC8QZVxx0Zek8WRpwt+f3W2ptHdgVOweSvdoYNsCYMt1vPWSNX+DPNKGXntaWPqOSLttSQUONg9i5QT2OXeNERJN8Vt9nQJyA4uGHP1uGVdzMQZmItt2oNuqNMN01M3GJ5N+VMvSKAtv9PxyaX81OUWeIydGBTr+GM8nPUb6CL8iRRWeWp8O4T+uBC9RhOluYucx0NMGgRtCrMMuj080IO7SkmdZHPQ+fSdOgP6CiHMjtNYOjEstWPBel7NciQbmaJ9qqQW+fv/ewabRN9/KCb9Fd//MMXz1dUPnkZm5JvfXsW9pY7vdZVWJUCvg6YadOIPFGaJpcOvVKThRc0ez8XWRoMee0XndnWOvdaGBms+60bBZjp++qN8VqNfX9QjZebtd8arFxLvI3cvNj9+ydbtlgre9TcYVaqepCe2xdLOkQej5ki+1ue01ZePQYg5FbSPMbfZ5Z2/TWfpNVBfCfbblaCPuVgoZY8vPqcqJZTfeKfY5SmPtqfIxY1PSYeqNRW/r1d61VSffihIpUJPG+hwFayP2MgSxWOO1Ygrxg7vOrgNhejPZBicFU6ukihKtmAeusiX1eh+ZCiCNlk+V1j5lc8vLAjS5XdPV/kjNTm+YFfWtiwOtBgF1kHvpelWlYbu2rmPNVe+aDkQJf0/rpmchUgPuTk8pRHvv7lhlYgfM5l5VUa/DMmf1WF/rCjllZxftNjONSW+j1nNhXceT1lnVh8eRUlipd6vylk35LVPvNnFxFvP0lg+dRGP6qiXpKVMsMmK5hh8g6lnVpv8illVRjIOn0fNxre/RDiQpZ9PFjeVFb6fFUd6ZhMOs8m1tep/QboBVbmOofoy5Uveykoo9O/fTjpNNRdfPanWVZKfdcoR1Rmvl9nCtY2PszoI1IUvpyp9lMT+t8c1JmnulRchpqENJhhk5kXMpugrBnEdXPgHRtA8rXevNpCdBNfextaM+4eSZtDdgGfqBujNLJelJptObdfZ5wreVUgzptxtw6hTtqbd6Hd/twf9sjifdk3d+8i8FgHdkjgIlsz8vahtZjpcWih51it9qZkpRivuIUlFNjGOIdnI1fyNYAnJBbXdWimJdhyNpGl6FifeIWpU1TLtynoLJVtuZXowlX0N8OjWBer90/kMZiGs9loY1am8oVoCVZgszDnOJcBs/6ohVXo9VoikNkzdOcofpWVdEQnfNcW9bQoh9SU9UzjdRiqspEkDNi1tJOkc1jX8mgn1tf0MxNihleVcwljQRneK9IzB88GLzHyvNByLeDz0Y4jct0mp1micrnnspkw8ztmexr0cPRmQdtwMtFlxpov8p4pZxWp9NspFNTwb5Pj3Nng8b4jYtoqc4VpfhUI8bKhxJlNdoGcOtpqNSDdh1nldX1cZRprdFZdN5rLsJRdkNnPM3zcuRucdPodtNq+dPKd4ZwJcopcPtm2sWZcJhqDrTKxUZLxrNiwSJLz739yCNJTLn/zFw7rawfyBZE46LkdzFkY6Mbdalmw/t0pIlG/7IYuadIJbkmut5GPbqGvblLLrorwDNJ4q4wu1dLebIVvTxJpawMwPhM4rIRtlVH/K5Yt2NN76f3vTZP9aIVuMBPaKZvtR9Q5qnBzf83x6fjwt5I9rQkuAhCvrnjubFA7aaOw/pF9qUjxNtHbp3EvXxI/Zb8tQdLbZyUwz1AOo+3vqc9QKWky3E7QY4j0os2mZQfzys36I451rMzi5tIyeI73J6/z3I0aJhczhM2Wpf00wYvspf21IQxG6lrz8w1raRg0ZMys6RVzrA3qbDdzsw6w64Y0Qox0JPiw7I9/J8B1u8sL7Qp1YwslKfU1AAvLZ+L1JowTrYV0owtE7wGzlAyXrmE0RAw2Ld3tftAyKNBrM1R8qvnrXRN0a9DswZNaarDsdVQw6eqpltYM7cZsDxKPLlmpwZhh6/PtNVPeK/9o5leM6OGptZT6rpysSNGw7vZqoxTXK0xob9iJrZgpBhbHbocprVb+593tVRQbJbgsSJLSpl+rmxOp5m0qA9Qx5SitvJLUZKWsBBMxJHAp7hMhpRCpdlMd4dJpb5GXI/GnxxNGaG0oVBYuoVx02Y0422Gzbcs9nHSxqUwUntXxwwyG2090NEq8HCBxF4uYILyy44z24BY17Qvp4kO0yY1sIge0NYz84urzjo3J4g/zbczD4NdxSo5RITTwjE4WnOQvosz7YyMwyI623XnrfA/gXQYqPhANIXUrBZIXGQ1qDY8UH7gpYFD+HjkoVtCwXWRu8M33WJJs9oziX3Tqd9D3oHzo0xGGIm8ohhKeoayrKBGVIsGsw5I26vg3lEs7abL2KArza+g23sryKTk2uMtX8elZH5sopH93e4qyo0W3pAuGpPq2Lswdoyh2oIxRK9o4JIjW7Cl5cMkYZwh2XYvTpzh13Us451f2vowB65M6S0jYaQy6TsnJqdD4t0r66wA5ckoUJbA4kstfpUH33MubqDd3vwwc5F/6Swr1o184KguTZGT4sIuEI7w3ocs4ZZY6Zsqra812TcpVaOh4wAt7bT95ZIgbLgv6b0dUbM36VUg3bvl2XEnvpoH6a0oILNb4A4kC7sl428jd7SA3XIm9Ybv4hQpQIGX4uMn9YVj4j8ms3ht4KIoFXff5m4hCX1U4b8lj4tH5eUrcYy9184zHYwt3yIsUI086fwrZIM16EUlMX0S6bkiJm866QghZW156Xgjb2895vkhy3DG5uEk+3Fs4sUooXM06SgeW3Rx5H0hbHKp47cjVnUV2ospa3F/29soFnB/4Z4sRW9k4esib22a5VUrR23l3TUv67aTi3BpxqoGiuxoxbUxiCVqL6z1hZdoFcHMisNqKceli0RpjbTSdPloGLTPgd9nHKfBfDprirq5hPZl2rkngNtnh70rgsBoubV7et9kMLOXeJxnDLH3fGBnW7QQdOtmi7oNdj1lVLG0f+ZlqrZffjBkx6xWfENpZMFZeT5sd8IBfVJmsMNMevpoZcagg15nksA+g4plk7U3cFNnYrpfc5Fko7m8cplpMLohXF12jrDLW3NvTKmtVhN0WcAkaZdpuMZ7aQduz8BcbQRp/LwSa8pnvrwfaKNvwa3oYfdtW604a8hmrqSkYh1pRsTwY25r27kJX1lvKsJQYZpwMrtXY1ltmr/bbglmJ7lAcNVjWbLYn8BjvaxMmKtqnr5Km3duDsenn7lpbLtmmMBu7q9NmL9ilsZslsJv/MArk4tpv6gPjKppcqwDjHZmF7S0jYxtyrcHjnBr2LLkkt1tG67ejgtrwMAJkG5tRq3El4RnWMXXnhFjka5+lXFpDsdOpMNaxMirqC5YsqjaoERc4IxARU+GTZxTS8mDMYvdSGh8qZJvUO90vpv0ThF8/6AYUPyDVZX6USV8s6BZSl6C8JjZVOF77qPlUVSEvptxVmZ2/6LWUTV4oqqoV+Z36qtnTFyCPb3tUumIgaAaTyp5eYxFUmVxMJF1VJh4OJejRq2JsJkxQsKNk5RLO76N/5jvXXNrmqeqX1luDbG/XspxvJytYt1qRJZLZrBjPIzdXo5quZ7ragNmDZ8UbuZnvpyKavtnbJi1X99v/4vyXApuHo+gZJhpZ5wZYDRq/J+nZMVmXZf5ZjhnkZZVacZqMpDDZxpn36XracxmV6H/Xrppd52gbn1siJt9bRFw1pf6anNuYJmkb6FtAq+Gb2NqBItgaZpqe6LHbxtlXLT3YBdtA6RFj6lo7Z93jqZpUZjdiW1lIacolhVmH58cihVjK6UdjAhoEZkziCljHqY5hhhnnqRQkkloaKWmnsdbwqcqjsNoXp3Um/BYEqFgl0tlzKBSlRJh9pyyfvtl05W8gfNeQJS9fyJbeoymb5tnf5LreAZk75mSerVjtpLWe11dG5WFe0hik5pYdpNn0qVHe3NlFZdihgVlXpOhhXlgDI6UgrddNp24hZBivIhugP1X/J9kdTFm96A1fcpl943diKVhoozOhJhiQJVCkudfgJHijIZjYI0ekWNfwYv+iWFi5rcYbiJnQaIedphiQbW1ZvJwqLmtTq+BybRvTvKHdcPeS+iREMDRR3+Qlr7VUFeATsNZWzRtmMTgVs16iMVAXrpwTcVyWZt7XL00VZqIU8NTUq+Be8QEVIOGNcQLVuaH/MdJVb2A/b8xXNl4zrWvaS5rDpvqnb9WF5kgn0pPfo6nnEZM8JYgoeBRBnZpdGJYxmwrdQdTsmnicK9WrHIUgi1VSmYTgPhOBW7BfahWmWTEg5dN0G5qb7dbv2YoZupcGnNwYhRnBWpIeNJRomlBdllVcmDCcqdVe2VPcOZXj1sRc4VSSVbiZ51UFXapgFFXVXC4fT9ULGefesVRd3TkfNxX5XFBe7JTkWYwfktTemJMf8JPFlyxg/JJFXj5evFVHmBKeUdTulZ6e8FNkId9gmVigIh6gBJg0ofRaQZpYIVRbhRrWX3DZ5Rra4Z+co5jeYJjf8xafIMYfsVSEIC7fa1UtH8Ke/FU83m5dhtVR3fshEFZFHjLfvxVMHqZeEhaMoIfeWxVVX9WfPlakYl+OqaHMX2IPSqCpHR+NhSBdHmlQHJ/FGHaOYJ23YBFOJKE84TCR0SB9XFxTu1lUIanUNN0T3cZRsx8VomJOICEyH7iWwpoQX2gXb5sPnX1V+BkonxWZO5sBnnBYyBnTH7UYFZpKnoJXmJtkHE1UwtmvHg3Vk5kb3VQWQBtom3TWUBpTm8TWJZoZHXaUvBjL4ViXE9zRYThYLduvoS+WU1qsY6bWohpx4ZzVJVuqIpcZE9sMHPfVUxqiH1+VC9nLohzYWhw8X/jYWFuGmx0XrRiJmu/YUtiXW3NVGtnInYpT9hoOW4TTxhnCF6yQttv61lmkNBDLHM+kiVLeGpZmKc/PGqLis5N8HvsiulYolkmjG5EDVvihmxJpX6BkBxXumIfmEI/OlCbl7U3oooEnfVME4uKhgxkSolunyxMunhZnn1ECnkimmZG14KinZ5I4XNpn/9C8osFoppJP1U5mJk41V68mxM862F+ogs8vVZVnnU3mG7ym15CNm9pomk/RWeunaY+gGqnXjlmL2W5XldnfWJdZhBcYlaEZr1YNV+sWYRmMWTvWQNkT14oVgBoaGJYUgBrsGcSViFrg1dPUgljAlVGVPtd3lquXJVhPGi5WKNlc2cqYu9ig2soUGpkpF9UY2xeKllBYF5f3VyqTjNnRV52Nkx2EV2mPblzPF/DRltvhV/JSzdrvNuz3f4o790Y5BIm6Nli4NEmA9q83vktnNj71UwnldEG0GQrBs2wy60ssMDD0NsxT8AS2FcvYM+y4LUpydvf6GghjdEE6TMgNtM02dQ26srW2Fk0NcWQ4lciRtIW09spDcM05VMfzspL5LYl7sko6XkfwMM36UAdHsg91sIyjs8r1Y81xdQk2JIyFMZj0WQxo8pZ1iwqJdZJ2yUpPdCV1eYrbdT32NIsEtEg0vsiVcxT0vIpbctzzh0qhsni0ZUu+LtG6dgeGsFK6b8eCbrB3a8kUtrg2eUqI9n61WwqNb6/xLE/yr+uxLI3Q8AByDY2xsVYz6wwVtVawB4qis4jvR01G9ywwColUty0vII0qNFcxSI02c/JymQuv8s7yM4weNLBxoMt4dFttbc759suuJU34tczufc7hccLtnw6j8VBsydCjsqfskA/8dA+w4Qzy8upvH42W8pcuX40X8mVv300ItM4vm839MmqzD8srNHAy14pVM9osh8/qcmkuIA8utTmwbMyz9UBwQctbsdhxCk2K8wmxP0y6txNvyYpfN/4vGcsNOWTv3gp3Op4vsYwZMSnsplH1MY2vOM82sbmwSI4X8DbxO06yr2SwDs6PsE/zHZAYLqazQo2nLk3yfw6QrfJxa1BHMJNy0g108YiyugxDcPht1NGNtoDsm5EGenbtKs4jO52uLE6ceYutAdC8/Xur9467vWOrYBA0vlCrgE8rO32uSQxw+ZjsLlBdvGHtMg1APCytlg0GvRsso466cuBrk5Eq9H1rWJC7dCFpuxMQd7Rp0JNltDZqCdG09lKp5FOl8bEqbJOGcrwqwJO3MC5rodI98ivqc5LkMk5qEFI0MsHqqZHBNphq89J48VFqzNS17wNrXxJDccYp6FMHsztpM1PzL8sr2dK17txrtBND+RqsIxKM+NErA1MLPvDqhhIKfJwqRdJz/TVrBBHwuATrKNNtOtoqZZLLO7lpUZQve1zpphNC/Rap3ZNcexlrTtHdvwMrLhBQPFspZlQ4b3pvrZEIL/BvjRJRLyap3BeOPwzp59AS1EA1awkRlBV3O4iHUfF1XAeplC91oYfM0Ig0xcaEjli6UoTpyYg6ekJVS6O3mEQXTlo4D4U/T800I8afT5y1L0avEQa4DsZRiqz1/sOySxY0ZUSEVIx6UIhTGn221kxu2ZF3S8uHmsB2kUmc2uS4mAkHl+W1MMgx1wLztkhuWku6Rwk71+c3lMplmxj50ktrluG3tAeL1w86dUlEGg26RUrX2bo27UjLWAP3NMhGGZs1wkl01nB2nsljFb216UiQF5I02sjV1TV3M8iJFZZ2VsdcFew070fQ1bX1u4m/VAg13Yc81IX0PUhtzN/ykoS80HsywIWSERizxQV7z15y6oaoTQYyjAXq0rEz+kXk0MzxIsZQzlButsZTkNTvGUeRkSqvH0aJioYu18T6zIFueAW5yA1zFgNOlnAxG0j0EJ2srAiDUOEtyIgvirTs70UiDFTricdai7ip4MfhjU4pV4kOEs7puQu/T65nVwu+2YCyR4psGmWxAYtumZ8xcQobVRs0QgdYFXMvbIi91i1qKY0EVFMpPwzJhhN4E0FvwuI2BQJ2Qpa3/oITACc2T8ENRHa33wGpBEP244HtBl25d0FhxQN13cIJRZh3aIEfxRI3lIIIwTA3poGJwUPzNoHnA7t0+ADSxy80kgKQxmfzDsFKhGVxyEB0CS4zV0KeRv8vo8IXhaDwSAK1A7yyP4Dpw44xB0IVQTayt4B1BMlyyYG6hmmvS4O0gzKvm8HUhAau4AKVQqRz0UD3guuzwoGTwoIzCAJaQBbx28FUABtvcIAZQAKuGEFZwAUzrkEigAEyQAAQwBvvxADvxrsuI0OSQDnyAoCHilIq5QcrxAyrMoNXA+ppQsP3QknpJoRZwY5qbYMZQC+qN4KMQZ3nVkRIQTGrZEImRWVtTQP4Rl7tigOGx5YuQ8P1BdrsBMOpQiorc8IEw7ZtGQNNgAar9AIHAeNr8MLVQres2oIdgCsq6QIGXH7KEuY13N1JAWgrHC4JN6QE20kI/ugGYobIMmeGYztI8qVJnnZIc+XoHJxHvGm6nM7HnKf4oCNIEidxH2KHb+jYXAoIWOmxnc5LvaFyndwLUKIAotrLNCRSn1bKTCM8nSjMV6CRIAsM2uIB5ZcMseUAoqsNFyKQW+GMhmAdml0KbqWSmqgJrqhxG0pKIOfSmJMKCOkv2FLLPyb3FuiJZak3GR3Jp2jHW5nK7WRwGvbKB6WjG7/J1KP32RmLReXAGnFKvSQwmFtL1eJ8GGkL4WOgGWNLxuQ116FMl2NumfXKTCMbGwKI06q72SOK2GKKW4pLNuIXGciIvuwyVQZNKSGiGoVHMerfGiPLSR+SmW3LKuAdmE1MVZ7XlNrMzWAXGVhHfOtIWDwHZuulGOUGX2vhnhXE5a2unGhGbCs+nCJER27IGZiHhKxYW9JDEG6/mhuEP67qm0eAMjB4WXYGLmyHlMEIIOsolh1DSW7AmTTFaaxaFn8FF6r22ppGAKw42l0GResOHDVHb6u2VXwGRmrymJLJPCqEnKVHK+ryHYeALq+AVwiBIrCimEeALDBvQZ+eMEn4RHydeQyNxPTfy0wcFVxFquvYFQhElevkYe2GEuzNHrDFSmxeZdPJQeoHFPOIuqo+n+8A4C9+IgeAMrEPopBCrm+goBoCOS7csICE47Alr7eE7XAVr8vDBi+abh8Feu8r632FPy3EINUE523VYIjEci1qKnsG/m1r6/MGHG+xcaCBvrCZ76cCX3B7YDCDhC+abgOCvi/a7jwCt66Gaf1F6+v+49CC2q7JaQ7NFuWDaQFNtmXdaooMs+bQqWgJ76gVpexKrSV665tJwqnsq2NLXqf6J8oJESiw5rtIAqne6GiIhGpKac4Of6Wf5dAMOiT+6yKI7GmMqtGI8Co3pW9LTqVYak8INiteampG1WqE4xPEqu6haN+InOtkaMCH/2rsKhpH66xgMLxFlq6IKasIyWzlIYZEEO6rJ6iB/i6Zau4C6q48ppBE+y/Mqy1IZ+zpKZYGfa+L48yF665Ucv8D4XClMhoF1y3Ob6aBNvC4JY+ORSLX7mVJAOt9LeuNCSgkrkAMDegd7+JOZ+iCsQVMR6g78K6KKKqa8ICN5Ohub0CNOqizr+JHSazKLWuG02ulb5nGVe06sbnJUqqV8L8G1Gy4s4jKuaqrrASBUK9L89xHKO4Sa0SGESux8jMITOtytPsJFin/cSONOShXpa+CeG7rJU8BtLB5p/DCCi9cKzNAkrBP62mBNrGC63gAWTHTrMMAPrFcKbQBQ/GgquFBqy7ZqoYCp66I6ZtBee7isc+A1HCSsAoALXEEr0tAeLIEs33BjnA8YQ/C/+5hsxbA4HCJqpmHYa8baxHFw7BO6icBF7BM6DIBVfFYfrZIh6a6f9xGpSrNv+gIwCX0vOEI/aY+vP3Ju+HSPQdJ6OTtvPNJdCbHu7YJEeYmOnGJySGmOM7KTuTveQeJiKhz+EOLK+WSOSmLaqc/eZhJymNEeH9LNqHPuOGKN+EduPKKLyJPuxbKsJ4rey+J8mBT/l+JjihYuxtJpyfnPpAIQqnS/prGx6t9/05HkulqvzaJe6ed/sPG/SpLPmfIP2t2uMJIz2v8+YSHXK3LerqJJCpreeuGQO4Eu8eHbC3G+WfGJu8a+opF9K8ceW1JMSm7uw1IS2raPSGH2O0CfZ+GrK08fRgHemyWPAUFfS3o/jRHS6w//9OGXuw9ffEGbev2PU/FSG59v+BGBa4Nf91E6y9QNRNKFSqHtvvLPOjUN3KKWaoLd63JqWo3eVUKV6nheXTJTus7OBrKTKqxdgcGdS/v9FCHJG2WeRDIGa0/+IXG12+EdilFRa/IM1gFra3Wu0IEiC3zusDD366BfKzD2q3TNxQBcrBlvAuDNDE1PjcD224Sf6kDii8Pf4PEDvAbfA1BQHFYP7SCuTCAv4tEVG9nuehBPvDqdQGBuG7ztWkAF7GM88AACbFhUalMNiHIEnwLwOHSTveMj2BVlDkJbmeuUyoKdWUVk3ZJs+epEPTPVlhJUJxNeBya0xPPAtpgDpSIAecez3TFRCrq08OIc6u+k6lBYm/AE+WCqW6skcNHUqu/1CJGw6uVk79GLmyJzULLlWF0zkVJGqUVz9BDrSwsEGbCYO63Un6DBu6OkA2Dha15UonFG+2hE4BEaa4IEpcFYSywE/uDtW1I1OrFKOz9zzXN2NklzJxLyKEmTZ7ND18TTR2KUWKH7V3RG2ZJrCKP36cy66EPtWZ8bFeO5+b7LVTP6ObXqpcPPCbrb+SQtqXFcEDSC+YUsPARaOd3sSePsejhLz1PreffrwvQ/yetr32RHSTZzYJaUVGmyetZBlB3zEOXlhNNT2+QClgwEEPQ9lfy0onafNLo0t8ZcJU+02daUZOikACaAxLLDvuYMFP7z55bQhKyz5/RktZLD33RKNd/TyBSHxb4U5PQ9ZnxEtSVPtZBUYzS5paklALVeVdckzaV2RZFlD0SERkFjbpTiZTjzgfShdXFz6YTgNWUElTZyZPfDYgTuhXgFEyV3JbyijgVihGrSjiT0pLECcOTs1Oui8mW+JJAED/VbhUDUXbUQJYvzfDVk1QoAaBcqktjQPseL8kdQHhez0koE3kdD5Nz0jLbnlMllRpggRHzFDehuBEwEjNgNtCHktLbOtMRETochhHHlD5e2NK1kIseb5EQ0XsftNAQkT9ib87rzrOjFY2wDglhoc5WDcwgH05iTPobLxDcyo9bX4+1DETdJs5izrBctBCwjfHdXs/ZT5QdP9CRheofGEvuxTBcBwx0ByDdxY2aSxGeYk5mikqgyUy7CIef/gzJRwbTy1FoBrNW008+x/uVqVB0hg/Yn48YiMpaDE+6h/VZOY75SLFTWhMKRkBTSpJ/hReTfFENBUwV0c6AhGUTho+5gcLjXMZJwBlg4sb0CHJj7Qn3xZtiMAlliRmhbIxPxSIkWUfEyLYnS4esBhdm2QbmAySgzAm4Qy5hmgmYw/ek/YYdw32mNYUFgxhkW4bgRyXhMouYADHbAIyXQCpZ0cvgQeSaoQzEA4BbOE28h4zeJI0zRIgap01QQBWdDUqzyVAiakvkggNgtMlbCDGdbE3wyj0eM46OxFwnMMXHSaclP4kQgOhXKkzUgyoXjY3oQapWpgy2yikj6MpUACyiccWAADIkLkVuQb9mPgVYgBhmSoSUiNEcJU4uABwd/opcxEecl4zdB/QeM03MADQeA4m+ACMYnEysAwMVYo6oTUvl3MrNTMUnO4m0TSZmjMqCETalikx/j84lcsuPD3Qj+0xtjyem2Usmj9smaQr/j8tmnIuUD04ngErgE9Anj82",i:"AAABAAIAAwAEAAUABgAHAAgACQAKAAsABgAMAA0ACAAHAA4ADwAQAAYABgAIABEAEgATABQACQAVAAoAFgAXABgAGQAJAA4ADAAQABoACQAZAAcABgANABsACAAOABwADgAHABkAHQAeAB8AIAAhACIAEQAiAB4AHgAjACQAHQAjAB4AJQAkACYAEQAIACAAJwAmACQAHgAkABEACAAcACAADgAoABwAIgARACAAKQAqABEAEQAkACkAKwAsAC0ALgAtACwALwAwADEALQAwAC8AJwAyADMAJAAyACcAIwA0ADIANQAwAC0ALwArAC0AMgAkACMAJgA0ADYAJgA2ADcANAA1AC0AIwAwADUAIwA1ADQALQAuADYAMgA0ADMAIwAdADAAMwAmACcAMQAdAC8AMwA0ACYANgA0AC0AHQAxADAAOAAmADcAOQAvAB0AIQAeACIAIAAcACEAOgAhABwAIQA6AB4AHgA6ADsAOgAcADwAHgA7AD0APgA9ADsAOgA8ADsAPwBAAEEAQgBDAEQAQgA/AEMAPwBFAEAAPwBCAEUAOQBDAD8APwAvADkARABGAEIAOQAdAEcAQwBIAEQALAArAD8APwArAC8AHwBEAEgAQwBHAEgALAA/AEEAOQBHAEMASABHAB8ARwAdAB8ARAAeAD0AHwAeAEQASQBKAEsATABJAE0ATgBPAE0ATQBPAEwASgBQAEsASwBNAEkATQBLAFEATQBRAE4AJABRAFIAUgBRAEsAKgApAFMADwAqAFQAUABSAEsADwBUABoAUwBUACoAUgBQAFUAVQBUAFIAEQAPAAYADwARACoAUgBTACkAJABSACkAUgBUAFMAJQBWAFEAVwBRAFYAJAAlAFEACQBYABUACQALAA4ACQAHABsAWQBaAFsAXABdAF4AGwBYAAkAXwBgAGEASgBiAFAAYQBjAF8AZABZAFsAWwBiAEoAYQBlAGYAYgBbAFUAZwBkAGgAZQBnAGYAWwBaAFUAaQBqAF8AYQBnAGUAZgBrAGEAagBsAF8AXABeAGAAaABmAGcAXwBtAGAAYABZAGQAZABbAEoAYABnAGEAYQBrAGMAXwBsAG0AaQBfAGMAVQBQAGIAbgBqAGkAbwBwAHEAcQBwAHIAcwB0AHAAdQBcAGAAdgBgAG0AdwB4AHkAdAB3AHIAegB3AHsAfAB9AHoAeQByAHcAeAB+AHkAfwCAAHsAgQCCAIMAhAB6AHsAhQB6AIQAewCAAIQAXAB1AF0AaQCAAG4AhgCHAGMAiACJAIoAbABvAIsAjAB/AHMAjQCOAFkAiwB2AGwAYABkAGcAfwB7AHQAegB9AHcAgwCPAIEAkACPAIMAkQCBAJIAjwCTAIEAgwB+AJAAkACTAI8AkwCSAIEAdgB1AGAAYwCAAGkAlACQAH4AfgCVAJQAlQCQAJQAlQB+AJYAkACVAJMAgAB/AG4AegCXAJYAlQCWAJgAcAB0AHIAfQB4AHcAfgB4AH0AgABjAIcAbABwAG8AjQBZAGAAewB3AHQAfAB+AH0AfAB6AH4AlgCXAJgAhQCXAHoAfgB6AJYAjQCZAI4AbQBsAHYAmQCNAF4AcwBwAGwAawCGAGMAfwCMAG4AmACTAJUAXgBdAJkAcwBsAGoAYABeAI0ADwAaABAAGABdABYAmgCZABgAXQAYAJkAVQBaAFQAGgBUAFoAGgBaAJkAcwBqAIwAGgCZAJoAWQCZAFoAiwB1AHYAWQCOAJkAjABqAG4AmwCcAJ0AngCdAJ8AoAChAJ4AnQCeAKEAoACiAKEAnACfAJ0AowCLAKQApQCbAJ0AfwB0AHMApgCjAKQAbwBxAIsApQCnAJsApwClAKgApACoAKUApACpAKIApACiAKYAoQCpAJ0ApQCpAKQApgCLAKMAdQAWAF0ApQCdAKkAcQCkAIsAqQChAKIAcQCoAKQAmwCqAJwAqgCbAKsAiwCmABYArACtAIIArgCvALAAsQCuALAArwCyALMAtACyAJEAgQCuAIIAqAByALUAfgCDAHkArQB5AIMAgwCCAK0AkQCyAK8AcgCoAHEAkQCuAIEAggCuALEAqAB5AK0AcgB5ALUAeQCoALUArACCALEAqAC2AKcArgCRAK8AtgCoAK0AtwC4ALkAtwC6ALgApwC7AJsAvAC9AL4ArQCsAL8ApwC2AL8AvwC7AKcAwADBALAAwgC5ALgAtgCtAL8AqwCbAMMAwQDEAKsAhwCEAIAAxQDGAMcAwQC/AKwAvQCwAK8AvAC+ALoAswC+AL0AvAC3AL0AyADJAMoAvQC5AIgAyQDLAMoAyADKAIkAuQC9ALcAyQDIAIgAiADIAMwAiQCIAMwArwCzAL0AwwCbAL8AvwCrAMMAuwC/AJsAvQCIALAAsQCwAMEAugDNALgAyACJAMwAwgCIALkAzgC6AL4AwADEAMEAvwDBAKsAigDPAMAAwACwAIgA0ADEAMAAsQDBAKwAugDOANEAugC3ALwA0gCrAMQAyQCIAMIAGAAMAJoAdQCLABYAFwDTABgAmgAMABoA1ADVABYA1gAVANUA1wDYAJ4A2QAWAKYApgCiANkA2gCgANgA2gDYANkAogCgANoA2gDZAKIA2wDWANwAxQDdAMYA3gDfAN0A1gDVANQA2QDYANYA1gDUANkA2QDUABYAFQBYANMA2ADXANwA2wAKANYA4ADHAMYAGwAMANMAGADTAAwA2ADcANYAGwAHAAYACgDbANwAxQDhAN0AGwDTAFgADQAMABsAFgDTABcAFgDVANMA0wDVABUA2ACgAJ4ADAAGABAAFADiAOMA5ACYAJcA5QDmAOcA6ADpAOoA6wDpAOgA6QDlAOcA6QDnAOoA3QDrAN4A7ADmAOUA6wDtAOkA7gDvAOsA8ADtAOsA3gDrAOgA4QDFAPEA6wDdAPIA6wDyAO4A5gDzAPQA9QDhAPYA9QDyAOEA4QDyAN0A6wDvAPAA9wD4AO8A+QD6APcA+wD5APYA9wDvAO4A+QD3APUA8gD1APcA9wDuAPIA9gD5APUA/AD9AP4A/wAAAQEBAQEAAQIBAwH+AP0A+wD2AOEABAEFAQYBBwEIAfEA8QAIAQQB/wABAQkBBgEAAfsAAAH/APsAAAEKAQIBCgEAAQUB+wDxAAYBCwEMAQgBCgENAQIBBQEMAQoBBQEAAQYB+QD7AP8A8QD7AOEAAwH9AAEBAwEBAQIBCQH5AP8ABQEIAQwBBQEEAQgBDgELAQgBBAEGAfEABwHFAMcAxQAHAfEADgEIAccACAEHAccAxwAPARABxwAQAQ4B8wARAfQAEgETARQBFAEVARIBFgEXARMB7AAUAREBEwEXAREBEwERARQB7QAUAeUAFAHsAOUAGAEXARYBFAEZARUBGQEUARUBGgEYARYBEwEbARYBEQHzAOwA7ADzAOYA7QAVARQB6QDtAOUAHAERARcBFQHtAPAAGAEdARcBFgEeARoBGAEfASABIQEiASMB7wAiASEB8AASARUB7wD4ACIBJAHwACEBJQH4APcAJgEjASIB7wAhAfAAIwEkASEBIwEnASQBJAEbARIBJAEnASgBGwETARIBKQEqASgBKwEWARsBKQEoAScB8AAkARIBGwEkASgBLAEtAS4BLgEvASwBLQEsATABLwEuATEBLAEvATIBLAEzATABNAE1ATYBNgH9APwAMgE2ATcBOAE2ATIB/AA0ATYBNgE4ATkBMgEvATgBNAEyATUBNwE2ATIB/gA0AfwAOgE7ATkBOgE5ATgBAQH9ADYBNAEsATIBMgE2ATUBOAExAToBOAEvATEBPAE9AT4BPAE/AT0BQAE9AUEBQgFDATwBPQFAAUQBPgE9AUQBQAFBAUUBKQFGASoBKQFAAUUBJwEjAUcBRwFEAUABJwFHAUABJwFAASkBIwEmAUcBRwE+AUQBJgFIAT4BPAE+AUgBKQFFAUYBSAEmASIBRwEmAT4BSAH4ACUBIgH4AEgBSAElAUIB9wD6ACUBJQE6AUIBOgElAfoAQgE8AUgBOwH5AAkBOwE6AfkA+gD5ADoBCQEBATYBCQE2ATkBCQE5ATsBSQFKAUsBTAFKAUkBTQELAAoATgFPAVABTwFRAVABSQFSAVMBAwFQAf4AUAEDAVQBVQEKAVQBVgFUAQoBVwFYAVkBVwFZAVoBCgFMAVYBCgFKAUwBDAFKAQoBTgFbAVwBXQFbAU4BVgFdAU4BUAFUAVYBXgFfAWABTgFcAWEBXAFbAWABYgFeAWABYAFbAWIBYwFKAQwBSgFjAUsBWQFkAV0BWQFdAVYBZQFmAWcBUwFlAWcBZwFaAVMBWQFYAWQBDgFoAQsBSQFZAUwBYwEMAQsBaQFiAVsBTgFQAVYBCwFoAWMBWgFJAVMBSQFLAVIBWgFZAUkBDQEKAQIBagFrAWUBVQECAQoBAwFVAVQBVgFMAVkBWwFYAWkBWAFbAWQBWgFnAVcBVQEDAQIBYwFsAUsBYwFoAWwBUgFqAWUBagFSAWwBZAFbAV0BUgFLAWwBUgFlAVMBYQFcAV8BbQFuAW8BbwFuAXABcQFyAW4BXgFzAV8BXAFgAV8BMwF0AVEBdAEzASwBdQFwATMBUQF1ATMBXwFzAW0BbQFzAW4BbwFfAW0BdQFfAW8BbwFwAXUBdgF3AXMBdwF2AXgBYQFPAU4BeAFxAW4BdwF4AXMBcwF4AW4BdgFzAV4BTwF1AVEBdAH+AFEBUAFRAf4AdQFPAV8BXwFPAWEBeQF6AXsBfAF9AXsBcQF+AXkBbgFyAXABfwF7AYABewF/AXwBfgFxAXgBcgFxAXABcQF/AXABMwGBATABfwGAAXABcAGBATMBgQFwAYIBgwF9AXwBcQF5AXsBcQF8AX8BewGEAYABcQF7AXwBggFwAYQBgAGEAXABewF6AXwBgwF6AYUBgwF8AXoBfQGDAYYBLAE0AXQB/gB0ATQBhwGIAYkBiAGKAYkBiwHSAIwBjQETABIAjgGJAY8BiQGOAZABjgGRAZIBjQGTAZQBkwGVAZQBjQGUARMAlgGXAY0BmAGVAZMBmAGTAZkBjgGPAZgBjwGJAYoBmgGVAZgBlwGbAY0BkwGNAZkBmwGcAZkBmQGNAZsBnQGXAdcAmQGeAZEBnwHSAJIBngHSAJ8BqwDSAJ4BngGqAKsAnACqAJ4BngGfAZIBoAGWARIAlgGNARIAoQGiAaABlgGgAaIBmwGdAZwBnQHXAJ4AnQGcAJwBnwCdAZ4AnQGfAJwAnAGeAZkBlwGdAZsBnACeAZwBiwGHAYkBowGkAaUBpgGnAagBpwHcAKgBpgGpAaoBjAHSAMQAlwGiAaEBlgGiAZcBqwGsAa0BTQGnAa4BrwGwAbEB1wChAdwAsgGhAbMBkQGOAZkBjgGYAZkBkAGOAZIBkgGRAZ4B0gCJAZAB0gCLAYkB0gCQAZIBiwHPAIcBjAHQAIsBjAHEANAAtAG1AbYBIAG2AbcBuAHLALYBywC3AbYBywC4AbkBugG5AQQAugEEAAMAugHLALkBAwC7AYkAvAG9Ab4BvwG+Ab0BwAHBAb4BvwG9AYgBhwG/AYgBwAG+Ab8BBADAAb8BvwEFAAQAvAG+AcEBwgEFAL8BvwGHAc8AwgG/Ac8AzwCLAdAAAwAFALsBIAG0AbYBtQG5AbgBuQG1AcMBygC6AQMAiQDKAAMAiQDPAIoABQCJALsBwgHPAIkAiQAFAMIBxAHLAMkAugHKAMsAywDEAbcBuQHAAQQAtQG4AbYBuQHFAcABxgHCALgAwACIAIoA0ADAAM8AIAEfAbQBHwEaAbQByQDGAcQBIAG3AccBxgHJAMIAxAHGAccBGgHIAbQBuQHDAcUBxwG3AcQByQHKAcsBzAHKAc0BzQHOAc8BygHQAc0B0QHOAdIB0gHTAdEBzgHUAdIB1QHSAdQB1gHXAdgB2QHMAdoBpQHVAdQB0AHbAdwBygHbAdABygHMAdkBzgHNAdQB0AHYAc0BzQHYAdQB1gHYAdAB3QHbAckByQHbAcoBowGlAdQBzQHPAcwB0QHPAc4BzwHRAdoBzwHaAcwB0QHeAdoBqwHfAeAB4QHiAeMB5AHlAeYB5wHoAd4B6AHnAeMB4wHiAekB4QHqAesB5wHqAeEB7AHtAe4B6wGtAe8B6gHwAesB3gHwAeoB8AGtAesB8QHyAfMB9AHzAfIB7AHiAeQB5gHxAe0B8AHSAdUB0QHTAfAB3gHqAecB7wH1AeQB8wHtAfEB4wHnAeEB7wHhAesB7AHuAeIB7QH2Ae4B8wH0AfYB8wH2Ae0B7gHpAeIB9wHlAeQB7wHkAeIB7wHiAeEB3wHwAeAB5gHtAewB5gHlAfEB7AHkAeYB+AGvAbEB0QHwAd4B+QH6AfsBwwH8AcUB/QH+Af8B/gH5Af8BiAEAAooB+gH5AQECtQG0AQICAQLBAcABAQLAAcUBAQLFAfwBvQG8Af4BwQEDArwBwQEBAvkBvAH5Af4B+QEDAsEB+QG8AQMCKwHIAR4BtAHIAQICyAEEAgICBALIASsBFgErAR4BAgIEAgUCBgIBAvwBBgL8AQUCAgL8AcMBwwG1AQICBQL8AQICiAG9Af0B/gH9Ab0BAAKIAf0BGgEeAcgBBwIIAgkCCgL0AQsCDAINAgsC9gH0AQoCDQIMAg4CDwLiABACDAILAg8CCQINAg4C/wERAhIC/wETAhQCFAITAhUCCAIUAhUCEgITAv8BFgLiAA8C8QH0AfIBBwIOAhcCDAIXAg4CCwL0AQ8CBwIJAg4CFQIJAggCDwLxARYC8QEPAvQBCAIHAgACFgLxAeUBAAIUAggCEQIYAhkCEQIZAhICBgIFAhoC+gEBAhsCGwL7AfoBAQIaAhsC+QH7Af8BHAIFAgQC/QH/ARQCBQIcAhoC/wH7ARECGwIYAvsBEQL7ARgCGwIdAhgCGgIcAhsCBgIaAgECoAEeArMBEwCUAZUBHwIUAOMA/QEUAgACHwLlAfcB5QEfAhYCFwIQAo8BEgAUAPcBAAIHAo8B4gAfAuMAjwEHAhcClQGaARACEAIXAgwCmAGPAZoBmgGPARACEwCVARQA4gAUAJUBEALiAJUB4gAWAh8CDAIPAhACqgGpASACigEAAo8BIQLXASIC1wHWASICIwIiAtYBIQIkAiUCIgIjAiECJgInAigAHAAoACcCJwIoAikCCwAoAA4ACwAmAigAKgKjAdgB2AGjAdQB1QGlAaQB8AHVAaQB1wElAisCLAItAtcBLQIqAtcB1wErAiwCLQIpAioC8AHTAdIBJwIsAi4CKQIsAicCKQItAiwCLgIsAisCKwI+ADwAPAA+ADsAKQIvAioC1wEhAiUCPQA+ACUCHAAuAjwAHAAnAi4CKgLYAdcBPAAuAisCPgArAiUC+AGqASACqgGnAaYB3wGtAfABqwEgAqwBswEeArIBrwGkAaMB4AGvAfgB9wHkAfUBoAGsAR4C1wCXAaEB4AH4AasBCwAoAiYC4AHwAaQBsAGvASgCrwEvAigCsgGpAagBqgH4AbEBsgEeAqkBMAKpAR4C9wEUAB8CpAGvAeABKAIvAikCKAInAiYC7wGsAfUBrQHfAasBMAIgAqkBTQEKAKcBqgGxAacBqAGpAaYB9QESAPcBoAGzAaEB7wGtAawBrwGjAS8CoAH1AawB3AChAbIBsAEoAgsAsAGnAbEBIAIwAqwBCgAVANYALwKjASoCHgKsATAC3ACnAQoAqwH4ASAC3ACyAagBrgGnAbABsAELAE0BsAFNAa4B9QGgARIAMQIEAisBMQIyAgQCHAIEAjMCNAIbASgBGwE0AjECGwExAisBMQI0AjICBAIyAjMCMgIqATMCNAIqATICKAEqATQCuADNAMYBNQI2AjcCOAI5AjoCOAI7AjkCPAI9Aj4CPwJAAjYCNgJAAjcCQQJCAjcCQQJDAkQCQQJEAkICQgJEAjwCRQI4AkYCRgI4AjoCRwJBAkACSAJGAkkCOgI5AkoCOQJLAkoCTAI5AjsCOQJMAksCSQJGAj8CSQJNAkgCNgJJAj8CPwJGAkcCRwJGAjoCOgJKAkcCQAI/AkcCTgJLAk8CTwJDAk4CTgJDAkECPAI3AkICQAJBAjcCSwJOAkoCRwJOAkECSgJOAkcCRAI9AjwCUAITAhICUAJRAhMCUgIKAgEAUgL2AQoCAQBTAlQCVAJTAj4CCgILAlUCNwI8AjUCFQJRAlYCEwJRAhUCUwIBAAoCUwIKAlUCUwI8Aj4CNQI8AlUCUwJVAjwCUAJFAlECCQJXAg0CVwJYAlkCWgI1AlUCCwJaAlUCWwI4AkUCRQJGAlwCRQJQAlsCXAJIAk0CWgJdAjUCXAJGAkgCXAJRAkUCVgJRAlwCXQJNAjYCSQI2Ak0CXQI2AjUCVwJeAg0CVwIVAlgCTQJdAlkCDQJeAgsCVgJfAlgCXgJXAlkCVgJYAhUCXwJZAlgCWQJdAloCWQJaAl4CWgILAl4CWQJfAk0CVgJNAl8CXAJNAlYCVwIJAhUCYAJhAmICYwJkAmICYAJiAmUC3QFhAmACYwJiAmECZgJjAskByQFjAmECyQHLAWYCywFnAmYCYQLdAckBywHKAWgCZwJpAmYCZgJpAmMCYAJlAmoCawJsAm0CbgJvAnACcQJsAnACcgJzAm0CdAJ1AnYCdAJxAnUCdQJxAm8CcQJwAm8CcwJyAncCbAJ4AnkCcwJ6Am0CbAJ0Am0CewJ6AnwCdAJ2Am0CeAJrAnoCAQBUAgIAAAACAH0CVAI+Am4CdAJsAnEC7gF9AukBcgJtAn4CegLeAegBegJ7At4BfQJ5AngC9gFSAn0C6AF9AngCbgI+Am8CbQJ2An4C4wF9AugBegLoAXgCawJtAnoCbAJ5AnACawJ4AmwCfQLuAfYBbgICAFQCfAJzAn8CgAKBAnkCcAJ5AoECcAKBAm4CfQLjAekBewJ8At4B2gHeAXwCfQKAAnkCfQKBAoACfQIAAIECAQB9AlICAQAAAH0CggJ1Am8CfQICAAAAgwKCAm8CgQIAAG4CAAACAG4CfAJ6AnMCfgKEAnICaAKFAmcCfwJzAncCdwKFAn8CcgKGAncCdwJnAoUCaAJ8An8CfAJoAtkBywFoAmcCaALKAdkBaAJ/AoUChgJpAmcChgKHAmkCfALZAdoBiAKJAooCiwI7AowCiQKIAo0CiwKOAjsCiwKMAo8CkAKRAogCigKQAogCjwKJAosCjQKLAokCjQKOAosCOwKOAkwCOAJbAjsCOwJbAowCkgKPAhwCkwIdAowCjAIdAhwCHAIdAhsCkwIYAh0CGAKTAhkCGQKTAlACWwKTAowCUAKTAlsCHAKPAowCGQJQAhICMwKSAhwCkgKJAo8ClAJFAZUCRQFBAZUClgKJApcCmAKVAkEBRgGZAioBlAKVApcCiQKSApcCRgFFAZQClwIqAZQCmQJGAZQClwKSAioBlAIqAZkCKgGSAjMClgKXApUCmgKRApACmgKQApsCnAKdApsCngKfAqACmAJBAZ8CnwJBAT0BoAKfApsCmwKQAqACngKQAooCngKgApACnwKeApUCngKKApUClQKKApYClgKKAokCnwKcApsCmAKfApUCoQKDAqICggKDAqECowI9AkQCpAKjAkQCpQKmAqECpwKoAqkCqgKoAqsCpgKlAqwCqQKtAqcCogKsAqUCpwKtAqYCrQJ1AqYChAJ2AqkCqQKoAoQChAJ+AnYCrAKiAq4CPQKDAj4ChAKvAnICgwKuAqICowKkArACoQKmAoICgwI9AqMCrgKDAqMCsAKkArECpgJ1AoICowKwAq4CogKlAqECrgKxAqwCsAKxAq4CqQJ2Aq0CdgJ1Aq0CrAKnAqYCqAKnAqsCPgKDAm8CqAKyAq8CswJkArQCaQKHArQCtAJkAmkCZAJjAmkChgJyAq8CdwKGAmcCtQKHAoYChgKvArYCqgKyAqgCtgK1AoYCrwKyArYChAKoAq8CtwK4ArkCtwK5AroCugK5ArgCuwK8Ar0CvgK/AhABvgIQAQ8BwALBAsICwAK4AsECwwK/AsQCwALFAr8CvAK7AsYCxwLIAskCxwLJAsoCxQLIAscCwwLLAswCxALLAsMCzQLOAs8CzQLMAs4CzALNAsMC0ALRAsYC0QLQAtIC0wK7Ar0C0gLNAtEC0QLUAsYC0QLNAs8CxgLUAtUC0QLWAtQC0QLPAtYCzQK6AsMCawHXAmUBZgFlAdcC1wJrAdgCygJrAccCygLYAmsB2QJsAWgBbAHHAmoBawFqAccC2QLFAmwBxwJsAcUC2QJoAcUC0gLQAroCtwLQAtoCwALDAroCtwK6AtACugK4AsACDgEQAb8CvwJoAQ4ByALCAskCwgLIAsACxgLbAtAC2wLaAtAC3ALdAt4CuwLbAsYCxQLAAsgCaAG/AsUC1ALWAt8CxAK/AssCywK/Ar4CywK+As4CywLOAswCzwLOAtYCvALGAtUCzgLfAtYC0gK6As0CwAK/AsMC1ALfAtUC4ALhAuIC4wLiAuEC5ALlAuYC5ALnAuUC6ALpAuoC6wLsAu0C7gLvAvAC4QLuAvAC7wLuAvEC6gLhAugC4QLyAu4C1QLzAr0C0wK9AvQCvQK8AtUC6ALhAvUC6wL1AvAC7wL2AvAC5QK9AuYC4wLqAukC9wLyAvgC+ALyAuEC4QLgAvgC5gL5AvoC6wLtAvUC4wLhAuoCvQLzAuYC8gL3Au4C9AK9AuUC9ALlAucC8AL1AuEC7gLkAvEC9QLpAugC+wLiAuMC8QLkAvoC5gL6AuQC4wL8AvsC4gL7Av0C/gL9AvwC/AL9AvsC9gLvAv8CAAP/Au8C8QL6AgED3QICAwMD8QIBAwADAQMDAwAD3QIBA/kC4ADGAAQDxwDgAAUDAAPvAvECBgMHA9wC8AL2AusC+gL5AgEDvgIPAQgD8wLVAgkD3QLcAgID3QLmAt4C3QL5AuYCAwMBA90C5gIJA94CCQPfAggD3wIJA9UC8wIJA+YCxwAFAw8BvgIIA84CzgIIA98CAAMDAwoDCgMDA/QA6wL2AuwCCwP+AvwCDAMNAw4DDQMLAw4D/ALjAukC/ALpAgsDDwMQAxEDDQP+AgsDDQMSA/4CDAMOAxMDFAMMAxMDDAMUAxUDEgMMAxUDDAMSAw0DDwMWAxAD9QIXAxgDswAZA74AGgMbAxwDHQMeAx8DHAMbAxkDIAMhAyIDIgMhAyADGQMaAxwDGgMZA7MAGwMjAwsDHAEKAxEBCgMcAf8CHQEkAyUDJgMnAyADJgMgAx0D/wIcASgDHQMlAyQDJwMmA9EAIgMgAycDHwMoAxwBJQMfAxwBGQMnA9EAHwMlAx0DKAMfA/8CHwPtAuwCHgPtAh8DGAMXAxsDJwMZAyID9QLtAhcDHgMiAxcDAAMKA/8CFwMiAxsDCgP0ABEBHQMkAyYDCwMYAxsDCwP1AhgDGQMbAyIDGgMjAxsDIAMeAx0DGQPOAL4AzgAZA9EAHgMgAyID9gL/AuwC/wIfA+wCJQMcASkDHQElAykDFwEpAxwBKQMXAR0BCwPpAvUC7QIeAxcDJAPRACYDDgMqAxMDDgMLAyoDEwMqAysDLAMtA5gAEAMuAy0DKwMqAy8DswCyABoDKwMaA7IALwMaAysDLwMqAyMDsgAwAysDGgMvAyMDMAOyALQAMAO0AJEAkgAwA5EAMQMwA5IAMgMwAzEDLQMwAzIDMgMxAzMDLQMyAzMDEwMrAzADEwMwAzQDNAMwAy0DLQMuAzQDCwMjAyoDFAMTAzQDLQM1AxADLgMQAxYDLgMWAxQDLgMUAzQDLAM1Ay0DmAAtAzMDMwOSADYDkwA2A5IAkgAzAzEDMwM2A5MANwPmAAMD3ALeAOgAAwMCAzgDBAPGAN8ABQMEAwYDAwPmAPQAOAPnADcD5gA3A+cABwPeANwCOAMCA9wC3wDGAN0AOAPcAugAOAPoAOcA5wDoAOoAHQE5AyABOQMdARgBHQEgAccBxwEkAx0BzQDHAcYBJAPHAdEA0QDHAc0AOQMYASAB0QDNALoAEAM1AxEDLAM6AzUDmAA6AywDmADkADoDOwM8Az0DPgM7Az8DQANBA0IDQwM8A0ADRAM/AzsDOwM9A0QDRAM9A0UDPQNGA0UDQwNFA0YDPQM8A0YDRwNIA0UDPANJA0ADRANFA0gDQwNHA0UDPANDA0YDQANCA0MDhgFKA0sDSgOGAUsDMAGBAUwDTQOEAXsBhQFLA4YBhAFNA4IBTANOA08DegFQA4UBSwNRA00DfQFNA3sBfQFLA00DfQGGAUsDSwOFAVIDUwNNA1EDUgNUA0sDUgNVA1QDSwNUA1EDUANVA4UBVgNXA1gDUwNXA1YDTQNTA1YDUgOFAVUDWQNaA1cDhgGDAYUBggFWA4EBTQNWA4IBTAOBAVYDWANbA04DTANWA1gDTgNMA1gDUQM8A1wDUQNJAzwDWQNXA1MDUQNcA1kDWANXA10DWwNYA10DVwNaA10DXQNeA1sDWQM8A18DXgNgA2EDPAM7A18DYQNgAz4DWgNZA18DXAM8A1kDWgM+A10DWgM7Az4DYANdAz4DYANeA10DSQNRA1QDWgNfAzsDUQNZA1MDYgNjA2QDZQNmA2QDZQNhAz8DZANnA2EDPgM/A2EDYwNoA2QDaANiA2kDaANqA2sDZQNEA2YDZgNEA0gDZQM/A0QDZANhA2UDaQNsA20DaANjA2IDagNoA2kDbgNmA0gDaANrA28DZgNiA2QDbwNPA2gDZANPA2cDTwNkA2gDcANrA3EDagNxA2sDcgNwA3EDcwN0A3UDcANzA3YDdgNzA3UDcANyA3MDdgN1A3cDcQNtA3IDbQNqA2kDcQNqA20DMAF4Ay0BLgF5AzEBeAN5Ay4BMQF6AzoBQgE6AXoDeQN4A28DLgEtAXgDTwN4AzABbwN6A3kDTANPAzABMQF5A3oDbwN4A08DewNnA08DewNhA2cDewNeA2EDewNbA14DWwN7A04DTgN7A08DbwNrA3wDbwN8A3oDegNDAUIBPwF9A5wCPwFDAX0DQwE/ATwBfANwA3YDfQNDAXYDfQN+A50CQwF8A3YDnQKcAn0DegN8A0MBfANrA3ADfQN2A34DRwNCA38DgAOBA4IDgwOBA4ADgAOEA4MDQQOFA0IDhAOAA4YDhwNHA38DQwNCA0cDhwNIA0cDgwOEA4gDiAOEA4cDhgOHA4QDgwOIA38DiAOHA38DggOBA4kDQgOFA38DggOKA4ADhwOGA4sDiwOMA4cDjQOOA48DkAOOA5EDkgORA44DkgOTA5EDlAOTA5IDYgNmA48DbgOMA5UDbgOVA40DlgOXA5gDkQOXA5YDmQOUA5UDmgOKA5kDiwOaA5kDigObA5kDmQObA5QDigOcA5sDnQOeA5cDggOfA4oDjwNuA40DaQNiA2wDoAOhA5QDYgOQA2wDnQOTA6EDkwOdA5cDlAOhA5MDkwOXA5EDjANuA0gDZgNuA48DgAOKA5oDlgOYA6IDkAORA5YDjgOQA48DlQOUA5IDnwOcA4oDlAOcA6MDlAObA5wDjAOZA5UDjQOVA44DSAOHA4wDiwOGA5oDmQOMA4sDYgOPA5ADhgOAA5oDdAOkA6UDpgOnA3UDdQN0A6UDqAOpA6cDqQOqA6cDpQOrA6gDqAOnA6UDrAOtA6IDogOuA5YDrgOiA60DkAOWA64DbAOuA60DkAOuA2wDrwOwA6UDrwOtA7ADrQNyA2wDngOxA5gDlwOeA5gDsgOzA7EDqwO0A7MDpQOwA6sDtAOxA7MDqwOwA7QDsAOtA7QDngOyA7EDrQOxA7QDcgNtA2wDrwNyA60DrwOkA3MDcwNyA68DpwOmA6UDrQOsA7EDogOYA7EDsQOsA6IDsgO1A7MDswO1A6sDpQOkA68DtQOpA6sDpAN0A3MDqAOrA6kDdQOlA6YDPQGcAp8CPQE/AZwCtgO3A7gDtwO2A7kDugO7A7wDtwO9A74DvAO/A7oDvAO4A74DvwO8A74DvwO+A8ADwQO3A7kDwQO9A7cDtwO+A7gDwgPDA8QDxAPDA8UDvAO7A8UDxAPFA7sDxgPHA2oCyAPHA8QDwgPEA8cDyAPJA8cDagJlAsYDxwPJA2oCxgNiAsoDwwO4A7wDwwO8A8UDxwPGA8IDwgPGA8oDwwPCA7gDZQJiAsYDywPMA80DzgPPA9ADzwPOA9ED0gPTA7YDuAPUA7YD1QPRA8wD0gPWA9MDywPVA8wD1wPYA9kDzQO5A9MD2APaA9UD2QPLA9YD0gPbA9YD1gPLA9MD2QPVA8sDzAPcA80DzQPcA7kD0QPVA88D2wPdA9YD0gPUA9sD3gPbA9QD3wPRA84D2APVA9kD2gPgA88DzwPVA9oDuQPhA8ED0wPLA80DuQO2A9MD2QPWA90D0gO2A9QD1wPZA90DwgPKA+ID4gPjA94D3gPdA9sD4gPKA+QD4wPiA+QDswLkA8oD2APXA9oD3gPjA90D3QPkA+UD1wPlA9oDYgJkAsoD5QPkA7MC5QPXA90DuAPeA9QD4gPeA7gD4gO4A8IDZAKzAsoD5APdA+MD5gPnA+gD3APmA+ED6QPqA+sD7APnA+YD7QPuA+8D4QPoA/AD4QPmA+gD8QPsA98D8QPnA+wD8gPzA/QD4QP1A/YD9wPhA/YD9gP1A/cD9QPqA/cD6wPuA+0D6APnA/QD9APxA/gD5wPxA/QD3wP5A/EDwQPhA/cDvQPBA/oD6QPrA+0D6AP0A/AD+wPtA+8D/AP9A/ID8gPuA/MD9APzA/AD9QPwA/MD7gP1A/MD9QPuA+sD4QPwA/UD6gP1A+sDwQP3A/oD+gP3A+oD+gPqA70D/gP/AwAE5gPcA+wD7gPyA/0DvQPqA74D9AMBBAIEuQPcA+EDAwTAAwQEvgPqA8ADBATAA+kDwAPqA+kDvwPAAwUE8QP5AwYE0QPfA9wD0QPcA8wDzgP5A98DzgPQA/kD3wPsA9wDBwQIBAkECgTtA/sDCwQMBA0EDgQPBAwEBAQQBBEE+wMHBAoEEgQTBA8EFAQNBBUECgQWBO0DFwQNBBgEEgQPBBkECgQHBAkEFgTpA+0DCAQaBAkEGwQcBB0EHgQfBLsDIAQhBB4EIgQjBCQEJQQcBBsEHAQmBB0EIQQdBB4EIAQiBCcEHgQiBCAEJgQfBB4EJgQeBB0EuwMiBB4EKAQnBCIEIgQkBCgEvwMFBLoDugMiBLsDugMjBCIEugMFBCMEuwMfBCkEKAQqBCsEAwQRBCwELQQkBCMELgQkBC0EKwQqBC8EKAQkBCoEKgQkBC4ECwQwBAwELwQqBC4ELwQuBDEEMQQuBC0EEAQyBBEEMwQ0BDUELQQFBDEEIwQFBC0ENgQvBDEEMQQFBDcELwQZBCsEOAQDBCwEOQQ6BAsEFQQXBDsEyAMlBMkDJgTIAykEHwQmBCkEuwMpBMQDPATJAyUEJQTIAxwEJgQcBMgDPARqAskDyAPEAykEIAQ9BCEEHQQhBD4EPgQhBD8EQAQlBBsEHQQ+BBsEIQRBBD8EIQQ9BEIEQwQ+BEQEGwQ+BEMERQRGBEcEPQRGBEUEGAQMBA8EOAQsBDUESARFBEkEPQQgBCcEQgRIBEoEOwQXBEsEKwRGBCcEPQQnBEYETARIBEkEKwRNBEYERQRIBEIERQRCBD0ESARMBE4ETwRIBE4ESARPBEoEJwQoBCsERQBCAEAEQwRFAEAERQBQBEAARAQ/BFAEQQRAAFAERQBDBFAEQQQhBEIEPgQ/BEQEUARDBEQEPwRBBFAEUQQzBDUERwRGBE0EGgRSBFEEUwQzBFEEOgRMBEkESQRHBDoESQRFBEcECwQNBDkEVARVBFYEVARWBFcEVQRUBFgEWQRaBFsEXAQ7BF0EBwPfAN4A3wAHAwQDOwReBF0EXwQ5BA0ELwQSBBkEDwQ0BBgENARaBBgEGgQ1BGAERwQPBA4EVARLBFkESwRaBFkEXwQUBFwEYQRcBF0EXwRcBGEEBQQ4BDcECQRgBAoEGQQPBE0EXAQVBDsEYgQ3BBIEFgQQBAQERwQwBDoEGgRgBAkENgQSBC8EFwQYBFoESwQXBFoEFARfBA0EYgQ2BDEEFgQEBOkDWgQ0BDMEYwQ0BA8EMARHBA4EYwQTBBIENgRiBBIEDQQMBBgESwRUBFcEXgRLBFcEXgQ7BEsELAQRBDIENwRiBDEEVgRVBFgEGgRRBDUEUwRYBGQEWARTBGUEWwRaBDMEVARZBFsEVARbBGQEEAQWBDIETQQPBEcEAwQFBMADCARlBFIEYwQ1BDQEEgQ3BGMEWARlBFYEZARYBFQECARSBBoEMAQLBDoEOAQFBAMENwQ4BDUEDAQwBA4EFAQVBFwEAwQEBBEEEwRjBA8EZQRTBFEEMgRgBDUEFgQKBDIEMwRkBFsEZAQzBFMELAQyBDUEYwQ3BDUETQQrBBkEFQQNBBcEUgRlBFEEYAQyBAoEZgRnBGgEaARpBGYEagRpBGgEaQRrBGwEawRtBGwEbQRrBG4EbQRvBHAEbgRrBGoEagRrBGkEcQQ2AHIEcwRvBG0EcQRvBDgANwBxBDgAOABvBHQEJgB0BHUEcQQ3ADYAdgRuBHUEdAR2BHUEJgA4AHQEcQRwBG8EcwR2BG8EbgRzBG0EdARvBHYEcwRuBHYEkwCYADMDdwQlACYAdwQmAHUEdwR1BHgE/QPvA+4DdQRuBHgEeARuBGoEbAR5BGYENwMDAzgDbARmBGkEeQRsBHoEewR8BH0EfQR+BHsEfQR8BH8EeQSABHsEfQRmBH4EZwRmBH0EfgR5BHsEegSABHkEZgR5BH4EgQSCBIMEggSEBIUEhgSHBIQEhQSEBIcEggSGBIQEgwSIBIEEgAR6BIkEigSFBIsEggSFBIMEgwSMBIkEgASJBIwEgwSFBIoEgwSKBIwEjQSFBIcEiwSFBI0EBQMGAw8BjgSABIwEewSABI4EewSOBHwEfwR8BGcEZwR9BH8EjwRnBHwEfASOBJAEiQSIBIMEbARtBHoEbQRwBHoEiQRwBIgEcASJBHoEfASQBI8EjgSLBJAEjASLBI4EkASRBJIEkQSTBJIEkgSPBJAEiwSMBIoEkASLBJEEjQSRBIsESgRBAEEEQQRCBEoElARBAEoETwROBEwEQQBAAEEElAQsAEEALACUBJUElARPBJYElgRPBJcESgRPBJQEmASZBIgEiASZBIEElwSBBJkElASWBJUEmgQuAJUElwSaBJYEmQSaBJcElgSaBJUEmgSZBJgELgCaBJgEcgSIBHEEcQSIBHAELgCYBIgEcgQ2AC4ALgCIBHIELACVBC4AmwSXBJwEggSBBJ0EmwSdBJcElwSdBIEElwRPBJwEngSbBJ8EngSfBIYEnQSbBJ4EggSeBIYEnQSeBIIEmwQ6BKAETAScBE8EOgScBEwEOgSbBJwEmwSgBJ8EhgSfBIcEoQSNBIcEoQSiBKMEogShBIcEpASlBKIEkQSmBJMEowSnBKYEqASiBKUEowSiBKgEqQSqBKUEqwSjBKgEqQSlBKwErASlBKQEjQShBKMEqwSnBKMEpgSRBI0EpgSNBKMEpQSqBKgEpwSTBKYEhwSfBKIErQSkBKIEOgQ5BKAEnwSgBDkErQRfBGEErQQ5BF8EnwQ5BK0ErgStBK8EogSfBK0EpASuBKwEYQSvBK0EpAStBK4EYQRdBK8EkwSrBKgEpwSrBJME9AP4AwEEsASxBLIE4APlA7EEswS0BLUEtASzBNADtgS3BLgEsAS1BLQEtwSxBLgEsAS0BLEEtATgA7EEuQS6BLsEuwS1BLkEBgT5A9ADvATyA70EuwS6BL4EuwS+BL8EvwS+BMAEsATBBLUEuQS1BMIEBgTQA7MEtQQGBLMEvgS6BMMExAS8BMUExQTGBMQExQTDBMYExwTDBMUExwS+BMMExQS9BMgEvQTFBLwEvgTHBMkEvAT8A/IDygTIBL0EvgTJBMAExQTIBMcEyATLBMcEygTLBMgEywTJBMcEygQCBMsEyQTLBAEEvQTyA8oEAQTABMkE8gMCBMoEAQTLBAIEtwS2BMwEuATlA7MCtQS7BAYEuwTxAwYEwAT4A78EwAQBBPgDAgTyA/QDwQSyBM0EzQSyBM4EzgSyBLcEtwTMBM4EsgTBBLAEtwSyBLEE4AO0BM8DtATQA88DuwT4A/ED+AO7BL8EwQTPBLUEtQTPBMIE5QPgA9oDsQTlA7gE0AQjAtwB0ATRBNIE0wQlBEAE0wTUBCUE0gQlBNQE3QElBNUE0QTQBNwB1QTRBNwB1QTcAd0B0gTRBNUEJQTSBNUE0AHcASMCIwLWAdAB1gTXBNgE1wQjAtgEQgBGANkE2gRABNkEQgDZBEAE2gTTBEAE2wTQBNQE2wTUBNoEQAQbBEME2gTUBNME2ATQBNsE2AQjAtAE0gTUBNAE1gTbBNoERADWBNkERADZBEYA2wTWBNgERAA9ANYE2gTZBNYEPQAlAiQCIwIkAiECIwLcBCQC1gTcBNcEIwLXBNwE1gQ9ANwEPQAkAtwE2wHdAdwBJQTdATwE3QFgAjwEPARgAmoC3QTeBN8E4ATMBLYEtgThBOAE4gTjBOQEpAJEAuQE5QTmBOMEBAMHAwYD5gTlBOcE6ATgBOEE6QToBOoE6wSHArUC4AToBOkE7ATtBO4EsQLmBO8E4QS2BOsEuATrBLYE3gIIA9wC3AIIAwYDBQPgAAQDsgLwBOsE6wS1ArIC6wS0AocC8QTyBPME4wT0BOUE8gTxBPUEqwL2BO8EqgKrAu4EsQLvBPYE7gSrAu8E7ATuBO8E9wT4BPEE8QT4BPkE4gT0BOME8QT5BPUE9wT6BN4E8gT1BOoE3wTmBN0E+wTsBO8E7wTmBPsE7QTsBPwE/ATsBPsEqwKnAvYE8wT8BPsEpwKsAvYE6wS4BLQCsgK1ArYC+wTmBP0E/gP+BP8D/QTzBPsE9wTxBPME8AThBOsE8wT9BPcE6gTzBPIE6ATzBOoE8wToBO0E8wTtBPwEsQL2BKwCsQKkAuYE5gSkAuME3wT6BP0E+gT3BP0E+gTfBN4E7QToBOEEsgLtBOEE4QTwBLIC7QSqAu4EsgKqAu0EpALkBOME3wT9BOYE/wT+AwAFtAK4BLMCRAJDAuQEAQUCBUMCQwJPAgEFTAJPAksCAwUEBQUFBgXiBEMC5ARDAuIEBQUHBQgFCAVPAkwCCAUHBQEFAwUIBUwCCAUBBU8CCQUHBQUFBQUIBQMFQwICBQYFAQUHBQIFBgUCBeUEBgXlBPQE4gQGBfQECgUJBQUFjQKIAgQFiAILBQQFCwWIApECkQIMBQsFCwUFBQQFjgKNAgQFBQULBQwFjgIEBUwCTAIEBQMFDAUNBQUFBQUNBQ4FDwUQBd0E3QQQBd4EEQUPBRIFEQUSBRMFDwXdBOYECgUUBQkFDwUUBRIFFAUPBecEDwEGAwgDFAXnBAIF5wTlBAIFCgUSBRQFEgUKBRMFFQUWBRcFDgUTBQoFBwUJBRQF5gTnBA8FCQMIA94CDgUKBQUFGAUZBRoFAgUHBRQFGwX4BPcEHAUdBfcEHAX3BB4FHwUgBd4EIQUbBSIFGwUjBSIFIAUeBd4E3gQeBfcEGwUkBSUF/gMmBScFGwUlBSMF+QQbBSEF+QT4BBsFHQUbBfcEHQUkBRsFKAUpBSoFKwUsBS0FHAUkBR0F/gMABC4FKQUuBS8FMAUxBTIFLQUxBTAFKQUABDMFNAU1BTYF/wP+BDcFKQUyBSYFGgUzBTgFGQUqBRoFEwUYBREFNwU5BRYFDgUZBRgFGQUOBQ0FOgU0Bf4EFgU5BSAFKgUZBTsFOQU3BTUF/wMVBQAELgU8Bf4DPQU4BRcFFQUzBQAEGgU9BT4FKQUuBQAEMQU/BaoDQAUrBSgFPQUXBRYFGQUNBTsFEQUQBQ8FOQVBBUIFKgU7BSgFNwU0BTYFQwUcBR4FQQU5BTUFRAUoBTsFRQUmBUYFGAUaBT4FRwWqA0gFqQNIBaoDNgU1BTcFAAX+AycFSQUYBT4FNwUWBf8DMAUrBS0FOQVCBR4FHwXeBBAFRgUmBTIFNAU3Bf4EKwUwBTIFHgUgBTkF/gNKBToF/wRKBf4D/wMWBRUFOgX+BP4DFgVLBTcFKQUoBSsFKgUzBRoFFgU3BUsFTAU4BT0FLgUpBS8FdQOnAy0FSgX/BE0FKQUrBTIFEwUOBRgFQQU1BU4FKgUpBTMFRAVABSgFdQMsBUAFTwUkBRwFMwUVBRcFSQUQBREFHwUQBUkFTwUlBSQF/gM8BSYFMQUtBT8FpwM/BS0FPwWnA6oDLAV1Ay0FPQUgBUkFLgUmBTwFEQUYBUkFSAVGBTIFRwVIBTIFMgUxBUcFJgUuBSkFMQWqA0cFQAUsBSsFIAUfBUkFHAVDBU8FJwUmBUUFUAVRBUAFRAUMBVAFRAVQBUAFUgVRBVAFPQU4BUwFQwUeBUIFFgUgBT0FQgVBBUMFUwVUBVUFUAUMBVQFUAVUBVYFPQUaBTgFVgVSBVAFTQX/BAAFRAU7BQwFVQVUBQwFFwU4BTMFPgU9BUkFVAVXBVYFUwVXBVQFVwVYBVYFUgVZBVEFUQV1A0AFWQVSBVYFDQUMBTsFWQV1A1EFdwN1A1kFWAV3A1kFVgVYBVkFDAWRAlUFdgN3A34DWAWdAloFWgV+A3cDkQKdAlgFdwNYBVoFVQWRAlMFVwVTBVgFUwWRAlgFfgNaBZ0CkQKaAp0CmwKdApoClQOSA44DGAEaAR8B",lo:[-2.2606,-.1396,-1.1882],s:2.7102}};var{seeded:Fi,lerp:Et,clamp:Dd,TAU:Ct}=kit,Wt=40,gw=dn/Wt,vs=Po.plants,Se=(i=0,e=0,t=0)=>new L(i,e,t),qt=(i,e,t)=>{let n=Dd((t-i)/(e-i),0,1);return n*n*(3-2*n)},Dn=(i,e,t=0)=>Math.sin(Ct*i*e/dn+t),Id=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},vn=(i,e,t)=>{let n=Math.round(dn/t),s=i/t,r=(e%dn+dn)%dn/t,o=Math.floor(s),a=Math.floor(r),l=s-o,c=r-a,h=l*l*(3-2*l),A=c*c*(3-2*c),u=(f,g)=>Id(f,(a+g)%n);return Et(Et(u(o,0),u(o+1,0),h),Et(u(o,1),u(o+1,1),h),A)},Rd={path:i=>8.5*Dn(3,i)+2.6*Dn(8,i,1.3),river:i=>Rd.path(i)+Et(2.3*Dn(7,i,.6),0,Xt(i)),bankL:i=>Et(4.5+1.1*Dn(11,i,2),44+13*Dn(5,i,1),Xt(i)),bankR:i=>Et(4.3+1.2*Dn(13,i),Math.max(5.5,25+21*Dn(9,i,2.2)),Xt(i)),ground(i,e){let t=mr(i,e),n=Xt(e);if(t<0){let l=i-ys(e),c=Et(1.7,8,n);return-Et(1.5,5.8,n)*(1-Math.exp(-(l+Uo(e))/c))*(1-Math.exp(-(pr(e)-l)/c))+.04+(vn(i,e,4)-.5)*.5*qt(0,-3,t)}let s=vn(i,e,8)*.7+vn(i,e,4)*.3,r=i<ys(e),o=1.15*(1-Math.exp(-t/1.9))+t*.045+s*1.3*qt(0,6,t)+qt(26,95,t)*20*(.6+vn(i,e,48)),a=.7*(1-Math.exp(-t/3))+t*.028+s*1.1*qt(0,8,t)+qt(r?26:60,170,t)*(r?26:17)*(.45+vn(i,e,60));return Et(o,a,n)+.04}},Fd={path:i=>7*Dn(2,i)+3*Dn(5,i,1.1),river:i=>Fd.path(i),bankL:i=>Math.max(8,17+8*Dn(4,i,.5)+5*Dn(9,i)),bankR:i=>Math.max(8,15+7*Dn(5,i,2)+4*Dn(11,i,1))+210*Math.pow(Math.max(0,Dn(2,i,2.2)),1.6),ground(i,e){let t=mr(i,e);if(t<0){let r=i-ys(e);return-4.2*((1-Math.exp(-(r+Uo(e))/9))*(1-Math.exp(-(pr(e)-r)/9)))+.05+(vn(i,e,8)-.5)*.7*qt(0,-6,t)}let n=vn(i,e,12),s=vn(i+40,e,60);return .05+1.25*(1-Math.exp(-t/7))+n*.9*qt(3,14,t)+qt(16,90,t)*26*qt(.25,.8,s)+qt(60,200,t)*22*s}},Lo=()=>Dt.lagoon?Fd:Rd,_t=i=>Lo().path(i),_s=i=>(_t(i+1)-_t(i-1))/2,ys=i=>Lo().river(i),Uo=i=>Lo().bankL(i),pr=i=>Lo().bankR(i),mr=(i,e)=>{let t=i-ys(e);return t>0?t-pr(e):-t-Uo(e)},fn=(i,e)=>Lo().ground(i,e),_d=(i,e)=>{let t=vn(i,e,24),n=vn(i+77,e,15),s=qt(.46,.56,t),r=qt(.6,.68,n)*(1-s),o=qt(.4,.28,n)*(1-s)+.35*qt(.45,.4,t)*(1-r);return[Dd(o,0,1),s,r]},Jh=(i,e)=>{let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)};function Kh(i){let e=yd[i],t=Jh(e.p,Uint16Array),n=new Float32Array(t.length),s=new dt;for(let r=0;r<t.length;r++)n[r]=e.lo[r%3]+t[r]/65535*e.s;return s.setAttribute("position",new rn(n,3)),e.u&&s.setAttribute("uv",new rn(Float32Array.from(Jh(e.u,Uint16Array),r=>r/65535),2)),s.setIndex(new rn(Jh(e.i,Uint16Array),1)),s.computeVertexNormals(),s}var Pi=class{p=[];n=[];uv=[];c=[];w=[];i=[];constructor(e){this.flat=e}strip(e,t,n,s,r,o=()=>1){let a=vs[n],l=this.p.length/3,c=e.length-1;e.forEach((h,A)=>{let u=A/c,f=typeof t=="function"?t(u,A):t,g=s(u,h),w=typeof r=="function"?r(u):r;for(let p of[-1,1])this.p.push(h.x+f.x*p,h.y+f.y*p,h.z+f.z*p),this.n.push(g.x,g.y,g.z),this.uv.push(p<0?a[0]:a[2],Et(a[1],a[3],u)),this.c.push(w,w,w),this.w.push(o(u));if(A<c){let p=l+A*2;this.i.push(p,p+1,p+2,p+2,p+1,p+3)}})}branch(e,t,n,s,r,o,a,l=this.flat?0:.1){let c=vs[r],h=t.clone().normalize(),A=Se(-h.z,0,h.x);A.lengthSq()<.01&&A.set(1,0,0),A.normalize().applyAxisAngle(h,s);let u=Se().crossVectors(A,h),f=n,g=n*c[4]/c[5]/2,w=e.clone().addScaledVector(h,f/2).addScaledVector(u,f*l),p=e.clone().addScaledVector(h,f);this.strip(this.flat?[e,p]:[e,w,p],A.multiplyScalar(g),r,o,a,m=>m)}geometry(){let e=new dt,t=(n,s,r)=>e.setAttribute(n,new Oe(s,r));return t("position",this.p,3),t("normal",this.n,3),t("uv",this.uv,2),t("color",this.c,3),t("sway",this.w,1),e.setIndex(this.i),e}},Xh=(i,e,t,n)=>{let s=new dt;return s.setAttribute("position",new Oe(i,3)),s.setAttribute("uv",new Oe(e,2)),s.setAttribute("color",new Oe(t,3)),s.setIndex(n),s.computeVertexNormals(),s};function rc(i,e,t,n,s,r,o,a=.8,l=3){let c=i.p.length/3;for(let h=0;h<=r;h++){let A=h/r,u=e.getPoint(A),f=e.getTangent(A),g=Se(-f.z,.001,f.x+1e-4).normalize(),w=Se().crossVectors(f,g),p=Et(n,s,A);for(let m=0;m<=o;m++){let v=m/o*Ct,E=u.clone().addScaledVector(g,Math.cos(v)*p).addScaledVector(w,Math.sin(v)*p),x=typeof a=="function"?a(A):a;i.p.push(E.x,E.y,E.z),i.uv.push(m/o,A*t/l),i.c.push(x,x,x)}if(h<r)for(let m=0;m<o;m++){let v=c+h*(o+1)+m,E=v+o+1;i.i.push(v,v+1,E,v+1,E+1,E)}}}function xw(i,e,t,n){let s=n?10:40,r=n?9:36,o=n?2:7,a=n?3:8,l={p:[],uv:[],c:[],i:[]},c=i()*Ct,h=i()*Ct,A=.9+i()*1.4,u=5+Math.floor(i()*3),f=i()*Ct,g=[0,1,2,3,4].map(()=>[i()*Ct,1+Math.floor(i()*5),.25+i()*.8]),w=x=>Se(Math.sin(x*.19+c)*A-Math.sin(c)*A,x,Math.sin(x*.15+h)*A*.7-Math.sin(h)*A*.7),p=(x,_)=>{let M=x/e,d=Math.exp(-Math.max(x,0)/1.7),y=Math.pow(.5+.5*Math.cos(_*u+f+x*.13),1.5),T=t*(1-M*.4)*(1+d*(.22+y*.95)+y*.17*(1-M));for(let[B,P,N]of g)T*=1+.05*Math.sin(_*P+x*N+B);return w(x).add(Se(Math.cos(_)*T,0,Math.sin(_)*T))};for(let x=0;x<=r;x++){let _=-1.4+(e+1.4)*Math.pow(x/r,1.35);for(let M=0;M<=s;M++){let d=M/s*Ct,y=p(_,d),T=.5+.5*Math.cos(d*u+f+_*.13);l.p.push(y.x,y.y,y.z),l.uv.push(M/s*4,_/3.1);let B=Et(.32,1,qt(-.6,2.6,_))*Et(.55,1,qt(0,.7,T+qt(4,16,_)));l.c.push(B,B,B)}if(x<r)for(let M=0;M<s;M++){let d=x*(s+1)+M,y=d+s+1;l.i.push(d,y,d+1,d+1,y,y+1)}}let m=[];for(let x=0;x<7;x++){let _=e*(.46+.075*x),M=x/7*Ct*1.9+i(),d=7+i()*5.5,y=p(_,M),T=Se(Math.cos(M),.45+i()*.45,Math.sin(M)),B=new zn([w(_),y.clone().addScaledVector(T,d*.25),y.clone().addScaledVector(T,d*.6).add(Se(0,-.7,0)),y.clone().addScaledVector(T,d)]);m.push(B),rc(l,B,d,t*.3,t*.05,o,a)}let v=Xh(l.p,l.uv,l.c,l.i),E=v.attributes.normal;for(let x=0;x<=r;x++){let _=x*(s+1),M=_+s,d=Se().fromBufferAttribute(E,_).add(Se().fromBufferAttribute(E,M)).normalize();E.setXYZ(_,d.x,d.y,d.z),E.setXYZ(M,d.x,d.y,d.z)}return{g:v,at:p,centre:w,limbs:m}}function Ed(i,e,t,n,s,r,o,a,l,c){let h=vs[o],A=i.p.length/3,u=i.flat?3:7,f=i.flat?2:4;for(let g=0;g<=u;g++)for(let w=0;w<=f;w++){let p=w/f,m=g/u,v=t+n*m,E=e.centre(v),x=Math.max(.6,e.at(v,s).sub(E).setY(0).length()),_=s+(p-.5)*r/x,M=e.at(v,_),d=M.clone().sub(E).setY(0).normalize();M.addScaledVector(d,a+.05*Math.sin(p*7+m*9+s)),i.p.push(M.x,M.y,M.z),i.n.push(d.x*.93,.36,d.z*.93),i.uv.push(Et(h[0],h[2],p),Et(h[1],h[3],c?1-m:m));let y=l*Et(.72,1.12,m);if(i.c.push(y,y,y),i.w.push(.1),w<f&&g<u){let T=A+g*(f+1)+w,B=T+f+1;i.i.push(T,T+1,B,B,T+1,B+1)}}}function Sd(i,e,t){let n=Fi(i),s=27,r=1.45+n()*.55,o=xw(n,s,r,t),a=Fi(i+500),l=new Pi(t),c=[["spray1","spray4"],["spray4","spray2"],["spray2","spray1"]][e%3];for(let h of o.limbs)for(let A=0;A<(t?20:40);A++){let u=.3+a()*.8,f=h.getPoint(Math.min(1,u)).add(Se(a()-.5,a()*1.6-.6,a()-.5).multiplyScalar(1.7)),g=a()*Ct,w=Se(Math.cos(g),a()*1-.45,Math.sin(g)),p=f.clone().add(Se(0,-1.4,0));l.branch(f,w,(2+a()*1.1)*(t?1.45:1),a()*Ct,t?"spray1":c[A%2],(m,v)=>v.clone().sub(p).normalize(),.55+a()*.55)}for(let h=0;h<(t?9:18);h++){let A=o.limbs[h%7],u=A.getPoint(.16+a()*.8),f=4.5+a()*5,g=a()*Ct,w=["vine3","vine2","vine1","vine3"][h%4],p=(w==="vine3"?.8:.62)*(.8+a()*.5),m=(t?[0,4]:[0,1,2,3,4]).map(v=>u.clone().add(Se(Math.sin(v+g)*.16,-f*(1-v/4),Math.cos(v*1.3+g)*.16)));for(let v of t?[0]:[0,1])l.strip(m,Se(Math.cos(g+v*1.57)*p,0,Math.sin(g+v*1.57)*p),w,()=>Se(Math.cos(g),.6,Math.sin(g)).normalize(),.85+a()*.3,E=>(1-E)*1.6)}for(let h=0;h<(t?3:7);h++)Ed(l,o,-.6+a()*1.2,6+a()*9,h/7*Ct+a()*.5,1.7+a()*1.1,h%3===2?"vine3":"ivyrun",.09+a()*.06,.95+a()*.2,!0);for(let h=0;h<(t?2:6);h++)Ed(l,o,-.3+Math.pow(a(),1.5)*11,2.2+a()*1.8,a()*Ct,2.2+a()*1.6,"ivymat",.05+a()*.08,.85+a()*.3,h%2);if(!t)for(let h=0;h<20;h++){let A=.2+Math.pow(a(),1.4)*13,u=a()*Ct,f=o.centre(A),g=o.at(A,u),w=g.clone().sub(f).setY(0).normalize();l.branch(g,w.clone().multiplyScalar(.8).add(Se(a()-.5,a()*1.2-.5,a()-.5)),.8+a()*.9,a()*Ct,["spray3","spray2","spray3"][h%3],()=>w.clone().setY(.5).normalize(),.9+a()*.4)}return{trunk:o.g,leaves:l.geometry()}}function Pd(i,e,t,n,s,r,o,a,l=.45){for(let c=0;c<r;c++){let h=1-2*(c+.5)/r,A=c*2.39996,u=Math.sqrt(1-h*h),f=Se(Math.cos(A)*u,h,Math.sin(A)*u),g=l+i()*(.86-l),w=t.clone().add(Se(f.x*n*g,f.y*s*g,f.z*n*g)),p=f.clone().add(Se(i()-.5,i()*.7-.1,i()-.5).multiplyScalar(.9));e.branch(w,p,o*(.75+i()*.5),i()*Ct,a[c%a.length],(m,v)=>Se((v.x-t.x)/n,(v.y-t.y)/s+.15,(v.z-t.z)/n).normalize(),Et(.34,1.12,qt(-.75,.75,f.y))*Et(.6,1,qt(.4,.8,g))*(.85+i()*.3))}}function Cd(i,e,t,n,s){let r=new Pi(s);for(let[o,a,l,c,h]of[[0,4.4,0,2.6,.36],[1.8,3.6,.6,1.8,.18],[-1.7,3.8,-.7,1.9,.18],[.3,6.1,-.2,1.7,.15],[-.4,3.2,1.7,1.5,.13]])Pd(i,r,Se(o,a,l),c,c*.86,Math.round(t*h),n,e);return r.geometry()}function Bd(i,e){let t=new Pi(e),n=e?26:88;for(let s=0;s<n;s++){let r=(s+i())/n,o=.9+r*4.6,a=1.5*Math.sin(Math.PI*Math.min(1,.18+r*.86)),l=s*2.4,c=Se(Math.cos(l)*a*.25,o,Math.sin(l)*a*.25);t.branch(c,Se(Math.cos(l),.35+i()*.5,Math.sin(l)),(.9+a*.75)*(e?1.5:1),i()*Ct,"spray2",(h,A)=>A.clone().sub(Se(0,o-.6,0)).normalize(),.75+i()*.5)}return t.geometry()}function bd(i=4.4,e=.3,t=.13){let n={p:[],uv:[],c:[],i:[]};return rc(n,new zn([Se(0,-.3,0),Se(.12,i*.35,.06),Se(-.08,i*.7,-.05),Se(.05,i,0)]),i,e,t,6,9,s=>.55+.35*s,2),Xh(n.p,n.uv,n.c,n.i)}function Td(i,e){let t=Fi(i),n=7.5+t()*3.5,s=1.4+t()*2.4,r={p:[],uv:[],c:[],i:[]},o=new Pi(e),a=Se(s,n,0);if(rc(r,new zn([Se(0,-.6,0),Se(s*.1,n*.28,0),Se(s*.42,n*.65,0),a]),n,.27,.15,e?4:14,e?5:11,c=>.6+.4*c,1.5),!e)for(let c=0;c<7;c++){let h=c*.9;rc(r,new tr(a.clone().add(Se(Math.cos(h)*.2,-.1,Math.sin(h)*.2)),a.clone().add(Se(Math.cos(h)*.3,-.42,Math.sin(h)*.3))),.3,.13,.1,2,7,.55)}let l=e?13:24;for(let c=0;c<l;c++){let h=c*2.39996+t()*.3,A=c/l,u=Et(1.25,-.35,Math.pow(A,.8)),f=3.5+t()*.9,g=Se(Math.cos(h),0,Math.sin(h)),w=Se(-g.z,0,g.x),p=[],m=e?3:7;for(let x=0;x<=m;x++){let _=x/m,M=f*(_-.16*_*_)*Math.cos(u*.7),d=f*(Math.sin(u)*.62*_-(.62+.25*A)*_*_);p.push(a.clone().addScaledVector(g,M).add(Se(0,d,0)))}let v=(t()-.5)*.9,E=w.clone().multiplyScalar(.62*Math.cos(v)).add(Se(0,.62*Math.sin(v),0));o.strip(p,E,"frond",x=>g.clone().multiplyScalar(.35+x*.5).add(Se(0,.9-x*.3,0)).normalize(),x=>Et(.62,1.1,x)*Et(1.1,.75,A),x=>x*x*3)}return{trunk:Xh(r.p,r.uv,r.c,r.i),leaves:o.geometry()}}function Ud(i,e){let t=Fi(41),n=Dt.lagoon,s=[],r={value:0};vs={...n?Po.isle:Po.plants,...Po.trees};let o=ce=>(s.push(ce),ce),a=n?[4096,2048]:[4096,4096],l=o(sc(i.plants,a,{sway:.075,gain:1.15})),c=o(sc(i.plants,a,{sway:.05,near:1,rect:!0,glow:.75,gain:1.2,cut:.36})),h=o(sc(i.trees,[4096,2048],{face:!0,rect:!0,glow:.5,gain:1.8,cut:.34})),A=o(Vt(new zt({map:n?i.palm:i.bark,normalMap:n?null:i.barkN,normalScale:new pe(1.6,1.6),roughness:.95,vertexColors:!0,envMapIntensity:.45}),{key:n?"palm":"bark",uniforms:{uMoss:{value:i.floor}},fragPars:"uniform sampler2D uMoss;",frag:n?`#include <map_fragment>
diffuseColor.rgb*=vec3(1.15,1.05,.92);`:`#include <map_fragment>
{float h=texture2D(uMoss,vWP.xz*.07+vWP.y*.05).g,m=smoothstep(.10,.34,h*1.3+.30*exp(-max(vWP.y-.6,0.)*.30)-.10);diffuseColor.rgb*=vec3(.88,.84,.74);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.150,.020)*(.35+2.2*dot(diffuseColor.rgb,vec3(1.1))),m*.85);}`})),u=ce=>o(Vt(new zt({roughness:.86,envMapIntensity:.6,side:ce.side??Ai}),{key:`rock${ce.scale}${ce.moss}`,uniforms:{uRock:{value:i.rock},uRockN:{value:i.rockN},uMoss:{value:n?i.lawn:i.floor}},fragPars:"uniform sampler2D uRock,uRockN,uMoss;",frag:`vec3 wn_=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz),bw_=pow(abs(wn_),vec3(5.));bw_/=bw_.x+bw_.y+bw_.z;vec3 rp_=vWP*${ce.scale};
{vec3 r=texture2D(uRock,rp_.zy).rgb*bw_.x+texture2D(uRock,rp_.xz).rgb*bw_.y+texture2D(uRock,rp_.xy).rgb*bw_.z;float g=dot(r,vec3(.33));r=mix(vec3(g),r,.55)*${(ce.tone??1).toFixed(2)};
vec3 ms=texture2D(uMoss,vWP.xz*.29).rgb;float m=smoothstep(.38,.8,wn_.y+(ms.g-.12)*1.6)*${ce.moss.toFixed(2)};r=mix(r,ms*1.5,m);r*=mix(.38,1.,smoothstep(.0,.35,vWP.y));diffuseColor.rgb*=r;}`,afterNormal:"{vec3 a=texture2D(uRockN,rp_.zy).xyz*2.-1.,b=texture2D(uRockN,rp_.xz).xyz*2.-1.,c=texture2D(uRockN,rp_.xy).xyz*2.-1.;vec3 n=normalize(wn_+1.1*(vec3(0.,a.y,a.x)*bw_.x+vec3(b.x,0.,b.y)*bw_.y+vec3(c.x,c.y,0.)*bw_.z));normal=normalize((viewMatrix*vec4(n,0.)).xyz)*(gl_FrontFacing?1.:-1.);}"})),f=u({scale:.42,moss:n?.001:.8,tone:n?1.25:1}),g=u({scale:.085,moss:.9,side:St,tone:n?1.5:1.25}),w="if(vWP.y<.1){vec2 q=vWP.xz*.16;float c=texture2D(uLight,q+uTime*vec2(.021,.013)).r*.6+texture2D(uLight,q.yx*1.27-uTime*vec2(.017,.02)).r;c=c*c;reflectedLight.directDiffuse+=gSun*diffuseColor.rgb*c*1.25*smoothstep(.05,-.35,vWP.y)*smoothstep(-5.,-.8,vWP.y);}",p=o(Vt(new Wi({}),n?{key:"beach",uniforms:{uSand:{value:i.sand},uLawn:{value:i.lawn}},fragPars:"uniform sampler2D uSand,uLawn;varying vec3 vZ;",vertPars:"attribute vec3 zone;varying vec3 vZ;",vert:"vZ=zone;",frag:`{vec2 q=vWP.xz;vec3 a=texture2D(uSand,q*.13).rgb,b=texture2D(uSand,q.yx*.041+.3).rgb;vec3 c=vec3(.86,.74,.56)*(.42+1.0*a.g)*(.75+.45*b.g);float n=texture2D(uLight,q*.05).b;
c=mix(c,texture2D(uLawn,q*.24).rgb*1.7,smoothstep(.42,.62,vZ.x+(n-.5)*.7));c*=mix(vec3(.60,.60,.58),vec3(1.),smoothstep(.02,.40,vWP.y+(n-.5)*.25));diffuseColor.rgb=c;}`,afterLight:w}:{key:"soil",uniforms:{uFloor:{value:i.floor},uLawn:{value:i.lawn},uA:{value:i.carpetA},uB:{value:i.carpetB},uC:{value:i.carpetC},uPeb:{value:i.pebbles}},fragPars:"uniform sampler2D uFloor,uLawn,uA,uB,uC,uPeb;varying vec3 vZ;",vertPars:"attribute vec3 zone;varying vec3 vZ;",vert:"vZ=zone;",frag:`{vec2 q=vWP.xz;float o=openAt(vWP.z),n=texture2D(uLight,q*.043).b,n2=texture2D(uLight,q.yx*.011).b;vec3 p=texture2D(uPeb,q*.21).rgb*texture2D(uPeb,q*.047+.2).g*2.3,g;
if(o<.99){vec3 f=texture2D(uFloor,q*.25).rgb;g=f*1.5*(.55+.9*n);}
if(o>.01){vec3 l=texture2D(uLawn,q*.30).rgb*.72;vec3 k=clamp((vZ-.5+(n-.5)*1.2)*3.+.5,0.,1.);l=mix(l,texture2D(uA,q*.31).rgb*.72,k.x);l=mix(l,texture2D(uC,q*.33+.2).rgb*.72,k.z);l=mix(l,texture2D(uB,q*.32+.5).rgb*.72,k.y);l=mix(l,texture2D(uLawn,q*.12).rgb*vec3(.8,1.,.6)*1.2,smoothstep(4.,9.,vWP.y));l=max(mix(vec3(dot(l,vec3(.33))),l,1.35),0.);l*=.75+.5*n2;g=mix(g,l,o);}
float e=smoothstep(.55,.12,vWP.y+(n-.5)*.7);vec3 c=mix(g,mix(p,p*vec3(1.35,1.22,.98)+.05,o*.8),e);c*=mix(.52,1.,smoothstep(.02,.4,vWP.y));diffuseColor.rgb=c;}`,afterLight:w})),m=n&&o(Vt(new zt({map:i.thatch,roughness:1,envMapIntensity:.3,side:St,color:16770744}),{key:"thatch"})),v=n&&o(Vt(new zt({roughness:.8,envMapIntensity:.5,vertexColors:!0,side:St}),{key:"wood",uniforms:{uGlow:r},fragPars:"uniform float uGlow;",afterLight:"if(vColor.r>1.2)totalEmissiveRadiance+=vec3(2.6,1.25,.32)*uGlow;"})),E=n?[]:[0,1,2],x=E.map(ce=>Sd(90+ce,ce)),_=E.map(ce=>Sd(90+ce,ce,!0)),M=[["spray1","spray1"],["spray1","spray4"],["spray1","spray1"]],d=E.map(ce=>Cd(Fi(20+ce),M[ce],260,1.2)),y=E.map(ce=>Cd(Fi(20+ce),["spray1"],58,2.2,!0)),T=n?[]:[Bd(Fi(5)),Bd(Fi(5),!0)],B=n?[0,1,2].map(ce=>Td(60+ce)):[],P=n?[0,1,2].map(ce=>Td(60+ce,!0)):[],N=n?[["spray1","spray4"],["spray4","spray1"]]:[["spray1","spray4"],["spray2","spray2"],["spray3","spray3"]],D=(ce,Re,Ge)=>N.map((Ue,Ne)=>{let Je=new Pi(Ge);return Pd(Fi(70+Ne),Je,Se(0,.62,0),.95,.74,ce,Re,Ue,.3),Je.geometry()}),F=D(62,.72),k=D(15,1.25,!0),H=bd(),G=bd(4.6,.085,.03),Y=[0,1,2,3,4].map(ce=>Kh("rock"+ce)),V=[Kh("cliff0"),Kh("cliff1")],q=(()=>{let ce={p:[],n:[],uv:[],c:[],w:[],i:[]};for(let Re=0;Re<3;Re++){let Ge=Re/3*Math.PI+.3,Ue=Math.cos(Ge),Ne=Math.sin(Ge),Je=ce.p.length/3,U=(Re-1)*.13;for(let[$e,Fe]of[[-.5,0],[.5,0],[-.5,1],[.5,1]]){let Be=(Re-1)*.14*Fe+U;ce.p.push(Ue*$e-Ne*Be,Fe,Ne*$e+Ue*Be);let ne=Se(Ue*$e*.5-Ne*Be,.9,Ne*$e*.5+Ue*Be).normalize();ce.n.push(ne.x,ne.y,ne.z),ce.uv.push($e+.5,Fe);let xt=Et(.45,1.15,Fe);ce.c.push(xt,xt,xt),ce.w.push(Fe)}ce.i.push(Je,Je+1,Je+2,Je+2,Je+1,Je+3)}return Pi.prototype.geometry.call(ce)})(),se=Pi.prototype.geometry.call({p:[-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],n:[0,0,1,0,0,1,0,0,1,0,0,1],uv:[0,0,1,0,0,1,1,1],c:[.6,.6,.6,.6,.6,.6,1.1,1.1,1.1,1.1,1.1,1.1],w:[0,0,1,1],i:[0,1,2,2,1,3]}),we=(()=>{let ce=new eo(.5,14,.25,Ct-.5);return ce.rotateX(-Math.PI/2),ce})(),ke=o(Vt(new zt({color:3433498,roughness:.5,side:St}),{near:1.6,key:"pad"})),Z=(()=>{let ce=[],Re=[];for(let Ue=0;Ue<3;Ue++)for(let Ne=0;Ne<8;Ne++){let Je=Ne/8*Ct+Ue*.4,U=.35+Ue*.42,$e=.26-Ue*.05,Fe=Se(Math.cos(Je)*Math.cos(U),Math.sin(U),Math.sin(Je)*Math.cos(U)),Be=Se(-Math.sin(Je),0,Math.cos(Je)).multiplyScalar(.05),ne=Fe.clone().multiplyScalar($e*.55),xt=Fe.clone().multiplyScalar($e);for(let Qe of[Se(),ne.clone().add(Be),ne.clone().sub(Be),ne.clone().add(Be),xt,ne.clone().sub(Be)])ce.push(Qe.x,Qe.y+.04,Qe.z),Re.push(Fe.x*.3,1,Fe.z*.3)}let Ge=new dt;return Ge.setAttribute("position",new Oe(ce,3)),Ge.setAttribute("normal",new Oe(Re,3)),Ge})(),me=o(Vt(new Wi({color:16772852,side:St}),{near:1.6,key:"bloom"})),ye=o(new Ft({transparent:!0,depthWrite:!1,side:St,uniforms:{...rt,r:{value:i.ripple}},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec2 u;varying vec3 w;uniform sampler2D r;${xi}${Zi}void main(){float a=texture2D(r,vec2(u.x*1.3,u.y*.5+uTime*.42)).b,b=texture2D(r,vec2(u.x*2.7+.3,u.y*.9+uTime*.7)).r;float e=smoothstep(0.,.18,u.x)*smoothstep(1.,.82,u.x);float k=smoothstep(.12,.62,a*.7+b*.5)*e;gl_FragColor=vec4(show(haze(vec3(.80,.90,.96)*(.7+.7*b)*(uSunCol*.18+uAmbT*.5),w,distance(w,cameraPosition))),k*.92*smoothstep(1.,.93,u.y));}`})),Te=new Sn,de=[],Ve=new Ot,at=(ce,Re,Ge,Ue,{layer:Ne=0,cast:Je=!1,receive:U=!0,rect:$e}={})=>{if(!Ue.length)return;$e&&(Re=Re.clone().setAttribute("aRect",new Bn(new Float32Array($e),4)));let Fe=new bn(Re,Ge,Ue.length);return Ue.forEach((Be,ne)=>{Ve.position.set(Be.x,Be.y,Be.z),Ve.rotation.set(Be.tx??0,Be.r??0,Be.tz??0),Ve.scale.set(Be.sx??Be.s,Be.sy??Be.s,Be.sz??Be.s),Ve.updateMatrix(),Fe.setMatrixAt(ne,Ve.matrix),Be.c&&Fe.setColorAt(ne,Be.c)}),Fe.layers.set(Ne),Fe.castShadow=Je,Fe.receiveShadow=U,Fe.computeBoundingSphere(),Fe.matrixAutoUpdate=!1,Fe.isInstancedMesh&&Ge===h&&(Fe.boundingSphere.radius+=12),Je&&Ge===l&&(Fe.customDepthMaterial=Ye),ce.add(Fe),Fe},Ye=o(new sr({depthPacking:yh,map:i.plants,alphaTest:.5,side:St})),lt=(ce,Re,Ge,Ue,Ne,Je,U,$e)=>{let Fe=at(Re,Ge,Ne,Je),Be=at(Re,Ue,Ne,Je,{cast:U});Fe&&ce.lod.push(ne=>{Fe.layers.mask=ne?0:2,Be.layers.mask=(ne===2&&$e?0:ne?6:4)|(U?8:0)})},Bt=(ce,Re,Ge,Ue)=>{if(!Ge.length)return;let Ne=[],Je=Ge.map(($e,Fe)=>{let Be=vs[tt[(Fe*7+ce.k)%6]],ne=Ue*($e.s??1);return Ne.push(Be[0],Be[1],Be[2]-Be[0],Be[3]-Be[1]),{...$e,r:0,y:$e.y-.4,sx:ne*Be[4]/Be[5],sy:ne,sz:1}}),U=at(Re,se,h,Je,{rect:Ne,receive:!1});ce.lod.push($e=>{U.layers.mask=$e===2?1:0})},tt=["tree0","tree1","tree2","tree3","tree4","tree5"],Zt=ce=>{let Re=new Sn,Ge=new Sn,Ue={g:Re,detail:Ge,k:ce,lod:[],near:null},Ne=ce*Wt,Je=104,U=24;Re.add(Ge);let $e=[],Fe=[],Be=[],ne=[],xt=[],Qe=[],We=[];for(let he=0;he<=U;he++){let J=Ne+Wt*he/U,_e=_t(J);for(let Ae=0;Ae<=Je;Ae++){let ae=Ae/Je*2-1,Ce=_e+Math.sign(ae)*(Math.pow(Math.abs(ae),2.35)*262+Math.abs(ae)*14),gt=fn(Ce,J),He=.35;$e.push(Ce,gt,-(J-Ne));let Ke=fn(Ce-He,J)-fn(Ce+He,J),ct=fn(Ce,J+He)-fn(Ce,J-He),wt=Math.hypot(Ke,2*He,ct);Fe.push(Ke/wt,2*He/wt,ct/wt),ne.push(Ce,0,-(J-Ne)),Qe.push(-gt,(Ce-ys(J))/10,J/10),n?We.push(qt(5,15,mr(Ce,J)+(vn(Ce,J,8)-.5)*8),0,0):We.push(..._d(Ce,J))}}for(let he=0;he<U;he++)for(let J=0;J<Je;J++){let _e=he*(Je+1)+J,Ae=_e+Je+1,ae=[_e,_e+1,Ae,Ae,_e+1,Ae+1];Be.push(...ae),Math.min($e[_e*3+1],$e[_e*3+4],$e[Ae*3+1],$e[Ae*3+4])<.12&&xt.push(...ae)}let b=new dt;b.setAttribute("position",new Oe($e,3)),b.setAttribute("normal",new Oe(Fe,3)),b.setAttribute("zone",new Oe(We,3)),b.setIndex(Be);let S=new pt(b,p);S.receiveShadow=!0,Re.add(S);let O=new dt;O.setAttribute("position",new Oe(ne,3)),O.setAttribute("flow",new Oe(Qe,3)),O.setIndex(xt);let j=new pt(O,i.waterMaterial);j.renderOrder=5,j.layers.set(1),Te.add(j);let X=(he,J,_e)=>({x:he,y:fn(he,J),z:-(J-Ne),r:t()*Ct,..._e}),oe=(he=.18)=>new Pe().setRGB(1+(t()-.5)*he*1.6,1+(t()-.5)*he,1+(t()-.5)*he),re=(he,J,_e)=>J<0?ys(he)-Uo(he)-_e:ys(he)+pr(he)+_e,$=he=>he.map(J=>({...J,c:void 0})),ee=[],ue=[],be=(he,J,_e,Ae,ae=.05)=>{let Ce=vs[he];ee.push(X(J,_e,{y:fn(J,_e)-Ce[5]*Ae*ae,sx:Ce[4]*Ae,sz:Ce[4]*Ae,sy:Ce[5]*Ae*(.85+t()*.35),c:oe(.3).multiplyScalar(n?1:Et(1,.74,Xt(_e)))})),ue.push(Ce[0],Ce[1],Ce[2]-Ce[0],Ce[3]-Ce[1])},R=[],te=[],ie=(he,J,_e,Ae)=>{let ae=vs[he];R.push({x:J,y:fn(J,_e)-Ae*.05,z:-(_e-Ne),r:0,sx:Ae*ae[4]/ae[5]*(t()<.5?1:.92),sy:Ae,sz:1,c:oe(.38)}),te.push(ae[0],ae[1],ae[2]-ae[0],ae[3]-ae[1])},le=F.map(()=>[]),fe=Y.map(()=>[]);if(n)Cn({slice:Ue,g:Re,detail:Ge,s0:Ne,put:X,tint:oe,beside:re,bare:$,add:be,farTree:ie,bs:le,rk:fe,pair:lt,inst:at});else{let he=x.map(()=>[]);for(let He of[-1,1])for(let Ke=0;Ke<5;Ke++)for(let ct=0;ct<4;ct++){let wt=Ne+(ct+(Ke%2?.5:0)+t()*.45)/4*Wt;if(Xt(wt)>.3||Ke>1&&t()<.3)continue;let Lt=.85+t()*.45,hn=re(wt,He,1.6+Ke*8+t()*(Ke?6:1.6)),Jt=6+1.9*Lt,Ht=hn-_t(wt);if(Math.abs(Ht)<Jt){if(Ke)continue;hn=_t(wt)+He*Jt}he[Math.floor(t()*3)].push(X(hn,wt,{s:Lt,c:oe(.2)}))}he.forEach((He,Ke)=>{lt(Ue,Re,x[Ke].trunk,_[Ke].trunk,A,$(He),!0,!0),lt(Ue,Re,x[Ke].leaves,_[Ke].leaves,l,He,!1,!0)}),Bt(Ue,Re,he.flat(),25);let J=d.map(()=>[]),_e=[],Ae=[],ae=[];for(let He=0;He<34;He++){let Ke=Ne+t()*Wt;if(Xt(Ke)<.35)continue;let ct=He%2?1:-1,wt=3+Math.pow(t(),1.3)*52,Lt=re(Ke,ct,wt+(ct>0&&t()<.7?9:0));if(Math.abs(Lt-_t(Ke))<13||vn(Lt,Ke,20)<.44)continue;let hn=X(Lt,Ke,{s:.85+t()*.75,c:oe(.3)});J[He%3].push(hn),_e.push(hn)}for(let He=0;He<9;He++){let Ke=Ne+t()*Wt,ct=re(Ke,He%2?1:-1,.8+t()*5);if(Math.abs(ct-_t(Ke))<6.4)continue;let wt=X(ct,Ke,{s:.7+t()*.55,c:new Pe(1.25,1.12,.75)});Ae.push(wt)}for(let He=0,Ke=Xt(Ne+20)>.4?430:60;He<Ke;He++){let ct=Ne+t()*Wt,wt=Xt(ct),Lt=re(ct,He%2?1:-1,Et(44,46,wt)+Math.pow(t(),1.15)*150);vn(Lt,ct,24)<Et(.1,.2,wt)||ie(tt[Math.floor(t()*6)],Lt,ct,7+t()*6)}J.forEach((He,Ke)=>lt(Ue,Re,d[Ke],y[Ke],l,He,!0,!0)),Bt(Ue,Re,_e,8.2),lt(Ue,Re,T[0],T[1],l,Ae),at(Re,H,A,$(_e)),at(Re,G,A,$(Ae));for(let He=0;He<84;He++){let Ke=Ne+t()*Wt,ct=Xt(Ke),wt=.9+Math.pow(t(),1.5)*Et(30,46,ct),Lt=re(Ke,He%2?1:-1,wt);Math.abs(Lt-_t(Ke))<5.2||t()<ct*.7||le[Math.floor(t()*le.length)].push(X(Lt,Ke,{s:Et(.95,1.4,t())*(.8+wt*.022),sy:(.85+t()*.6)*(1+wt*.012),c:oe(.4).multiplyScalar(Et(.55,.8,ct))}))}for(let He=0;He<40;He++){let Ke=Ne+t()*Wt,ct=Xt(Ke);if(t()<ct*.55)continue;let wt=re(Ke,He%2?1:-1,(t()-.46)*3.4),Lt=.22+Math.pow(t(),2.2)*.95;fe[He%5].push(X(wt,Ke,{y:Math.max(fn(wt,Ke),-.25)+.04,s:Lt,tx:t()*.6,tz:t()*.6}))}for(let He=0,Ke=Xt(Ne+20)>.5?2700:1500;He<Ke;He++){let ct=Ne+t()*Wt,wt=Xt(ct),Lt=.2+Math.pow(t(),1.45)*Et(22,36,wt),hn=re(ct,He%2?1:-1,Lt),Jt=vn(hn,ct,9),Ht=t();if(wt<.5)be(Jt<.34?Ht<.7?"shade1":"shade2":Jt<.46?Ht<.3?"fox":"shade2":Jt<.62?Ht<.5?"fern":"shade2":Jt<.76?Ht<.5?"nettle":"shade1":Ht<.45?"fern":Ht<.8?"shade1":"grassy",hn,ct,Ht<.3&&Jt>=.34&&Jt<.46?.62+t()*.22:.62+t()*.42);else{let[$i,Xo,bs]=_d(hn,ct),Tr=Ht<.05?"lupin":Xo>.5?Ht<.92?"meadowB":"meadowA":bs>.5?Ht<.88?"meadowC":"meadowA":$i>.5?"meadowA":Ht<.42?"meadowD":Ht<.8?"grassy":"meadowA";be(Tr,hn,ct,(Tr==="lupin"?.55:.66)+t()*.24,.12)}}let Ce=[],gt=[];for(let He=0;He<30;He++){let Ke=Ne+t()*Wt;if(Xt(Ke)<.7)continue;let ct=3.4+t()*13,wt=_t(Ke)+(t()<.5?1:-1)*ct;if(!(mr(wt,Ke)>-1.2))for(let Lt=0;Lt<13;Lt++){let hn=t()*Ct,Jt=Math.sqrt(t())*3.2,Ht=wt+Math.cos(hn)*Jt,$i=-(Ke-Ne)+Math.sin(hn)*Jt;Ce.push({x:Ht,y:.035+Lt*.0012,z:$i,r:t()*Ct,s:.32+t()*.55,c:oe(.5)}),t()<.17&&gt.push({x:Ht+.2,y:.05,z:$i,r:t(),s:.8+t()*.6,c:t()<.4?new Pe(1,.62,.78):new Pe(1,1,1)})}}at(Ge,we,ke,Ce,{layer:1}),at(Ge,Z,me,gt,{layer:1})}le.forEach((he,J)=>lt(Ue,Re,F[J],k[J],l,he,!0)),fe.forEach((he,J)=>at(Ge,Y[J],f,he,{layer:1}));let Me=at(Ge,q,c,ee,{layer:1,rect:ue});if(Me&&(Me.frustumCulled=!0),at(Re,se,h,R,{rect:te,receive:!1}),!n&&Xt(Ne)>.75&&Xt(Ne+Wt)>.7){let he=V.map(()=>[]);for(let J=0;J<4;J++){let _e=Ne+(J+t()*.5)*10,Ae=re(_e,-1,27+t()*6),ae=J%2,Ce=5.2+t()*1.6;if(he[ae].push({x:Ae,y:fn(Ae,_e)-3.5,z:-(_e-Ne),r:(ae?Math.PI/2:0)+.35+(t()-.5)*.5,s:Ce,sy:Ce*.95}),ce%2===0&&J===1){let gt=new pt(new Ii(4.4,17,1,1),ye);gt.position.set(Ae+11,fn(Ae,_e)+5.5,-(_e-Ne)+2),gt.rotation.y=1.05,gt.layers.set(0),gt.renderOrder=4,Re.add(gt)}}he.forEach((J,_e)=>at(Re,V[_e],g,J))}Re.traverse(he=>{he!==Re&&(he.updateMatrix(),he.matrixAutoUpdate=!1)}),e.add(Re),Ue.w=j,de.push(Ue)},Pt=n&&ww(m,v);function Cn({slice:ce,g:Re,s0:Ge,put:Ue,tint:Ne,beside:Je,bare:U,add:$e,farTree:Fe,bs:Be,rk:ne,pair:xt,inst:Qe}){let We=B.map(()=>[]),b=ce.k;for(let O=0;O<46;O++){let j=Ge+t()*Wt,X=O%2?1:-1,oe=2.5+Math.pow(t(),1.4)*46,re=Je(j,X,oe);Math.abs(re-_t(j))<9||vn(re,j,15)<.33||We[O%3].push(Ue(re,j,{r:oe<9?(X>0?Math.PI:0)+(t()-.5)*1.8:t()*Ct,s:.85+t()*.5,c:Ne(.25)}))}We.forEach((O,j)=>{xt(ce,Re,B[j].trunk,P[j].trunk,A,U(O),!0),xt(ce,Re,B[j].leaves,P[j].leaves,l,O,!0)});for(let O=0;O<60;O++){let j=Ge+t()*Wt,X=9+Math.pow(t(),1.4)*40,oe=Je(j,O%2?1:-1,X);Be[O%Be.length].push(Ue(oe,j,{s:1.1+t()*1.1,sy:.9+t()*.8,c:Ne(.4)}))}for(let O=0;O<520;O++){let j=Ge+t()*Wt,X=7+Math.pow(t(),1.5)*26,oe=Je(j,O%2?1:-1,X),re=t(),$=vn(oe,j,10);$e($>.55&&re<.6?"hibiscus":re<.35?"tropic1":re<.6?"fern":re<.8?"grassy":"nettle",oe,j,re<.35?.85+t()*.5:.7+t()*.4)}for(let O=0;O<260;O++){let j=Ge+t()*Wt,X=Je(j,O%2?1:-1,42+Math.pow(t(),1.1)*150);Fe(t()<.55?"palmfar":tt[Math.floor(t()*6)],X,j,8+t()*6)}for(let O=0;O<12;O++){let j=Ge+t()*Wt,X=Je(j,O%2?1:-1,(t()-.6)*5);Math.abs(X-_t(j))>8&&ne[O%5].push(Ue(X,j,{y:Math.max(fn(X,j),-.3)+.03,s:.3+Math.pow(t(),2)*1.3,tx:t(),tz:t()}))}let S=V.map(()=>[]);for(let O=0;O<2;O++){let j=Ge+t()*Wt,X=O?1:-1,oe=X>0?pr(j):Uo(j),re=oe>60?26+t()*60:0;if(!re||t()<.35)continue;let $=_t(j)+X*re,ee=3+t()*3.4,ue=O%2;S[ue].push({x:$,y:-4,z:-(j-Ge),r:t()*Ct,s:ee,sy:ee*(1.6+t()*.9)}),S[1-ue].push({x:$+ee*1.4,y:-4,z:-(j-Ge)+ee,r:t()*Ct,s:ee*.8,sy:ee*(1.3+t()*.8)})}S.forEach((O,j)=>Qe(Re,V[j],g,O)),Pt.fill(ce,Re,Ge,{beside:Je,rnd:t})}return e.add(Te),{glow:r,steps:gw,buildSlice:Zt,slices:de,leaf:l,stone:f,rocks:Y,update(ce,Re=0){let Ge=Et(200,560,rt.uOpen.value);for(let Ue of de){let Ne=Math.ceil((ce-16-Re-(Ue.k+1)*Wt)/dn),Je=Ue.k*Wt+Ne*dn,U=Je-ce,$e=U<Ge;if(Ue.g.visible=Ue.w.visible=$e,!$e)continue;Ue.g.position.z=Ue.w.position.z=-Je,Ue.detail.visible=U<rt.uNear.value*1.6;let Fe=U<rt.uNear.value?0:U<rt.uNear.value*1.7?1:2;if(Fe!==Ue.near){Ue.near=Fe;for(let Be of Ue.lod)Be(Fe)}}},dispose(){for(let ce of de)e.remove(ce.g),ce.g.traverse(Re=>{Re.isInstancedMesh&&Re.dispose(),Re.geometry?.dispose()}),ce.w.geometry.dispose();e.remove(Te);for(let ce of s)ce.dispose()}}}function ww(i,e){let t=(w,p,m,v,E,x,_,M)=>{let d=new Vi(E,x,_).toNonIndexed(),y=d.attributes.position,T=d.attributes.normal;for(let B=0;B<y.count;B++){w.p.push(y.getX(B)+p,y.getY(B)+m,y.getZ(B)+v),w.n.push(T.getX(B),T.getY(B),T.getZ(B));let P=.9+.2*Id(Math.floor(B/6)+p,m+v);w.c.push(M[0]*P,M[1]*P,M[2]*P)}},n=w=>{let p=new dt;for(let[m,v,E]of[["position",w.p,3],["normal",w.n,3],["color",w.c,3],["uv",w.u,2]])v&&p.setAttribute(m,new Oe(v,E));return p},s=[.34,.2,.1],r=[.55,.38,.22],o=[.1,.06,.035],a=[.85,.82,.74],l={p:[],n:[],c:[]};for(let w of[-2.6,0,2.6])for(let p of[-2.6,0,2.6])t(l,w,.1,p,.22,3.6,.22,s);t(l,0,1.75,.5,6.6,.16,7.4,r),t(l,0,3.1,-.4,4.6,2.6,4.4,r),t(l,0,2.95,1.84,1.7,2.2,.08,o),t(l,-1.6,3.2,1.83,.9,1,.07,[1.6,1.05,.45]),t(l,1.6,3.2,1.83,.9,1,.07,[1.6,1.05,.45]);for(let w of[-3.2,3.2]){for(let p=-3;p<=4;p+=1)t(l,w,2.25,p,.09,.9,.09,s);t(l,w,2.7,.5,.1,.08,7.3,s)}for(let w of[-2.7,2.7])t(l,w,3.1,3.4,.16,2.7,.16,s);for(let w=0;w<6;w++)t(l,0,1.5-w*.32,4.4+w*.28,1.1,.07,.26,r);let c={p:[],n:[],u:[]};{let x=(d,y,T,B)=>{let P=Se().crossVectors(y.clone().sub(d),B.clone().sub(d)).normalize();for(let[N,D,F]of[[d,0,0],[y,3,0],[T,2,2],[d,0,0],[T,2,2],[B,1,2]])c.p.push(N.x,N.y,N.z),c.n.push(P.x,P.y,P.z),c.u.push(D,F)},_=[Se(-4,3.95,4.6),Se(4,3.95,4.6),Se(4,3.95,-3.9999999999999996),Se(-4,3.95,-3.9999999999999996)],M=[Se(-.9,7,.9),Se(.9,7,.9),Se(.9,7,-.9),Se(-.9,7,-.9)];for(let d=0;d<4;d++){let y=(d+1)%4,T=(N,D)=>N.clone().lerp(D,.45).add(Se(0,-.35,0)),B=T(_[d],M[d]),P=T(_[y],M[y]);x(_[d],_[y],P,B),x(B,P,M[y],M[d]),x(_[d].clone().add(Se(0,-.35,0)),_[y].clone().add(Se(0,-.35,0)),_[y],_[d])}x(M[0],M[1],M[2],M[3])}let h={p:[],n:[],c:[]};for(let w=0;w<40;w++)t(h,0,1.55,w*.5-9.75,1.7,.08,.42,r);for(let w=0;w<6;w++)for(let p of[-.8,.8])t(h,p,.2,w*3.6-9,.16,3,.16,s);let A={p:[],n:[],c:[]};t(A,0,1.1,0,.07,2.3,.07,a);for(let w=0;w<12;w++){let p=w/12*Ct,m=(w+1)/12*Ct,v=1.6,E=w%2?[.9,.88,.8]:[.85,.1,.12],x=Se(Math.cos(p),1.2,Math.sin(p)).normalize();for(let _ of[Se(0,2.75,0),Se(Math.cos(m)*v,2.05,Math.sin(m)*v),Se(Math.cos(p)*v,2.05,Math.sin(p)*v)])A.p.push(_.x,_.y,_.z),A.n.push(x.x,x.y,x.z),A.c.push(...E)}for(let w of[-1.05,1.05])t(A,w,.34,.2,.68,.1,1.5,a),t(A,w,.58,-.7,.68,.5,.1,a),t(A,w,.15,.6,.6,.3,.06,s);let u={p:[],n:[],c:[]};{let p=[];for(let E=0;E<=14;E++){let x=E/14,_=(x-.5)*6.4,M=.95*Math.pow(Math.sin(Math.PI*Math.min(1,.06+x*.9)),.6),d=.55+.45*Math.pow(Math.abs(x-.45)*2,2.5);p.push([Se(-M,d,_),Se(-M*.7,.05,_),Se(0,-.35,_*.94),Se(M*.7,.05,_),Se(M,d,_)])}let m=(E,x,_,M)=>{let d=Se().crossVectors(x.clone().sub(E),_.clone().sub(E)).normalize();for(let y of[E,x,_])u.p.push(y.x,y.y,y.z),u.n.push(d.x,d.y,d.z),u.c.push(...M)};for(let E=0;E<14;E++)for(let x=0;x<4;x++){let _=x===0||x===3?a:[.05,.28,.42];m(p[E][x],p[E+1][x],p[E][x+1],_),m(p[E][x+1],p[E+1][x],p[E+1][x+1],_)}t(u,0,3.4,-.3,.1,6.4,.1,s),t(u,0,1.15,1.1,.07,.07,2.9,s);let v=[[.92,.88,.78],[.95,.42,.1],[.92,.88,.78],[.1,.45,.62]];for(let E=0;E<8;E++){let x=E/8,_=(E+1)/8,M=(y,T)=>Se(.35*Math.sin(Math.PI*y)*T,1.3+5.1*y,-.2+T*2.7*(1-y)),d=v[Math.floor(E/2)];for(let y=0;y<3;y++){let T=y/3,B=(y+1)/3;m(M(x,T),M(x,B),M(_,T),d),m(M(_,T),M(x,B),M(_,B),d)}}m(Se(0,5.6,-.4),Se(.15,1.2,-.5),Se(0,1,-3.2),[.92,.88,.78])}let f={hut:n(l),roof:n(c),walk:n(h),shade:n(A),boat:n(u)},g=(w,p,m,v,E,x,_,M=1)=>{let d=new pt(f[p],m);return d.position.set(v,E,x),d.rotation.y=_,d.scale.setScalar(M),d.castShadow=d.receiveShadow=!0,d.layers.enable(3),w.add(d),d};return{fill(w,p,m,{beside:v,rnd:E}){let x=w.k,_=M=>-(M-m);if([4,5,11,12,18,19].includes(x))for(let M=0;M<2;M++){let d=m+9+M*20,y=-1,T=Math.min(v(d,y,-5.5),_t(d)-12.5),B=Math.PI/2-.12;g(p,"hut",e,T,0,_(d),B),g(p,"roof",i,T,0,_(d),B);let P=v(d,y,4),N=Math.abs(T-P);for(let D=0;D*20<N;D++)g(p,"walk",e,T-4-9.75-D*20,.05,_(d),Math.PI/2)}for(let M=0;M<3;M++){let d=m+6+M*13+E()*4,y=E()<.5?-1:1,T=v(d,y,3.5+E()*2);Math.abs(T-_t(d))>9&&E()<.75&&g(p,"shade",e,T,fn(T,d)-.05,_(d),E()*Ct)}if(x%2===1){let M=m+E()*Wt,d=pr(M),y=_t(M)+(d>40?18+E()*20:d-5);d>20&&g(p,"boat",e,y,.05,_(M),E()*Ct,1+E()*.3)}}}}function Ld(i){let e=new on(4,4),t={...rt,uMirror:{value:e.texture},uRip:{value:i},uTM:{value:new st},uSplash:{value:new yt(0,0,-100,0)},uShal:{value:new Pe(.2,.86,.74)},uDeep:{value:new Pe(.01,.26,.33)},uMurk:{value:.34}},n=new Ft({transparent:!0,depthWrite:!1,blending:ll,blendSrc:cl,blendDst:Mo,uniforms:t,vertexShader:"attribute vec3 flow;varying vec3 vF,vWP;varying vec4 vM;uniform mat4 uTM;void main(){vF=flow;vec4 w=modelMatrix*vec4(position,1.);vWP=w.xyz;vM=uTM*w;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vF,vWP;varying vec4 vM;uniform sampler2D uMirror,uRip;uniform vec4 uSplash;uniform vec3 uShal,uDeep;uniform float uMurk;${xi}${Zi}
void main(){
  float depth=vF.x;if(depth<-.03)discard;
  float o=openAt(vWP.z),dist=distance(vWP,cameraPosition);vec3 V=(cameraPosition-vWP)/dist;
  // Ripples ride the current: along the river's own bends in the forest, drifting on the lake
  vec2 r=vF.yz*vec2(1.7,1.);float t=uTime;
  vec3 a=texture2D(uRip,r*.62+vec2(0.,t*.10)).xyz,b=texture2D(uRip,r*1.45+vec2(.013*t,t*.19)).xyz;
  vec3 c=texture2D(uRip,vWP.xz*.031+t*vec2(.011,.008)).xyz,d=texture2D(uRip,vWP.zx*.083-t*vec2(.014,.02)).xyz;
  vec2 fast=(a.xy+b.xy-1.),slow=(c.xy*.75+d.xy*.5-.625);
  vec2 g=mix(fast*.44,slow*.125,o)*mix(1.,.35,smoothstep(20.,170.,dist));
  float sd=distance(vWP.xz,uSplash.xy),st=uTime-uSplash.z;if(st<4.&&st>0.){float w=sin(sd*7.-st*13.)*exp(-pow(sd-st*2.6,2.)*1.1)*exp(-st*.9)*.5;g+=normalize(vWP.xz-uSplash.xy+.001)*w;}
  vec3 n=normalize(vec3(g.x,1.,g.y));
  float fr=.025+.975*pow(1.-max(dot(n,V),0.),5.);fr=min(fr*1.12,1.);
  vec2 uv=vM.xy/vM.w;vec3 refl=texture2D(uMirror,clamp(uv+n.xz*vec2(.55,.9)*mix(.30,.24,o),.002,.998)).rgb;refl=pow(refl,vec3(2.2));refl=refl*.62/max(vec3(1.)-refl*.86,vec3(.1))/uEx;
  float sunny=dapple(vWP);
  // Clear shallows, turquoise shelves, deep green-blue middle
  float murk=1.-exp(-max(depth,0.)*mix(.75,uMurk,o));
  vec3 body=mix(mix(vec3(.10,.26,.25),vec3(.020,.105,.125),smoothstep(.1,1.4,depth)),mix(uShal,uDeep,smoothstep(.2,4.8,depth)),o);
  vec3 day=uSunCol*.2;float ca=texture2D(uLight,vWP.xz*.09+t*vec2(.021,.013)).r+texture2D(uLight,vWP.zx*.13-t*vec2(.017,.02)).r;float soft=mix(.22,.42,sunny);body*=mix(vec3(.10)+1.5*soft*day,day*.8+uAmbT*.35,o);body+=vec3(.30,.46,.44)*ca*ca*soft*(1.-o)*.45;body*=1.+slow.x*.6;
  float edge=smoothstep(-.03,.10,depth);
  float foam=smoothstep(.46,.86,a.z*.55+b.z*.55)*mix(.38*smoothstep(1.1,.1,depth)+.05,.55*smoothstep(.45,.05,depth),o);
  foam=max(foam,smoothstep(.50,1.05,b.z*.6+a.z*.5)*(1.-o)*.30)*edge;
  vec3 hv=normalize(V+uSun);float spec=pow(max(dot(normalize(vec3(g.x*1.5,1.,g.y*1.5)),hv),0.),mix(420.,620.,o))*sunny*mix(9.,15.-9.*uIsle,o)*smoothstep(260.,40.,dist);
  float al=max(murk,foam);al=al+(1.-al)*fr;
  vec3 col=body*murk*(1.-foam)*(1.-fr)+vec3(.80,.92,.95)*foam*(uAmbT*.5+uSunCol*.17*sunny)*(1.-fr)+refl*fr+uSunCol*.2*spec;
  al=max(al,.02);vec4 hz=hazeAt(vWP,dist);col=mix(col/al,hz.rgb,hz.a);al=mix(al,1.,1.-exp(-dist*.012));
  gl_FragColor=vec4(show(col)*al*edge,al*edge);}`}),s=new un,r=new Pn,o=new yt,a=new yt,l=new L,c=new L;return{material:n,mirror:e,uniforms:t,dispose(){e.dispose(),n.dispose()},render(h,A,u){s.layers.set(0),s.layers.enable(2),s.position.copy(u.position),s.position.y*=-1,u.getWorldDirection(l),l.y*=-1,l.add(s.position),c.set(0,1,0).applyQuaternion(u.quaternion),c.y*=-1,s.up.copy(c),s.lookAt(l),s.projectionMatrix.copy(u.projectionMatrix),s.near=u.near,s.far=u.far,s.updateMatrixWorld(),t.uTM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),r.setFromNormalAndCoplanarPoint(c.set(0,1,0),l.set(0,-.06,0)).applyMatrix4(s.matrixWorldInverse),o.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let f=s.projectionMatrix.elements;a.set((Math.sign(o.x)+f[8])/f[0],(Math.sign(o.y)+f[9])/f[5],-1,(1+f[10])/f[14]),o.multiplyScalar(2/o.dot(a)),f[2]=o.x,f[6]=o.y,f[10]=o.z+1,f[14]=o.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),h.setRenderTarget(e),h.clear(),h.render(A,s)}}}var{seeded:Nd,lerp:Yt,clamp:xr,TAU:qh}=kit,Ut=(i=0,e=0,t=0)=>new L(i,e,t),mt=i=>new Pe(i),ei=(i,e,t)=>{let n=xr((t-i)/(e-i),0,1);return n*n*(3-2*n)},oc=[[.7,-.045,.045,.035],[.58,-.03,.125,.09],[.42,-.01,.205,.17],[.2,0,.275,.25],[-.04,0,.318,.305],[-.26,.012,.315,.31],[-.45,.045,.255,.255],[-.59,.09,.2,.2],[-.71,.125,.193,.188],[-.83,.135,.19,.18],[-.94,.115,.15,.135],[-1.02,.09,.085,.075],[-1.06,.078,.02,.02]],hc=i=>{let e=xr(i,0,1)*(oc.length-1),t=Math.min(oc.length-2,Math.floor(e)),n=e-t,s=r=>oc[xr(r,0,oc.length-1)];return[0,1,2,3].map(r=>{let o=s(t-1)[r],a=s(t)[r],l=s(t+1)[r],c=s(t+2)[r];return .5*(2*a+(l-o)*n+(2*o-5*a+4*l-c)*n*n+(3*a-o-3*l+c)*n*n*n)})},gr=(i,e)=>{let[t,n,s,r]=hc(i);return Ut(Math.sin(e)*s,n+Math.cos(e)*r,t)};function Mw(){let i=Object.assign(document.createElement("canvas"),{width:512,height:1024}),e=i.getContext("2d"),t=Nd(9),n=(o,a,l,c,h)=>{let A=h?900:190;for(let u=0;u<A;u++){let f=u/A,g=Yt(l,c,f),w=h?Math.min(1,Math.pow(f/.1,.6))*Math.sqrt(Math.max(0,1-Math.pow(xr((f-.72)/.28,0,1),2.2))):Math.pow(Math.max(0,1-Math.pow(Math.abs(f-.42)/.58,2.1)),.62)*(.86+.14*Math.sin(f*90)*f);for(let p of[-1,1]){let m=a*w*(h&&p<0?.62:1)*(h?.97+t()*.05:.5+t()*.56),v=168+t()*70+16*Math.sin(f*70+p),E=m*(h?.75:.62);e.strokeStyle=`rgba(${v},${v},${v},1)`,e.lineWidth=h?1.7:1.3+t()*1.1,e.beginPath(),e.moveTo(o,g),e.quadraticCurveTo(o+p*m*.55,g+E*.35,o+p*m,g+E),e.stroke()}}if(h){let u=e.createLinearGradient(0,l,0,c);u.addColorStop(0,"#fff"),u.addColorStop(1,"#9a9a9a"),e.strokeStyle=u,e.lineWidth=5,e.beginPath(),e.moveTo(o,l-10),e.lineTo(o,c+6),e.stroke()}};n(118,118,40,940,!0),n(384,104,40,420,!1),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,30,0,460);s.addColorStop(0,"rgba(0,0,0,.6)"),s.addColorStop(.5,"rgba(0,0,0,.34)"),s.addColorStop(.8,"rgba(0,0,0,.04)"),s.addColorStop(.93,"rgba(255,255,255,.2)"),s.addColorStop(1,"rgba(0,0,0,.05)"),e.fillStyle=s,e.fillRect(256,0,256,512);let r=new Zr(i);return r.flipY=!1,r.anisotropy=8,r.colorSpace=On,r}var ac=[0,.03,.462,.955],lc=[.54,.03,.96,.49],cc=(i,e={})=>Vt(new zt({map:i,alphaTest:e.ghost?.02:.4,alphaToCoverage:!e.ghost,side:St,metalness:.42,roughness:.6,envMapIntensity:.9,transparent:!!e.ghost,opacity:e.ghost??1,depthWrite:!e.ghost}),{hero:!0,key:`plume${e.ghost?"g":""}${e.bend?"b":""}`,uniforms:{uBend:e.bend??{value:0}},vertPars:"attribute vec3 aA,aB;attribute float aM;varying vec3 vA,vB;varying float vM_;uniform float uBend;",vert:`vA=aA;vB=aB;vM_=aM;${e.bend?"transformed.y+=uBend*position.x*position.x*.42;transformed.z+=abs(uBend)*position.x*position.x*.06;":""}`,fragPars:"varying vec3 vA,vB;varying float vM_;",afterNormal:"float nv_=abs(dot(normal,normalize(vViewPosition)));vec3 ir_=mix(vB,vA,smoothstep(.04,.72,nv_));metalnessFactor*=vM_;roughnessFactor=mix(.78,.56,vM_);float lum_=diffuseColor.r;diffuseColor.rgb=ir_*(.17+1.0*lum_*lum_);totalEmissiveRadiance+=ir_*lum_*lum_*.02*vM_;",afterLight:"{float b_=saturate(dot(-normalize(vViewPosition),gSunDir));reflectedLight.directDiffuse+=gSun*diffuseColor.rgb*(.05+.35*b_*b_)*(1.-vM_*.6);}"}),No=class{p=[];n=[];uv=[];a=[];b=[];m=[];i=[];add(e,t,n,s,{sweep:r=0,camber:o=.05,lift:a=0,A:l,B:c,metal:h=.6,segs:A=9,tipA:u,droop:f=0}){let g=this.p.length/3,w=Ut(-t.z,0,t.x);for(let p=0;p<=A;p++){let m=p/A,v=e.clone().addScaledVector(t,n*m).addScaledVector(w,r*m*m);v.y+=a-f*m*m;let E=t.clone().multiplyScalar(n).addScaledVector(w,2*r*m).normalize(),x=Ut(-E.z,0,E.x),_=u?l.clone().lerp(u,ei(.25,1,m)):l;for(let M=0;M<=2;M++){let d=M/2-.5,y=v.clone().addScaledVector(x,d*s);y.y+=o*s*(1-4*d*d)*1.2+d*s*.1,this.p.push(y.x,y.y,y.z);let T=Ut(x.x*d*.9,1,x.z*d*.9).normalize();this.n.push(T.x,T.y,T.z),this.uv.push(Yt(ac[0],ac[2],M/2),Yt(ac[1],ac[3],m)),this.a.push(_.r,_.g,_.b),this.b.push(c.r,c.g,c.b),this.m.push(h)}if(p<A)for(let M=0;M<2;M++){let d=g+p*3+M;this.i.push(d,d+1,d+3,d+3,d+1,d+4)}}}geometry(){let e=new dt,t=(n,s,r)=>e.setAttribute(n,new Oe(s,r));return t("position",this.p,3),t("normal",this.n,3),t("uv",this.uv,2),t("aA",this.a,3),t("aB",this.b,3),t("aM",this.m,1),e.setIndex(this.i),e}};function Qd(){let i=Nd(77),e=Mw(),t=new Sn,n=new Sn;t.add(n);let s=Vt(new zt({color:468508,roughness:.7,metalness:.2}),{hero:!0,key:"skin"}),r=Vt(new zt({color:723468,roughness:.28}),{hero:!0,key:"skin"});{let x=[],_=[];for(let B=0;B<=40;B++)for(let P=0;P<=28;P++){let N=gr(B/40,P/28*qh),[D,F]=hc(B/40);x.push(N.x*.95,F+(N.y-F)*.95,D)}for(let B=0;B<40;B++)for(let P=0;P<28;P++){let N=B*29+P,D=N+28+1;_.push(N,N+1,D,D,N+1,D+1)}let y=new dt;y.setAttribute("position",new Oe(x,3)),y.setIndex(_),y.computeVertexNormals();let T=new pt(y,s);T.castShadow=!0,s.side=St,n.add(T)}let o=(()=>{let x=.7;for(;x<.96&&hc(x)[0]>-.855;)x+=.002;return x})(),a=gr(o,1.42),l=Ut(.97,.15,-.13).normalize();{let x=[],_=(H,G)=>{let Y=Math.cos(G),V=()=>(i()-.5)*.1,q,se,we=1;H>.66?(q=mt(1239178),se=mt(425904),H>.78&&(q=mt(2424760),se=mt(683263))):H>.34?(q=mt(2084946).lerp(mt(1038480),ei(.4,.66,H)),se=mt(364668)):(q=mt(3135568).lerp(mt(1351920),ei(.28,.1,H)),se=mt(690832).lerp(mt(2768104),ei(.3,.1,H)));let ke=ei(.15,-.55,Y);if(H>.52){let Z=ei(-.05,-.4,Y)*ei(.52,.6,H);q.lerp(mt(16719740),Z),se.lerp(mt(7999743),Z)}else q.lerp(mt(10467488),ke*.72),se.lerp(mt(13161156),ke*.6),we=Yt(1,.25,ke);return q.offsetHSL(V()*.4,V()*.8,V()*.9),se.offsetHSL(V()*.4,0,V()*.8),[q,se,we]},M=0;for(let H=.05;H<.965;M++){let[G,,Y,V]=hc(H),q=ei(.58,.72,H),se=Yt(.062,.036,q)*Yt(.75,1,ei(.02,.2,H)),we=qh*Math.sqrt((Y*Y+V*V)/2),ke=Math.max(6,Math.round(we/(se*.6)));for(let Z=0;Z<ke;Z++){let me=(Z+M%2*.5)/ke*qh,ye=gr(H,me),Te=ye.z-a.z,de=Math.hypot(Math.abs(ye.x)-a.x,ye.y-a.y);q>.5&&Math.hypot(de,Te<0?Te*.7:Te)<.038||x.push([H+(i()-.5)*.004,me+(i()-.5)*.09,se*(1+i()*.5)])}H+=se*.31/1.76}let d=new Ii(1,1,2,3),y=d.attributes.position,T=d.attributes.uv;for(let H=0;H<y.count;H++){let G=y.getX(H),Y=.5-y.getY(H);T.setXY(H,Yt(lc[0],lc[2],G+.5),Yt(lc[1],lc[3],Y)),y.setXYZ(H,G*.92,-G*G*.8-Y*Y*.1,Y*1.75)}d.computeVertexNormals();{let H=d.attributes.normal;if(H.getY(4)<0)for(let G=0;G<H.count;G++)H.setXYZ(G,-H.getX(G),-H.getY(G),-H.getZ(G))}let B=x.length,P=new Float32Array(B*3),N=new Float32Array(B*3),D=new Float32Array(B),F=new bn(d,cc(e),B),k=new st;x.forEach(([H,G,Y],V)=>{let q=gr(H,G),se=gr(Math.max(0,H-.03),G).sub(q).normalize(),we=gr(H,G+.05).sub(q).normalize(),ke=Ut().crossVectors(se,we).normalize();ke.dot(Ut(Math.sin(G),Math.cos(G),0))<0&&ke.negate(),se.addScaledVector(ke,.13+i()*.17).normalize();let Z=Ut().crossVectors(ke,se).normalize(),me=Ut().crossVectors(se,Z);k.makeBasis(Z.multiplyScalar(Y),me.multiplyScalar(Y),se.multiplyScalar(Y)).setPosition(q),F.setMatrixAt(V,k);let[ye,Te,de]=_(H,G),Ve=Math.hypot(Math.abs(q.x)-a.x,q.y-a.y,q.z-a.z);if(Ve<.085){let at=Yt(.12,1,ei(.05,.085,Ve));ye.multiplyScalar(at),Te.multiplyScalar(at)}P.set([ye.r,ye.g,ye.b],V*3),N.set([Te.r,Te.g,Te.b],V*3),D[V]=de}),d.setAttribute("aA",new Bn(P,3)),d.setAttribute("aB",new Bn(N,3)),d.setAttribute("aM",new Bn(D,1)),F.frustumCulled=!1,n.add(F)}{let x=new zn([Ut(0,.092,-.98),Ut(0,.082,-1.2),Ut(0,.062,-1.44),Ut(0,.035,-1.64)]),_=new us(x,14,.026,8),M=_.attributes.position;for(let B=0;B<=14;B++){let P=x.getPoint(B/14),N=Yt(1.25,.32,Math.pow(B/14,.75));for(let D=0;D<=8;D++){let F=B*9+D;M.setXYZ(F,P.x+(M.getX(F)-P.x)*N,P.y+(M.getY(F)-P.y)*N,P.z+(M.getZ(F)-P.z)*N)}}n.add(new pt(_,r));let d=Vt(new zt({color:262916,roughness:.04,envMapIntensity:2.2}),{hero:!0,key:"skin"}),y=new $s({color:16777215}),T=Vt(new zt({color:16777215,roughness:.9}),{hero:!0,key:"skin"});for(let B of[-1,1]){let P=(H,G=1)=>Ut(B*H.x*G,H.y*G,H.z*G),N=P(a).addScaledVector(P(l),-.02),D=new pt(new qn(.046,24,18),d);D.position.copy(N),n.add(D);let F=new pt(new qn(.0095,10,8),y);F.position.copy(N).addScaledVector(Ut(B*.8,.5,-.34).normalize(),.0425),n.add(F);let k=new pt(new qn(.014,10,8),T);k.scale.set(.55,.9,1.5),k.position.copy(N).add(Ut(B*.03,.014,.062)),n.add(k)}}let c=new No;{let x=_=>Ut(_,0,-.03-Math.sin(Math.min(1,_/.42)*Math.PI)*.055);for(let _=0;_<7;_++){let M=.05+_*.052,d=1.62-_*.045;c.add(x(M),Ut(Math.cos(d),0,Math.sin(d)),.4+_*.022,.16,{sweep:-.03,lift:.004*_,A:mt(1540208),tipA:mt(3354714),B:mt(3811968),metal:.45})}for(let _=0;_<10;_++){let M=_/9,d=Yt(1.27,.1,Math.pow(M,.82)),y=Yt(.52,1.42,Math.pow(M,.8))*(_===9?.965:1);c.add(x(.4+M*.055),Ut(Math.cos(d),0,Math.sin(d)),y,Yt(.2,.165,M),{sweep:Yt(.02,.24,M),lift:.03+.0045*_,A:mt(1542784).lerp(mt(2381992),M),tipA:mt(3811922),B:mt(4860570),metal:.45,segs:12})}for(let _=0;_<4;_++){let M=17+_*3;for(let d=0;d<M;d++){let y=d/(M-1),T=.02+y*.5,B=Yt(1.6,.42,Math.pow(y,1.7)),P=[.33,.235,.155,.095][_]*Yt(1,1.35,y),N=x(Math.min(T,.47));N.x=T,N.z-=ei(.42,.52,T)*.012,c.add(N,Ut(Math.cos(B),0,Math.sin(B)),P,.085-_*.011,{lift:.078+_*.012+d%2*.004,droop:0,A:mt([879218,887412,1222760,1885282][_]),B:mt([2050256,1401032,688312,694440][_]),metal:.8,segs:4})}}}let h=c.geometry(),A=[],u=2;for(let x=0;x<=u;x++){let _={value:0},M=cc(e,x?{bend:_,ghost:.15-x*.04}:{bend:_});for(let d of[-1,1]){let y=new Sn,T=new pt(h,M);y.position.set(d*.21,.13,-.3),y.scale.x=d,y.add(T),T.castShadow=!x,T.frustumCulled=!1,T.renderOrder=x?8:0,y.rotation.order="ZYX",n.add(y),A.push({hold:y,m:T,s:d,g:x,bend:_})}}let f=[];{let x=[.42,.56,.76,1.02,1.42];for(let d=4;d>=0;d--)for(let y of[-1,1]){let T=new No;T.add(Ut(),Ut(0,0,1),x[d],.205-d*.006,{sweep:-y*x[d]*.1*d*.42,A:mt(1021096).lerp(mt(1721540),d/5),tipA:mt(4987052),B:mt(1716408).lerp(mt(4855992),d/5),metal:.95,camber:.09,segs:14,droop:.05*d*.5});let B=new pt(T.geometry(),cc(e));B.position.set(y*.012*(d+1),-.035-d*.006,.52),B.castShadow=!0,B.frustumCulled=!1,B.rotation.order="YXZ",n.add(B),f.push({m:B,i:d,s:y})}let _=new No;for(let d=0;d<3;d++)for(let y=0;y<7;y++){let T=Math.PI/2+(y-3)*.13;_.add(Ut((y-3)*-.022,.035+d*.012-Math.abs(y-3)*.008,.36-d*.075),Ut(Math.cos(T),0,Math.sin(T)),.42-d*.05,.11,{A:mt(2158784).lerp(mt(2138367),.6-d*.3),tipA:mt(2780415),B:mt(1855712),metal:1,segs:5,droop:.05})}let M=new pt(_.geometry(),cc(e));M.frustumCulled=!1,n.add(M)}n.scale.setScalar(1.22);let g=0,w=0,p=.25,m=0,v=.4,E=(x,_,M)=>{let d=Math.cos(_),y=-Math.sin(_);return x.hold.rotation.z=x.s*(.26+d*M),x.hold.rotation.y=x.s*(.1-y*.16),x.hold.rotation.x=y*.42,-y*.55-d*.12};return{group:t,body:n,map:e,flap(){w=1,g=.15},update(x,{vy:_=0,turn:M=0,dead:d=!1,hover:y=!1}){w=Math.max(0,w-x*3.1);let T=d?5:y?40:Yt(44,62,w),B=d?.35:y?.84:Yt(.62,1.02,w);g+=T*x;for(let F of A){let k=E(F,g-F.g*T*.0042,B);F.s>0&&(F.bend.value=k),F.hold.visible=!(F.g&&d)}let P=d?-.9:y?.46:xr(.36+_*.03,-.1,.7);v=Yt(v,P,1-Math.exp(-x*9)),n.rotation.x=v,m=Yt(m,M,1-Math.exp(-x*5)),n.rotation.z=-m*1.5+Math.sin(g*.05)*.015,p=Yt(p,y?.42:.17+w*.26,1-Math.exp(-x*10));let N=xr(-_*.022,-.22,.26),D=performance.now()/1e3;for(let{m:F,i:k,s:H}of f)F.rotation.y=H*(.06+p*(.42+k*.4))-m*.35,F.rotation.x=.24-v*.12+N*(.5+k*.16)+Math.sin(D*5.3+k*.9+H)*.02*k,F.rotation.z=-H*(.1+k*.05)}}}var{rand:wr,clamp:Mr,lerp:Qo,TAU:Es,seeded:vw}=kit,yw=[16723821,16742943,16761375,16736176,16052479,11619327],vr=60,uc=4,_w=1.25;function Ew(){let i=[],e=[],t=[];for(let o=0;o<5;o++){let a=o/5*Es,l=i.length/3;for(let c=0;c<=6;c++)for(let h=0;h<=6;h++){let A=c/6,u=h/6*2-1,f=.62*Math.sin(Math.PI*Math.min(1,.1+A*.78))*(1+.05*Math.sin(h*3+o)),g=a+u*f*.95/Math.max(.35,A+.25),w=.06+A*(.52-.05*u*u),p=.3*Math.pow(A,.7)-.26*A*A+.035*Math.sin(u*6+o)*A;i.push(Math.cos(g)*w,Math.sin(g)*w,p);let m=Qo(.3,1.05,Math.min(1,A*1.7))*(1-.12*Math.abs(Math.sin(u*9)));if(e.push(m,m*Qo(.35,1,Math.min(1,A*1.6)),m*Qo(.5,1,Math.min(1,A*1.6))),c<6&&h<6){let v=l+c*7+h;t.push(v,v+1,v+6+1,v+6+1,v+1,v+6+2)}}}let r=new dt;return r.setAttribute("position",new Oe(i,3)),r.setAttribute("color",new Oe(e,3)),r.setIndex(t),r.computeVertexNormals(),r}var Sw=()=>{let i=new cs(.018,.03,.42,6);return i.rotateX(Math.PI/2),i.translate(0,0,.24),i};function Od(i,e){let t={value:0};e.push(t);let n=Vt(new zt({vertexColors:!0,side:St,roughness:.55,envMapIntensity:.8}),{hero:!0,key:"nectar",uniforms:{uGlow:t},fragPars:"uniform float uGlow;",afterLight:"{float b_=saturate(dot(-normalize(vViewPosition),gSunDir));reflectedLight.directDiffuse+=gSun*diffuseColor.rgb*(.10+.25*b_);totalEmissiveRadiance+=diffuseColor.rgb*(.22+uGlow*.75);}"}),s=Vt(new zt({color:16762938,roughness:.5,emissive:6963712}),{hero:!0,key:"gold"}),r=vr+uc*26,o=new bn(Ew(),n,r),a=new bn(Sw(),s,r),l=new Ot,c=new st().makeScale(0,0,0),h=new Pe;for(let D of[o,a])D.frustumCulled=!1,D.castShadow=!0,D.layers.enable(3),i.add(D);let A=new ls(new dt().setAttribute("position",new Oe(new Float32Array(vr*3),3)),new Ft({transparent:!0,depthWrite:!1,blending:di,uniforms:{uGlow:t,H:{value:900}},vertexShader:"uniform float H;varying float k;void main(){vec4 v=viewMatrix*vec4(position,1.);k=smoothstep(1.5,5.,-v.z)*smoothstep(75.,45.,-v.z);gl_PointSize=min(H*1.5/-v.z,160.);gl_Position=position.y<-50.?vec4(2.,2.,2.,1.):projectionMatrix*v;}",fragmentShader:"uniform float uGlow;varying float k;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.82,.50)*pow(max(0.,1.-r),2.4)*k*(.07+.17*uGlow),1.);}"}));A.frustumCulled=!1,A.renderOrder=9,A.layers.set(1),i.add(A);let u=[],f=[],g=0,w=0,p=0,m=0,v=!1,E=0,x=5.5,_=Array.from({length:vr},(D,F)=>F),M=vw(8),d=Array.from({length:26},(D,F)=>[F/26*Es,.8+M()*.45,M()*Es,Math.floor(M()*6)]),y=()=>{let D=8+Math.min(6,Math.floor(w/2)),F=w%6,k=Mr(E+wr(-7,7),-6.8,6.8),H=Mr(x+wr(-4.5,4.5),1.6,9.2),G=wr(.4,Math.min(2.4,.6+w*.2)),Y=wr(0,Es),V=w%3;for(let q=0;q<D;q++){let se=q/(D-1),we=se*se*(3-2*se),ke=Qo(E,k,we),Z=Qo(x,H,we);if(V===1?ke+=Math.sin(se*Math.PI*2+Y)*G:V===2&&(ke+=Math.sin(se*Es)*G,Z+=(1-Math.cos(se*Es))*G*.7),u.push({s:g+q*2.7,x:Mr(ke,-7.6,7.6),y:Mr(Z,1.1,10),hue:(F+(q%4===3?1:0))%6,slot:_.pop(),id:w,r:wr(0,Es),last:q===D-1}),u.at(-1).slot===void 0){u.pop();break}}g+=D*2.7+1.5,f.push({s:g,x:k,y:Mr(H,2.6,9),id:w}),E=k,x=Mr(H,2.6,9),g+=9+wr(0,4),w++},T=D=>-Math.atan(_s(D)),B=(D,F,k,H,G,Y,V,q=0)=>{l.position.set(_t(H)+F,k,-H),l.rotation.set(q,T(H),G),l.scale.setScalar(Y),l.updateMatrix(),o.setMatrixAt(D,l.matrix),a.setMatrixAt(D,l.matrix),o.setColorAt(D,h.set(yw[V]))},P=D=>{o.setMatrixAt(D,c),a.setMatrixAt(D,c)},N=()=>{let D=A.geometry.attributes.position;for(let F=0;F<vr;F++)D.setY(F,-99);for(let F of u){let k=F.y+Math.sin(m*1.6+F.s)*.1;B(F.slot,F.x,k,F.s,F.r+m*.6,.62,F.hue,-.12),D.setXYZ(F.slot,_t(F.s)+F.x,k,-F.s)}for(let F=0;F<uc;F++){let k=f[F];d.forEach(([H,G,Y,V],q)=>{let se=vr+F*26+q;if(!k)P(se);else{let we=1.75*(1+(k.done?k.done*1.4:0)),ke=k.done?Math.max(0,1-k.done*1.6):1,Z=H+m*.25;B(se,k.x+Math.cos(Z)*we,k.y+Math.sin(Z)*we,k.s+q%2*.08,Y,G*.62*ke+1e-4,(V+k.id)%6)}})}for(let F of[o,a])F.instanceMatrix.needsUpdate=!0;o.instanceColor.needsUpdate=!0,D.needsUpdate=!0};return{get list(){return u},get hoops(){return f},reset(D,F){v=F,o.visible=a.visible=A.visible=v,u=[],f=[],_.length=0;for(let k=0;k<r;k++)P(k),k<vr&&_.push(k);if(g=D+26,w=0,p=0,E=0,x=5.5,v){for(;g<D+95&&f.length<uc;)y();N()}},update(D,F,k,H){let G={sip:0,hoop:!1,missed:!1,run:p};if(!v)return G;m+=H,A.material.uniforms.H.value=innerHeight*Math.min(devicePixelRatio||1,2),u=u.filter(Y=>Math.abs(Y.s-D)<.9&&Math.hypot(Y.x-F,Y.y-k)<_w?(G.sip++,p++,P(Y.slot),_.push(Y.slot),!1):Y.s<D-5?(P(Y.slot),_.push(Y.slot),p=0,!1):!0);for(let Y of f)Y.done?Y.done+=H:Y.s<D&&!Y.gone&&(Y.gone=!0,Math.hypot(Y.x-F,Y.y-k)<1.75?(Y.done=.01,G.hoop=!0):G.missed=!0);for(f=f.filter(Y=>Y.s>D-7);g<D+95&&f.length<uc&&_.length>15;)y();return G.run=p,N(),G}}}var{rand:At,clamp:kn,lerp:yn,TAU:qd}=kit,Li=i=>document.getElementById(i),su=Li("hud"),Wo=Li("score"),kd=Li("loading"),Cw=Li("bar"),zo=Li("chain"),Zd=Li("fuel"),Bw=Li("fuelbar"),$h=matchMedia("(prefers-reduced-motion: reduce)").matches,Vo=matchMedia("(pointer: coarse)").matches,ti=(i,e,t)=>{let n=kn((t-i)/(e-i),0,1);return n*n*(3-2*n)},wi=(i,e,t,n)=>yn(i,e,1-Math.exp(-t*n)),Gd=27,jd=9.7,Hd=.36,bw=36,Oo=11,Zh=37,Cr=()=>Dt.lagoon?60:205,Tw=i=>9.4+Math.min(i,60)*.045,Dw=i=>Math.max(3.75,4.75-i*.022),Iw=i=>13.2+Math.min(i,60)*.035,nn=new ec({antialias:!1,powerPreference:"high-performance",stencil:!1});nn.outputColorSpace=as;nn.shadowMap.enabled=!0;nn.shadowMap.type=ds;nn.shadowMap.autoUpdate=!1;nn.domElement.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none";document.body.prepend(nn.domElement);var cn=new Hi;cn.fog=new Vr(0,1,2);var an=new un(55,1,.15,1400);an.layers.enable(1);var br=new ic(nn),In=new xo(16777215,Math.PI);In.castShadow=!0;In.shadow.mapSize.set(2048,2048);In.shadow.bias=-6e-4;In.shadow.normalBias=.05;In.shadow.radius=2.2;Object.assign(In.shadow.camera,{left:-26,right:26,top:30,bottom:-24,near:1,far:110});In.shadow.camera.layers.set(3);var eu=new mo(16777215,2241297,Math.PI);cn.add(In,In.target,eu);var Gt={px:Vo?27e5:32e5,mirror:Vo?.36:.5,samples:4,near:Vo?54:66},vi,ji=!1,Yo=()=>{let i=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,3,Math.sqrt(Gt.px/(i*e||1)));nn.setPixelRatio(1),nn.setSize(Math.max(2,Math.round(i*t)),Math.max(2,Math.round(e*t)),!1);let n=nn.domElement.width,s=nn.domElement.height;br.size(n,s,Gt.samples),vi?.mirror.setSize(Math.max(2,Math.round(n*Gt.mirror)),Math.max(2,Math.round(s*Gt.mirror))),rt.uNear.value=Gt.near,an.aspect=i/e,ji=an.aspect<1,an.fov=yn(78,52,ti(.5,1.5,an.aspect)),an.updateProjectionMatrix()};addEventListener("resize",Yo);var zd={trees:1,lawn:1,floor:1,rock:1,rockN:0,sky:1,skyfront:1,peaks:1,ripple:0,light:0},$d={hollow:{plants:1,bark:1,barkN:0,pebbles:1,carpetA:1,carpetB:1,carpetC:1,...zd},lagoon:{isle:1,sand:1,palm:1,thatch:1,dusk:1,duskfront:1,...zd}},_r=()=>new Promise(i=>setTimeout(i)),Er=i=>{Cw.style.transform=`scaleX(${i})`},ef={};async function Rw(i){let e={},t=new fo,n=$d[i],s=Object.keys(n),r=0;return await Promise.all(s.map(async o=>{let a=o.replace(/N$/,"-n"),l=()=>t.loadAsync(`art/${a}.webp`),c=e[o==="isle"?"plants":o]=ef[o]??=await l().catch(l);c.colorSpace=n[o]&&!o.startsWith("dusk")?En:On,c.wrapS=c.wrapT=Js,c.anisotropy=o==="plants"||o==="trees"||o==="isle"?2:6,(o.startsWith("sky")||o.startsWith("dusk"))&&(c.generateMipmaps=!1,c.minFilter=An,c.wrapT=Un),o==="peaks"&&(c.wrapS=c.wrapT=Un),Er(++r/s.length*.55)})),e}var I={on:!1,over:0,s:205,x:0,y:5.6,vx:0,vy:0,tx:0,ty:5.6,score:0,best:0,t:0,cam:null,intro:1,roll:0,dead:!1,shake:0,mode:kit.load("hummingbird-mode","pipes"),fuel:1,boost:0,chain:1,day:0},tu=()=>I.mode==="pipes"?"hummingbird-best":"hummingbird-nectar",Mi,ln,pc,Vn,yi,mc,tf,nf,Br,Bs,nu=-1,ot=(...i)=>new Pe(...i),Ac={wood:{sun:ot(8.4,7,4.2),top:ot(.2,.33,.17),low:ot(.03,.052,.02),a:ot(.36,.52,.78),b:ot(1,.93,.8),y:.74},lake:{sun:ot(5,4.5,3.5),top:ot(.52,.68,.92),low:ot(.18,.25,.14),a:ot(.34,.52,.82),b:ot(.95,.9,.8),y:.74},noon:{sun:ot(5.2,4.75,3.9),top:ot(.55,.74,1),low:ot(.42,.44,.38),a:ot(.42,.66,.95),b:ot(.95,.92,.85),y:.8,dusk:0,night:0,shal:ot(.1,.86,.8),deep:ot(.004,.24,.42)},gold:{sun:ot(6.4,3.5,1.35),top:ot(.48,.44,.6),low:ot(.34,.26,.2),a:ot(.5,.46,.62),b:ot(1.7,.95,.42),y:.17,dusk:1,night:0,shal:ot(.16,.62,.62),deep:ot(.02,.16,.3)},ember:{sun:ot(.6,.16,.06),top:ot(.24,.2,.36),low:ot(.12,.09,.12),a:ot(.2,.16,.3),b:ot(.95,.34,.2),y:.05,dusk:.8,night:.2,shal:ot(.14,.32,.36),deep:ot(.02,.07,.15)},moon:{sun:ot(1,1.3,1.9),top:ot(.15,.24,.44),low:ot(.08,.12,.19),a:ot(.035,.085,.18),b:ot(.16,.26,.44),y:.34,dusk:0,night:1,shal:ot(.1,.4,.46),deep:ot(.006,.04,.1)}},ko=[[0,"noon"],[.3,"noon"],[.42,"gold"],[.52,"gold"],[.6,"ember"],[.68,"moon"],[.86,"moon"],[.93,"ember"],[.97,"gold"],[1,"noon"]];function Fw(i){let e=Ac.wood,t=Ac.lake,n=i;if(Dt.lagoon){let o=I.day%1,a=0;for(;o>ko[a+1][0];)a++;e=Ac[ko[a][1]],t=Ac[ko[a+1][1]],n=ti(ko[a][0],ko[a+1][0],o)}rt.uSunCol.value.lerpColors(e.sun,t.sun,n),rt.uAmbT.value.lerpColors(e.top,t.top,n),rt.uAmbB.value.lerpColors(e.low,t.low,n),rt.uHazeA.value.lerpColors(e.a,t.a,n),rt.uHazeB.value.lerpColors(e.b,t.b,n);let s=yn(e.y,t.y,n);if(Dt.lagoon){let o=yn(e.night,t.night,n);if(Vn.uniforms.uDusk.value=yn(e.dusk,t.dusk,n),Vn.uniforms.uNight.value=o,e.night!==t.night){let a=Math.abs(o-.6)/.4;rt.uSunCol.value.multiplyScalar(kn(a,0,1)),s=o>.6?.34:.05}else o>=1&&(s=.34);vi.uniforms.uShal.value.lerpColors(e.shal,t.shal,n),vi.uniforms.uDeep.value.lerpColors(e.deep,t.deep,n),Mi.glow.value=o,sf.forEach(a=>{a.value=o})}let r=Dt.lagoon?yn(Math.PI/4,.17,ti(.8,.45,s)):Math.PI/4;Dt.lagoon&&(Vn.uniforms.uTurn.value=.6047-r/qd),rt.uSun.value.set(Math.sin(r),0,-Math.cos(r)).multiplyScalar(Math.sqrt(1-s*s)).setY(s),In.color.copy(rt.uSunCol.value),eu.color.copy(rt.uAmbT.value),eu.groundColor.copy(rt.uAmbB.value)}var sf=[];function Pw(i,e){let t=Vt(new zt({color:new Pe(.006,.235,.045),roughness:.17,vertexColors:!0,envMapIntensity:1}),{key:"pipe",uniforms:{uMossT:{value:null}},frag:`#include <map_fragment>
{vec3 p=vWP;float m=texture2D(uLight,vec2(p.x*.5+p.z*.4,p.y*.19)).b,wet=smoothstep(.75,.0,p.y+(m-.5)*1.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.055,.012)*(.5+m),wet*.8);wetOut=wet;}`,fragPars:"float wetOut=0.;",afterNormal:"roughnessFactor=mix(roughnessFactor,.7,wetOut);",afterLight:`{vec3 n_=normalize(normal);float up_=abs((vec4(n_,0.)*viewMatrix).y),b_=exp(-pow((n_.x+.60)/.10,2.))+.55*exp(-pow((n_.x-.66)/.05,2.))+.20*exp(-pow((n_.x+.12)/.22,2.));
vec3 l_=uAmbT*.55+gSun*.055;reflectedLight.directSpecular+=mix(vec3(.10,.95,.30),vec3(.75,1.,.80),smoothstep(.75,1.,b_))*b_*l_*vColor.r*(1.-wetOut)*(1.-smoothstep(.55,.95,up_));}`}),n=(v,E)=>{let x=v.attributes.position,_=[];for(let M=0;M<x.count;M++){let d=E(x.getX(M),x.getY(M),x.getZ(M),M);_.push(d,d,d)}return v.setAttribute("color",new Oe(_,3)),v},s=n(new cs(.98,.98,1,40,1,!0).translate(0,-.5,0),()=>1),r=[[.98,-.98],[1,-.96],[1.18,-.95],[1.225,-.91],[1.24,-.84],[1.24,-.14],[1.225,-.06],[1.17,-.015],[1.1,0],[1,-.005],[.93,-.03],[.885,-.09],[.87,-.18],[.865,-.9],[.86,-3.6]],o=n(new ho(r.map(([v,E])=>new pe(v,E)),48),(v,E,x)=>{let _=Math.hypot(v,x);return _<.9?yn(.55,.015,ti(-.1,-1.7,E)):_>1&&E<-.94?.5:1}),a=[-1,1].map(v=>{let x=[];for(let _=0;_<=10;_++){let M=_/10*Math.PI/2;x.push(new L(v*13*(1-Math.cos(M)),13*Math.sin(M),0))}for(let[_,M]of[[30,13.4],[50,11],[68,3],[78,-12],[80,-44]])x.push(new L(v*_,M,-_*.12));return n(new us(new zn(x),48,.98,20),()=>1)}),l=(v,E,x=t)=>{let _=new bn(v,x,E);return _.castShadow=_.receiveShadow=!0,_.layers.enable(3),_.frustumCulled=!1,cn.add(_),_},c={shaft:l(s,Oo*2),rim:l(o,Oo*2),arcs:a.map(v=>l(v,Oo)),rocks:e.slice(0,3).map(v=>l(v,Oo*2,i))},h=Array.from({length:Oo},()=>({s:0,y:6,gap:4.5,side:1,seed:0})),A=new Ot,u=new st().makeScale(0,0,0),f=0,g=0,w=6,p=v=>{let E=h[v],x=g++;E.s=f,E.gap=Dw(x),E.n=x,f+=Iw(x);let _=2+E.gap/2,M=11.2-E.gap/2,d=Math.min(3.5,2+x*.09);E.y=kn(w+At(-d,d)+(6.2-w)*.15,_,M),w=E.y,E.side=E.n%4<2?1:-1,E.passed=!1,E.seed=Math.random()*9,m(v)},m=v=>{let E=h[v],x=_t(E.s),_=-E.s,M=Math.atan(_s(E.s)),d=E.y-E.gap/2,y=E.y+E.gap/2,T=(P,N,D,F,k=0)=>{A.position.set(x,D,_),A.rotation.set(k,k?M:-M,0),A.scale.set(1,F,1),A.updateMatrix(),P.setMatrixAt(N,A.matrix),P.instanceMatrix.needsUpdate=!0};T(c.shaft,v*2,d-.96,d+6),T(c.rim,v*2,d,1),T(c.shaft,v*2+1,Zh,Zh-y-.96),T(c.rim,v*2+1,y,1,Math.PI),c.arcs.forEach((P,N)=>{(N?1:-1)===E.side?T(P,v,Zh,1):(P.setMatrixAt(v,u),P.instanceMatrix.needsUpdate=!0)});let B=fn(x,E.s);c.rocks.forEach((P,N)=>{for(let D of[0,1]){let F=E.seed+N*2.1+D*1.05,k=1.12+(N+D)%2*.32;A.position.set(x+Math.cos(F)*k,Math.max(B,-.12)+.02,_+Math.sin(F)*k),A.rotation.set(F,F*2,0),A.scale.setScalar(.34+.1*((N+D)%3)),A.updateMatrix(),P.setMatrixAt(v*2+D,A.matrix)}P.instanceMatrix.needsUpdate=!0})};return{list:h,show(v){for(let E of[c.shaft,c.rim,...c.arcs,...c.rocks])E.visible=v},meshes:[c.shaft,c.rim,...c.arcs,...c.rocks],reset(v){f=v+bw,g=0,w=6,h.forEach((E,x)=>p(x))},update(v){h.forEach((E,x)=>{E.s<v-9&&p(x)})}}}function Uw(){let e=new wo,t=new Bn(new Float32Array(88),4);e.setAttribute("position",new Oe([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),e.setIndex([0,1,2,2,1,3]),e.setAttribute("at",t),e.instanceCount=22;let n=new pt(e,new Ft({transparent:!0,depthWrite:!1,blending:di,side:St,uniforms:rt,vertexShader:"attribute vec4 at;varying vec2 u;varying float k,sd;uniform vec3 uSun;void main(){u=vec2(position.x+.5,position.y);sd=at.w;vec3 v=normalize(cameraPosition-at.xyz),side=normalize(cross(uSun,v));vec3 p=at.xyz+uSun*(position.y*34.-3.)+side*position.x*(1.6+3.4*fract(at.w*7.3));float d=distance(at.xyz,cameraPosition);k=smoothstep(5.,17.,d)*smoothstep(88.,45.,d);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 u;varying float k,sd;${xi}void main(){float e=pow(max(1.-abs(u.x*2.-1.),0.),1.6);float n=texture2D(uLight,vec2(u.x*.22+sd+uTime*.006,sd*3.+uTime*.004)).b,b=texture2D(uLight,vec2(u.x*.6+sd*5.,.3)).b;gl_FragColor=vec4(vec3(.86,.90,.62)*e*smoothstep(0.,.12,u.y)*smoothstep(1.,.45,u.y)*k*(.35+1.1*smoothstep(.3,.7,n*.6+b*.4))*(1.-uOpen)*.17,1.);}`}));n.frustumCulled=!1,n.renderOrder=9,n.layers.set(1),cn.add(n);let s=kit.seeded(5),r=Array.from({length:22},(o,a)=>[(a+s())/22*96,(s()-.5)*34,s()]);return{mesh:n,update(o){r.forEach(([a,l,c],h)=>{let A=Math.floor((o+6-a)/96)*96+96+a;t.setXYZW(h,_t(A)+l,.4,-A,c)}),t.needsUpdate=!0}}}function Lw(){let e=new Float32Array(1020),t=new Float32Array(340),n=new dt;for(let r=0;r<340;r++)e.set([Math.random()*34,Math.random()*13,Math.random()*44],r*3),t[r]=Math.random();n.setAttribute("position",new rn(e,3)),n.setAttribute("q",new rn(t,1));let s=new ls(n,new Ft({transparent:!0,depthWrite:!1,blending:di,uniforms:{...rt,H:{value:800}},vertexShader:"attribute float q;varying float a,k;uniform float uTime,H;void main(){vec3 b=vec3(34.,13.,44.),w=position+vec3(sin(uTime*.5+q*40.)*.8,sin(uTime*.37+q*70.)*.5-uTime*.05*q,cos(uTime*.43+q*20.)*.8);vec3 c=cameraPosition-vec3(17.,0.,40.);w.xz=mod(w.xz-c.xz,b.xz)+c.xz;w.y=mod(w.y,13.)+.2;vec4 v=viewMatrix*vec4(w,1.);k=q;a=smoothstep(1.2,3.5,-v.z)*smoothstep(42.,22.,-v.z)*(.5+.5*sin(uTime*(1.+q*2.)+q*50.));gl_PointSize=clamp(H*(.022+.03*q*q)/-v.z,1.2,14.);gl_Position=projectionMatrix*v;}",fragmentShader:"varying float a,k;uniform float uOpen;void main(){vec2 d=gl_PointCoord*2.-1.;float r=1.-dot(d,d);if(r<0.)discard;gl_FragColor=vec4(vec3(1.,.95,.62)*r*r*a*mix(.8,.30,uOpen),1.);}"}));return s.frustumCulled=!1,s.renderOrder=10,s.layers.set(1),cn.add(s),s}function Nw(){let e=[[0,0,0],[.32,0,-.3],[.46,0,-.16],[.36,0,.02],[.3,0,.24],[.12,0,.26],[0,0,.06]],t=[],n=[];for(let h of[-1,1])for(let A=1;A<e.length-1;A++)for(let u of[0,A,A+1]){t.push(e[u][0]*h,0,e[u][2]);let f=u&&u!==6?.18:1;n.push(f,f,f)}let s=new dt;s.setAttribute("position",new Oe(t,3)),s.setAttribute("color",new Oe(n,3)),s.setAttribute("normal",new Oe(t.map((h,A)=>A%3===1?1:0),3));let r=new Bn(new Float32Array(52),2);s.setAttribute("ph",r);let o=new bn(s,Vt(new Wi({vertexColors:!0,side:St,emissive:0}),{key:"fly",vertPars:"attribute vec2 ph;",vert:"{float a=sin(uTime*ph.y+ph.x)*1.05+.25,r=abs(position.x);transformed.x=sign(position.x)*r*cos(a);transformed.y=r*sin(a);}"}),26);o.frustumCulled=!1,cn.add(o);let a=[2784255,16747036,16765498,16053503,4633855,16734794],l=Array.from({length:26},(h,A)=>{let u=A>=14;return r.setXY(A,Math.random()*9,u?At(5,8):At(17,26)),o.setColorAt(A,new Pe(u?16185599:a[A%6])),{far:u,o:At(0,60),x:At(-1,1),y:At(0,1),p:At(0,9),v:At(.5,1.4)}}),c=new Ot;return{update(h,A){l.forEach((u,f)=>{if(u.far){let g=h+95+u.o%40,w=A*.05*u.v+u.p;c.position.set(_t(g)+Math.sin(w)*60+u.x*12,21+u.y*9+Math.sin(A*.3+u.p)*1.5,-g),c.rotation.set(0,-Math.sign(Math.cos(w))*1.4,0),c.scale.setScalar(2.1*ti(.3,.8,rt.uOpen.value)+.001)}else{let g=Math.floor((h-u.o)/60)*60+60+u.o,w=u.x<0?-1:1;c.position.set(_t(g)+w*(2.6+Math.abs(u.x)*5)+Math.sin(A*u.v+u.p)*1.1,1.6+u.y*4.5+Math.sin(A*2.3*u.v+u.p)*.45,-g+Math.cos(A*u.v*.8)*1.2),c.rotation.set(.35,A*.7*u.v+u.p,Math.sin(A*3+u.p)*.3),c.scale.setScalar(.62)}c.updateMatrix(),o.setMatrixAt(f,c.matrix)}),o.instanceMatrix.needsUpdate=!0}}}function Qw(){let e=new nr([[0,-.6],[.22,-.3],[.42,.02],[.4,.3],[.2,.5],[0,.56],[-.26,.44],[-.44,.16],[-.36,-.12],[-.15,-.38]].map(l=>new pe(...l))),t=new bn(new uo(e),Vt(new zt({side:St,roughness:.3,metalness:.3}),{key:"bit",hero:!0}),90),n=[],s=new Ot,r=new st().makeScale(0,0,0);for(let l=0;l<90;l++)t.setMatrixAt(l,r),t.setColorAt(l,new Pe(1,1,1));t.frustumCulled=!1,cn.add(t);let o=0,a=new Pe;return{feathers(l){for(let c=0;c<26;c++){let h=o++%90;n[h]={p:l.clone(),v:new L(At(-3.5,3.5),At(0,5),At(-2,5)),l:At(1.4,2.6),w:At(.055,.1),h:At(.12,.24),r:At(-6,6),drop:!1},t.setColorAt(h,a.set(kit.pick([1634464,1755391,8010751,2949004,16722832])))}t.instanceColor.needsUpdate=!0},pollen(l){for(let c=0;c<7;c++){let h=o++%90;n[h]={p:l.clone(),v:new L(At(-2,2),At(0,3),At(-6,-2)),l:At(.4,.8),w:.05,h:.05,r:3,drop:!1},t.setColorAt(h,a.set(kit.pick([16769658,16756936,16777215])))}t.instanceColor.needsUpdate=!0},spray(l){for(let c=0;c<5;c++){let h=o++%90;n[h]={p:l.clone().setY(.08),v:new L(At(-1.6,1.6),At(1,3),At(-5,-1)),l:.5,w:At(.02,.05),h:At(.04,.09),r:0,drop:!0},t.setColorAt(h,a.set(14677759))}t.instanceColor.needsUpdate=!0},drops(l){for(let c=0;c<54;c++){let h=o++%90,A=At(0,qd),u=At(.6,3.2);n[h]={p:l.clone(),v:new L(Math.cos(A)*u,At(3,8.5),Math.sin(A)*u),l:At(.7,1.3),w:At(.03,.08),h:At(.05,.16),r:0,drop:!0},t.setColorAt(h,a.set(14677759))}t.instanceColor.needsUpdate=!0},update(l,c){let h=!1;for(let A=0;A<90;A++){let u=n[A];if(u){if(h=!0,u.l-=l,u.l<=0){n[A]=null,t.setMatrixAt(A,r);continue}u.v.y-=(u.drop?17:4.2)*l,u.drop||u.v.multiplyScalar(1-1.7*l),u.p.addScaledVector(u.v,l),s.position.copy(u.p),u.drop?s.quaternion.copy(c.quaternion):s.rotation.set(u.r*u.l,u.r*u.l*.7,u.l*3),s.scale.set(u.w,u.h,1).multiplyScalar(Math.min(1,u.l*3)),s.updateMatrix(),t.setMatrixAt(A,s.matrix)}}h&&(t.instanceMatrix.needsUpdate=!0)}}}var Ss=null,Vd=3;function Ow(i){let e=kit.audio();if(!e)return;let{ac:t,out:n}=e,s=t.currentTime;if(!Ss){let o=t.createBuffer(2,t.sampleRate*3,t.sampleRate);for(let g=0;g<2;g++){let w=o.getChannelData(g),p=0;for(let m=0;m<w.length;m++)p=p*.97+(Math.random()*2-1)*.12,w[m]=p+(Math.random()*2-1)*.05;for(let m=0;m<4e3;m++)w[m]=yn(w[w.length-4e3+m],w[m],m/4e3)}let a=t.createBufferSource(),l=t.createBiquadFilter(),c=t.createGain();a.buffer=o,a.loop=!0,a.loopStart=4e3/t.sampleRate,l.type="bandpass",l.frequency.value=700,l.Q.value=.35,c.gain.value=0,a.connect(l).connect(c).connect(n),a.start();let h=t.createOscillator(),A=t.createOscillator(),u=t.createBiquadFilter(),f=t.createGain();h.type="triangle",A.type="sawtooth",u.type="lowpass",u.frequency.value=420,f.gain.value=0,h.connect(u),A.connect(u),u.connect(f).connect(n),h.start(),A.start(),Ss={f:l,g:c,o:h,o2:A,hg:f}}Ss.g.gain.setTargetAtTime(Dt.lagoon?.3+.16*Math.sin(I.t*.55):yn(.62,.2,rt.uOpen.value),s,.5),Ss.f.frequency.setTargetAtTime(yn(760,380,rt.uOpen.value),s,.5);let r=62+kn(I.vy,-4,9)*2.4;if(Ss.o.frequency.setTargetAtTime(r,s,.05),Ss.o2.frequency.setTargetAtTime(r*2.01,s,.05),Ss.hg.gain.setTargetAtTime(I.dead?0:.055,s,.08),(Vd-=i*(Dt.lagoon?.5:1))<0){Vd=At(2.2,6.5);let o=At(2300,4300),a=2+Math.floor(Math.random()*5),l=At(.012,.035),c=Math.random()<.5?1.22:.84;for(let h=0;h<a;h++)kit.tone({f:o*(1+.09*Math.sin(h*2.1)),to:o*c,d:At(.06,.13),v:l,at:h*.13,soft:.02})}}var Cs={id:null,x:0,y:0};function ru(){let i=I.fresh?I.s:Cr();Object.assign(I,{on:!0,over:0,dead:!1,s:i,x:0,vx:0,tx:0,y:5.8,ty:5.8,vy:I.mode==="pipes"?jd*.75:0,score:0,roll:0,shake:0,fuel:1,boost:0,chain:1,wet:!1}),I.fresh=!1,yi.reset(I.mode==="pipes"?i:i+1e6),yi.show(I.mode==="pipes"),Bs.reset(i,I.mode!=="pipes"),ln.group.visible=!0,ln.body.rotation.y=0,Wo.textContent="0",su.hidden=!1,Zd.hidden=zo.hidden=I.mode==="pipes",zo.textContent="",Cs.id=null,I.intro||(I.cam=null)}function ou(){!I.on||I.dead||kit.open()||I.mode!=="pipes"||(I.vy=jd,ln.flap(),kit.noise({d:.13,v:.2,f:900,to:260,q:.8,type:"bandpass"}),kit.tone({f:190,to:330,d:.09,type:"triangle",v:.07}))}function rf(){I.mode==="pipes"&&window.reportScore?.(I.score),I.score>I.best?(I.best=I.score,I.record=!0,kit.store(tu(),I.best)):I.record=!1}function Wd(i){if(I.dead)return;I.dead=!0,I.shake=$h?0:1,br.end.uniforms.flash.value=$h?0:.28;let e=ln.group.position;i?of():(Br.feathers(e),I.vy=4.2,kit.tone({f:170,to:60,d:.28,type:"triangle",v:.5}),kit.noise({d:.18,v:.45,f:1800,to:300})),rf()}function of(){let i=ln.group.position;I.wet=!0,mr(i.x,-i.z)<0?(Br.drops(i.clone().setY(.1)),vi.uniforms.uSplash.value.set(i.x,i.z,rt.uTime.value,0),kit.noise({d:.7,v:.55,f:2600,to:240})):kit.noise({d:.2,v:.4,f:500,to:120})}function kw(){I.on=!1,su.hidden=!0;let i=kit.screen({big:I.score,lines:[I.record?"Your best flight yet":I.best?`Best: ${I.best}`:I.mode==="pipes"?"Tap in a steady rhythm, just before you sink":"Follow the flowers and keep your nectar up"],button:"Fly again",go:()=>{I.wet=!1,I.cam=null,ru()}});i.classList.add("end"),i.append(Object.assign(document.createElement("button"),{className:"alt",type:"button",textContent:"Change flight",onclick:()=>{I.wet=!1,I.dead=!1,ln.group.visible=!0,Ko()}}))}var iu=i=>{i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop")};function Yd(i){I.score+=i*I.chain,I.fuel=Math.min(1,I.fuel+.024*i),Wo.textContent=I.score,iu(Wo)}var Gw=new L(0,1,0),yr=new L,jh=new L,dc=new L,Jd=new L,Ui=new L;function au(i){I.t+=i,rt.uTime.value+=i;let e=I.on&&!I.dead,t=I.mode!=="pipes";if(e&&t){let g=kit.axis();I.tx=kn(I.tx+g.x*15*i,-8,8),I.ty=kn(I.ty-g.y*12*i,.75,10.5);let w=I.x,p=I.y;I.x=wi(I.x,I.tx,5.5,i),I.y=wi(I.y,I.ty,5.5,i),I.vx=wi(I.vx,(I.x-w)/Math.max(i,.001),10,i),I.vy=wi(I.vy,(I.y-p)/Math.max(i,.001),10,i),I.boost=Math.max(0,I.boost-i),I.s+=(10.5+Math.min(3.5,I.flown()*.0022)+6*ti(0,.6,I.boost))*i,I.fuel-=i/yn(24,10,ti(0,3600,I.flown())),Bw.style.transform=`scaleX(${kn(I.fuel,0,1)})`,Zd.classList.toggle("low",I.fuel<.25);let m=Bs.update(I.s,I.x,I.y,i);m.sip&&(Yd(m.sip),Br.pollen(ln.group.position),kit.tone({f:kit.note(m.run%15,523),d:.2,type:"sine",v:.17}),kit.tone({f:kit.note(m.run%15,523)*2,d:.28,type:"sine",v:.05,at:.04})),m.hoop&&(I.boost=1.3,I.chain=Math.min(5,I.chain+1),I.fuel=Math.min(1,I.fuel+.06),Yd(3),zo.textContent=`\xD7${I.chain}`,iu(zo),ln.flap(),[0,4,7,12].forEach((v,E)=>kit.tone({f:523*2**(v/12),d:.35,type:"triangle",v:.13,at:E*.06}))),m.missed&&I.chain>1&&(I.chain=1,zo.textContent=""),I.y<1.1&&Math.random()<i*22&&Br.spray(ln.group.position),I.fuel<=0&&(I.dead=!0,I.tired=!0,I.vy=1,rf(),kit.tone({f:420,to:150,d:.7,type:"triangle",v:.2}))}else if(e){I.s+=Tw(I.score)*i,I.vy=Math.max(-15,I.vy-Gd*i),I.y+=I.vy*i,I.y>12.2&&(I.y=12.2,I.vy=Math.min(I.vy,0));for(let w of yi.list){let p=I.s-w.s;if(!w.passed&&p>0&&(w.passed=!0,I.score++,Wo.textContent=I.score,iu(Wo),kit.tone({f:kit.note(I.score%15,523),d:.22,type:"sine",v:.16}),kit.tone({f:kit.note(I.score%15,523)*2,d:.3,type:"sine",v:.05,at:.05})),Math.abs(p)<1.45&&(I.y-Hd<w.y-w.gap/2||I.y+Hd>w.y+w.gap/2)){Wd(!1);break}}let g=Math.max(.1,fn(_t(I.s),I.s)+.25);!I.dead&&I.y<g+.25&&(I.y=g+.2,Wd(!0)),yi.update(I.s)}else if(I.on&&I.dead){I.over+=i;let g=t?.35:.8;I.vy-=Gd*g*i,t&&(I.s+=6*i,Bs.update(I.s,99,99,i));let w=Math.max(-.4,fn(_t(I.s)+I.x,I.s)+.2);I.wet?I.y=Math.max(w-.6,I.y-i*1.2):(I.y+=I.vy*i,I.y<Math.max(.12,w)&&of()),I.wet&&I.y<-.35&&(ln.group.visible=!1),I.over>(t?1.9:1.25)&&kw()}else!I.wet&&!kit.open()&&(I.y=5.6);let n=!I.on&&!I.wet;n&&(I.x=wi(I.x,0,4,i),I.y=wi(I.y,5.4+Math.sin(I.t*1.7)*.16,4,i)),I.day=((I.s-60)/(dn*1.25)%1+1)%1+(I.dayShift??0);let s=_s(I.s),r=(_s(I.s+4)-_s(I.s-4))*.9,o=ln.group,a=kn(I.vx*.055,-.6,.6);o.position.set(_t(I.s)+I.x,I.y,-I.s),o.rotation.y=-Math.atan(s)-r*.5-a*.55,ln.update(i,{vy:I.vy,turn:r*1.4+(t?a*.85:0),dead:I.dead&&!I.tired,hover:n,free:t}),I.dead&&!I.wet&&!t&&(ln.body.rotation.y+=i*5),I.dead||(I.tired=!1),n||(I.intro=Math.max(0,I.intro-i/1.5));let l=ji?10:6.6,c=I.s-l,h=yn(6.1,I.y,.72)+(ji?1.7:1.2);if(I.cam??={y:h,a:h,x:0},I.cam.y=wi(I.cam.y,h,7,i),I.cam.a=wi(I.cam.a,yn(6,I.y,.66)+.45,8,i),I.cam.x=wi(I.cam.x,I.x*(ji?.86:.68),6,i),yr.set(_t(c)*.75+_t(I.s)*.25+I.cam.x,Math.max(1.1,I.cam.y),-c),jh.set(_t(I.s+10)+I.cam.x*.92,I.cam.a,-(I.s+10)),I.intro>0){let g=ti(0,1,I.intro),w=-.62+Math.sin(I.t*.16)*.34,p=ji?5.4:4.3;if(Ui.copy(o.position),dc.set(Ui.x+Math.sin(w)*p,Ui.y+.55+Math.sin(I.t*.21)*.25,Ui.z-Math.cos(w)*p),Jd.set(Ui.x+(ji?0:.1),Ui.y-(ji?.35:.12),Ui.z+.35),g<1){let m=w*g+(w>0?1:-1)*Math.PI*(1-g),v=yn(l,p,g);dc.set(Ui.x+Math.sin(m)*v,yn(yr.y,dc.y,g),Ui.z-Math.cos(m)*v)}yr.lerp(dc,ti(0,.35,g)),jh.lerp(Jd,ti(0,.6,g))}if(I.shake>0){I.shake=Math.max(0,I.shake-i*2.6);let g=I.shake*I.shake*.22;yr.x+=At(-g,g),yr.y+=At(-g,g)}I.roll=wi(I.roll,I.intro>.5||$h?0:-r*.34-(t?I.vx*.006:0),3,i),an.position.copy(yr),an.up.copy(Gw),an.lookAt(jh),an.rotateZ(I.roll),an.updateMatrixWorld(),br.end.uniforms.flash.value*=Math.exp(-i*9);let A=Xt(I.s+8);rt.uOpen.value=A,rt.uAhead.value=Dt.lagoon?1:Xt(I.s+62)*(1-ti(840,900,I.s%dn))||A,Fw(A);let u=Dt.lagoon?Vn.uniforms.uNight.value>.5?2:Vn.uniforms.uDusk.value>.5?1:0:Math.round(A*(pc.length-1));u!==nu&&(nu=u,cn.environment=pc[u]),cn.environmentIntensity=yn(.62,.78,A);let f=I.s+(I.intro>.5?-4:13);In.target.position.set(Math.round(_t(f)*2)/2,3,-Math.round(f*2)/2),In.position.copy(In.target.position).addScaledVector(rt.uSun.value,60),In.target.updateMatrixWorld(),Vn.position.copy(an.position),Mi.update(-an.position.z,I.intro>0?130:0),mc&&mc.update(-an.position.z),nf.update(I.s,I.t),Br.update(i,an),tf.material.uniforms.H.value=nn.domElement.height,Ow(i)}function lu(){vi.render(nn,cn,an),nn.shadowMap.needsUpdate=!0,nn.setRenderTarget(br.main),nn.clear(),nn.render(cn,an),br.finish()}addEventListener("keydown",i=>{(i.code==="Space"||i.code==="Enter")&&(Jo||i.target.closest?.(".pick,.alt"))&&i.stopImmediatePropagation()},!0);var af=()=>I.on&&!I.dead&&I.mode!=="pipes"&&!kit.open();addEventListener("keydown",i=>{["Space","ArrowUp","KeyW"].includes(i.code)&&!i.repeat&&!kit.open()&&(i.preventDefault(),ou())});addEventListener("pointerdown",i=>{i.target.closest?.(".scr,.snd")||(i.preventDefault(),af()?Object.assign(Cs,{id:i.pointerId,x:i.clientX,y:i.clientY}):ou())},{passive:!1});addEventListener("pointermove",i=>{if(!af())return;if(i.pointerType==="mouse"){I.tx=kn((i.clientX/innerWidth-.5)*(ji?20:24),-8,8),I.ty=kn(11.5-i.clientY/innerHeight*12.5,.75,10.5);return}if(i.pointerId!==Cs.id)return;let e=21/Math.min(innerWidth,innerHeight*.9);I.tx=kn(I.tx+(i.clientX-Cs.x)*e,-8,8),I.ty=kn(I.ty-(i.clientY-Cs.y)*e,.75,10.5),Cs.x=i.clientX,Cs.y=i.clientY});I.flown=()=>I.s-Cr();var Go=0,fc=0,Sr=1/60,Ho=0,Kd=0,Hw={...Gt};function zw(){if(!Ho++)Kd=Sr;else if(Ho===3&&Sr>Kd*.93&&Sr>.031&&Sr<.036){Object.assign(Gt,Hw),Ho=1e3,Yo();return}if(Ho===1)Gt.mirror*=.7,Gt.near*=.8,Gt.px=Math.min(Gt.px,21e5);else if(Gt.px>135e4)Gt.px=Math.max(13e5,Gt.px*.78),Gt.near=Math.max(38,Gt.near*.9);else if(Gt.mirror>.16)Gt.mirror=.15,Gt.near=34;else if(Gt.samples)Gt.samples=0;else return;Yo()}function lf(i){if(requestAnimationFrame(lf),Jo){fc=i;return}let e=(i-fc)/1e3;fc=i,e>1/44&&e<.5?Go++:Go=Math.max(0,Go-.7),e<.5&&(Sr+=(e-Sr)*.06),Go>40&&Ho<1e3&&!window.keepQuality&&(Go=0,zw()),au(kn(e,0,.034)),lu()}var Jo=!0,Vw={hollow:["The Hollow","Growing the forest"],lagoon:["The Lagoon","Filling the lagoon"]};async function gc(i){Jo=!0,kd.classList.remove("gone"),Li("loadtext").textContent=Vw[i][1],Er(0);let e=await Rw(i);await _r();for(let[t,n]of Object.entries(ef))t in $d[i]||n.dispose();if(Dt.lagoon=i==="lagoon",rt.uIsle.value=Dt.lagoon?1:0,rt.uHazeK.value=Dt.lagoon?.0021:.00165,rt.uLight.value=e.light,Mi){Mi.dispose();for(let t of[...yi.meshes])cn.remove(t),t.dispose();cn.remove(Vn,mc?.mesh??Vn),Vn.material.dispose(),vi.dispose(),pc.forEach(t=>t.dispose())}pc=Md(nn,Dt.lagoon?3:5,Dt.lagoon),nu=-1,Vn=vd(e),cn.add(Vn),vi=Ld(e.ripple),vi.uniforms.uMurk.value=Dt.lagoon?.62:.34,e.waterMaterial=vi.material,Mi=Ud(e,cn),Er(.62),await _r();for(let t=0;t<Mi.steps;t++)Mi.buildSlice(t),t%2&&(Er(.62+.3*t/Mi.steps),await _r());ln||(ln=Qd(),cn.add(ln.group),ln.group.traverse(t=>t.castShadow&&t.layers.enable(3)),tf=Lw(),nf=Nw(),Br=Qw(),Bs=Od(cn,sf)),yi=Pw(Mi.stone,Mi.rocks),mc=Dt.lagoon?null:Uw(),I.s=Cr(),I.x=0,yi.reset(I.s+1e6),yi.show(!1),Bs.reset(I.s,!1),Yo(),Er(.95),await _r();for(let t of Dt.lagoon?[Cr()]:[640,Cr()])I.s=t,I.cam=null,au(.001),lu(),await _r();Er(1),I.cam=null,Jo=!1,kd.classList.add("gone"),kit.store("hummingbird-world",i),Dt.lagoon&&kit.store("hummingbird-seen-lagoon",!0)}var Xd=()=>I.mode==="pipes"?Vo?"Tap to beat your wings. Slip through the pipes.":"Click or press Space to beat your wings. Slip through the pipes.":Vo?"Drag anywhere to steer. Follow the flowers and sip their nectar.":"Steer with the mouse or arrow keys. Follow the flowers and sip their nectar.";function Ko(){I.on=!1,I.intro=1,I.cam=null,I.s=Cr(),I.y=5.4,su.hidden=!0,yi.show(!1),Bs.reset(I.s,!1),I.best=kit.load(tu(),0);let i=kit.screen({title:"Hummingbird Hollow",lines:[Xd()],button:"Fly",go:ru}),e=i.querySelector("p"),t=document.createElement("div");t.className="menu";let n=(s,r,o,a)=>{let l=document.createElement("div");l.className="pick",l.setAttribute("role","group"),l.setAttribute("aria-label",s);for(let[c,h]of r){let A=Object.assign(document.createElement("button"),{type:"button",textContent:h});A.setAttribute("aria-pressed",c===o()),A.onclick=()=>{if(c!==o()){a(c);for(let u of l.children)u.setAttribute("aria-pressed",u===A)}},l.append(A)}t.append(l)};n("Flight",[["pipes","Pipes"],["getaway","Getaway"]],()=>I.mode,s=>{I.mode=s,kit.store("hummingbird-mode",s),I.best=kit.load(tu(),0),e.textContent=Xd(),s==="getaway"&&!Dt.lagoon&&!kit.load("hummingbird-seen-lagoon",!1)&&gc("lagoon").then(Ko)}),n("Place",[["hollow","The Hollow"],["lagoon","The Lagoon"]],()=>Dt.lagoon?"lagoon":"hollow",s=>gc(s).then(Ko)),e.after(t)}async function Ww(){await _r(),await gc(kit.load("hummingbird-world","hollow")==="lagoon"?"lagoon":"hollow"),fc=performance.now(),requestAnimationFrame(lf),Ko(),window.game={begin:i=>{I.fresh=!0,I.s=i,ru()},G:I,U:rt,step:au,render:lu,flap:ou,get pipes(){return yi},get busy(){return Jo},trail:Bs,Q:Gt,resize:Yo,camera:an,renderer:nn,bird:ln,scene:cn,enter:gc,title:Ko,place:Dt,picture:br,get water(){return vi},get sky(){return Vn}}}Ww().catch(i=>{console.error(i),Li("loadtext").textContent="This game needs WebGL 2 and could not start here. Try reloading, or another browser."});
